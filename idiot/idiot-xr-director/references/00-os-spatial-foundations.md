# 00 — Cross-Platform Spatial Computing Foundations (2025–2026 SOTA)

Before dissecting Industrial, Productivity, Consumer, and Gaming XR applications, any state-of-the-art XR skill system must be grounded in the **optical, physiological, and OS-level realities** shared across **Apple visionOS**, **Meta Horizon OS (Quest 3/Pro/v74+ Spatial SDK)**, **Google/Samsung Android XR (Material Design for XR)**, and **PCVR/OpenXR (SteamVR 2.0, Sony SRH-S1, Varjo)**.

---

## 1. Optical & Display Constraints That Dictate XR UI

Unlike a 110–254 PPI flat monitor where every pixel sits at a uniform focal plane and angular density, XR headsets impose four hard physical laws on UI:

| Constraint | 2026 Hardware Reality | Direct Impact on UI / UX / Interaction |
| :--- | :--- | :--- |
| **Pixels Per Degree (PPD)** | Standalone pancake LCD: **~22–26 PPD** (Quest 3). Micro-OLED flagships: **~34–45 PPD** (Vision Pro, Sony SRH-S1, Android XR). Desktop Retina equivalent is **~60 PPD**. | Thin `1px` hairlines, light font weights (`300`), and sub-`12 dmm` text shimmer ("crawl") with head micro-tremors. UI must use **SDF/MSDF text**, medium-to-semibold weights (`500–600`), and antialiased rounded geometry. |
| **Vergence-Accommodation Conflict (VAC)** | Fixed optical focal distance sits at **1.25m – 1.5m** on almost all headsets. Eye convergence inside **<0.40m** decouples sharply from lens accommodation. | Never force sustained reading at arm's reach (`0.35m`). Keep reading/dashboard panels at **0.85m – 1.8m**; use near-field (`0.35m – 0.50m`) strictly for brief tactile pokes, wrist glances, or direct object grabs. |
| **Foveated Rendering & Sweet Spot** | Eye-tracked or fixed foveation drops peripheral resolution by **50%–75%** outside the central `15°–20°` cone. | Corner-pinned 2D HUDs (health bars at screen edges, top-right close buttons) are blurry until the user rotates their eyes or neck. Critical status must either be **on-body/diegetic** or inside the central **`30°–50°` comfort cone**. |
| **Additive Light / Passthrough Background** | Mixed reality passthrough exposes UI to sunlit walls, dark rooms, and cluttered desks simultaneously. | Flat opaque white cards blind the user in dark rooms; pure dark cards vanish in dark rooms; unbacked glass becomes illegible over busy passthrough. SOTA UI uses **adaptive frosted glass (blur + tint + specular rim + subtle inner shadow)**. |

---

## 2. Universal Spatial Unit Math (`dmm`, `pt`, `dp`, Visual Degrees)

In spatial UI, raw meters (`m`) or raw pixels (`px`) are meaningless without **viewing distance ($d$)**. The universal currency across XR platforms is **Distance-Independent Millimeters (`dmm`)**:

$$1\text{ dmm} = 1\text{ mm height at } 1.0\text{ m distance} \approx 0.0573^\circ \text{ of visual arc}$$

$$\text{Physical Size (meters)} = \frac{\text{Size in dmm} \times \text{Distance (meters)}}{1000}$$

### Cross-Platform Equivalence Table

| Metric / Token | Universal `dmm` | Visual Angle | Apple visionOS (`pt` @ default ~1.25–1.5m) | Meta Horizon OS (`dp`) | Android XR Material (`dp` @ 1.0–1.25m) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Minimum Hit Target** | `48–60 dmm` | `2.75° – 3.4°` | `60pt × 60pt` (`44pt` visual + `8pt` padding) | `48dp` min (`60dp` primary) | `56dp – 60dp` |
| **Inter-Target Hit-Slop / Gap** | `12–16 dmm` | `0.7° – 0.9°` | `12pt – 16pt` | `16dp` (~`1°` arc) | `12dp – 16dp` |
| **Body Copy (Sustained Reading)** | `16–20 dmm` | `0.9° – 1.15°` | `17pt` SF Pro (`500` Medium) | `16dp – 18dp` | `16sp – 18sp` |
| **Caption / Secondary Label (Floor)** | `12–14 dmm` | `0.7° – 0.8°` | `13pt – 15pt` (never `<12pt`) | `12dp – 14dp` | `12sp – 14sp` |
| **Section / Panel Title** | `28–36 dmm` | `1.6° – 2.1°` | `28pt – 34pt` Bold | `28dp – 32dp` | `28sp – 32sp` |
| **Panel Outer Corner Radius** | `24–36 dmm` | — | Concentric `32pt – 44pt` | `24dp – 32dp` | `28dp` (`CornerExtraLarge`) |

### Two Scaling Laws (Never Mix Accidentally)
1. **Dynamic Angular Scale (UI Readability Mode):** As the user pushes a window from `1.0m` to `3.0m`, the window grows proportionally so text stays at a constant `17pt / 18 dmm` angular size (visionOS Windows, Horizon OS Panels).
2. **Fixed Physical Scale (True 1:1 Volumetric Mode):** A car engine, surgical bone, or tabletop board stays `1:1` physical meters regardless of distance so spatial judgment, reach, and stereopsis remain truthful (Siemens NX, Demeo, Osso VR).

---

## 3. The Big Three Spatial OS Design Systems Compared

| Dimension | Apple visionOS (HIG) | Meta Horizon OS (Spatial SDK / v74+) | Google Android XR (Material for XR) |
| :--- | :--- | :--- | :--- |
| **Primary Input** | **Indirect Eye Gaze + Finger Pinch** (hands resting in lap) + Direct Touch within reach. | **Tri-Modal Parity:** 6DoF Controller Ray + Hand-Tracked Pinch-Ray + Near-Field Direct Poke. | **Multi-Modal:** Eye/Head Ray + Pinch, Hand Direct Touch, 6DoF Controllers, Mouse/Keyboard. |
| **Surface Material** | **Glassmorphism 2.0:** Multi-layer gaussian passthrough blur, dynamic environment color absorption, gaze-reactive specular sheen. | **Horizon Dark/Light Glass & Solid Surfaces:** Performance-tuned frosted surfaces with high-contrast elevation steps for mobile GPU budgets. | **Spatial Material 3:** Tonal adaptive surfaces with real Z-axis **Spatial Elevation** instead of fake 2D drop shadows. |
| **Secondary Chrome** | **Ornaments:** Floating pills anchored `20–24pt` outside bottom/leading edge, pushed forward `+20–30pt` in Z. | **Detached Action Bars & Shelf Docks:** Bottom-centered grab bar + contextual sub-panels flanking left/right on curved arc. | **Orbiters:** Programmatic `OrbiterEdge.Top / Bottom / Start / End` toolbars floating off panel edges in Z. |
| **Window Controls** | Bottom **Window Bar** (grab to move in 3D) + left Close dot (expands on gaze) + curved corner resize handles (fade in on gaze). | Bottom **Grab Handle** with distance-pull/push via thumbstick or hand movement + corner/edge resize + "Follow Me / Pin" toggle. | Spatial Panel chrome with **Home Space vs Full Space** expand toggle, corner resize handles, and movable anchor bar. |
| **Hover Feedback Rule** | Mandatory `<10ms` subtle **Gaze Hover Highlight** (soft brightness bloom) confirming eye lock *before* pinch. | **Dual-Cursor Feedback:** Ray dot snaps/magnetizes to target bounds; Poke shows concentric proximity ring on button surface *before* contact. | Spatial hover container state + scale/elevation lift (`+4dp` to `+12dp` Z-lift on focus). |

---

## 4. Spatial Zones & Human Ergonomics Envelope

Every SOTA XR application partitions 3D space around the user's **Chest/Head Coordinate Frame** into four functional shells:

1. **Intimate / Somatic Zone (`0.15m – 0.45m`):**
   - *Use for:* Body-mounted holsters (hips, chest, over-the-shoulder), non-dominant wrist/forearm watches, palette hands, and near-field direct **Poke** panels (`0.35m – 0.45m`).
   - *Rule:* Never keep text-heavy panels here permanently (severe VAC strain).
2. **Personal Desk / Workbench Zone (`0.50m – 1.0m`):**
   - *Use for:* Physical desk passthrough, tracked keyboards, 3D sculpting volumes, surgical trays, tabletop board games (*Demeo*), and CAD dollhouse assemblies.
   - *Ergonomic Pitch:* Tilt surfaces **`15°–35°` upward** toward the eyes like a drafting table when placed below chest level.
3. **Mid-Field Spatial Panel Zone (`1.0m – 2.2m`):**
   - *Use for:* Primary productivity windows, browsers, dashboards, settings menus, and video call panels.
   - *Comfort Cone:* Horizontal **`±30°` yaw** (max `±55°` with neck turn for multi-monitor arcs); Vertical **`0°` to `-15°` pitch** (resting slightly below eye horizon to prevent neck extension fatigue).
4. **Architectural / Far-Field Zone (`2.5m – ∞`):**
   - *Use for:* Virtual cinema screens (`4m – 10m`), 1:1 vehicle/building digital twins, environmental landmarks, and horizon lines.
   - *Rule:* Interact **only** via indirect gaze+pinch, raycast, or telekinesis—never force physical walking or reaching.

---

## 5. Signal Processing & Physics Primitives Behind "Magical" XR Feel

Why do Apple Vision Pro, *Half-Life: Alyx*, and *Gravity Sketch* feel effortless while amateur XR apps feel shaky and frustrating?

1. **$1\text{€}$ Filter (Adaptive Low-Pass Smoothing):** Raw optical hand-tracking and 6DoF lasers jitter by `0.5°–1.5°`. At `2.0m`, `1°` of wrist tremor equals `35mm` of cursor shake! SOTA apps apply a **$1\text{€}$ filter**: heavy smoothing at low hand velocity (rock-steady aiming) that instantly drops latency to near-zero during fast flicks.
2. **Pinch Release Compensation & Hysteresis:** When thumb and index pinch together, the hand naturally twists ~`2°–4°` downward ("Heisenberg Effect of Spatial Interaction"), pulling the cursor off the button at the exact millisecond of click. SOTA interaction engines:
   - Freeze or damp target focus during the initial pinch-down phase (`strength > 0.45`).
   - Fire click at **`strength >= 0.85`** and only reset at **`strength <= 0.55`** (hysteresis band prevents double-taps).
3. **Poke Backplates & Spring Follow-Through:** Virtual air has no physical stop. If a button triggers at `z = 0` and lets the finger pass straight through the panel, users lose depth calibration. SOTA Poke buttons have:
   - Proximity ring from `+40mm` to `0mm`.
   - Visual cap depression from `0mm` to `-15mm` (triggering click + sharp haptic pulse + `2ms` crisp mechanical audio transient at `-12mm`).
   - **Hard collider backplate** clamping visual travel at `-20mm` so the button never inverts.
4. **Never Hard-Lock UI to the Camera (`Head-Locked = Nausea`):** Rigging a canvas as a child of the HMD camera causes instant vestibulo-ocular conflict. Always use **World-Locked**, **Body/Torso-Anchored**, or **Lazy-Follow (Tag-Along)** spring-damper solvers with deadzones (`±15°` angular deadzone before gently easing back into view).
