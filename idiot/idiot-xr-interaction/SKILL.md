---
name: idiot-xr-interaction
description: "Stage 2 of the idiot-xr-* series. Engineer rock-solid XR interaction physics and multi-modal input systems: Eye+Pinch, Hand Poke/Ray, 6DoF Controllers, Ring+Stylus, 1€ adaptive smoothing filter, pinch hysteresis with Heisenberg release compensation, -20mm poke backplates, Gravity-Glove/Gaze-Coving solvers, bimanual world-grab, torso-decoupled body holsters, and audio-haptic transients."
---

# IdiotXR: Stage 2 — Interaction Physics, Kinematics & Input State Machines

**Series Position:** `idiot-xr-ux` → **[Stage 2: Interaction Physics]** → `idiot-xr-ui`
**Inputs:** `xr-studio/PIPELINE.md`, `xr-studio/01-spatial-ux-architecture.md` *(optional — see Standalone Bootstrap)*
**Outputs:** `xr-studio/02-interaction-spec.json` + production input/filter/physics code

---

## Core Philosophy

Amateur XR feels unusable because raw optical hand tracking and 6DoF wrist rays jitter (`0.5°–1.5°` = **`35mm` cursor shake at `2.0m`**), pinching twists the wrist downward at click time ("Heisenberg Effect"), and poking air buttons lets fingers pass straight through panels with zero tactile stop. **SOTA XR interaction is signal processing + spring physics + proprioceptive ergonomics.**

---

## 1. Multi-Modal Input Parity Matrix (Zero-Toggle Switching)

Every interactive control in `02-interaction-spec.json` MUST define clean bindings across the active input modes from `PIPELINE.md`—switching seamlessly on last-active input without requiring a settings toggle:

| Modality | Targeting Vector | Primary Commit | Secondary / Context | Scroll / Precision |
| :--- | :--- | :--- | :--- | :--- |
| **Eye + Lap Pinch** *(visionOS / Android XR)* | High-speed Eye Gaze (`<10ms` hover) | Thumb + Index Pinch (`strength >= 0.85`) | Look + Long-Pinch (`450ms`) or Double-Pinch | Pinch-drag inertial scroll (`3cm` lap flick) |
| **Bare Hand Ray + Poke** *(Quest / OpenXR)* | Shoulder/Hip-Anchored Filtered Ray (`>0.55m`); Index Tip Capsule (`<0.45m`) | Pinch (`>=0.85`) or Poke (`z <= -12mm`) | Palm-Up Wrist Twist (`dot > 0.75`) | Pinch-flick scroll; 2-hand pinch scale/rotate |
| **6DoF Controllers** | Stabilized Controller Aim Ray | Index Trigger (`>0.75`) / Grip Squeeze | B/Y or Thumbstick Radial Flick | Thumbstick `2D` scroll / push-pull depth |
| **Ring + Stylus** *(CAD/Industrial)* | Dominant Pen Stylus Tip / Ray | Stylus Primary Tip Pressure / Button | Non-dominant Ring Grab/Anchor | Hold Ring modifier = **`0.1x` Fine Mode** |
| **Physical KB + Mouse** *(Productivity)* | Raycast from Desk Trackpad/Mouse Plane | Left Click | Right Click | Scroll Wheel / 2-Finger Trackpad |

---

## 2. Mandatory Signal Conditioning: The $1\text{€}$ Filter & Pinch Hysteresis

NEVER feed raw `handJoint` or controller ray transforms straight to UI cursors or 3D gizmos.

### A. Drop-In $1\text{€}$ Adaptive Low-Pass Filter (Zero-Lag Flicks, Rock-Steady Hover)
```ts
export class OneEuroFilter {
  private xPrev = 0;
  private dxPrev = 0;
  private init = false;

  constructor(
    public minCutoff = 1.2, // Hz: lower = steadier still hover (0.8–1.5 for XR rays)
    public beta = 0.04,     // speed coeff: higher = zero lag on fast hand flicks (0.02–0.08)
    public dCutoff = 1.0
  ) {}

  private alpha(cutoff: number, dt: number): number {
    const tau = 1.0 / (2 * Math.PI * cutoff);
    return 1.0 / (1.0 + tau / Math.max(dt, 1e-4));
  }

  filter(x: number, dt: number): number {
    if (!this.init) {
      this.xPrev = x;
      this.init = true;
      return x;
    }
    const dx = (x - this.xPrev) / Math.max(dt, 1e-4);
    const edx = this.dxPrev + this.alpha(this.dCutoff, dt) * (dx - this.dxPrev);
    const cutoff = this.minCutoff + this.beta * Math.abs(edx);
    const filtered = this.xPrev + this.alpha(cutoff, dt) * (x - this.xPrev);
    this.xPrev = filtered;
    this.dxPrev = edx;
    return filtered;
  }
}
```
*Apply independently to pointer origin `(x,y,z)` and forward direction `(dx,dy,dz)` (renormalizing direction after filtering).*

### B. Pinch Hysteresis & Heisenberg Release Compensation
When thumb and index finger pinch shut, tendons pull the ray `2°–4°` downward—knocking cursors off small buttons on the click frame!
1. **Focus Lock / Damping Band:** When `pinchStrength > 0.45` while hovering a target, freeze or heavily damp cursor translation (`0.15x` blend) onto the hovered target unless hand translates `>35mm` (intentional drag).
2. **Dual-Threshold Hysteresis:**
   - Transition `IDLE -> PRESSED` at **`pinchStrength >= 0.85`** (or distance `< 16mm`).
   - Transition `PRESSED -> RELEASED` ONLY when **`pinchStrength <= 0.55`** (or distance `> 26mm`).
   - Never fire on single-threshold crossing (`>= 0.8` alone causes 3x micro-jitter clicks).

---

## 3. Near-Field Poke Anatomy & Collider Backplates

Virtual buttons in mid-air feel mushy without physical depth grammar:
- **Proximity Halo (`+40mm` $\rightarrow$ `0mm`):** As the index fingertip approaches within `40mm`, scale and brighten a subtle circular ring on the button face showing finger X/Y projection.
- **Physical Cap Travel (`0mm` $\rightarrow$ `-15mm`):** Button cap compresses linearly under finger Z-penetration (`clamp(depth, 0, 15mm)`).
- **Activation Plane (`-12mm`):** Fires `onPress`, crisp **`3ms` transient audio click**, and short haptic pulse (`intensity: 0.6, duration: 15ms`). Reset requires backing out past `-4mm` (poke hysteresis).
- **Hard Backplate Stop (`-20mm`):** Render/clamp visual fingertip cap at `-20mm` behind the panel surface and spawn a subtle ghost fingertip if the real finger pushes further—never let the button invert inside out!

---

## 4. Distance Acquisition, Bimanual World-Grab & Torso Holsters

### A. Distance Grabbing (Pick One Per Track)
- **Track D / C — *Half-Life: Alyx* Parabolic Wrist-Flick ("Russells"):**
  1. **Cone-Cast Lock (`12°` half-angle):** Prioritize closest-to-ray-axis interactable inside `12°` cone (`minCutoff = 1.0`).
  2. **Squeeze Tether:** Holding grip locks the target (amber rim + soft haptic pulse).
  3. **Ballistic Catch Launch:** Detecting backward wrist angular velocity (`> 3.2 rad/s` toward HMD) computes initial velocity $\vec{v}_0$ under gravity $\vec{g}$ so the object arcs cleanly to `handPos + 0.12m * forward` in `t = 0.42s`:
     $$\vec{v}_0 = \frac{\vec{p}_{\text{catch}} - \vec{p}_{\text{obj}} - \frac{1}{2}\vec{g}t^2}{t}$$
  4. **Mid-Air Catch:** Squeezing trigger/grip within `0.18m` snaps object cleanly into palm pose.
- **Track B / D (Eye-Tracked) — *Synapse* Eye-Coving Telekinesis:**
  - Eye gaze locks target (`<15ms`), off-hand grip/pinch applies 1:1 velocity-amplified spring force (`F = k*(targetHandPos - objPos) - c*vel`).

### B. Bimanual World-Grab + `0.1x` Fine-Mode Gear-Down (Track A & C)
- Holding both grips in open space locks midpoint $\vec{M} = \frac{\vec{L} + \vec{R}}{2}$, span $D = \|\vec{R} - \vec{L}\|$, and chord yaw $\theta$:
  - **Scale factor:** $\Delta s = D_t / D_{t-1}$ (clamped smoothly to project min/max scale).
  - **Orbit:** Rotate world/model around $\vec{M}$ by $\Delta\theta$ (strictly **Y-axis only** when scale $\ge 0.4\times$ architectural human scale!).
  - **Fine-Mode (`0.1x`):** Holding the non-dominant modifier scales dominant stylus/gizmo delta by `0.1` for sub-millimeter CAD snaps (`5°` angle detents + `1mm` grid ticks with micro-haptic detents).

### C. Torso-Decoupled Body Holster Rig (Track D)
Never parent hip/chest holsters to `camera.rotation.y`! Estimate **Torso Yaw** using:
- Target yaw = `lerpAngle(currentTorsoYaw, headYaw, dt * 1.8)` **ONLY when `abs(angleDiff(headYaw, torsoYaw)) > 45°`**, blended gently toward `averageHandForwardYaw` when both hands point forward.
- Result: Looking `80°` sideways during combat keeps left/right hip and chest holsters faithfully anchored to your real ribcage!
- **Ghost-Hand Collision Discrepancy:** When a physics-solid virtual hand stops on a wall/door while the real hand keeps moving `>8cm`, render a `25%` translucent Ghost Hand at the true tracked pose so tracking never feels broken.

---

## 5. Audio-Haptic Feedback Contract

Every interactive transition MUST trigger synchronized micro-feedback (never silent dead presses):

| Event | Audio Transient | Haptic Pulse (Controllers) | Visual State (`<10ms`) |
| :--- | :--- | :--- | :--- |
| **Hover Enter** | `-24dB` airy tick (`1200Hz`, `8ms`) | `amp: 0.12`, `dur: 6ms` | Radial spotlight sheen / `+4mm` Z-lift |
| **Press / Commit** | Crisp mechanical transient (`1800Hz -> 600Hz`, `4ms`) | `amp: 0.65`, `dur: 18ms` | `-12mm` cap depression / scale `0.96` |
| **Release** | Soft low thud (`400Hz`, `6ms`) | `amp: 0.25`, `dur: 10ms` | Spring return to `0mm` |
| **Snap / Detent** | Crisp precision click (`2400Hz`, `2ms`) | `amp: 0.40`, `dur: 8ms` | Snap tick highlight |
| **Boundary / Invalid** | Muted double-tap (`180Hz`) | `amp: 0.45`, double pulse | Brief subtle shake (`±3mm`, `90ms`) |

---

## Gate Before Stage 3 (`idiot-xr-ui`)

Write `xr-studio/02-interaction-spec.json` and input/filter implementation, verifying:
- [ ] All active modalities from `PIPELINE.md` share parity bindings without mode-switch friction.
- [ ] $1\text{€}$ filter + pinch hysteresis (`0.85` / `0.55`) + Heisenberg focus damp implemented on all ray/pinch cursors.
- [ ] Near-field pokes enforce `-20mm` collider backplates; torso holsters use `±45°` deadzone yaw decoupling.
- [ ] Every state transition maps to synchronized visual + audio + haptic feedback → hand off to **`idiot-xr-ui`**.
