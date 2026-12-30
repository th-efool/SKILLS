---
name: idiot-motion-graphic-visual-qa-critic
description: "Stage 10 of the idiot-motion-graphic-* series. Capture scene-aware keyframes from the HTML motion piece via Playwright, tile them into 4x4 contact sheets via FFmpeg, visually inspect every frame against Stage 2 reference stills and a ruthless 20-point Motion Anti-AI-Slop & Compositor Rubric, and drive surgical repairs before final rendering."
---

# IdiotMotionGraphic: Stage 10 — Visual QA Critic & Anti-AI-Slop Audit

**Series Position:** `idiot-motion-graphic-sound-and-foley` → **[Stage 10: Visual QA Critic]** → `idiot-motion-graphic-deterministic-render`
**Inputs:** `motion-studio/08-film.html` (or `05-animatic.html`), `motion-studio/cues.json`, `motion-studio/02-style-bible.md`, `motion-studio/refs/*.png` *(optional — see Standalone Bootstrap)*
**Outputs:** `motion-studio/qa/contact-sheet-*.png`, `motion-studio/10-qa-report.md` (and verified repairs applied to `08-film.html`)

---

## Core Philosophy

LLMs writing animation code blind almost ALWAYS ship subtle crimes: clipped descenders, single-frame white flashes at scene boundaries, invisible WebGL canvases, off-palette drift, `wght` reflow twitches, dead blank stretches, or overcrowded frames. **Tiling 16 strategic frames into a single 4×4 contact sheet** lets you visually audit an entire film with ruthless precision in 1–2 `read_file` image inspections before spending minutes on a full 60fps render.

## Step 1: Select Strategic Probe Frames (Never Just Evenly Spaced!)

Pick **16 to 32 high-leverage frames** from `cues.json` + `03-shot-plan.json`:
1. **Frame `0`** (catches unloaded fonts, broken initial state, or blank black starts).
2. **Every scene entrance midpoint (`actionStartFrame + halfDuration`)** (catches awkward mid-mask clipping, bad stagger overlaps, or distorted FLIP text).
3. **Every beat landing frame (`beatFrame`) & stillness hold (`beatFrame + 20`)** (verifies final readable layout, margins, negative space, contrast).
4. **Every match-cut boundary (`transitionStart`, `transitionMid`, `transitionEnd`)** (catches 1-frame flickers, `.set()` skipped frames, or broken morphs).
5. **Final hero frame & `totalFrames - 1`** (catches premature fade-to-black tails or cut-off end cards).

## Step 2: Capture & Tile 4×4 Contact Sheets

Run a lightweight headless Playwright script (with `?render=1`, `document.fonts.ready` + double `rAF`, `--enable-unsafe-swiftshader`, `--font-render-hinting=none`) to save probed PNGs into `motion-studio/qa/frames/`, annotate each frame with its `frame# / timecode`, and tile via FFmpeg into 1920×1080 contact sheets:

```bash
ffmpeg -y -i "motion-studio/qa/frames/probe_%03d.png" \
  -vf "scale=480:270,drawtext=text='%{n}':x=12:y=10:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x4" \
  "motion-studio/qa/contact-sheet-%02d.png"
```

## Step 3: Visually Inspect Every Contact Sheet (`read_file`)

Call `read_file` on every `motion-studio/qa/contact-sheet-*.png` **alongside** `motion-studio/refs/keyframe-*.png` and audit ruthlessly against the **20-Point Motion Anti-AI-Slop & Compositor Rubric**:

### A. Visual Fidelity & Anti-Slop Aesthetics (Compared Against `refs/*.png`)
1. **Palette Discipline:** Does the film strictly obey the 60/30/10 pigment tokens from `02-style-bible.md` with zero stray Tailwind/neon defaults?
2. **Materiality Present:** Are the intended physical textures (paper tooth, ink bleed, 12fps boil, halation, Blue Noise grain) visibly tactile without looking dirty or noisy?
3. **Negative Space & Composition:** Does every thesis frame preserve generous intentional breathing room (35–50% negative space) and sharp grid alignment?
4. **Zero Slop Tropes:** No glowing purple blobs, no glassmorphism cards on generic mesh gradients, no centered PowerPoint bullet lists, no gratuitous floating dust orbs.
5. **Hero Contrast & Readability:** Is every word instantly legible at thumbnail size (`480×270` in the contact sheet)?

### B. Typography & Micro-Craft
6. **Zero Clipped Descenders / Overflows:** Check `g, j, p, q, y` inside `.mask-line` wrappers and right-edge wrapping at `1920×1080`.
7. **Font Loaded at Frame 0:** Confirm no system fallback (`Arial`/`Times`) on early frames.
8. **Zero Reflow Jitter:** Compare consecutive frames around weight/emphasis changes for horizontal twitching.
9. **Optical Alignment:** Centered triangular icons (`▶`), round glyphs (`O, C`), and hairline rules look optically balanced.
10. **Tabular Counters:** Any ticking numbers/timecodes hold steady horizontal column width.

### C. Motion Continuity & Pacing
11. **Zero Dead Frames:** No unintended blank/black screen lasting `> 15 frames` (`0.25s`), especially at start or tail.
12. **Clean Match-Cuts:** Transition midpoints show genuine continuity (morph/portal/grid-collapse) with zero 1-frame pop-in flashes.
13. **Hierarchy Clarity:** Never more than 1–2 focal actions competing simultaneously on the same frame.
14. **Visible Secondary Motion / Depth:** Parallax layers, child lag, or velocity stretch visibly read across transition frames.
15. **Earned Stillness Holds:** Thesis lines stay cleanly settled long enough to read.

### D. Browser Compositor & Technical Integrity
16. **Zero Black-Box Artifacts:** No dark rectangular quads around `backdrop-filter`, `box-shadow`, or scaled elements.
17. **Zero Clipped SVG Filters:** Displacement/lighting/chromatic offsets never cut off abruptly at element bounding boxes.
18. **WebGL Canvas Alive:** Every `<canvas>` renders crisp content (`preserveDrawingBuffer: true`, zero blank black rects).
19. **Zero Banding Hotspots:** Near-black gradients are clean or pre-dithered for `yuv420p` encoding.
20. **Zero Console / Runtime Errors:** Headless Playwright recorded `0` `pageerror` or failed asset loads.

## Step 4: Write `motion-studio/10-qa-report.md` & Execute Repair Loop

1. Log every finding with: `ID`, `Severity (Critical / High / Medium / Low)`, `Frame #`, `Rubric #`, `Observed Defect`, and `Exact Fix`.
2. **Repair Gate:** If ANY `Critical` or `High` issue exists (or any glaring drift from `refs/*.png`), patch `motion-studio/08-film.html` (and upstream CSS/JS), re-capture ONLY the affected timestamps + updated contact sheet, and re-verify visually via `read_file`.
3. Never declare PASS until all 20 checks pass or minor medium/low items are explicitly accepted.

## Standalone Bootstrap
If invoked on any existing HTML animation or rendered MP4, capture/extract 16 strategic frames into a 4×4 contact sheet (`ffmpeg -i input.mp4 -vf "fps=...,scale=480:270,tile=4x4"`), run the full 20-point audit via `read_file`, write `10-qa-report.md`, and optionally apply fixes.

## Gate Before Stage 11
- [ ] `motion-studio/qa/contact-sheet-*.png` inspected directly via `read_file`.
- [ ] Zero `Critical` or `High` defects remain in `motion-studio/10-qa-report.md`.
- [ ] Zero console errors and zero font/WebGL failures under headless Chromium → hand off to **`idiot-motion-graphic-deterministic-render`**.
