---
name: idiot-motion-graphic-art-direction
description: "Stage 2 of the idiot-motion-graphic-* series. Devise an original, museum-grade color palette, physical material system, lighting grammar, and generate 4-6 god-tier AI reference keyframe stills (via image-generator) so downstream HTML/SVG/WebGL coding targets concrete visual truth instead of vague adjectives."
---

# IdiotMotionGraphic: Stage 2 — Art Direction & God-Tier Reference Generation

**Series Position:** `idiot-motion-graphic-brief-and-references` → **[Stage 2: Art Direction]** → `idiot-motion-graphic-storyboard-and-beats`
**Inputs:** `motion-studio/01-brief-and-references.md` *(optional — see Standalone Bootstrap)*
**Outputs:** `motion-studio/02-style-bible.md` + `motion-studio/refs/keyframe-01.png` ... `keyframe-06.png` (+ optional `palette-material-board.png`)

---

## Core Philosophy

LLMs coding HTML/CSS/SVG from text adjectives alone (*"cinematic, artistic, tactile"*) almost always drift toward safe digital defaults. **Generating high-craft reference stills first** locks down exact tonal hierarchy, negative space, grain size, optical halation, edge roughness, and framing before a single CSS rule is written. Every downstream stage (especially Stage 10 Visual QA) compares live rendered frames against `motion-studio/refs/*.png`.

## Step 1: Invent an Original Color & Luminance Architecture

Ban default Tailwind/SaaS hexes (`#6366f1`, `#0f172a`, `#8b5cf6` neon-on-navy). Engineer a **pigment-grounded 3-role palette** obeying a strict **60 / 30 / 10 luminance discipline**:
1. **Ground (60% — Surface / Void):** Warm newsprint (`#F4EFE6`), deep obsidian charcoal (`#0D0C10`), raw linen (`#EAE3D5`), Prussian night (`#0B1221`), or oxidized slate (`#16181D`). Never pure sterile `#FFFFFF` or flat `#0000FF`.
2. **Ink / Structure (30% — Mass & Type):** Carbon ink (`#141311`), bone ivory (`#F5F0E6`), warm graphite (`#2A2826`), or oxidized brass. Define exact hairline grid opacity (`rgba(..., 0.12)`).
3. **Signal Accent (10% — Earned Focal Energy):** One fiercely intentional accent (vermilion `#E33E2B`, ultramarine `#1B2FA8`, ochre amber `#E28718`, fluorescent riso coral `#FF4F5E`, or acid chartreuse `#C9F21D`). Reserve it for **< 10% of frame area** so it hits like a laser.
4. **Color-Space Contract:** Specify exact sRGB hexes AND note how highlights/shadows behave in Rec.709 (avoiding near-black 8-bit banding gradients).

## Step 2: Specify Physical Materiality & Optical Rules

Choose 1 primary physical medium and define its exact code-translatable parameters:
- **Analog Print / Risograph:** Uncoated cotton tooth, `mix-blend-mode: multiply` overprint, 2–3px plate misregistration, halftone dot frequency.
- **Hand-Inked Cel / Sketchbook:** Capillary ink edge spread (`feMorphology` + subpixel blur), 12fps line-boil amplitude (`scale: 1.8–2.6`), warm parchment shadow edge.
- **35mm Celluloid Cinema:** CineStill-style warm red-orange halation (`vec3(1.0, 0.25, 0.1)`), fine void-and-cluster Blue Noise grain, subtle edge-only vignette chromatic split (`±1.5px`).
- **Tactile Object / Industrial CAD:** `feDiffuseLighting` / `feSpecularLighting` directional micro-relief, `0.75px` hairline crosshairs, matte anodized reflection.
- **Painterly / Liquid Ink:** Anisotropic brush directionality, watercolor edge darkening (Kubelka-Munk pigment pooling), soft-focus background planes.

## Step 3: Generate 4–6 God-Tier Reference Keyframes (`image-generator`)

Invoke the **`image-generator`** subagent (in parallel or clean sequential calls) to generate **standalone, full-bleed 16:9 (or target aspect) keyframe stills** saved to `motion-studio/refs/`:
- `keyframe-01-opening-hook.png` — Opening mood & tension frame
- `keyframe-02-problem-metaphor.png` — Visual metaphor / density peak
- `keyframe-03-transformation.png` — The pivot / morph / kinetic focal moment
- `keyframe-04-product-or-hero.png` — Hero detail / typography-as-sculpture frame
- `keyframe-05-climax-resolve.png` — Final end-card / brand lockup with generous negative space
- *(Optional)* `material-swatch-board.png` — Close-up tactile macro study of paper/ink/grain/palette

### God-Tier Prompt Formula for `image-generator` (Mandatory Elements)
Every prompt you send to `image-generator` MUST include ALL 7 layers:
1. **Art-Historical / Studio Reference Lineage:** *"Graphic cinema still in the lineage of Saul Bass, Dia Studio, and Ordinary Folk..."*
2. **Exact Composition & Camera Geometry:** *"Asymmetric Swiss 12-column editorial layout, 45% intentional empty negative space on left, focal subject anchored on lower-right golden intersection, flat orthographic graphic camera with subtle 3-plane depth."*
3. **Exact Palette Ratios (by Hex / Pigment Name):** *"60% matte charcoal obsidian paper (`#0D0C10`), 30% warm archival bone ivory (`#F4EFE6`), 10% single vermilion ink accent (`#E33E2B`), zero stray hues."*
4. **Physical Medium & Micro-Texture:** *"Printed on heavy 300gsm cotton rag cardstock with subtle capillary ink feathering, microscopic 35mm fine film grain, delicate warm red-orange halation strictly on high-contrast white-to-black edges."*
5. **Typography Treatment (if present):** *"Monumental condensed editorial serif paired with tiny tracked monospace technical index labels (`01 // 20:00`), razor-sharp baseline alignment."*
6. **Lighting & Contrast Mood:** *"High-contrast gallery lighting, directional raking key light revealing paper tooth, crisp silhouettes, zero soft mud."*
7. **Strict Negative Ban:** *"No 3D glossy glassmorphism, no neon purple/cyan gradients, no floating glowing orbs, no AI stock-art clutter, no blurry pseudo-text artifacts, no generic corporate SaaS illustration."*

## Step 4: Visually Inspect & Critique Generated Stills

Read every generated PNG with `read_file`. If any still looks generic, cluttered, muddy, or off-palette, **regenerate it with tighter art-direction constraints** until every reference still looks like a frame from an AIGA / Cannes / Motionographer showcase.

## Deliverable: `motion-studio/02-style-bible.md`

Document:
1. **Palette Tokens** (CSS custom properties + 60/30/10 usage rules)
2. **Materiality & Optical Stack Spec** (exact SVG filter / GLSL shader intent for Stages 7–8)
3. **Typography Pairing Plan** (display face + mono/micro-label face, confirming `GRAD`/uniwidth or MSDF strategy for Stage 4)
4. **Composition & Framing Rules** (margins, grid columns, negative-space minimums)
5. **Reference Keyframe Gallery & Frame-by-Frame Extraction Notes** (what exact visual traits the code must reproduce from each `refs/keyframe-*.png`)

## Standalone Bootstrap
If invoked without `01-brief-and-references.md`, ask the user for the subject, mood, and aspect ratio (or infer from the active repo's brand), then execute Steps 1–4 directly.

## Gate Before Stage 3
- [ ] `motion-studio/02-style-bible.md` locks an original 3-role palette and concrete physical medium.
- [ ] At least 4 full-resolution reference keyframe PNGs exist in `motion-studio/refs/` and have been visually verified via `read_file` to be genuinely artistic and anti-slop.
- [ ] Hand off to **`idiot-motion-graphic-storyboard-and-beats`**.
