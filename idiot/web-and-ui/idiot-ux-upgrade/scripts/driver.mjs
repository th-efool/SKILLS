/**
 * Drives a private headless Chrome with real mouse and touch input. Node 22+, no packages.
 *
 * Start one browser and leave it running in the background (a second person: another port):
 *   node driver.mjs serve --port 9351 --profile <empty scratch folder> [--mic]
 *
 * Then write short scripts beside it, or import it by its file:// address:
 *   import { open, wait } from './driver.mjs';
 *   const p = await open({ port: 9351, phone: true });          // 390x844 touch; without phone: 1400x900 mouse
 *   await p.go('http://localhost:3000/inbox', '[data-row]');    // waits until the selector is there
 *   const row = await p.box('[data-row]');                      // centre x, y and l, t, w, h; null if missing
 *   await p.swipe(row, { x: row.x + 150, y: row.y }, { release: false });
 *   await p.shot('middle.jpg'); await p.lift();                 // look at the middle of a gesture
 *   p.ok('row is read', await p.run(`return !document.querySelector('[data-unread]')`));
 *   await p.done();                                             // prints page errors; exit code 1 if something failed
 *
 * Measure again after anything moved: old positions are the usual reason for a false alarm.
 * Screenshots take time. For a flick, release first and take the picture afterwards.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const PHONE_AGENT = 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';

export async function open({ port = 9351, phone = false, width = phone ? 390 : 1400, height = phone ? 844 : 900, still = false } = {}) {
  let target;
  for (let i = 0; i < 40 && !target; i++) {
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((one) => one.type === 'page'); } catch { /* not up yet */ }
    if (!target) await wait(250);
  }
  if (!target) throw Error(`No browser on port ${port}. Start it with: node driver.mjs serve --port ${port} --profile <folder>`);
  const socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = () => fail(Error('Could not reach the browser')); });
  let [id, bad] = [0, 0];
  const waiting = new Map();
  const errors = [];
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text);
    const call = waiting.get(message.id);
    if (!call) return;
    waiting.delete(message.id);
    if (message.error) call.fail(Error(`${call.method}: ${message.error.message}`)); else call.done(message.result);
  };
  const send = (method, params = {}) => new Promise((done, fail) => { waiting.set(++id, { done, fail, method }); socket.send(JSON.stringify({ id, method, params })); });
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: phone ? 2 : 1, mobile: phone });
  await send('Emulation.setTouchEmulationEnabled', { enabled: phone, maxTouchPoints: phone ? 5 : 1 });
  await send('Emulation.setUserAgentOverride', { userAgent: phone ? PHONE_AGENT : '' });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: still ? 'reduce' : 'no-preference' }] });

  /** Runs the body of an async function in the page; use `return`. */
  const run = async (body) => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', { expression: `(async () => { ${body}\n})()`, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };
  const until = async (selector, ms = 25000) => {
    for (const end = Date.now() + ms; Date.now() < end; await wait(200)) {
      try { if (await run(`return !!document.querySelector(${JSON.stringify(selector)})`)) return true; } catch { /* the page is changing */ }
    }
    throw Error(`Never appeared: ${selector}`);
  };
  const box = (selector) => run(`const e = document.querySelector(${JSON.stringify(selector)}); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, l: r.x, t: r.y, w: r.width, h: r.height };`);
  const mouse = (type, { x, y }, held = false, clickCount = 0) => send('Input.dispatchMouseEvent', { type, x, y, button: held ? 'left' : 'none', buttons: held && type !== 'mouseReleased' ? 1 : 0, clickCount });
  const touch = (type, points) => send('Input.dispatchTouchEvent', { type, touchPoints: points.map(({ x, y }) => ({ x, y })) });
  const between = (a, b, part) => ({ x: a.x + (b.x - a.x) * part, y: a.y + (b.y - a.y) * part });
  let last = { x: 0, y: 0 };
  const page = {
    send, run, until, box, errors,
    go: async (url, selector = 'body') => { await send('Page.navigate', { url }); await wait(400); await until(selector); await wait(1200); },
    /** Brings it to the middle of the screen, then measures it. */
    see: async (selector) => { await run(`document.querySelector(${JSON.stringify(selector)})?.scrollIntoView({ block: 'center', behavior: 'instant' })`); await wait(300); return box(selector); },
    /** The centre of the last visible button or link with exactly these words. */
    button: (words) => run(`const e = [...document.querySelectorAll('button, a, [role=button], [role=menuitem]')].filter((one) => one.offsetWidth && (one.textContent.trim() === ${JSON.stringify(words)} || one.getAttribute('aria-label') === ${JSON.stringify(words)})).at(-1); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 };`),
    // Mouse
    click: async (at, times = 1) => { await mouse('mouseMoved', at); for (let n = 1; n <= times; n++) { await mouse('mousePressed', at, true, n); await mouse('mouseReleased', at, true, n); } },
    /** Presses, rests, moves. With `release: false` it stays held: go on with `to`, end with `drop`. */
    drag: async (from, to, { rest = 0, steps = 12, ms = 16, release = true } = {}) => { await mouse('mouseMoved', from); await mouse('mousePressed', from, true, 1); last = from; await wait(rest); await page.to(to, { steps, ms }); if (release) await page.drop(); },
    to: async (to, { steps = 12, ms = 16 } = {}) => { const from = last; for (let i = 1; i <= steps; i++) { await mouse('mouseMoved', between(from, to, i / steps), true); await wait(ms); } last = to; },
    drop: () => mouse('mouseReleased', last, true, 1),
    // Finger. Moves arrive some 50 ms apart, so a flick needs few, big steps.
    tap: async (at, times = 1) => { for (let n = 0; n < times; n++) { if (n) await wait(100); await touch('touchStart', [at]); await wait(30); await touch('touchEnd', []); } },
    /** `hold`: rest before moving, for a long press. With `release: false` end with `lift` or `cancel`. */
    swipe: async (from, to, { hold = 0, steps = 6, ms = 16, release = true } = {}) => { await touch('touchStart', [from]); await wait(hold); for (let i = 1; i <= steps; i++) { await touch('touchMove', [between(from, to, i / steps)]); await wait(ms); } if (release) await touch('touchEnd', []); },
    press: async (at, ms = 650) => { await touch('touchStart', [at]); await wait(ms); },
    lift: () => touch('touchEnd', []),
    cancel: () => touch('touchCancel', []),
    // Keys
    type: (text) => send('Input.insertText', { text }),
    key: async (key, code = key, windowsVirtualKeyCode = { Escape: 27, Enter: 13, Tab: 9, ArrowUp: 38, ArrowDown: 40, ArrowLeft: 37, ArrowRight: 39, Delete: 46 }[key]) => { await send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode, ...(key === 'Enter' && { text: '\r' }) }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode }); },
    shot: async (file) => { await run(`document.querySelectorAll('nextjs-portal').forEach((one) => { one.style.display = 'none'; })`); const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 85 }); fs.writeFileSync(file, Buffer.from(data, 'base64')); },
    ok: (name, value) => { console.log(`${value ? 'ok  ' : 'BAD '} ${name}`); if (!value) bad += 1; return !!value; },
    done: async () => { for (const error of errors) console.log('page error:', String(error).slice(0, 300)); console.log(bad ? `${bad} BAD` : 'all ok'); if (bad) process.exitCode = 1; socket.close(); },
  };
  return page;
}

// The real path: skill folders are often links.
if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const args = process.argv.slice(2);
  const value = (name) => { const at = args.indexOf(name); return at < 0 ? undefined : args[at + 1]; };
  const profile = value('--profile');
  if (args[0] !== 'serve' || !profile) { console.log('node driver.mjs serve --port 9351 --profile <empty folder> [--mic]'); process.exit(1); }
  const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((one) => one && fs.existsSync(one));
  if (!chrome) { console.error('Chrome was not found. Set CHROME_PATH.'); process.exit(1); }
  fs.mkdirSync(profile, { recursive: true });
  const child = spawn(chrome, ['--headless=new', `--remote-debugging-port=${value('--port') ?? 9351}`, `--user-data-dir=${fs.realpathSync(profile)}`, '--no-first-run', ...(args.includes('--mic') ? ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] : []), 'about:blank'], { stdio: 'ignore' });
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill());
  child.on('exit', (code) => process.exit(code ?? 0));
}
