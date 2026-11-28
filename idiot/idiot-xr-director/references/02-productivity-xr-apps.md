# 02 — Standard Spatial Productivity & Multi-Window Workspaces

Spatial productivity apps solve the hardest endurance test in XR: **competing against a laptop or triple-monitor desk for knowledge work** (coding, writing, browsing, spreadsheets, whiteboarding, and meetings) over multi-hour sessions without causing "Gorilla Arm," neck strain, or blurry-text eye fatigue.

---

## 1. Benchmark Applications & Ecosystems Studied

1. **Apple visionOS Native Suite** (*Safari, Freeform, Keynote, Notes, Mac Virtual Display, JigSpace*) — The gold standard for effortless Gaze + Pinch ergonomics, material optics, and Ornament architecture.
2. **Fluid** — Standalone multi-window spatial browser & productivity OS on Quest / Horizon OS with room-anchored persistence and seamless hand/controller/keyboard switching.
3. **Immersed & Virtual Desktop** — Low-latency multi-monitor PC/Mac streaming, tracked keyboard passthrough portals, and curved monitor math for developers and editors.
4. **Meta Horizon OS Navigator (v74+) & Horizon Workrooms** — Curved 3-panel spatial dock, mixed-reality physical desk calibration, and spatial-audio avatar boardrooms.
5. **Campfire, Softspace & Spatial Miro/Figma** — Infinite 3D spatial canvases, clusterable knowledge cards, and hybrid 2D-tablet + 3D-hologram review workflows.

---

## 2. Deep Analysis: Interaction Models

### A. Zero-Effort "Eyes Aim, Fingers Rest in Lap" (*visionOS Paradigm*)
* **Why Early VR Productivity Died:** Holding arms outstretched at shoulder height to point a hand-laser at browser tabs causes **deltoid fatigue ("Gorilla Arm") within 3–5 minutes**.
* **How SOTA Works:**
  * **Targeting** is decoupled from **Actuation**: High-speed eye tracking (`<10ms` latency) handles 100% of cursor targeting; a micro-pinch of thumb + index resting comfortably on the user's thigh, armchair, or desk edge triggers click, drag, and scroll.
  * **Physics-Inertial Pinch Scrolling:** Pinch-and-flick `3cm` in the lap drives smooth momentum scrolling with rubber-band overscroll on a `2m`-wide window across the room.
  * **Fallback When Eye-Tracking Is Absent (*Quest 3 / Horizon OS / Fluid*):** Uses **Shoulder/Hip-Origin Indirect Pinch Ray** stabilized heavily with a $1\text{€}$ filter + cone-cast magnetic target snapping, *plus* seamless zero-click automatic switching to **Bluetooth Mouse, Trackpad, and Physical Keyboard** the instant a user touches their desk peripherals!

### B. Window Manipulation Grammar (Grab, Push-Pull Depth, Curved Resize)
* **Bottom Window Bar (Universal Standard):** Placing the window title/grab bar at the **top** of a tall virtual window forces uncomfortable upward neck pitch or high arm reach. SOTA spatial OSs (*visionOS, Horizon OS, Android XR, Fluid*) place a sleek pill-shaped **Window Grab Bar centered below the bottom edge** of every panel:
  * **Grab + Move:** Translates the window along a spherical/cylindrical shell centered on the user's head, automatically yawing/pitching the window normal toward the user's eyes (**Spherical Billboarding on Release**) so text is never viewed at an oblique, blurry shear angle.
  * **Push / Pull Depth:** Pushing the hand forward or rolling the mouse wheel/thumbstick while holding the grab bar slides the window between `0.8m` and `4.0m`, automatically scaling angular dimensions or transitioning smoothly from personal slate to wall-sized theater screen.
  * **Corner Resize Handles:** Hidden at rest to keep workspace calm; gracefully fade in as curved L-brackets only when gaze or pointer hovers within `40dp` of a panel corner. Aspect-ratio lock engages automatically for video/presentation surfaces while free-reflow responsive breakpoints trigger for apps/documents.

### C. Seamless Physical Peripheral Bridging (Keyboard & Desk Portals)
* **Tracked Keyboard Passthrough Cutout (*Immersed, Workrooms, visionOS*):** Even in 100% immersive environments (like Mount Hood on Vision Pro or an orbital station in Immersed), looking down at `>-25°` pitch smoothly feathers open a **feathered elliptical passthrough portal** around the user's real hands, coffee mug, and physical mechanical keyboard—or renders a sub-millimeter tracked 3D twin with live keycap highlight labels.
* **Cursor Teleportation Across Virtual Monitors (*Mac Virtual Display / Universal Control*):** Moving a physical trackpad cursor past the edge of a 4K virtual Mac display seamlessly hops the pointer directly onto native floating spatial windows (*Safari, Slack, Notes*) floating to its left and right!

---

## 3. Deep Analysis: User Interface (UI)

### A. Glassmorphism 2.0 & Adaptive Luminance Optics
* **Anatomy of a SOTA Spatial Window Material:**
  1. **Background Backdrop Blur:** Heavy multi-pass Gaussian/Kawase blur of passthrough/environment behind the panel so real-world clutter never competes with glyphs, while preserving ambient room color mood (warm wood tones vs cool daylight).
  2. **Specular Edge Rim (`1pt / 1.2 dmm`):** An angled gradient border (`rgba(255,255,255,0.38)` top-left $\rightarrow$ `rgba(255,255,255,0.06)` bottom-right) that gives the panel physical glass thickness (`~4–6mm` chamfered edge feel) without heavy opaque frames.
  3. **Gaze/Cursor Spotlight Shader:** A soft radial additive sheen (`radius ~80dp`, `opacity 0.08–0.14`) centered dynamically on the user's eye gaze or pointer ray intersection—giving subconscious confirmation of focus without noisy outlines.
  4. **Vibrancy Text & Controls:** Foreground text avoids harsh `#000000` on `#FFFFFF` (which causes halation/glare inside pancake & micro-OLED optics). Instead, SOTA uses **Light-on-Translucent-Charcoal** (`#F5F7FA` text on `rgba(28, 30, 36, 0.72)` glass) as the default spatial surface!

### B. Ornaments, Orbiters & Z-Axis Spatial Elevation
* Instead of cramming sidebars, top ribbons, and bottom tab bars *inside* a cramped rectangle, spatial UI explodes chrome outward onto Z-stepped satellite layers:
  * **Tab Rail (Left Vertical Ornament / Orbiter):** Floats `20–24pt` to the left of the primary window as a vertical icon pill; expands smoothly into icon + text labels when gazed at for `>150ms`, then collapses back to icons when eyes return to content!
  * **Contextual Action Toolbar (Bottom Ornament):** Straddles or floats `16–24pt` below the bottom window edge and **`+24mm` closer in Z**, casting a subtle ambient contact shadow onto the main panel behind it.
  * **Modal Sheets & Popovers:** Never spawn a new floating window 2 meters away. Modals push the parent panel `-40mm` backward in Z while dimming it by `25%`, presenting the centered modal card at `+30mm` forward Z—creating unmistakable physical hierarchy.

### C. Curved vs. Flat Panel Geometry & Super-Sampled Text
* **When to Curve:** Flat panels wider than **`45°` horizontal FOV** force the left and right edges geometrically farther from the user's eyes than the center, shrinking edge text and causing oblique astigmatism. SOTA ultrawide virtual monitors (*Mac Virtual Display Ultrawide, Immersed, Virtual Desktop*) bend along a **cylindrical radius equal to viewing distance ($R \approx 1.2\text{m} – 1.8\text{m}$)** so every pixel across a `110°` wraparound canvas sits equidistant from the cornea!
* **When NOT to Curve:** Standard single-app panels (`<35°` width) stay **strictly flat** so straight architectural/grid lines in UI design tools (Figma, spreadsheets, slides) don't appear barrel-distorted.
* **Anti-Shimmer Rendering Pipeline:** Productivity UIs mandate **anisotropic mipmapped render-textures (`4x–8x` MSAA + sharpening pass or compositor quad/cylinder layers)**—bypassing the standard 3D scene post-process buffer directly into the OS compositor (`OVROverlay` / `CompositionLayer`) for razor-sharp, sub-pixel text clarity!

---

## 4. Deep Analysis: User Experience (UX)

### A. Progressive Immersion Continuum ("Shared Space $\rightarrow$ Dialed Immersion")
* Binary "100% Real Room" vs "100% Sealed VR Void" is obsolete.
* **The Immersion Dial (*visionOS Digital Crown / Fluid / Immersed Dimmer*):** Users dial an angular immersion mask from `0%` (full passthrough room) $\rightarrow$ `50%` (`180°` serene nature backdrop directly behind the monitors while peripheral side vision and physical desk remain real passthrough) $\rightarrow$ `100%` (`360°` focus sanctuary for deep work). This cures claustrophobia and keeps coffee cups/doors visible in peripheral awareness.

### B. Room-Anchored Spatial Persistence ("Spatial Workspaces / Rooms")
* Having to rearrange 5 floating windows every time you put on the headset destroys daily habit formation.
* **SOTA UX (*Fluid, Horizon OS, visionOS 2+*):** Windows anchor persistently to physical room coordinates (`SpatialAnchor`). Users can pin a Slack panel beside their office door, a 3-screen coding rig above their physical desk, and a YouTube recipe browser over their kitchen counter—walking between rooms reveals each station waiting right where they left it.
* **Instant Recenter Escape Hatch:** Long-pressing the hardware Crown / Meta button for `1.0s` smoothly re-collects stray windows into a clean ergonomic arc `1.3m` in front of the current seated posture.

### C. Spatial Collaboration & Desk Calibration (*Workrooms, Keynote, JigSpace*)
* **3-Point / Pinch Desk Calibration:** Drawing one line along the front edge of any physical table maps a virtual collaborative desk onto real wood—giving users passive physical haptics when resting forearms or sketching with a reversed controller/stylus as a whiteboard marker!
* **Shared Anchor vs Personal View:** In multi-user spatial presentations (*JigSpace*, *Campfire*), a 3D jet turbine sits anchored on the center table (everyone sees the *exact same world coordinates* so pointing fingers align truthfully across the room), while each participant holds their own **private speaker-notes / control slate** invisible to others.

---

## 5. Distilled Rules for `idiot-xr` Skills (Productivity Track)

1. **Compositor Layer First for Text:** Any heavy text/code/document surface must target native OS compositor quad/cylinder layers or high-supersampled MSDF—never blurry default 3D world-space canvases.
2. **Dark Translucent Glass Default:** Never blast `#FFFFFF` full-bleed backgrounds across `50°` FOV; default to `70–80%` dark adaptive glass (`L* 12–18`) with `92%+` off-white typography and specular `1pt` rims.
3. **Bottom Grab Bar + Outbound Ornaments:** Keep window chrome *off* the content rectangle—bottom grab pill, gaze-expanding leftTab rail, and `+24mm` Z-elevated bottom toolbars.
4. **Lap-Rest Input & Peripheral Respect:** Every UI action must work with zero arm lift (gaze/indirect ray + lap pinch) AND seamlessly accept Bluetooth mouse/keyboard scroll/hover events without mode toggles.
5. **Curve Only Above `45°` Horizontal Arc:** Flat panels for `<35°` single windows; cylindrical `R = viewing_distance` wrap for ultrawide multi-column workspaces.
