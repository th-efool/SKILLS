---
name: idiot-motion-graphic-kinetic-typography
description: "Stage 4 of the idiot-motion-graphic-* series. Architect zero-reflow kinetic typography systems using OpenType GRAD/uniwidth variable fonts, Dia Studio / Studio Dumbar coupled parametric grids, subtractive baseline masks, optical 1-3% overshoot alignment, and Worker-offloaded WebGL MSDF text (troika-three-text / median+fwidth)."
---

# IdiotMotionGraphic: Stage 4 — Kinetic Typography & Parametric Grids

**Series Position:** `idiot-motion-graphic-storyboard-and-beats` → **[Stage 4: Kinetic Typography]** → `idiot-motion-graphic-animatic-and-camera`
**Inputs:** `motion-studio/02-style-bible.md`, `motion-studio/03-shot-plan.json` *(optional — see Standalone Bootstrap)*
**Outputs:** `motion-studio/04-typography-system.css` + `motion-studio/04-kinetic-type.js`

---

## Core Philosophy

Amateur web motion treats sentences as rigid bricks fading in (`opacity: 0 → 1`). **World-class studios (Dia Studio, Studio Dumbar, Coldtype, Space Type Generator) treat every glyph, counter-space, and grid track as an independent kinetic actor** — without ever letting DOM reflow jitter or blurry raster scaling destroy legibility.

## Non-Negotiable Typography Engineering Rules

1. **Zero-Reflow Weight Motion (`GRAD` / Uniwidth / Duplexing):**
   - **Never animate standard `wght` on live inline text** where horizontal shift isn't explicitly desired: `wght` expands glyph advance widths and mutates GPOS kerning tables non-linearly, making adjacent words twitch.
   - Instead use:
     - **OpenType `GRAD` (Grade) axis** (e.g., *Roboto Flex*, *Amstelvar*): thickens strokes internally while advance widths remain **100% invariant**.
     - **Uniwidth / Duplexed typefaces** (*Recursive*, *PT Root UI*, *Golos UI*, *JetBrains Mono*): every weight shares identical character widths.
     - **Invisible Ghost Geometry Lock** (for typing/dynamic reveals): render an `opacity: 0; pointer-events: none` full-text sibling underneath so parent containers never bounce mid-reveal.
2. **Avoid the `text-rendering: geometricPrecision` Trap:**
   - Setting `text-rendering: geometricPrecision` disables subpixel AA in Blink/WebKit and causes harsh 1px pixel-grid snapping during motion.
   - Always use:
     ```css
     .glyph-actor {
       display: inline-block;
       contain: layout paint;
       will-change: transform, font-variation-settings;
       transform: translateZ(0);
     }
     ```
   - Match **identical axis tag sets in identical order** across every `@keyframes` stop (e.g., `'wght' 400, 'GRAD' 0` → `'wght' 400, 'GRAD' 120`).
3. **Optical Overshoot & Kerning Compensation:**
   - Round and pointed glyphs (`O`, `C`, `S`, `A`, `V`, `0`) must overshoot cap-height/baseline hairline guides by **1–3%** (`transform: translateY(-0.015em)` where aligned to strict rules) so they look optically level.
   - Use **Metrics kerning** (`font-kerning: normal`) for body copy, expand tracking on ALL-CAPS micro-labels (`letter-spacing: 0.12em–0.22em`), and enforce `font-variant-numeric: tabular-nums` on every ticking counter, timecode, or stat so digits never jitter sideways.
   - When rapidly scaling display type or pushing along Z-depth, apply subtle **scale-coupled tracking compensation** (tightening tracking slightly as display scale grows huge).
4. **Subtractive Reveals Only (Zero Bare Opacity Fades):**
   - Wrap lines/words in `.mask-line { overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em; }` (protecting descenders like `g`, `p`, `y` from clipping!) and slide children from `translateY(112%)` → `0`, or reveal via compositor-only `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)`.
5. **Coupled Parametric Grids (The Dia / Dumbar Technique):**
   - Drive CSS Grid `grid-template-columns` or Flexbox `flex-grow` smoothly in `render(t)` so expanding one cell physically compresses its neighbors, and map each cell's live normalized width directly to `'wdth'` and `'GRAD'` on the typography inside it.
6. **WebGL MSDF Kinetic Type (When Deforming / Twisting / Waving Text):**
   - Never apply heavy 3D perspective warps or liquid sine waves to DOM `<h1>` text (it rasterizes blurry).
   - Use **Worker-offloaded `troika-three-text`** (builds SDF atlases off the main thread; inject vertex kinetics via `onBeforeCompile` + `customProgramCacheKey`) OR decode pre-baked RGB MSDF textures with scale-invariant `fwidth()` anti-aliasing:
     ```glsl
     float median(float r, float g, float b) {
       return max(min(r, g), min(max(r, g), b));
     }
     vec3 msdf = texture2D(uMap, vUv).rgb;
     float sigDist = median(msdf.r, msdf.g, msdf.b) - 0.5;
     float w = fwidth(sigDist);
     float alpha = smoothstep(-w, w, sigDist);
     ```
7. **Font-Loading Determinism (Mandatory for Headless Capture):**
   - Chromium will NOT fetch `@font-face` WOFF2 files until a visible DOM node references them.
   - Either **inline critical WOFF2 as Base64 data URIs** in `04-typography-system.css` OR include a tiny visible preload node (opacity `0.001`) using every weight/axis, then gate frame 0 on `await document.fonts.ready` + double `requestAnimationFrame`.

## Step-by-Step Procedure

1. Select 1 monumental display face + 1 technical mono/grotesque face matching `02-style-bible.md` (verify Google Fonts or local WOFF2 availability and variable axes).
2. Write `motion-studio/04-typography-system.css` defining:
   - Font imports / `@font-face` rules + fluid scale tokens (`--type-monument`, `--type-headline`, `--type-micro`, `--type-counter`).
   - `.mask-line` descender-safe overflow wrappers, `.clip-reveal`, `.tabular-counter`, and `.parametric-grid` coupled tracks.
3. Write `motion-studio/04-kinetic-type.js` providing deterministic, seekable helpers:
   - `splitToActors(el, mode = 'chars' | 'words' | 'lines')` (preserving spaces & ARIA accessibility via `aria-label` on parent and `aria-hidden="true"` on split spans).
   - `evalWaveAxes(t, charIndex, config)` returning deterministic `'GRAD'`, `'wdth'`, `'slnt'` strings.
   - `evalCoupledGrid(t, weightsArray)` returning normalized `fr` column strings that always sum to the exact container width.

## Standalone Bootstrap
If run independently on an existing HTML page or web component, audit the existing typography for `wght` reflow jitter, clipped descenders, missing `tabular-nums`, or bare opacity fades, and refactor directly using the rules above.

## Gate Before Stage 5
- [ ] Zero horizontal layout jitter when weight/emphasis animates (`GRAD` or uniwidth verified).
- [ ] Descenders (`g, j, p, q, y`) never clip inside `.mask-line` wrappers.
- [ ] All counters/timecodes enforce `font-variant-numeric: tabular-nums`.
- [ ] Font preload guarantees zero FOUT/fallback-font frames at frame 0 → hand off to **`idiot-motion-graphic-animatic-and-camera`**.
