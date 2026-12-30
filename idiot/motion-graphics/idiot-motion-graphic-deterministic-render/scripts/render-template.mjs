/**
 * Turnkey Deterministic Pure-HTML -> Rec.709 Anti-Banding MP4 Renderer
 * Part of idiot-motion-graphic-deterministic-render
 *
 * Usage:
 *   node render.mjs --html motion-studio/08-film.html --out motion-studio/out/master.mp4 \
 *     [--audio motion-studio/audio/mix-master.wav] [--fps 60] [--duration 15] \
 *     [--width 1920] [--height 1080] [--preset master|social-x|alpha-prores]
 */

import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const key = argv[i];
    if (key.startsWith('--')) {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        args[key.slice(2)] = true;
      } else {
        args[key.slice(2)] = next;
        i++;
      }
    }
  }
  return args;
}

const opts = parseArgs(process.argv);
const htmlPath = path.resolve(opts.html || 'motion-studio/08-film.html');
const outPath = path.resolve(opts.out || 'motion-studio/out/master.mp4');
const audioPath = opts.audio ? path.resolve(opts.audio) : null;
const preset = opts.preset || 'master';
const cliFps = opts.fps ? Number(opts.fps) : null;
const cliDuration = opts.duration ? Number(opts.duration) : null;
const cliWidth = opts.width ? Number(opts.width) : null;
const cliHeight = opts.height ? Number(opts.height) : null;

fs.mkdirSync(path.dirname(outPath), { recursive: true });

const browser = await chromium.launch({
  args: [
    '--enable-unsafe-swiftshader',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--font-render-hinting=none',
    '--disable-dev-shm-usage',
    '--no-sandbox',
  ],
});

const initialWidth = cliWidth || 1920;
const initialHeight = cliHeight || 1080;

const page = await browser.newPage({
  viewport: { width: initialWidth, height: initialHeight },
  deviceScaleFactor: 1,
});

const errors = [];
page.on('pageerror', (err) => errors.push(err.message));

const fileUrl = `file://${htmlPath.replace(/\\/g, '/')}?render=1`;
await page.goto(fileUrl, { waitUntil: 'networkidle' });

// Gate frame 0 on font loading + two compositor paint ticks
await page.evaluate(async () => {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
});

const meta = await page.evaluate(() => window.__meta || {});
const width = cliWidth || meta.width || initialWidth;
const height = cliHeight || meta.height || initialHeight;
const fps = cliFps || meta.fps || 60;
const totalFrames = meta.totalFrames || Math.round((cliDuration || 15) * fps);

if (width !== initialWidth || height !== initialHeight) {
  await page.setViewportSize({ width, height });
}

const ffmpegArgs = [
  '-y',
  '-f', 'image2pipe',
  '-vcodec', 'png',
  '-r', String(fps),
  '-i', '-',
];

if (audioPath && fs.existsSync(audioPath)) {
  ffmpegArgs.push('-i', audioPath);
}

if (preset === 'alpha-prores') {
  ffmpegArgs.push(
    '-c:v', 'prores_ks',
    '-profile:v', '4',
    '-pix_fmt', 'yuva444p10le',
    '-vendor', 'apl0',
  );
} else {
  const gop = String(fps * 2);
  ffmpegArgs.push(
    '-vf', 'scale=in_color_matrix=bt709:out_color_matrix=bt709:flags=accurate_rnd+lanczos,deband=range=16:thr=0.02:coupling=1,format=yuv420p',
    '-c:v', 'libx264',
    '-profile:v', 'high',
    '-level', '4.2',
    '-crf', preset === 'social-x' ? '18' : '16',
    '-tune', 'animation',
    '-x264-params', 'aq-mode=3:aq-strength=1.0:bframes=2:open_gop=0',
    '-g', gop,
    '-keyint_min', gop,
    '-color_primaries', 'bt709',
    '-color_trc', 'bt709',
    '-colorspace', 'bt709',
    '-color_range', 'tv',
  );
  if (preset === 'social-x') {
    ffmpegArgs.push('-maxrate', '12M', '-bufsize', '24M');
  }
}

if (audioPath && fs.existsSync(audioPath)) {
  ffmpegArgs.push('-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest');
} else {
  ffmpegArgs.push('-an');
}

if (preset !== 'alpha-prores') {
  ffmpegArgs.push('-movflags', '+faststart+write_colr+write_gama');
}

ffmpegArgs.push(outPath);

console.log(`Rendering ${totalFrames} frames @ ${fps}fps (${width}x${height}) -> ${outPath}`);
const ffmpeg = spawn('ffmpeg', ffmpegArgs, { stdio: ['pipe', 'inherit', 'inherit'] });

const transparent = preset === 'alpha-prores';

for (let f = 0; f < totalFrames; f++) {
  await page.evaluate(
    async ({ frame, rate }) => {
      if (typeof window.__seek === 'function') {
        await window.__seek(frame, rate);
      } else {
        // Fallback: scrub WAAPI animations deterministically
        const tMs = (frame / rate) * 1000;
        for (const anim of document.getAnimations()) {
          anim.pause();
          anim.currentTime = tMs;
        }
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      }
    },
    { frame: f, rate: fps },
  );

  const png = await page.screenshot({ type: 'png', omitBackground: transparent });
  if (!ffmpeg.stdin.write(png)) {
    await new Promise((resolve) => ffmpeg.stdin.once('drain', resolve));
  }

  if (f % fps === 0 || f === totalFrames - 1) {
    process.stdout.write(`\rFrame ${f + 1}/${totalFrames} (${(((f + 1) / totalFrames) * 100).toFixed(1)}%)`);
  }
}

process.stdout.write('\n');
ffmpeg.stdin.end();

await new Promise((resolve, reject) => {
  ffmpeg.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`))));
});

await browser.close();

if (errors.length > 0) {
  console.error(`WARNING: ${errors.length} browser pageerror(s):`, errors);
  process.exitCode = 1;
} else {
  console.log(`Done: ${outPath}`);
}
