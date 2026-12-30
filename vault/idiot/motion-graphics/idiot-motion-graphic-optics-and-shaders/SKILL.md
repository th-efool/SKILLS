---
name: idiot-motion-graphic-optics-and-shaders
description: "Stage 8 of the idiot-motion-graphic-* series. Transform flat HTML/SVG/Canvas into cinema and tactile print materiality using SVG arithmetic 3D paper/foil relief, capillary ink bleed, 12fps line boil, velocity-coupled edge chromatic aberration, OGL/Three.js 35mm dark-bleed halation, Structure-Tensor Anisotropic Kuwahara, HalfFloat ping-pong ink FBOs, and Blue Noise grain."
---

# IdiotMotionGraphic: Stage 8 — Cinema Optics, SVG Alchemy & NPR Shaders

**Series Position:** `idiot-motion-graphic-generative-canvas-and-svg` → **[Stage 8: Optics & Shaders]** → `idiot-motion-graphic-sound-and-foley`
**Inputs:** `motion-studio/02-style-bible.md`, `motion-studio/refs/*.png`, working HTML film from Stages 5–7 *(optional — see Standalone Bootstrap)*
**Outputs:** `motion-studio/08-film.html` (complete visually finished master composition)

---

## Core Philosophy

Flat browser CSS looks like a webpage, not cinema. **Materiality and optics are what fool the human visual cortex into reading code as tactile film, letterpress print, or oil paint.** Apply ONLY the 2–3 optical layers specified by `02-style-bible.md` — restraint beats kitchen-sink effects every time.

## Track A: Declarative SVG Filter Alchemy (Zero-WebGL, Pure HTML)

**Mandatory Bounds Rule:** ALWAYS expand SVG `<filter>` bounds (`x="-20%" y="-20%" width="140%" height="140%"` or `filterUnits="userSpaceOnUse"`) so displacement, lighting, and RGB offsets never clip harshly at DOM edges.

### 1. 3D Foil & Tactile Paper Relief (`feDiffuseLighting` / `feSpecularLighting` + `arithmetic`)
```xml
<filter id="paper-relief" x="-20%" y="-20%" width="140%" height="140%">
  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="tooth" />
  <feDiffuseLighting in="tooth" surfaceScale="2.2" diffuseConstant="1.05" lighting-color="#fff9ef" result="lit">
    <feDistantLight azimuth="45" elevation="58" />
  </feDiffuseLighting>
  <feComposite in="lit" in2="SourceAlpha" operator="in" result="clipped" />
  <feComposite in="SourceGraphic" in2="clipped" operator="arithmetic" k1="1" k2="0.14" k3="0.14" k4="0" />
</filter>
```

### 2. Capillary Ink Bleed & 12fps Stepped "Line Boil"
- **Ink Bleed:** `feMorphology operator="dilate" radius="1.1"` → `feDisplacementMap` → subpixel `feGaussianBlur stdDeviation="0.8"` merged underneath crisp `SourceGraphic`.
- **12fps Boil on a 60fps Camera:** Inside `window.__seek(frame, fps)`, update `seed` ONLY every `5` frames (`Math.floor(frame / 5)`) — giving organic hand-inked life while camera motion glides at 60fps.
- **50%-Gray Neutral Pinning:** When using custom displacement maps over focal typography, keep focal zones at exact 50% gray (`#808080`) so hero text stays legible while margins deform into paper fibers.

### 3. Non-Clipping Directional Emboss (`feConvolveMatrix`)
Negative-weight kernels clip to black and corrupt alpha unless `bias="0.5"` and `preserveAlpha="true"` are set:
```xml
<feConvolveMatrix order="3" kernelMatrix="-2 -1 0  -1 1 1  0 1 2" bias="0.5" preserveAlpha="true" />
```

### 4. Velocity-Coupled Edge-Only Chromatic Aberration & Directional Blur
- Drive `<feOffset dx="${vel * 0.06}">` (red/blue channel split via `<feColorMatrix>` + `<feBlend mode="screen">`) and `<feGaussianBlur stdDeviation="${Math.min(Math.abs(velX) * 0.08, 6)} 0">` directly from `window.__motionMetrics`.
- **Vignette Masking Rule:** Mask subtle persistent lens RGB fringing to frame **edges only** via radial mask/vignette so the center focal plane stays tack-sharp.

---

## Track B: WebGL / OGL / Three.js NPR Shaders (When Visual World Demands GPU Optics)

Always initialize WebGL contexts with `{ preserveDrawingBuffer: true, antialias: true, alpha: true }` so headless Chromium captures never return blank black frames!

### 1. True 35mm Red-Emulsion Dark-Bleed Halation
Never fake halation with generic white bloom. Real film halation bounces off the backing into the red emulsion (`vec3(1.0, 0.25, 0.1)`, ~25% green for warm CineStill orange-red) and bleeds most visibly into **darker** adjacent pixels via `(1.0 - luma)`:
- Gate highlights with `smoothstep(0.72, 0.98, dot(col, vec3(0.299, 0.587, 0.114)))`.
- Blur across 4–5 **Dual-Kawase** downsample (`/8.0`) + tent upsample (`/12.0`) mips.
- Composite via `Screen` blend (`1.0 - (1.0 - col) * (1.0 - halation)`).

### 2. Structure-Tensor Anisotropic Kuwahara + Laplacian Contours
- Replace boxy 4-quadrant Kuwahara with **8 overlapping elliptical sectors** aligned to the smoothed Sobel Structure Tensor orientation `phi = 0.5 * atan(2.0 * Jxy, Jxx - Jyy)`.
- **Unblurred-Tensor Edge Gating (Critical Fix):** Anisotropy `A = (λ1 - λ2) / (λ1 + λ2)` spikes toward `1.0` even over faint flat noise. Multiply `A` by *unblurred* edge strength, add subtle micro-grain to flat surfaces so brush strokes have texture to grab, and composite a 4-neighbor Laplacian contour mask to preserve fine ink lines.

### 3. 1/4-Res `HalfFloatType` Ping-Pong Liquid Ink FBOs
- **Precision Trap:** Default `UnsignedByteType` render targets clamp to `[0, 1]` and band horribly in feedback loops. Use `THREE.HalfFloatType` / `FloatType` (or OGL equivalent) at `1/4–1/8` viewport resolution, ping-ponging `FBO_A`/`FBO_B` with `~0.98` decay + curl-noise advection.
- **Kubelka-Munk Glazing:** When blending translucent watercolor pigments (blue + yellow → green, not muddy RGB grey), evaluate Kubelka-Munk `(K, S)` absorption/scattering with `precision highp float` (preventing `sinh`/`cosh` overflow on WebGL1/mobile GPUs).

### 4. Blue Noise & Ordered Bayer Dithering (Ban Trig-PRNG Banding)
- **NEVER use `fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453)`** for film grain — it suffers diagonal symmetry and precision banding.
- Use a tiled `64×64` or `128×128` **void-and-cluster Blue Noise** texture (`gl_FragCoord.xy / 128.0`) or **Interleaved Gradient Noise** (`fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))`) stepped at 12–24fps.
- For retro risograph/editorial 1-bit shading, normalize a `4×4` or `8×8` Bayer matrix to `[0, 1]` before quantizing luminance.

---

## Mandatory Chromium & Safari Compositor Safety Audit

Before locking `08-film.html`, audit every single CSS/SVG rule for GPU bugs:
1. **No Black Boxes on Hover/Scale:** NEVER pair permanent `will-change: transform` or `translate3d(0,0,0)` with `backdrop-filter: blur()` over `<video>` or `clip-path` layers (causes Chromium/Safari rectangular black compositing quads).
2. **Bound Blend Modes:** Wrap every `mix-blend-mode` stack inside `isolation: isolate` so Chromium doesn't trigger recursive offscreen backdrop snapshots.
3. **Avoid Subpixel AA Collapse:** Do not slap `will-change: transform` permanently on static body copy (disables LCD subpixel AA and snaps fractional positions).

## Step-by-Step Procedure

1. Read `motion-studio/02-style-bible.md` and visually inspect `motion-studio/refs/*.png` via `read_file` to lock exact tonal/grain/halation/ink targets.
2. Promote the Stage 5–7 working HTML into `motion-studio/08-film.html` with full palette tokens from `02-style-bible.md`.
3. Layer the targeted SVG filter pipeline and/or OGL WebGL post-processing pass, coupled to `window.__motionMetrics` and stepped organic cadence.
4. Run the Compositor Safety Audit above and verify `window.__seek(frame)` remains deterministic with zero WebGL warnings or clipped filters.

## Standalone Bootstrap
If invoked on any existing web animation or HTML motion piece that looks "flat/CSS-y," add an appropriate 2-layer optical finish (e.g., 12fps Blue-Noise/SVG paper relief + velocity-coupled motion blur or subtle edge halation) while enforcing compositor safety.

## Gate Before Stage 9
- [ ] `motion-studio/08-film.html` visually matches the color ratios, contrast, and physical materiality of `motion-studio/refs/*.png`.
- [ ] Zero `fract(sin(dot(...)))` banding noise, zero clipped SVG filter edges, zero `backdrop-filter` black-box traps, and `preserveDrawingBuffer: true` set on any WebGL canvas.
- [ ] Hand off to **`idiot-motion-graphic-sound-and-foley`** (or straight to **`idiot-motion-graphic-visual-qa-critic`** for silent loops).
