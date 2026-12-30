# 01 — Industrial, CAD, Engineering & Medical XR Applications

Industrial XR is the most demanding testing ground for spatial design: users wear headsets for **1–4 hour engineering or training shifts**, manipulate **sub-millimeter parametric CAD or sterile surgical instruments**, and collaborate across **10-million-polygon OpenUSD digital twins**. Any toy-like gimmick or arm-fatiguing UI fails immediately on the factory floor or operating room.

---

## 1. Benchmark Applications Studied

1. **Siemens NX Immersive Designer (with Sony SRH-S1 Hardware)** — Native parametric B-Rep CAD engineering & tolerance inspection.
2. **Gravity Sketch** — Industrial/automotive 3D NURBS & Sub-D surfacing (used by Ford, Nissan, Reebok, Adidas).
3. **ShapesXR & Arkio** — Collaborative spatial UX prototyping, architectural massing, and volumetric CSG modeling.
4. **NVIDIA Omniverse XR & Resolve (AEC/BIM)** — Massive OpenUSD factory/plant digital twins, MEP clash detection, and on-site/remote issue review.
5. **Osso VR, FundamentalVR & PrecisionOS** — High-stakes orthopedic, laparoscopic, and robotic surgical simulation & assessment.

---

## 2. Deep Analysis: Interaction Models

### A. Asymmetric Bimanual Division of Labor ("Palette Hand + Precision Hand")
* **How SOTA Works:** Industrial apps reject symmetric "dual pistol" gaming controls. Following Yves Guiard’s **Kinematic Chain Theory** of human bimanual skill, the **non-dominant hand** sets the coarse spatial frame of reference and holds tool state, while the **dominant hand** executes high-frequency, sub-millimeter operations inside that frame.
  * **Sony SRH-S1 + Siemens NX:** Ships with an **index-finger Ring controller** on the non-dominant hand (used to grab, hold, rotate, and section the 3D CAD assembly) and a **pen-grip Stylus controller** in the dominant hand (held between thumb, index, and middle finger with precision pressure tip and tactile buttons for picking tiny CAD edges, fillets, and mates).
  * **Gravity Sketch:** Non-dominant hand holds the virtual turntable/model or summons the floating tool palette; dominant hand pulls 3D Bézier/NURBS curves with analog trigger pressure controlling stroke width or surface tension.
* **Why Amateur XR Fails:** Requiring users to point a shaky wrist-laser from `1.5m` away to click a `2mm` bevel edge on an engine block.

### B. "World-Grab" Two-Handed Navigation (Dollhouse $\leftrightarrow$ 1:1 Human Scale)
* **How SOTA Works:** Pioneered by *Gravity Sketch*, *ShapesXR*, and *Arkio*, grabbing empty air with **both grip buttons simultaneously** locks hands onto the fabric of space:
  * **Pulling hands apart / pushing together:** Continuously scales the user relative to the asset from **1:50 tabletop dollhouse** (bird's-eye overview of an entire factory line) to **1:1 full automotive/building scale** (sitting inside the car cockpit to test sightlines) up to **20:1 macro scale** (standing inside a watch gear mechanism or circuit board).
  * **Rotating hands around each other (steering-wheel motion):** Orbits the model around the midpoint between both hands.
  * **Horizon Lock Invariant:** Pitch/roll rotation is strictly clamped when in `1:1` architectural mode so the floor never tilts (preventing instant vertigo), whereas full 3-axis tumbling is unlocked when the model is scaled down to a `<0.5m` tabletop object!

### C. Precision Snapping, Axis Locks & Hybrid 2D/3D Constraints
* **Freehand 6DoF is terrible for engineering accuracy.** Humans cannot hold their hand steady in mid-air within `±0.5mm`.
* **SOTA Solutions:**
  * **Spatial Workplanes & Section Boxes (*Siemens NX, Omniverse, Arkio*):** Engineers drop a translucent reference plane onto a CAD face; all subsequent 6DoF stylus inputs project orthogonally onto that 2D plane with CAD snaps (midpoint, tangent, perpendicular, `5°` angular detents accompanied by micro-haptic ticks).
  * **Gear-Down Precision Modifier:** Holding a secondary modifier button scales hand-to-cursor translation by **`0.1x` ("Fine Mode")**, turning a `5cm` physical hand movement into a `5mm` CAD tolerance adjustment.
  * **Flip-Up Visor Continuity (*Sony SRH-S1*):** Engineers flip the micro-OLED visor up `90°` to type exact parametric formulas on their physical desktop monitor/keyboard, then flip down to inspect the live-synced assembly in 1:1 stereo—zero file export/import loop.

### D. Sterile & Tactile Procedural Interactions (*Osso VR, FundamentalVR*)
* **Zero Abstract Menus Mid-Procedure:** Surgeons cannot click "Equip Bone Saw" in a floating dropdown. They physically turn toward a diegetic **Mayo Stand** beside the operating table, pick up the instrument with natural grip orientation, and feel force-feedback/haptic resistance change dynamically as a drill bit passes from cortical bone (high resistance, high-frequency buzz) into cancellous bone (sudden drop in resistance—the exact tactile cue surgeons train to detect!).

---

## 3. Deep Analysis: User Interface (UI)

### A. Wrist, Forearm & Non-Dominant Hand Palettes
* **Visual Structure:** Compact, dark-tinted high-contrast panels (`#14161A` at `88%` opacity with crisp `1.5 dmm` matte borders—avoiding flashy glow that distracts from CAD surface reflections/zebra stripes).
* **Activation Hygiene:** Never always-visible! Activated only when **palm/inner-wrist rotates toward the user's gaze vector** (`dot(wristUp, toHead) > 0.75`), collapsing cleanly into a `12mm` watch strip the instant the wrist turns away.
* **Quick-Flick Radial Pie Menus:** Holding a thumb button and flicking `15mm` North/South/East/West switches between `Select`, `Measure`, `Section Plane`, and `Annotate` in `<180ms` without looking down at the hand.

### B. Diegetic CAD Callouts, Leader Lines & Inspection Billboards
* **Object-Anchored Annotations:** Measurement callouts (`Ø 24.05 mm ±0.02`), BOM metadata tags, and BIM clash pins attach directly to the exact 3D vertex via a crisp **anti-aliased 3D leader line** ending in a high-contrast anchor dot.
* **Y-Axis / Cylindrical Billboarding:** Callout cards rotate smoothly to face the user's camera (`billboard`), and apply **clamped Dynamic Angular Scaling** so labels remain readable from `0.5m` to `4.0m` without exploding into giant billboards or overlapping into an unreadable soup (distant pins collapse into numbered cluster badges).
* **X-Ray & Exploded View Shaders:** Selecting an internal sub-assembly automatically ghosts surrounding housing geometry to `12%` fresnel wireframe opacity rather than forcing the user to hide 40 layers manually in a tree view.

### C. Hierarchical Scene Graphs in 3D (*Siemens NX, Omniverse*)
* A 50,000-part CAD assembly tree is the one UI pattern where flat scrollable density still beats pure 3D icons. SOTA industrial apps mount a **detachable Spatial Inspector Slate** (`~420dp × 640dp`) that can either dock to the non-dominant forearm *or* tear off and float pinned in mid-air beside the machine, supporting pinch-scroll, search/voice filter, and bi-directional highlight (gazing/pointing at a physical bolt auto-scrolls the tree to that part).

---

## 4. Deep Analysis: User Experience (UX)

### A. Multi-User Avatar Presence & "Laser-Discipline" Etiquette
* In collaborative CAD reviews (*ShapesXR, Omniverse, Resolve*), 6 engineers standing around an engine with 6 permanent laser beams creates visual chaos ("lightsaber spaghetti").
* **SOTA UX Rule:** Remote collaborators render as clean head + expressive hands/torso (fading out gracefully if another avatar walks within `<0.45m` personal space). Pointers are **hidden by default** and only materialize when a user actively holds a **Point/Laser trigger**, projecting a soft surface-normal ring + user initials pill onto the CAD surface.
* **"Gather to Me" & "Sync Viewpoint" Modes:** A lead engineer can click **"Bring Team to My View"**, teleporting all collaborators cleanly along an arc around the exact sub-component (at identical scale!) without colliding avatars inside each other.

### B. Voice-First Spatial Issue Logging (*Resolve BIM*)
* Typing on a virtual laser keyboard inside a boiler room digital twin kills adoption. In *Resolve*, an inspector points at a pipe clash, holds one button, speaks *"2-inch clearance violation with HVAC duct"*, and releases: the system drops a 3D geolocated speech-transcribed pin + automatic stereoscopic screenshot directly synced to Autodesk Construction Cloud / Jira.

### C. Guided Training Telemetry: Coach Mode vs Assessment Mode (*Osso VR*)
* **Learn / Coach Mode:** Uses **Ghost Hands / Holographic Tool Silhouettes** pulsing in translucent cyan at the exact target surgical angle (`±2°` alignment ring turns green when locked), paired with a world-anchored step card positioned `25°` above the sterile field (just a glance up, never blocking the incision).
* **Test / Assessment Mode:** Strips all ghost prompts and floating steps completely—simulating real OR pressure—while silently recording time-to-completion, economy of motion (path length in meters), angular error, and tissue damage into a post-op spatial replay debrief.

---

## 5. Distilled Rules for `idiot-xr` Skills (Industrial Track)

1. **Enforce Asymmetric Bimanual Roles:** Non-dominant hand = World/Model anchor + contextual palette + modifier keys; Dominant hand = 1:1 precision cursor/stylus/tool + fine-mode gear-down (`0.1x`).
2. **Enforce Scale-Dependent Horizon Lock:** Free 3-axis orbit for `<0.6m` dollhouse models; strict Y-up gravity horizon lock the instant scale approaches `1:1` room/architectural immersion.
3. **High-Precision Visual Surfaces:** Neutral dark/slate UI chrome (`L* 10–18`) with zero bloom/neon so engineering color maps (FEA stress heatmaps, zebra reflections, medical tissue tones) remain color-accurate.
4. **Tear-Off Palettes:** Every wrist-anchored inspector must be grab-and-pin detachable into world space for sustained two-handed work.
5. **Zero Virtual Typing in Field Reviews:** Mandate voice-to-annotation + quick-tag chips + spatial snapshots over floating QWERTY keyboards.
