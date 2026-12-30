---
name: idiot-motion-graphic-animatic-and-camera
description: "Stage 5 of the idiot-motion-graphic-* series. Build a pure monochrome B&W timing animatic (05-animatic.html) with a virtual 2.5D parallax/rack-focus camera rig, seeded mulberry32 PRNG, safe paused-master GSAP/render(t) clock, and window.__seek(frame, fps) capture hook to lock pacing and match-cuts before shaders."
---

# IdiotMotionGraphic: Stage 5 — B&W Timing Animatic, Camera Rig & Deterministic Clock

**Series Position:** `idiot-motion-graphic-kinetic-typography` → **[Stage 5: Animatic & Camera]** → `idiot-motion-graphic-physics-and-choreography`
**Inputs:** `motion-studio/03-shot-plan.json`, `motion-studio/04-typography-system.css`, `motion-studio/04-kinetic-type.js` *(optional — see Standalone Bootstrap)*
**Outputs:** `motion-studio/05-animatic.html` + `motion-studio/cues.json`

---

## Core Philosophy

Every GOAT studio (Buck, Ordinary Folk, Pixar) validates **timing, silhouette readability, camera movement, and match-cuts in stark black-and-white** before spending a minute on shaders, colors, or particles. If an animation feels boring or confusing in B&W, shaders will only turn it into expensive mud.

Simultaneously, this stage installs the **deterministic simulation backbone** so that every single frame (`0` to `totalFrames - 1`) is **100% pure, reproducible, and seekable** — immune to browser drift, dropped `rAF` ticks, or headless capture bugs.

## Non-Negotiable Architecture Rules

### 1. The Deterministic Studio Clock (`window.__seek`)
- **Ban `Math.random()`, `Date.now()`, `performance.now()`, and CSS `@keyframes` walls** from driving narrative timing. Every random detail must come from a seeded PRNG (`mulberry32(meta.seed)`).
- **The GSAP Master-Timeline Duration-Zero Freeze Trap:** Never nest `{ paused: true }` GSAP sub-timelines via `master.add(pausedSub)` — GSAP can report `master.duration() === 0` and freeze at `t = 0`. Create sub-timelines **unpaused** inside a single paused master (`gsap.timeline({ paused: true })`), OR seek each scene explicitly via `scene.time(localT, false)`.
- **The GSAP `.set()` Skipped-Frame Trap:** Instant `.set(..., { visibility: 'hidden' })` toggles can be skipped between discrete sampled timestamps during headless capture. Always use `autoAlpha` with `>= 0.001s` duration or explicit deterministic `render(frame)` state assignment.
- **The Paint-Flush Gate:** `window.__seek(frame, fps)` MUST be `async` and end with a double `requestAnimationFrame` flush so headless Chromium paints the updated GPU buffer before taking a screenshot:
  ```js
  window.__seek = async function (frame, fps = 60) {
    const t = frame / fps;
    if (window.__masterTl) window.__masterTl.time(t, false);
    if (window.__renderFrame) window.__renderFrame(t, frame, fps);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  };
  ```
- **Interactive Scrubber Overlay (Dev Mode Only):** Include a lightweight keyboard/scrub bar (hidden automatically when `?render=1` is in the URL!) so a human can press `Space` to play/pause, `←/→` to step 1 frame, or drag a timeline slider in any browser.

### 2. The Virtual 2.5D Camera Rig
Never let elements just float inside a static 1920×1080 `<div>`. Wrap the stage in a deterministic camera controller:
```js
const camera = {
  x: 0,        // pan px
  y: 0,        // pan px
  zoom: 1.0,   // continuous push-in (e.g., 1.00 -> 1.04)
  rotate: 0,   // micro roll deg (-1.5 to +1.5)
  trauma: 0,   // 0..1 -> shake = trauma * trauma * sin(...)
  focusZ: 1.0, // focal plane depth (0.6 = bg, 1.0 = hero, 1.25 = fg)
};
```
- Tag every layer with `data-depth="0.6"` (background), `data-depth="1.0"` (hero), or `data-depth="1.25"` (foreground dust/callouts).
- Compute per-layer parallax transform (`translate3d(-camera.x * depth, -camera.y * depth, 0) scale(1 + (camera.zoom - 1) * depth)`) and optional rack-focus blur (`Math.abs(depth - camera.focusZ) * maxBlurPx`) — keeping focus plane blur at exact `0` so hero text stays razor-sharp!
- **Camera Is Alive:** Even during *Ma* stillness holds, keep an almost subliminal `1.000 → 1.015` dolly push so the frame breathes like cinema rather than a frozen slide.

### 3. Monochrome Animatic Discipline
In `05-animatic.html`, restrict visuals strictly to:
- Ground: `#0D0C10` (or `#F4EFE6` if light-mode piece)
- Ink: `#F4EFE6` (or `#111111`)
- Single Signal Accent: 1 hex from `02-style-bible.md` reserved only for bridge/match-cut objects and focal targets.
- Crisp geometric stand-ins for illustrations/generative canvases so you can verify composition, silhouettes, negative space, reading speed, and match-cuts cleanly.

### 4. Emit `motion-studio/cues.json`
Export a clean cue manifest directly from the timeline constants (`beatFrame`, `actionStartFrame`, `transitionFrame`, `impactFrame`, `type`, `screenX` normalized `-1..1` for stereo panning) so Stage 9 (`sound-and-foley`) and Stage 10 (`visual-qa-critic`) stay mathematically locked to the exact same frames.

## Step-by-Step Procedure

1. Load `03-shot-plan.json` and `04-typography-system.css` / `04-kinetic-type.js`.
2. Scaffold `motion-studio/05-animatic.html` at exact locked viewport dimensions (`1920x1080` or target aspect, scaled responsively in preview mode and 1:1 locked when `?render=1`).
3. Implement every scene, match-cut bridge, beat-landing headline, stillness hold, and 2.5D camera move in clean monochrome.
4. Wire `window.__seek(frame, fps)`, `window.__meta` (`{ width, height, fps, totalFrames }`), seeded `mulberry32`, and `?render=1` chrome hiding.
5. Write `motion-studio/cues.json`.
6. Do a quick sanity check: capture 6–8 frames (or open in browser) to confirm `window.__seek(0)` through `window.__seek(totalFrames - 1)` produces zero console errors, zero clipped text, and smooth match-cut continuity.

## Standalone Bootstrap
If invoked without upstream files, accept the user's storyboard/scene list, create a minimal `03-shot-plan.json` inline, and build `05-animatic.html` directly with the deterministic camera rig and `window.__seek` contract.

## Gate Before Stage 6
- [ ] `motion-studio/05-animatic.html` scrubs cleanly to any arbitrary frame in any order (forward, backward, random access) with 100% deterministic output.
- [ ] Zero console errors; `document.fonts.ready` completes cleanly.
- [ ] Every match-cut and stillness hold reads effortlessly in pure B&W.
- [ ] `motion-studio/cues.json` is written and matches `03-shot-plan.json` → hand off to **`idiot-motion-graphic-physics-and-choreography`**.
