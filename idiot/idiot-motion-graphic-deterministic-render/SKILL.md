---
name: idiot-motion-graphic-deterministic-render
description: "Stage 11 of the idiot-motion-graphic-* series. Render pure-HTML/SVG/Canvas/WebGL motion graphics into color-accurate, banding-free master videos using deterministic Playwright/CDP beginFrame capture (or WebCodecs/mediabunny), Rec.709 anti-banding FFmpeg encoding, ProRes 4444 alpha, social closed-GOP presets, HLS web streaming, and ffprobe verification."
---

# IdiotMotionGraphic: Stage 11 — Deterministic Capture & Broadcast/Web Mastering

**Series Position:** `idiot-motion-graphic-visual-qa-critic` → **[Stage 11: Deterministic Render]** *(Final Delivery)*
**Inputs:** `motion-studio/08-film.html`, `motion-studio/audio/mix-master.wav` *(optional)*, `motion-studio/03-shot-plan.json` *(optional — see Standalone Bootstrap)*
**Outputs:** `motion-studio/render.mjs`, `motion-studio/out/master.mp4` (+ optional `social-x.mp4`, `alpha-prores4444.mov`, `hls/playlist.m3u8`)

---

## Core Philosophy

Even a museum-grade HTML animation gets ruined at the final mile by real-time `MediaRecorder` dropped frames, washed-out macOS QuickTime BT.601 color shifts, crushed dark-mode `yuv420p` gradient banding, or X/Twitter open-GOP re-encode rejection. **Deterministic frame pumping + engineered FFmpeg mastering guarantees pixel-exact, color-accurate output every single run.**

## Capture Architecture Options (Pick Based on Speed vs. Environment)

### Mode 1 (Default Turnkey): Playwright Frame-Seek Pipe (`scripts/render-template.mjs`)
- Copy and adapt [scripts/render-template.mjs](./scripts/render-template.mjs) into `motion-studio/render.mjs`.
- Mandatory Chromium launch flags:
  - `--enable-unsafe-swiftshader --use-gl=angle --use-angle=swiftshader` *(prevents Chromium 130+ null WebGL contexts in headless/CI)*
  - `--font-render-hinting=none` *(eliminates subpixel font jitter)*
  - `--disable-dev-shm-usage` *(prevents Docker 64MB `/dev/shm` crashes)*
- Mandatory Frame-0 Gate: `await page.evaluate(() => document.fonts.ready)` + double `requestAnimationFrame`.
- Per-Frame Loop: `await page.evaluate((f, fps) => window.__seek(f, fps), f, FPS)` → `page.screenshot({ type: 'png' })` piped straight to FFmpeg `stdin` (`-f image2pipe -vcodec png`) — zero gigabytes of temporary PNGs on disk!

### Mode 2 (Ultra-Fast Compositor-Locked): CDP `HeadlessExperimental.beginFrame`
When rendering long 60fps films (> 30s) where `page.screenshot()`'s 50–300ms wrapper overhead is slow:
- Launch `chrome-headless-shell` with `--enable-begin-frame-control --run-all-compositor-stages-before-draw`.
- Enable `Emulation.setVirtualTimePolicy` and pump `HeadlessExperimental.beginFrame({ frameTimeTicks, interval, screenshot: { format: 'png' } })` via CDP so Layout → Paint → Composite → Screenshot executes atomically per frame.

### Mode 3 (Client-Side Browser Export): WebCodecs + `mediabunny`
When users export MP4 directly inside the browser (no server/FFmpeg):
- Run `OffscreenCanvas` + `VideoEncoder` + `mediabunny` inside a **Dedicated Web Worker**.
- Transfer font `ArrayBuffer`s into the Worker and register via `self.fonts.add(new FontFace(...))` (Workers cannot see `document.fonts`).
- Immediately call `videoFrame.close()` after `encoder.encode(frame)` and throttle when `encoder.encodeQueueSize > 3`.
- Configure `avc: { format: 'avc' }` (length-prefixed `avcC`, not `annexb`) and fallback `hardwareAcceleration: 'prefer-software'` if GPU encoders ignore `colorSpace` hints.
- Keep `AudioContext` master clocks alive during silent passages with an inaudible `-100 dBFS` constant signal.

---

## Engineered FFmpeg Mastering Presets

### 1. Universal Web / Dark-Mode Anti-Banding + QuickTime-Safe Rec.709 Master (`master.mp4`)
Prevents `libx264` from starving near-black UI gradients (`aq-mode=3` + `deband`) and locks exact BT.709 tags + QuickTime `colr`/`gama` atoms so blacks never lift to `16-16-16`:
```bash
ffmpeg -y -f image2pipe -vcodec png -r 60 -i - \
  [-i motion-studio/audio/mix-master.wav] \
  -vf "scale=in_color_matrix=bt709:out_color_matrix=bt709:flags=accurate_rnd+lanczos,deband=range=16:thr=0.02:coupling=1,format=yuv420p" \
  -c:v libx264 -profile:v high -level 4.2 -crf 16 \
  -tune animation -x264-params "aq-mode=3:aq-strength=1.0:bframes=2:open_gop=0" \
  -g 120 -keyint_min 120 \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv \
  -c:a aac -b:a 192k -ar 48000 -shortest \
  -movflags +faststart+write_colr+write_gama \
  motion-studio/out/master.mp4
```
*(If a pre-encoded H.264 stream is merely missing BT.709 VUI metadata, patch it losslessly without re-encoding: `-c copy -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1`.)*

### 2. X / Twitter 60fps Spike-Capped Social Delivery (`social-x.mp4`)
X rejects open-GOP streams and crushes sharp UI edges above 25 Mbps. Add `-crf 18 -maxrate 12M -bufsize 24M` with closed 2s GOP (`-g 120 -keyint_min 120 -bf 2 -x264-params open_gop=0`), even dimensions, and `+faststart`.

### 3. Transparent Compositing Master (`alpha-prores4444.mov` or `alpha.webm`)
FFmpeg's default `prores` encoder omits 4444 alpha; ALWAYS use `prores_ks`:
- **ProRes 4444 (10-bit Alpha):** `-c:v prores_ks -profile:v 4 -pix_fmt yuva444p10le -vendor apl0`
- **Web Alpha (VP9 WebM):** `-c:v libvpx-vp9 -pix_fmt yuva420p -crf 24 -b:v 0`

### 4. Web Landing-Page HLS Package (`out/hls/explainer.m3u8`)
Segment `master.mp4` into ~4s GOP-aligned `.ts` chunks (`-hls_time 4 -hls_playlist_type vod -hls_segment_filename "out/hls/segment_%03d.ts"`) paired with `preload="none"` and `autoStartLoad: false` to protect transfer bandwidth.

---

## Mandatory Post-Render Verification (`ffprobe` + Visual Still Check)

Never ship a video without running ALL 3 checks:
1. **Stream & Color Metadata Audit:**
   ```bash
   ffprobe -v error -show_entries format=duration,size,bit_rate \
     -show_entries stream=codec_name,profile,pix_fmt,width,height,r_frame_rate,color_space,color_primaries,color_transfer,color_range \
     -of default=noprint_wrappers=1 motion-studio/out/master.mp4
   ```
   Confirm: `pix_fmt=yuv420p`, `color_space=bt709`, `color_primaries=bt709`, `width=1920`, `height=1080`, exact duration (`totalFrames / fps`, zero trailing black tail).
2. **Audio Loudness Check (if audio present):**
   `ffmpeg -i motion-studio/out/master.mp4 -af volumedetect -f null -` → verify `max_volume <= -1.0 dB` (no clipping) and audible non-silent track.
3. **Decoded-MP4 Visual Spot Check:**
   Extract 3 frames from the **encoded MP4** (start, mid, end) and inspect via `read_file` to prove the encoded H.264 stream has zero dark-gradient banding, zero washed-out blacks, and matches `08-film.html`.

## Standalone Bootstrap
If invoked on any standalone HTML animation or canvas page, inspect how time is driven (injecting a `window.__seek(frame, fps)` hook or WAAPI `document.getAnimations()` scrubber if absent), copy `scripts/render-template.mjs`, render `master.mp4`, and run the 3 `ffprobe` + visual checks.

## Final Delivery Checklist
- [ ] `motion-studio/out/master.mp4` exists, plays in QuickTime/Chrome/Safari/mobile (`yuv420p`, `+faststart`, `bt709`).
- [ ] `ffprobe` confirms exact frame rate, resolution, duration, and color tags.
- [ ] Encoded MP4 stills visually match Stage 2 reference stills (`motion-studio/refs/*.png`) with zero dark banding or black tail.
- [ ] Update `motion-studio/PIPELINE.md` marking Stage 11 `locked`.
