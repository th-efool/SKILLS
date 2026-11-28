---
name: idiot-motion-graphic-sound-and-foley
description: "Stage 9 of the idiot-motion-graphic-* series. Design and master studio-weight audio and tactile foley for motion graphics using asymmetric audio-visual sync (2-5 frame lead on risers/whooshes, 2-3 frame lag on heavy impacts), zero-attack sub-clicks, Karplus-Strong comb resonance, procedural Node/Web Audio synthesis, ElevenLabs SFX prompts, and unity-gain FFmpeg amix + -14 LUFS mastering."
---

# IdiotMotionGraphic: Stage 9 — Sound Design, Tactile Foley & Asymmetric Sync

**Series Position:** `idiot-motion-graphic-optics-and-shaders` → **[Stage 9: Sound & Foley]** → `idiot-motion-graphic-visual-qa-critic`
**Inputs:** `motion-studio/cues.json`, `motion-studio/03-shot-plan.json`, `motion-studio/02-style-bible.md` *(optional — see Standalone Bootstrap)*
**Outputs:** `motion-studio/09-audio-plan.json`, `motion-studio/audio/*.wav`, `motion-studio/audio/mix-master.wav` (plus `motion-studio/audio/build-audio.mjs` if procedurally synthesized)

---

## Core Philosophy

**Sound is 50% of visual weight.** Even a Buck-level animation looks thin and cheap when silent or paired with stock corporate music and generic 0-frame YouTube whooshes. Sound design gives flat HTML/SVG pixels physical mass, material texture (cardstock, glass, anodized metal, dry ink), and emotional pacing.

## Non-Negotiable Audio-Visual Craft Rules

### 1. Asymmetric Audio-Visual Sync (Lead vs. Lag — NEVER Blind 0-Frame Sync)
Human perceptual fusion makes mathematically exact 0-frame sync feel slightly *late* on arrivals and slightly *weightless* on heavy collisions:
- **Anticipation Risers, Swipes & Whooshes → LEAD by 2–5 frames** (`-33ms` to `-83ms` at 60fps): the amplitude ramp builds *into* the visual peak and bridges scene cuts (J-cut momentum).
- **Sharp UI Detents / Mechanical Clicks → LEAD by 1–2 frames** (`-17ms` to `-33ms`): makes snappy motion feel razor-tight.
- **Heavy Physical Impacts / Card Slams / Logo Lockup Thuds → LAG by 2–3 frames** (`+33ms` to `+50ms`): gives the eye a fraction of a moment to register collision before the sub-bass hits, dramatically amplifying perceived mass.

### 2. Three-Layer Micro-Foley Architecture (For Every Major Beat)
Never rely on a single flat sound effect. Layer 3 distinct frequency bands:
1. **Crisp Transient (2–8 kHz):** Near-zero-attack tick, mechanical camera shutter, or dry cardstock snap.
2. **Organic Material Body (200 Hz–2 kHz):** Tactile foley matched to `02-style-bible.md` (paper fiber brush, fountain pen scratch, Karplus-Strong metallic comb resonance, glass clink).
3. **Weight Anchor (40–90 Hz):** Fast downward sine pitch-drop (`140Hz → 48Hz` over `90ms`, zero-attack click fused into sub body) — feels physical even on laptop speakers.
4. **Anti-Robot Polish:**
   - Vary repeated foley hits by **±1 to ±2 semitones** and slight bandpass cutoff shifts so consecutive card flips never sound like a machine gun.
   - Pan cues subtly across stereo field using `cue.screenX` (`-0.45` left to `+0.45` right) so audio tracks spatial movement.
   - Lay a ultra-subtle **room-tone air bed (`-42 to -36 dBFS`)** underneath the entire piece so silences feel like cinema, never dead digital mute.

### 3. Sound Sourcing Paths (Pick Best Fit)
- **Path A — Procedural Zero-Dependency Node.js WAV Synthesis (`build-audio.mjs`):** Synthesize sample-accurate 48kHz stereo 16/24-bit WAV stems directly in Node.js (filtered pink/white noise sweeps for paper/risers, downward sine pitch-drops for sub impacts, Karplus-Strong plucked/comb delay lines for metallic detents, room-tone bed). Zero API keys required, 100% deterministic, instant iteration!
- **Path B — ElevenLabs SFX v3 + Voiceover Lock:** Author hyper-specific close-mic dry foley prompts in `09-audio-plan.json` (e.g., *"heavy 300gsm archival cardstock index card snapping crisply onto a matte oak desk, close-mic, dry studio room, no reverb"*). If a voiceover exists, extract word-level timestamps via Whisper/ElevenLabs and lock `03-shot-plan.json` transitions to exact phrase turns.
- **Path C — Hybrid (GOAT Standard):** ElevenLabs/recorded organic anchor foley + procedural Node.js sub-transients, risers, and subtle stereo UI clicks.

### 4. FFmpeg Unity-Gain Stem Mixing (Avoiding the `amix` Volume-Pumping Bug)
**CRITICAL TRAP:** Combining `adelay` stems with default FFmpeg `amix` dynamically divides volume by `1/n` active inputs and applies a 2-second `dropout_transition` fade — causing horrible volume pumping whenever a new SFX enters or exits!
- **Mandatory Fix:** Always pass `normalize=0:dropout_transition=0` (and keep per-stem peaks conservative around `-6 dBFS` before final `loudnorm`), ending at broadcast/web **`-14 LUFS`** (`TP=-1.5`):
  ```bash
  ffmpeg -y \
    -i motion-studio/audio/bed.wav \
    -i motion-studio/audio/riser-01.wav \
    -i motion-studio/audio/impact-01.wav \
    -filter_complex "\
      [0]volume=1.0[s0]; \
      [1]adelay=917|917,volume=0.85[s1]; \
      [2]adelay=1033|1033,volume=0.95[s2]; \
      [s0][s1][s2]amix=inputs=3:normalize=0:dropout_transition=0:duration=first, \
      loudnorm=I=-14:TP=-1.5:LRA=11[aout]" \
    -map "[aout]" -ar 48000 -c:a pcm_s24le motion-studio/audio/mix-master.wav
  ```

## Step-by-Step Procedure

1. Read `motion-studio/cues.json` and `motion-studio/02-style-bible.md`.
2. Author `motion-studio/09-audio-plan.json` mapping every visual cue to:
   - `visualFrame`, `offsetFrames` (`-5..-2` risers, `-2..-1` clicks, `+2..+3` heavy impacts), `exactStartMs`, `layerType` (`transient` / `body` / `sub` / `bed`), `pan` (`-0.45..+0.45`), `pitchSemitones`, `gainDb`, and synthesis params or ElevenLabs SFX prompt.
3. Generate stems into `motion-studio/audio/` via `build-audio.mjs` (procedural 48kHz WAV generator) and/or external SFX assets.
4. Mix into `motion-studio/audio/mix-master.wav` using FFmpeg `adelay` + `amix=...:normalize=0:dropout_transition=0` + `loudnorm=I=-14:TP=-1.5`.
5. Verify `mix-master.wav` duration matches `totalFrames / fps`, zero clipping (`max_volume <= -1.0 dB` via `ffmpeg -af volumedetect`), and clean stereo balance.

## Standalone Bootstrap
If invoked on an existing video without `cues.json`, extract scene-change timestamps with FFmpeg (`select='gt(scene,0.3)',showinfo`) or inspect key frames to build `09-audio-plan.json`, synthesize/mix stems, and mux onto the video.

## Gate Before Stage 10
- [ ] `motion-studio/09-audio-plan.json` applies asymmetric lead/lag offsets (not uniform 0-frame sync).
- [ ] `motion-studio/audio/mix-master.wav` exists at `48kHz`, matches video duration, has zero `amix` pumping, and peaks safely below `-1.0 dBTP` at `~-14 LUFS`.
- [ ] Hand off to **`idiot-motion-graphic-visual-qa-critic`**.
