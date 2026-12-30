---
name: idiot-motion-graphic-generative-canvas-and-svg
description: "Stage 7 of the idiot-motion-graphic-* series. Craft bespoke, non-stock generative art and seamless SVG path morphs in pure HTML/Canvas/SVG using divergence-free 2D curl noise, OpenSimplex2S 4D-torus seamless loops, calligraphic pressure ribbons (perfect-freehand), deterministic Rough.js sketches, Marching-Squares metaballs, Verlet physics, and flubber shape-to-type morphs."
---

# IdiotMotionGraphic: Stage 7 — Generative Canvas 2D & Procedural SVG Craft

**Series Position:** `idiot-motion-graphic-physics-and-choreography` → **[Stage 7: Generative Canvas & SVG]** → `idiot-motion-graphic-optics-and-shaders`
**Inputs:** `motion-studio/02-style-bible.md`, `motion-studio/03-shot-plan.json`, `motion-studio/06-physics-choreography.js` *(optional — see Standalone Bootstrap)*
**Outputs:** `motion-studio/07-generative-layers.js` (integrated into the working HTML film)

---

## Core Philosophy

Stock SVG icons and generic floating CSS circles scream "template." **Bespoke procedural Canvas 2D and SVG geometry** — curl-noise ink ribbons, calligraphic strokes with pressure taper, hand-inked Rough.js diagrams, Verlet strings, and mathematical path morphs — makes a pure-HTML motion piece look like it was crafted by an elite creative coding studio (*Matt DesLauriers, Tyler Hobbs, Zach Lieberman, Buck*).

## High-Craft Generative Recipes (All Deterministic & Seekable)

Choose ONLY the 1–2 generative systems that serve the film's **visual metaphor** from Stage 3 (never throw random generative effects on top of unrelated content):

### 1. Divergence-Free 2D Curl Noise (Incompressible Organic Flow)
Raw noise gradients create ugly particle sinks/clumping. Computing the 90°-rotated finite difference `(∂F/∂y, -∂F/dx)` enforces zero divergence (`∇·v = 0`) for silk-like swirling motion without solving Navier-Stokes:
```js
export function curl2D(x, y, z, noise3D, eps = 1e-4) {
  const dFdy = (noise3D(x, y + eps, z) - noise3D(x, y - eps, z)) / (2 * eps);
  const dFdx = (noise3D(x + eps, y, z) - noise3D(x - eps, y, z)) / (2 * eps);
  return { vx: dFdy, vy: -dFdx };
}
```

### 2. Seamless Infinite Loops: OpenSimplex2S on a 4D Torus + Subframe Averaging
- **Avoid 4D Perlin Noise:** It exhibits visible 45° and 90° axial grid alignment artifacts. Use **OpenSimplex2S** (isotropic lattice).
- **4D Torus Mapping:** For any seamless loop with phase `p = (frame % loopFrames) / loopFrames`:
  ```js
  const theta = p * Math.PI * 2;
  const val = openSimplex4D(x * scale, y * scale, R * Math.cos(theta), R * Math.sin(theta));
  ```
- **Bees & Bombs Subframe Shutter Blur:** For high-art geometric/canvas loops, render `4–6` sub-timestamps across `[frame - 0.5, frame]` with `globalAlpha = 1 / subframes` (or pixel average) to produce authentic physical shutter motion blur!

### 3. Calligraphic Pressure Ribbons (Instead of Uniform `ctx.lineWidth`)
Uniform strokes look digital and dead. Extrude centerlines along left/right perpendicular normals (`(-ny, nx)`), modulating half-width by velocity, sine taper, or `perfect-freehand`, and fill the closed ribbon polygon (`beginPath()` / `TRIANGLE_STRIP`). For watercolor/ink pooling, layer low-alpha passes with `globalCompositeOperation = 'multiply'`.

### 4. Deterministic Hand-Drawn Diagrams (`Rough.js` v4)
- Pass a **deterministic `seed`** derived from `Math.floor(frame / 5)` (12fps boil) or locked per-object (`seed: 101 + objIndex`) so hand-drawn bowing and hachure fills never flicker wildly at 60fps.
- When animating a Rough.js line drawing itself onto screen, compute total path length and clip/draw via `stroke-dashoffset` rather than regenerating random jitter on every tick.

### 5. Vector Metaballs via Smooth-Minimum (`smin`) + Marching Squares
Render liquid merging circles/blobs at 60fps in Canvas 2D **without** slow per-pixel `ImageData` loops:
- Evaluate polynomial `smin(a, b, k)` circle SDFs on a coarse grid (`RES = 8px`), find edge zero-crossings via linear interpolation `t = -n1 / (n2 - n1)`, and draw smooth Bezier/Catmull-Rom contours.

### 6. Organic Physics & Pattern Systems
- **Verlet Integration:** Lightweight chains, hanging tags, swaying threads, and soft elastic borders (`xNew = x + (x - xOld) * damping + ax * dt * dt`, 4–6 constraint relaxation iterations per step — stepped deterministically from frame 0 or pre-baked into an array for random-access `__seek()`).
- **Gray-Scott Reaction-Diffusion + Weighted Voronoi Stippling:** 9-point isotropic Laplacian (`0.2` orthogonal, `0.05` diagonal) coupled to `80×80` Lloyd relaxation for living halftone/ink stipple maps.
- **Recursive Gaussian Midpoint Polygon Stacking (Tyler Hobbs):** Subdivide polygon edges recursively with seeded Gaussian normal offsets and stack `25–50` low-alpha translucent passes to paint authentic watercolor/gouache washes in pure Canvas 2D.

### 7. True Shape-to-Shape & Shape-to-Type Morphing (`flubber`)
- For Stage 3 `path-morph` match-cuts (e.g., an index card morphing into a sine wave or a glyph), use **`flubber.interpolate(pathA, pathB, { maxSegmentLength: 2 })`** (or matched-vertex `clip-path: polygon()` interpolation where vertex counts are equalized).
- **Rule:** Never abruptly cross-fade two SVG icons when you can smoothly morph their contours across 18–24 frames on the beat.

## Determinism Mandate for Stateful Simulations
Any stateful generative system (particles, Verlet cloth, reaction-diffusion) MUST remain 100% compatible with random-access `window.__seek(frame)`:
- **Option A (Preferred):** Pure closed-form function of `frame` (4D torus noise, parametric curves, `flubber(t)`).
- **Option B (Stateful Sim):** Pre-simulate `totalFrames` steps deterministically on init (or cache checkpoints every 30 frames) using `mulberry32(seed)` so seeking to frame `420` returns the exact same geometry whether approached from frame `0` or frame `900`.

## Step-by-Step Procedure

1. Identify which scenes in `03-shot-plan.json` call for procedural geometry, hand-drawn diagrams, ink ribbons, or path morphs.
2. Author `motion-studio/07-generative-layers.js` with crisp HiDPI canvas scaling (`dpr = Math.min(window.devicePixelRatio || 1, 2)` in preview, locked `1` at `1920x1080` when `?render=1`) and pure/pre-baked deterministic state.
3. Wire `renderGenerative(t, frame, motionMetrics)` into `window.__renderFrame`.
4. Verify zero `Math.random()` calls and zero non-deterministic frame drift.

## Standalone Bootstrap
If invoked standalone to build a generative Canvas/SVG centerpiece or hero loop, pick 1 primary algorithmic system above, enforce `mulberry32` determinism + 4D-torus looping, and expose `window.__seek(frame)`.

## Gate Before Stage 8
- [ ] Every generative layer serves the narrative metaphor (zero gratuitous floating-particle clutter).
- [ ] All Canvas/SVG simulations are 100% deterministic under arbitrary `window.__seek(frame)` calls.
- [ ] Every `path-morph` match-cut interpolates smoothly without snapping or vertex twisting → hand off to **`idiot-motion-graphic-optics-and-shaders`**.
