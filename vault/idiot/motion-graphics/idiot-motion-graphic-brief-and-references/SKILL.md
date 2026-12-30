---
name: idiot-motion-graphic-brief-and-references
description: "Stage 1 of the idiot-motion-graphic-* series. Interrogate the motion graphics use case, curate real artistic references from Pinterest, Art of the Title, Motionographer, Behance, Codrops, and top studios (Buck, Dia Studio, Ordinary Folk, Studio Dumbar), or remix user references into 3 wildly original artistic territories with explicit anti-references."
---

# IdiotMotionGraphic: Stage 1 — Brief & Artistic Reference Curation

**Series Position:** `idiot-motion-graphic-director` → **[Stage 1: Brief & References]** → `idiot-motion-graphic-art-direction`
**Outputs:** `motion-studio/01-brief-and-references.md`
**Standalone Use:** Run anytime you need a razor-sharp creative brief, curated design/motion references, and non-generic artistic territories before designing or coding.

---

## Core Philosophy

Generic prompts produce generic SaaS slop because they start in an aesthetic vacuum. Even when a user provides references, **never copy them literally**—extract their *structural grammar* (rhythm, contrast ratio, materiality, camera distance, negative space) and fuse them with an unexpected art-historical or tactile reference so the result feels unmistakable and gallery-worthy.

## Step 1: Interrogate & Lock the Use Case

Extract or clarify the essentials (ask at most 3–4 crisp questions if critical info is missing; otherwise infer sensible studio defaults and state them clearly):
1. **Core Thesis (1 sentence):** What single emotional or intellectual shift must the viewer feel by the final frame?
2. **Format & Delivery:** Aspect ratio (`16:9` 1920×1080, `9:16` 1080×1920, `1:1`, or live web canvas), target duration (`10s–60s`), frame rate (`60fps` master with optional `12fps/8fps` mixed cadence), and audio mode (voiceover + foley, music + foley, or silent loop).
3. **Brand / Subject DNA:** Existing brand assets, product UI, or cultural motifs that must appear vs. elements open to complete reinvention.
4. **User References (if provided):** Inspect every link, screenshot, video, or mood word the user supplied. Diagnose *why* they like each one (e.g., *"the dry paper tactile weight, not the beige color"*).

## Step 2: Active Visual Mining (Pinterest + Elite Motion Archives)

Whether the user supplied references or supplied **nothing at all**, run targeted `search_web` queries (and `browser` subagent if visual browsing of Pinterest/Art of the Title boards is needed) across high-craft archives — **never settle for Dribbble/generic SaaS templates**:

- **Pinterest Editorial & Tactile Boards:** Search `site:pinterest.com` for physical print ephemera, Swiss posters, Japanese woodblock/ukiyo-e composition, risograph zines, editorial book layouts, architectural drafting, Kodalith film typography, brutalist signage, botanical herbariums, and industrial manuals.
- **Title Sequence & Studio Archives:** Search `artofthetitle.com`, `motionographer.com`, `stashmedia.tv`, `buck.co`, `dia.tv`, `ordinaryfolk.co`, `studiodumbar.com`, `manvsmachine.co.uk`, `oddfellows.tv`.
- **Creative Coding & Shader Archives:** Search `tympanus.net/codrops`, `awwwards.com` (Site of the Month/Year), `the-brandidentity.com`, `itsnicethat.com`.

Collect **8–12 concrete, named visual anchors** across 4 axes:
1. **Structural / Grid Anchor** (e.g., Josef Müller-Brockmann, Dia Studio parametric grids, Bauhaus posters)
2. **Materiality / Texture Anchor** (e.g., 16mm CineStill halation, two-plate Risograph, pressed cotton cardstock, Kodalith light-pass-through, chalk on slate)
3. **Motion / Cadence Anchor** (e.g., Ordinary Folk secondary weight, Spider-Verse mixed 2s/1s cadence, Saul Bass sharp cut-paper snaps, Japanese *Ma* stillness)
4. **Typography Anchor** (e.g., Studio Dumbar variable axis waves, Kyle Cooper hand-scratched credit titles, Space Type Generator sculptural ribbons)

## Step 3: Define Explicit Anti-References ("What We Refuse to Look Like")

Write a blunt **Kill List** tailored to this project (minimum 6 items). Examples:
- No glowing purple/blue mesh gradient blobs floating behind glassmorphic cards.
- No centered-everything SaaS feature bullet slides fading in at `0.5s ease-in-out`.
- No stock 3D glossy floating icons or sterile white/black flat vector corporate Memphis.
- No relentless motion without breathing room; no unmotivated particle dust.

## Step 4: Propose 3 Wildly Distinct Artistic Territories

Never pitch 3 tiny color swaps of the same idea. Pitch **3 radically different artistic worlds** that each solve the core thesis uniquely:
- **Territory A (e.g., Tactile Editorial / Analog Print-in-Motion)**
- **Territory B (e.g., Parametric Kinetic Typography / Swiss Brutalist Machine)**
- **Territory C (e.g., Atmospheric Cinema / Painterly Shader or Optical Light-Play)**

For each territory, specify:
1. **Unifying Visual Metaphor** (one physical idea that carries the whole film)
2. **Color Temperature & Material World** (preliminary, refined in Stage 2)
3. **Motion Temperament** (e.g., *heavy mechanical detent*, *fluid calligraphy*, *jittery 12fps sketchbook*)
4. **Why It Will Feel Unmistakably Handcrafted**

## Deliverable: `motion-studio/01-brief-and-references.md`

Write `motion-studio/01-brief-and-references.md` containing:
1. **Project Spec & Core Thesis**
2. **User Reference Teardown** *(or "Blank-Canvas Invention" note)*
3. **Curated Reference Vault** (8–12 real sourced anchors from Pinterest/archives with exact links/titles and the specific craft trait stolen from each)
4. **The Anti-Reference Kill List**
5. **3 Artistic Territories + Recommended Pick**

## Gate Before Stage 2
- [ ] Core thesis fits in 1 sharp sentence.
- [ ] At least 8 concrete, non-generic artistic references curated (not generic SaaS landing pages).
- [ ] Explicit Anti-Reference Kill List written.
- [ ] 1 territory chosen (by user if interactive, or strongest pick locked with justification if running autonomously) → hand off to **`idiot-motion-graphic-art-direction`**.
