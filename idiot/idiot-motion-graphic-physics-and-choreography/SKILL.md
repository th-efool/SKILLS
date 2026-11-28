---
name: idiot-motion-graphic-physics-and-choreography
description: "Stage 6 of the idiot-motion-graphic-* series. Inject Ordinary Folk and Buck-level physical mass into pure-HTML motion using fixed-timestep spring-damper ODE solvers, physics-coupled CSS linear() springs via @property, single-span C1-smooth overshoots, inverse-scale FLIP projection, child-lag follow-through, arc-locked smears, and pre-stepped mixed-cadence compositing (2s/3s)."
---

# IdiotMotionGraphic: Stage 6 — Physics, Secondary Motion & Mixed Cadence

**Series Position:** `idiot-motion-graphic-animatic-and-camera` → **[Stage 6: Physics & Choreography]** → `idiot-motion-graphic-generative-canvas-and-svg`
**Inputs:** `motion-studio/05-animatic.html`, `motion-studio/03-shot-plan.json` *(optional — see Standalone Bootstrap)*
**Outputs:** `motion-studio/06-physics-choreography.js` (wired into the working HTML film)

---

## Core Philosophy

Default easing (`ease-in-out`, `F9 Easy Ease`, or uniform `0.5s` slides) makes pixels feel weightless and hollow, as if sliding on ice. **Studio-grade motion (Buck, Ordinary Folk, Emil Kowalski, Matt Perry) obeys real inertia, energy conservation, collateral secondary physics, and selective cadence.**

## Non-Negotiable Physics & Choreography Techniques

### 1. Deterministic Fixed-Timestep Spring-Damper Solver (`dt = 1/60`)
Because headless capture may jump to arbitrary frames (`window.__seek(frame)`), pre-bake or analytically evaluate damped harmonic oscillators so any `t` yields exact `(position, velocity)`:
```js
/** Closed-form underdamped spring response from 0 -> 1 at time t >= 0 */
export function evalSpring(t, { stiffness = 260, damping = 22, mass = 1 } = {}) {
  if (t <= 0) return { x: 0, v: 0 };
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    const env = Math.exp(-zeta * w0 * t);
    const cos = Math.cos(wd * t);
    const sin = Math.sin(wd * t);
    const x = 1 - env * (cos + (zeta * w0 / wd) * sin);
    const v = env * ((w0 * w0 / wd) * sin);
    return { x, v };
  }
  const env = Math.exp(-w0 * t);
  const x = 1 - env * (1 + w0 * t);
  const v = env * w0 * w0 * t;
  return { x, v };
}
```
- **Physics-Coupled CSS `linear()` via `@property`:** When exporting spring curves to CSS, sample `evalSpring` into multi-stop `linear(...)` coordinates, register `@property --ease-spring { syntax: "<easing-function>"; ... }`, and set `transition-duration` to the spring's **exact physical settlement time** (otherwise oscillation peaks warp or truncate!).

### 2. Speed Graph vs. Value Graph & Anticipation
- **Asymmetric Curves:** Fast-out, long-settle entrances (`cubic-bezier(0.16, 1, 0.3, 1)` or analytical spring); sharp, abrupt exits (`cubic-bezier(0.7, 0, 1, 1)`).
- **Single-Span `C1`-Smooth Value Graph Overshoots:** Embed `0 → 1.08 → 0.99 → 1.0` inside one smooth parametric span (never stitch two keyframes with an abrupt velocity kink at the peak).
- **Micro-Anticipation:** Before a high-mass hero launch, insert a crisp `3–5 frame` counter-movement (`scale: 0.96` or `-8px` pullback) — and ensure the incoming velocity into any bounce trigger is non-zero (the linear-keyframe velocity rule).

### 3. Collateral Secondary Motion (The Illusion of Life)
Never let a card, frame, or typography lockup move as a dead rigid brick:
- **Child-Lag Follow-Through:** Give inner headlines/icons a softer spring (`stiffness: 170, damping: 18`) or sample parent trajectory at `t - 0.045s` (`2–3 frames` lag) so content *sloshes* naturally inside its frame and settles after the container stops.
- **Volume-Preserving Squash & Stretch:** Derive stretch directly from instantaneous velocity `v`:
  ```js
  const stretch = 1 + Math.min(Math.abs(v) * 0.012, 0.14);
  const squash = 1 / stretch; // preserves visual area/volume!
  ```
- **Arc-Locked Smear Frames:** For rapid curved trajectories (`> 60px/frame`), apply a single-frame directional stretch oriented strictly along the instantaneous tangent angle `Math.atan2(vy, vx)` — straight horizontal smears across curved arcs look broken.
- **Velocity-Coupled Optical Hooks:** Expose `window.__motionMetrics = { maxSpeed, cameraSpeed, heroVelX, heroVelY }` every frame so Stage 8 (`optics-and-shaders`) can drive directional motion blur and edge RGB split directly from true velocity!

### 4. Inverse-Scale FLIP Projection (Crisp Borders & Text)
When morphing a card's aspect ratio or size via GPU `transform: scale(sx, sy)`, child text and `border-radius` warp horribly. Compute exact inverse scale on the inner content wrapper every frame:
```js
innerEl.style.transform = `scale(${1 / sx}, ${1 / sy})`;
```
Keep `border-radius` visually constant by scaling radius values inversely (`rx / sx`, `ry / sy`).

### 5. Selective Mixed-Cadence Compositing (The Spider-Verse / Studio Secret)
Running everything at uniform 60fps looks digitally sterile; crushing everything to 12fps makes camera pans judder.
- **Rule:** Keep **camera pans, zooms, and UI wipes at full 60fps**, while quantizing hand-drawn/cel/tactile hero layers to **12fps (on 2s: `Math.floor(frame / 5) * 5`)** or **8fps (on 3s: `Math.floor(frame / 7) * 7`)**.
- **Pre-Stepped Motion Blur Order:** Compute velocity/smear streaks from the *unstepped* continuous `t` **before** quantizing the layer pose, so authentic motion smears freeze onto stepped cel frames!

## Step-by-Step Procedure

1. Create `motion-studio/06-physics-choreography.js` containing:
   - `evalSpring(t, opts)`, `evalAnticipationLaunch(t, opts)`, `evalVelocityStretch(vx, vy)`.
   - `quantizeCadence(frame, masterFps, targetCadenceFps)` helper for selective 12fps/8fps layers.
   - `applyInverseFlip(containerEl, childEl, sx, sy)` helper.
   - `staggerDelay(index, { baseFrames: 3, curve: 'easeOut' })` (distance- and hierarchy-based staggers, never flat robotic linear delays).
2. Upgrade `05-animatic.html` (or fork to `06-choreographed.html`) to drive all hero entrances, follow-through child layers, match-cut handoffs, and `window.__motionMetrics` through `06-physics-choreography.js`.
3. Verify at 3 velocity-peak timestamps that squash/stretch preserves volume, child text never distorts under container scaling, and stepped 12fps layers contrast cleanly against smooth 60fps camera moves.

## Standalone Bootstrap
If invoked on an existing GSAP/CSS/React animation that feels "stiff" or "AI-generated," replace uniform `ease-in-out` curves with `evalSpring`, add 2–3 frame child-lag follow-through, add inverse-scale FLIP protection, and introduce selective 12fps cadence on tactile accent layers.

## Gate Before Stage 7
- [ ] Zero generic `ease` / `ease-in-out` / `linear` entrances remaining on hero actors.
- [ ] Secondary follow-through visibly settles 2–4 frames after primary containers.
- [ ] `window.__motionMetrics` reports live velocity per frame for Stage 8 optical effects.
- [ ] Random-access `window.__seek(frame)` remains 100% deterministic → hand off to **`idiot-motion-graphic-generative-canvas-and-svg`**.
