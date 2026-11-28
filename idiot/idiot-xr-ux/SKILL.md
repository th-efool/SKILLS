---
name: idiot-xr-ux
description: "Stage 1 of the idiot-xr-* series. Architect ergonomic spatial UX for VR, MR, and AR: 4-Shell Z-zone spatial budgeting, Vergence-Accommodation (VAC) & foveation safety, Diegetic vs Spatial vs Panel taxonomy, scale-dependent horizon locks, portal transitions, biometric calibration, and multi-user acoustic/social safety."
---

# IdiotXR: Stage 1 — Spatial UX, Ergonomics & Comfort Architecture

**Series Position:** `idiot-xr-director` → **[Stage 1: Spatial UX]** → `idiot-xr-interaction` → `idiot-xr-ui`
**Inputs:** `xr-studio/PIPELINE.md` *(optional — see Standalone Bootstrap)*
**Outputs:** `xr-studio/01-spatial-ux-architecture.md`

---

## Core Philosophy

In 2D UI, bad layout makes a user squint or click twice. In XR, bad UX causes **physical deltoid pain ("Gorilla Arm"), cervical neck strain, eye-focus headaches (VAC), and vestibular nausea within 3 minutes**. Spatial UX is applied human physiology and architectural choreography first, information architecture second.

---

## 1. The 4-Shell Z-Zone Spatial Budgeter

Every single interactive element, panel, prop, and alert in the application MUST be assigned to one of these four physiological shells around the user's **Chest/Head Frame**:

| Shell | Distance Range | Vertical Pitch / Yaw Envelope | Permitted Elements | Hard Bans |
| :--- | :--- | :--- | :--- | :--- |
| **1. Somatic / Intimate** | `0.15m – 0.45m` | Body-relative (hips, chest, shoulders, inner/dorsal wrist, off-hand palm) | Body holsters, physical backpacks, wrist quick-menus (`dot(wristUp, toHead) > 0.75`), direct **Poke** buttons (`0.35–0.45m`) | **NO sustained reading text** (severe VAC strain `<0.55m`); no persistent bright UI blocks. |
| **2. Workbench / Tabletop** | `0.50m – 1.00m` | `-20°` to `-40°` downward; tilted **`15°–40°` upward** like a drafting easel | Tracked physical keyboards/desks, CAD dollhouse assemblies, surgical trays, tabletop RPG boards (*Demeo*), 3D sculpting volumes | **NO flat `-90°` floor-parallel boards** below chest (forces painful `-65°` neck crane). |
| **3. Mid-Field Spatial** | `1.00m – 2.20m` | **`0°` to `-15°` pitch** (slightly below eye horizon); **`±30°` yaw** comfort cone (max `±55°` multi-monitor arc) | Productivity windows, browsers, CAD tree inspectors, main menus, 1:1 toolbars, spatial video calls | **NO top-edge high reach** above `+10°` pitch; **NO head-locked camera attachment**. |
| **4. Architectural / Far** | `2.50m – ∞` | Horizon-aligned (`-5°` to `+15°` pitch) | Cinema screens (`4m–10m`), `1:1` vehicles/buildings, distant *Beat Saber* arena scoreboards (`>3.5m`), world landmarks | **NO direct touch/poke requirements**; interact solely via gaze+pinch, raycast, or telekinesis. |

---

## 2. The 4-Class Spatial UI Presence Taxonomy

Never default lazily to a floating 2D window when a physical or diegetic affordance fits better. Route every feature through this decision table:

1. **Diegetic *(Highest Presence — Lives in World & Fiction)*:**
   - *Use for:* Health/ammo/battery/tool state, *Alyx* back-of-hand bio-LEDs, *Lone Echo* forearm comms, *Into the Radius* physical chest rig & openable backpack, *Gorilla Tag* physical CRT lobby terminal.
   - *Rule:* Critical diegetic states MUST pair with a **second channel** (spatialized audio pulse or subtle peripheral meta-vignette) because the user isn't always looking at their wrist.
2. **Spatial 3D *(Lives in World, User-Only Overlay)*:**
   - *Use for:* CAD measurement leader lines (`Ø 24.05 ±0.02mm`), *Batman* Detective Mode scan contours, *Demeo* tile move highlights, *Osso VR* translucent green/cyan ghost-hand alignment silhouettes.
3. **Meta / Perceptual *(Lens/Visor Edge Feedback)*:**
   - *Use for:* Velocity-coupled comfort vignettes (`110° → 50°` FOV tunneling), peripheral critical damage pulse (outer `8°` FOV rim only), subtle helmet frost/glare.
4. **Anchored Spatial Panels / Arena Boards *(Structured Density)*:**
   - *Use for:* Dense 50k-part CAD assembly trees (*Siemens NX*), multi-window browsers/IDEs (*Fluid, visionOS*), or high-BPM rhythm scoreboards world-locked `3.5m+` downrange (*Beat Saber*).
   - *Mandatory Anchor Behavior:* Use **World-Locked**, **Torso-Anchored**, or **Lazy-Follow (Tag-Along)** spring-damper solvers with a `±15°` angular deadzone—**NEVER rigid camera/head lock**.

---

## 3. Track-Specific UX Choreography Patterns

### Track A — Industrial, CAD & Medical UX
- **Scale-Dependent Horizon Lock:** Below `0.6m` bounding radius ("dollhouse mode"), unlock 3-axis free tumble. The instant scale crosses toward `1:1` architectural/room scale, clamp pitch/roll strictly to **Y-up world gravity** so the floor never tilts.
- **Coach Mode vs. Assessment Mode (*Osso VR*):** Training flows must separate **Guided Mode** (pulsing holographic alignment ghosts + step card `25°` above workplane) from **Assessment Mode** (zero overlays, silent telemetry on time, path economy in meters, and angular error).
- **Voice-First Issue Pins (*Resolve BIM*):** Never force virtual QWERTY typing during plant/site walkarounds; bind 1-button hold-to-speak $\rightarrow$ geolocated 3D pin + stereo snapshot + quick-tag chips.
- **Tear-Off Wrist Inspectors:** Any forearm/palm inspector must support grab-and-pin detachment into mid-air (`Shell 3`) for sustained two-handed work.

### Track B — Spatial Productivity UX
- **Progressive Immersion Continuum (`0% → 100%`):** Offer a smooth angular environment mask (e.g., `0%` full passthrough $\rightarrow$ `50%` `180°` calm backdrop behind screens with real desk/coffee visible $\rightarrow$ `100%` deep-focus sanctuary).
- **Tracked Desk & Keyboard Portals:** Define a feathered passthrough cutout (`>-25°` downward look or around calibrated desk bounds) so physical keyboards, mice, and mugs never disappear in VR.
- **Room-Anchored Persistence + 1s Recenter:** Save anchor transforms per room zone; provide a `1.0s` hold Escape Hatch that glides stray windows cleanly into a `1.3m` comfort arc in front of the current pose.

### Track C — Consumer, Social, Creative & MR UX
- **Dual-Tier Social Menu Split (*VRChat*):**
  - *Quick Menu:* Compact wrist/hand panel (`0.45m`) containing *only* survival/social toggles (`Mute`, `Mirror`, `Safety Shield`, `Respawn`, `Camera`) leaving `85%` of eye-contact view unobstructed.
  - *Winged Main Menu:* Stationary `1.2m` world-anchored browser with side wings for deep library/world discovery.
- **"Hold-Orb-to-Visor" Portal Transitions (*Google Earth VR*):** Replace jarring black fade-cuts into `360°` scenes/views with an interactive preview marble on the off-hand—peering close previews the view; pulling it over the eyes expands smoothly into full `360°` immersion.
- **Social Safety & Acoustic Cones:** Enforce a `0.5m` personal space fade bubble (non-friends fade smoothly to `0%` opacity on intrusion) and an optional `-24dB` acoustic earmuff filter outside a `1.5m` forward conversation cone.

### Track D — Embodied VR Game UX
- **Zero Floor-Squat Rule:** Every collectible or dropped item must be retrievable via *Gravity-Glove* flick or telekinesis rather than repetitive real-world floor bending.
- **Velocity-Coupled Comfort Vignette:** Smoothly iris a feathered peripheral vignette (`110° → 50°` FOV) with subtle static reference grid lines whenever artificial locomotion, smooth turning, or orbital flying exceeds vestibular acceleration thresholds.
- **Easel-Tilted Dioramas (*Demeo*):** Allow two-handed scale + `0°–45°` board tilt up toward chest level so players never crane their necks downward.

---

## 4. Onboarding & Physical Calibration Flow

1. **Zero-Wall-of-Text Rule:** Teach core verbs in the first `20 seconds` via **one spatial affordance at a time** (e.g., a glowing orb pulsing gently in front of the hand; no multi-paragraph modal tutorials).
2. **2-Point Real-World Anchoring:** For MR/fitness/tabletop, calibrate height/wingspan via one natural reach + one comfortable crouch (*Supernatural*), or align virtual surfaces to physical desks/instruments via 2-point left/right corner pinch (*Workrooms / PianoVision*).

---

## Gate Before Stage 2 (`idiot-xr-interaction`)

Write `xr-studio/01-spatial-ux-architecture.md` and verify:
- [ ] Every UI/prop/alert is mapped to a Z-Shell (`1–4`) with explicit distance ($d$), pitch, and yaw bounds.
- [ ] Zero sustained reading `<0.55m` (VAC safe) and zero rigid head-locked canvases.
- [ ] Every feature uses the highest-immersion justifiable UI Class (Diegetic > Spatial > Meta > Panel).
- [ ] Comfort safeguards (vignettes, horizon lock, passthrough portals, or social safety shields) are explicitly specified → hand off to **`idiot-xr-interaction`**.
