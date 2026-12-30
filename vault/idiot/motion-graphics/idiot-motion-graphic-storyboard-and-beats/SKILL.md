---
name: idiot-motion-graphic-storyboard-and-beats
description: "Stage 3 of the idiot-motion-graphic-* series. Transform a brief and style bible into a physical visual-metaphor storyboard, unbroken match-cut object continuity chain, and BPM/FPS-quantized JSON shot plan (03-shot-plan.json) with Japanese Ma stillness holds and beat-landing keyframes."
---

# IdiotMotionGraphic: Stage 3 — Storyboard, Visual Metaphors & Beat-Locked IR

**Series Position:** `idiot-motion-graphic-art-direction` → **[Stage 3: Storyboard & Beats]** → `idiot-motion-graphic-kinetic-typography`
**Inputs:** `motion-studio/01-brief-and-references.md`, `motion-studio/02-style-bible.md`, `motion-studio/refs/*.png` *(optional — see Standalone Bootstrap)*
**Outputs:** `motion-studio/03-storyboard.md` + `motion-studio/03-shot-plan.json`

---

## Core Philosophy

Amateur motion graphics are animated PowerPoint slides: Scene 1 fades to black, Scene 2 fades in with a new icon and bullet list. **GOAT motion graphics are a single continuous visual thought.** Every spoken or written idea becomes a **physical metaphor**, every cut is an **invisible match-cut or morph**, and every visual landing snaps to an exact **musical beat grid**.

## Non-Negotiable GOAT Storyboard Rules

1. **Zero Literal Slides:** Ban generic "Headline + 3 Icons" beats. Every message requires a kinetic metaphor (e.g., *overwhelm* = archival cards cascading and stacking under gravity; *flexibility* = rigid uniform blocks unhinging into a breathing sine wave; *focus* = camera racking focus from chaotic background noise onto one razor-sharp anchor).
2. **Unbroken Object Continuity Chain:** For every transition `Scene N → Scene N+1`, explicitly declare the **bridge object** and **mechanism**:
   - `path-morph` (SVG `flubber` / path interpolation)
   - `portal-zoom` (scaling a dot, frame, or letter counter to `scale(40)` until it becomes the next canvas)
   - `grid-collapse` (parametric column/row compression pushing the old world off while birthing the new one)
   - `whip-match` (matching velocity & direction across a 2-frame motion-blurred cut)
   - *Forbidden:* Unmotivated fade-to-black resets between scenes (except intentional chapter breaths max once per film).
3. **Beat Quantization & "Land ON the Beat":**
   - Pick an intentional BPM (`90` contemplative editorial, `110–120` crisp modern launch, `132+` kinetic brutalist) and FPS (`60` master).
   - Compute `framesPerBeat = Math.round((fps * 60) / bpm)`.
   - **Critical Timing Rule:** Keyframes must **settle/land ON the beat frame** (`hitFrame`), which means their entrance **begins `entranceFrames` earlier** (`startFrame = hitFrame - entranceFrames`). Starting motion on the beat always feels perceptually late!
4. **Voice-First Timestamping (When VO Exists):**
   - If a voiceover track exists (or is planned), estimate or extract exact Whisper/word timestamps FIRST so scene transitions align with rhetorical turns and pauses — never guess durations blindly.
5. **Japanese *Ma* (Ruthless Stillness Holds):**
   - Schedule **0.8s–1.4s** of near-stillness (only micro camera drift `1.00 → 1.015` or 12fps paper boil) after every thesis headline so the viewer absorbs the thought. Maximum **1 focal action per beat**.

## Step 1: Author `motion-studio/03-storyboard.md`

Include:
1. **Rhythm Spec:** `fps`, `bpm`, `framesPerBeat`, `totalDurationSec`, `totalFrames`.
2. **Object Continuity Chain Diagram:** A single-line chain (`[Index Card Stack] --(unhinges into)--> [Rigid Progress Bar] --(ripples into)--> [Sine Wave] --(coils into)--> [Brand Ring]`).
3. **Scene-by-Scene Director's Table:**
   `Scene ID | Timecode | Frame Range | Beat # | Reference Still | Visual Metaphor | On-Screen Copy (Exact) | Camera Move | Transition Out | Audio Cue Intent`
4. **Stillness & Readability Audit:** Confirm every text line has at least `0.3s per word + 0.6s settle` on screen.

## Step 2: Emit Machine-Readable `motion-studio/03-shot-plan.json`

Create a strict JSON Intermediate Representation (IR) that Stages 4–11 can read directly (eliminating magic numbers and letting Claude patch timing surgically):

```json
{
  "meta": {
    "title": "Project Title",
    "width": 1920,
    "height": 1080,
    "fps": 60,
    "bpm": 120,
    "framesPerBeat": 30,
    "totalFrames": 1800,
    "seed": 4201
  },
  "continuityChain": [
    "scene-01.card -> scene-02.bar (grid-collapse)",
    "scene-02.bar -> scene-03.wave (path-morph)"
  ],
  "scenes": [
    {
      "id": "scene-01",
      "name": "Opening Hook",
      "startFrame": 0,
      "endFrame": 240,
      "refStill": "refs/keyframe-01-opening-hook.png",
      "cadenceFps": 60,
      "accentCadenceFps": 12,
      "camera": { "zoomStart": 1.0, "zoomEnd": 1.04, "panX": [0, -18], "focusZ": 1.0 },
      "beats": [
        {
          "beatFrame": 60,
          "actionStartFrame": 42,
          "element": "hero-headline",
          "copy": "Exact headline text",
          "motion": "baseline-mask-up",
          "holdFrames": 60
        }
      ],
      "transitionOut": {
        "type": "portal-zoom",
        "bridgeElement": "card-01",
        "startFrame": 225,
        "endFrame": 240
      },
      "audioCues": [
        { "frame": 57, "offsetFrames": -3, "type": "riser", "description": "dry paper intake sweep" },
        { "frame": 62, "offsetFrames": 2, "type": "impact", "description": "heavy cardstock snap + 50Hz sub" }
      ]
    }
  ]
}
```

## Standalone Bootstrap
If invoked without Stages 1–2, ask for the script/copy, duration, and tone, infer a tight BPM/FPS grid, and produce both `03-storyboard.md` and `03-shot-plan.json`.

## Gate Before Stage 4
- [ ] Zero orphan fade-to-black cuts; every scene transition has a named bridge object and mechanism.
- [ ] Every beat lands ON a quantized BPM frame (`actionStartFrame < beatFrame`).
- [ ] Every thesis statement has `>= 48 frames` (0.8s at 60fps) of readable hold time.
- [ ] `motion-studio/03-shot-plan.json` is valid JSON with zero overlapping frame math errors → hand off to **`idiot-motion-graphic-kinetic-typography`**.
