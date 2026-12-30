---
name: idiot-xr-ui
description: "Stage 3 of the idiot-xr-* series. Design and build crisp, glare-free volumetric UI systems for VR, MR, and AR: dmm angular token math, Glassmorphism 2.0 vs Industrial Matte Slate vs Diegetic materials, MSDF/compositor zero-shimmer typography, bottom grab bars, outbound Ornaments/Orbiters, true Z-axis elevation, flat vs cylindrical panel curvature, 8-slice radial wheels, and 3D CAD leader lines."
---

# IdiotXR: Stage 3 — Volumetric UI, `dmm` Tokens & Spatial Chrome

**Series Position:** `idiot-xr-interaction` → **[Stage 3: Volumetric UI]** → `idiot-xr-director` *(Gate 4 Anti-Slop Audit)*
**Inputs:** `xr-studio/PIPELINE.md`, `xr-studio/01-spatial-ux-architecture.md`, `xr-studio/02-interaction-spec.json`, `xr-studio/refs/*.png`
**Outputs:** `xr-studio/03-ui-tokens-and-components.md` + production shaders, UI components & tokens

---

## Core Philosophy

Flat web CSS dropped into a 3D headset fails immediately: `1px` borders shimmer across `24 PPD` lenses, pure `#FFFFFF` panels cause blinding pancake glare, corner-pinned text blurs in peripheral foveation, and rigid opaque boxes obliterate mixed-reality presence. **Great XR UI feels like physical frosted optical glass, precision anodized aluminum, or authentic diegetic hardware.**

---

## 1. The `dmm` Spatial Token Engine (Distance-Independent Math)

Never hardcode arbitrary pixel or meter guesses. Size every spatial UI component in **Distance-Independent Millimeters (`dmm`)**—where `1 dmm = 1 mm at 1.0 m` (`~0.0573°` visual arc):

$$\text{World Size (meters)} = \frac{\text{Token (dmm)} \times \text{Viewing Distance } d\text{ (meters)}}{1000}$$

### Mandatory Spatial Token Scale

| Token Name | Universal `dmm` | Visual Arc | `d = 0.45m` (Near Poke) | `d = 1.35m` (Mid Panel) | `d = 3.5m` (Far / Arena) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--xr-hit-min` | **`60 dmm`** *(floor `48`)* | `3.44°` | `27.0 mm` | `81.0 mm` | `210.0 mm` |
| `--xr-hit-gap` | **`16 dmm`** *(floor `12`)* | `0.92°` | `7.2 mm` | `21.6 mm` | `56.0 mm` |
| `--xr-text-floor` | **`13 dmm`** *(NEVER `<12`)* | `0.75°` | `5.9 mm` | `17.6 mm` | `45.5 mm` |
| `--xr-text-body` | **`18 dmm`** | `1.03°` | `8.1 mm` | `24.3 mm` | `63.0 mm` |
| `--xr-text-title` | **`32 dmm`** | `1.83°` | `14.4 mm` | `43.2 mm` | `112.0 mm` |
| `--xr-radius-panel` | **`32 dmm`** | — | `14.4 mm` | `43.2 mm` | `112.0 mm` |
| `--xr-rim-width` | **`1.4 dmm`** | `0.08°` | `0.63 mm` | `1.89 mm` | `4.9 mm` |

- **Concentric Corner Radius Rule:** `innerRadius = max(8 dmm, outerRadius - padding)`. Never put sharp `4px` rectangles inside `32 dmm` rounded glass shells.
- **Two Scaling Modes (Keep Strictly Separate):**
  1. *Dynamic Angular Scale (Panels/HUDs/Labels):* Multiply world transform by `d / d_ref` as user pushes windows from `1.0m` to `3.5m` so text never shrinks below `13 dmm`.
  2. *Fixed `1:1` Physical Scale (CAD/Medical/Tabletop):* Lock geometry at real-world meters; apply clamped angular scale **only** to floating callout pins (`clamp(scale, 0.7, 2.2)`).

---

## 2. Track-Switched Optical Material Systems

Select the material recipe strictly from `PIPELINE.md` Track:

### Material A: Glassmorphism 2.0 *(Track B Productivity & Track C Consumer MR)*
- **Base Surface:** Translucent dark charcoal glass — `rgba(24, 27, 34, 0.74)` (dark adaptive baseline) with multi-pass backdrop blur (`blurRadius >= 24px` equivalent) so bright sunlit walls AND dark rooms preserve `>= 7:1` foreground text contrast. **Ban pure `#FFFFFF` full-bleed panels.**
- **Chamfered Specular Rim (`1.4 dmm`):** Directional linear border gradient (`rgba(255,255,255,0.40)` top-left $\rightarrow$ `rgba(255,255,255,0.06)` bottom-right) creating physical `4–6mm` plate thickness.
- **Gaze/Cursor Spotlight Sheen:** Dynamic radial glow (`radius: 80 dmm`, `rgba(255,255,255,0.11)`) tracking the eye-gaze or filtered ray hit point in `<10ms`—no clunky solid hover boxes!

### Material B: Color-Neutral Matte Precision Slate *(Track A Industrial / CAD / Medical)*
- **Base Surface:** Neutral slate `rgba(18, 21, 26, 0.90)` (`L* 12–16`), **zero neon glow or additive bloom** so FEA stress maps, surface zebra reflections, and anatomical tissue tones stay 100% color-accurate.
- **3D Leader Lines & Callout Pins:** Crisp `1.6 dmm` antialiased polyline from exact 3D vertex $\rightarrow$ `6 dmm` dot $\rightarrow$ Y-billboarded matte pill (`Ø 24.05 mm`). Automatically cluster overlapping far pins into numbered badges (`+6`).
- **Fresnel X-Ray Ghosting:** When inspecting hidden sub-assemblies, fade occluding housings to `12%` fresnel rim opacity (`pow(1.0 - abs(dot(N, V)), 2.8)`) instead of hiding layers blindly.

### Material C: Physicalized Diegetic Hardware *(Track D Games)*
- Physical beveled watch bezels, curved OLED wrist strips (`emissive * 1.15` max—no blown-out bloom), matte paper/parchment/cardstock textures for tabletop cards (*Demeo*), and world-anchored distant scoreboards (`>3.5m`) with high-contrast iconography.

---

## 3. Zero-Shimmer Typography & Rendering Pipeline

1. **MSDF / SDF Mandatory:** All 3D-space text MUST use **Multi-channel Signed Distance Field (MSDF)** shaders (`@pmndrs/uikit`, Unity `TextMeshPro SDF`, Godot `msdf` font import) OR render directly onto native **OS Compositor Quad/Cylinder Layers** (`OVROverlay`, `OpenXR CompositionLayer`, `RealityKit` native text) bypassing blurry scene post-processing.
2. **Weight & Tracking Rules:**
   - Default body weight **`500` (Medium)** or **`600` (SemiBold)**—ban `100–300` thin weights that break apart on `24 PPD` subpixel grids.
   - Add **`+0.015em` to `+0.025em`** letter-spacing and **`1.4x`** line height.
   - Use **off-white `#F2F4F8` (`94%` luminance)** rather than clipped `#FFFFFF` to curb micro-OLED/pancake halation.
3. **If Using Render-Target Canvases (e.g., Godot `Viewport2Din3D` / Unity World Canvas):** Mandate `4x` MSAA + `Anisotropic Filtering` + `Mipmaps` + `2x` pixel density (`>= 1024px` per `1m` panel width).

---

## 4. Spatial Chrome, Elevation & Specialized Patterns

### A. Window Grab Bar & Outbound Ornaments / Orbiters
- **Bottom Window Bar:** Center a sleek pill grab handle (`140 dmm × 10 dmm`) **`22 dmm` below** the bottom edge of movable panels—never at the top! Pair with a small `Close` dot (`36 dmm` target) on the left that expands smoothly on gaze.
- **Corner Resize Brackets:** Invisible at rest; fade in curved L-brackets only when pointer/gaze enters a `48 dmm` corner zone.
- **Ornaments / Orbiters (`+24mm` Z-Elevation):** Float primary toolbars and left tab rails **`20–24 dmm` outside** the main panel edge and **`+24mm` closer along +Z**, with a subtle contact shadow cast onto the parent glass. Left tab rails stay compact icons (`64 dmm` wide) and expand to icon+label smoothly after `150ms` sustained hover/gaze.
- **True Z-Axis Modal Pushback:** Opening a modal pushes the parent window **`-40mm` back in Z** and dims it to `75%`, placing the modal card at **`+30mm` forward Z**.

### B. Flat vs. Cylindrical Curvature Rule
- Panel horizontal FOV $< 35^\circ$ (standard windows, CAD trees, modals): **Strictly FLAT** (no barrel-distorted grid lines).
- Panel horizontal FOV $> 45^\circ$ (ultrawide virtual desktops, 3-column command dashboards): **Cylindrical Wrap** with radius **$R = \text{viewingDistance } d$** (`1.2m–1.8m`) so left/right edges sit equidistant from the cornea!

### C. Radial Pie Wheels, Prism Palettes & Media Chrome
- **8-Slice Radial Action Menu (*VRChat*):** Inner deadzone radius `25 dmm`, outer ring `110 dmm`; active slice lifts `+8mm` in Z + brightens. Supports nested sub-rings on stick/flick release.
- **3D Off-Hand Prism (*Tilt Brush*):** 3- or 4-sided extruded prism (`90mm` wide) docked to non-dominant hand; thumbstick swipe spins `90°/120°` with damped spring inertia + detent click.
- **Gaze-Gated Cinema Transport (`1.2s`):** Media scrubbers fade smoothly to `0%` opacity `1.2s` after gaze leaves the lower control zone—ignoring lazy lap hand movements unless eyes also target the bar.

---

## Gate Before Final Delivery (`idiot-xr-director` Gate 4)

Write `xr-studio/03-ui-tokens-and-components.md` + UI implementation and verify:
- [ ] Every UI size derives cleanly from `dmm` tokens at its assigned Z-Shell distance (`>= 48 dmm` targets, `>= 12 dmm` text floor).
- [ ] Glassmorphism 2.0 or Matte Precision Slate applied consistently with zero `#FFFFFF` glare bombs or `#00FFFF` neon slop.
- [ ] Text uses MSDF/SDF or native compositor layers (`weight >= 500`, off-white `#F2F4F8`).
- [ ] Chrome lives in bottom grab bars and Z-elevated outbound Ornaments/Orbiters; panels `>45°` FOV use cylindrical wrap $R=d$.
- [ ] Hand back to **`idiot-xr-director`** for the **20-Point XR Anti-Slop Audit** across bright and dark passthrough/VR views!
