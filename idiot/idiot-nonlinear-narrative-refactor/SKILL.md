---
name: idiot-nonlinear-narrative-refactor
description: Refactor a game's story, structure and playable experience from linear, on-rails and monotonous into a "playable story with high player freedom" built on atomic content, scoped selection, preconditioned episodes, lead-based progression and a procedural evidence director (the architecture inkle described for Heaven's Vault). Audits the existing project, redesigns the narrative architecture, rewrites and expands the actual story content, wires the runtime systems, and builds an automated playthrough simulator to prove nothing dead-ends. Use this skill whenever the user wants to make their game less linear, add player choice or freedom, fix a boring or railroaded story, restructure quests or chapters, add branching or reactive dialogue, make choices matter, stop players getting stuck, remove backtracking or dead air, build a detective/mystery/investigation or exploration-driven narrative, or "rework the story" of any game, visual novel, interactive fiction, adventure, RPG or narrative jam project, even if they never say "non-linear" or "atomic".
---

# Idiot Non-Linear Narrative Refactor

Turn a game where the player asks **"What am I supposed to do?"** into one where they ask **"Yikes — what have I done?"**

You are not adding a branching tree to a linear game. You are replacing the tree with a different machine: a bucket of small, self-describing pieces of authored content, a selector that deals out only the pieces that make sense right now, episodes that unlock when the player has a *reason* to go there, and a director that quietly guarantees the player always has *just enough* leads to keep moving. Then you rewrite and expand the story so that it lives comfortably inside that machine.

This file is long on purpose. Read Part 0 and Part 1 fully before touching anything. Then work through the phases in order. Every phase ends with a concrete artifact; do not skip the artifacts, because later phases depend on them.

---

## Table of contents

- Part 0 — The philosophy (why this works)
- Part 1 — Operating rules for you, the agent
- Part 2 — Phase 1: Audit the existing game
- Part 3 — Phase 2: Design the target architecture
- Part 4 — Phase 3: Restructure the story (linear → atomic + episodic)
- Part 5 — Phase 4: Rewrite and expand the content
- Part 6 — Phase 5: Implement the runtime
- Part 7 — Phase 6: Automated playthrough testing
- Part 8 — Scope profiles (game jam / indie / large)
- Part 9 — Genre translation table
- Part 10 — Anti-pattern catalogue
- Part 11 — Final deliverables and report format
- Appendix A — Schemas
- Appendix B — Engine mapping
- Appendix C — Worked before/after example
- Appendix D — Glossary and sources

---

# Part 0 — The philosophy

## 0.1 The freedom axis

Classify games by the question the player is asking themselves, not by their feature list:

| Level | The player is asking | Feels like |
|---|---|---|
| No freedom | "What am I supposed to do?" | Hunting for the one thing the designer wants. Pixel-hunting, re-checking rooms, reading walkthroughs. |
| Some freedom | "What can I do?" | A menu of approaches. Pick stealth or combat, pick quest A or B. |
| High freedom | "Yikes, what have I done?" | Your actions had consequences you now own. The story is *yours*. |

The goal is the third level, sustained. Note: this is **freedom**, not **agency**. Agency implies the player can strategise toward a chosen outcome. Freedom means that in any moment the player can behave the way they want to behave, and the world responds and moves on. The world is allowed to be unfair, surprising and contextual; the *options* must be fair, predictable enough to feel natural, and always present.

## 0.2 The central oxymoron

A story is inherently unfree. Freedom is inherently bad at storytelling (free players muck about). The architecture in this skill resolves this by:

1. Making content **atomic** so non-linearity arises for free.
2. Using **scopes** so the most relevant content always surfaces first.
3. Using **episodes** to restore long-term structure and pacing.
4. Using **leads** with **preconditions** so episodes can be played in any order.
5. Using a **procedural evidence director** to control the unlock curve centrally, so the writers never balance information by hand and the player never gets stuck.
6. Using an **automated simulator** to make the resulting fragile system stable.

## 0.3 The three rules of freedom

Every decision you make in this refactor is checked against these:

1. **Every decision changes the game state.** If the player asks an NPC a question and can ask it again, the first asking never happened. If they return to a dialogue hub and see the same options, time did not move. If all choices funnel back into the same result, the choice did not happen. Even small state changes count (an NPC gets grumpy, a line is consumed, a mood shifts).
2. **There is always a way forward; nobody gets stuck.** Not just "no unwinnable states" — the player must never *feel* that they know they need to get through this door but don't know how. The moment that happens they drop back to "What am I supposed to do?", which is the lowest-energy state, and they will blame the game.
3. **There is no dead air.** No empty, fully-looted rooms to wander. No NPCs standing idle waiting for input. No backtracking to re-search. If nothing is happening, the game fills the silence with something meaningful or moves the player on.

## 0.4 Time always moves forward

Choices are permanent. Opportunity costs exist. Events can be missed. You cannot always go back. If you shout at the trader, you may lose the chance to bargain with him later. That is the whole point: a decision that can be undone did not affect the game state. The safety net is not "undo" — it is **redundancy**: there is always another route forward (see 0.5).

## 0.5 The redundancy invariant

> At every reachable state, the set of available forward routes is non-empty, and no single puzzle, conversation, item or character is the sole gate between the player and progress.

Closing doors is fine. Closing the *last* door is a bug. A Hitchhiker's-Guide-style "you didn't feed the dog a sandwich three hours ago, so now you can't win" is the failure mode this invariant exists to kill. Clues are like the shovels in *A Short Hike*: scattered in multiple places, and picking one up quietly retires the others.

## 0.6 Restricting the freedom to tell a bad story

Sometimes high freedom requires *removing* freedom. Players must not be able to go backwards into exhausted spaces or wander in circles. Once an episode is done and the player leaves with enough leads, that location closes. This is not a limitation on freedom; it is a protection of momentum.

## 0.7 Conservation of narrative momentum

The single principle above all others:

> At every moment, it should feel like **something is happening right now** *and* **something is about to happen**. Both at once.

Everything awkward the player does — failing a puzzle, repeating an action, getting lost, walking in and out of the same door — must be glossed over fast and turned into story where possible. If the player rattles a stuck door twice, the second rattle gets a different line ("Still stuck.") and now expresses the protagonist's frustration instead of the machine repeating itself. Errors must never pile up on screen. Games should not waste the player's time; they should surprise, delight, and **finish while the player is still leaning forward**.

## 0.8 Writers must be free to write

The structure exists so that writers can add a line, a joke, a whole side conversation, right up to release, without touching anything else, without breaking any tree, without rebalancing anything. If adding content is painful in your refactored architecture, the refactor has failed.

---

# Part 1 — Operating rules for you, the agent

1. **Preserve the soul.** Identify and protect the game's premise, protagonist, tone, themes, setting, art constraints and ending(s) the creator cares about. You are refactoring structure and expanding content, not replacing the author. When you rewrite a line, keep its voice. When you add content, match the existing voice. Record what you consider "sacred" in the audit and do not violate it without asking.
2. **Work in reversible passes.** Before modifying files, create a branch, a backup copy, or a `/_narrative_refactor_backup/` folder. Change one layer at a time (knowledge model → atoms → scopes → episodes → leads → director → tests). Keep the game buildable/runnable after each pass whenever possible.
3. **Write real content, never placeholders.** "TODO: write dialogue here" is a failed deliverable. If you add an atom, write its text. If you add an episode, write its arrival, its exploration content, its exits and its banter. If the volume is too big for one pass, finish a vertical slice fully before broadening.
4. **Prefer data over code for story.** Story logic should live in the narrative script/data (Ink, Yarn, JSON, YAML, Ren'Py, resources) as much as possible, not scattered through engine code. This is what makes headless simulation and fast writing possible.
5. **Respect the engine and the team.** Use the project's existing narrative tool if it has one. Only introduce a new tool when the existing one truly cannot express preconditions and scoped selection, and say so explicitly. Match code style and naming.
6. **Scale to the project.** Read Part 8 and pick a scope profile before Phase 2. A 48-hour jam game and a 20-hour adventure need very different amounts of this machine.
7. **Ask only when blocked.** If something is ambiguous but low-risk, decide, note the assumption in the report, and continue. Ask the human only for things that would be expensive to undo: changing the ending, cutting a character, changing the genre, adding new art/3D locations, or touching save-game compatibility.
8. **Never leave the player stuck while the refactor is in progress.** If a pass leaves some gates unresolved, add a temporary fallback lead so the game remains completable.
9. **Prove it.** The refactor is not done until the simulator (Part 7) has run and the invariants hold.

---

# Part 2 — Phase 1: Audit the existing game

Goal: understand exactly how linear the game is and where, before changing anything.

## 2.1 Inventory

Find and list:

- Narrative source files (scripts, dialogue files, cutscene data, quest definitions, localisation tables, design docs, READMEs).
- The narrative runtime: how dialogue is triggered, how quests advance, how flags/variables are stored, how saves work.
- Locations/levels/scenes and how the player moves between them.
- Characters (cast), items, interactables, collectibles.
- Existing state variables and flags.
- Endings and how they are chosen.
- Art/audio constraints: how many locations and characters actually exist and can be reused. Content you can add cheaply (text) vs expensively (3D rooms, voice).

## 2.2 Reconstruct the current story graph

Write out the actual flow as a list of beats: `B1 → B2 → B3 …`, marking:

- **Chokepoints**: beats that every player must pass through, gated by a single condition.
- **Funnels**: choices that converge immediately to the same result.
- **Repeatable dialogue**: options that can be chosen again with no change.
- **Static hubs**: dialogue hubs that look identical after an option is used.
- **Dead air**: locations/rooms the player can enter with nothing left to do; NPCs who only repeat a bark.
- **Backtracking demands**: places the player must return to with no new reason.
- **Single-item gates**: "need key X", "need password Y", with exactly one source.
- **Silent failures**: actions that do nothing or repeat the same "I can't do that" line.
- **Unflagged knowledge**: places where the protagonist acts on knowledge the player has not acquired, or fails to act on knowledge they have.
- **Hidden fail states**: places the game can become unwinnable.
- **Info dumps**: long unavoidable exposition.

## 2.3 Score linearity

Score each 0–3 (0 = terrible, 3 = excellent) and keep the table for the final report, so the before/after is measurable:

| Diagnostic | Question |
|---|---|
| D1 Decision impact | Does every player choice change persistent state? |
| D2 Time moves forward | Are dialogue options consumed and hubs updated? |
| D3 Route redundancy | Does every progress gate have ≥2 independent ways through? |
| D4 Order freedom | Can major chunks be done in different orders? |
| D5 No dead air | Is there always something meaningful to do or hear? |
| D6 No backtracking | Are exhausted spaces closed or made irrelevant? |
| D7 Reactivity | Does content acknowledge what the player did, knows and carries? |
| D8 Consequence | Can the player do something they later regret / own? |
| D9 Momentum | Are failures and repetitions converted into story? |
| D10 Authoring ease | Can a writer add a line without touching other content? |

## 2.4 Extract the story's DNA

Write down, in a few lines each:

- **The spine**: the one central question the whole game answers (e.g. "Where did the roboticist go, and why?").
- **The sacred list**: premise, protagonist identity, tone, themes, key reveals, ending(s), art constraints.
- **The cast**: each character's want, secret, and relationship to the protagonist.
- **The world facts**: the things a player can learn (these become knowledge states).
- **The mysteries**: open questions the game poses and when/whether it answers them.

**Artifact 1: `NARRATIVE_AUDIT.md`** containing 2.1–2.4.

---

# Part 3 — Phase 2: Design the target architecture

The target architecture has seven layers. Design all seven before rewriting content; it is the frame the content hangs on.

```
┌─────────────────────────────────────────────────────────────┐
│ 7. Automated simulator (proves 1–6 never dead-end)          │
├─────────────────────────────────────────────────────────────┤
│ 6. Evidence Director + unlock curve (controls pacing)       │
├─────────────────────────────────────────────────────────────┤
│ 5. Leads (reasons to go somewhere) → Episode preconditions  │
├─────────────────────────────────────────────────────────────┤
│ 4. Episodes (entry, exploration, min exit, max exit)        │
├─────────────────────────────────────────────────────────────┤
│ 3. Scopes: Moment > Room > Episode > Game (shadowing)       │
├─────────────────────────────────────────────────────────────┤
│ 2. Atoms (small authored content + preconditions)           │
├─────────────────────────────────────────────────────────────┤
│ 1. State model: world state + knowledge state + recency     │
└─────────────────────────────────────────────────────────────┘
```

## 3.1 Layer 1 — State model

Three kinds of state, all queryable from preconditions:

**World state** — where the player is, what they can see/touch, what they carry, what is open/closed, who is present, relationship values, moods, flags for things that happened.

**Knowledge state** — what the *player character* knows. This is the most important and most neglected layer. Model knowledge as **facts arranged in chains**, where later facts require earlier ones:

```
chest_exists → chest_is_locked → chest_key_is_with_guard → guard_drinks_at_tavern
```

Each fact has a state: `unknown`, `known`, optionally `suspected`, `confirmed`, `disproven`. Content asks things like "knows the chest is locked" and "does NOT yet know who has the key". A large narrative game may have hundreds to over a thousand knowledge states; a jam game might have 20–60. Track them all, because knowledge preconditions are what make content feel intelligent: you only get the option to lever the chest open with the poker if you have the poker, are near the chest, **and know it is locked** — otherwise why would you not just try to open it?

Also track what the player **needs** to know (the open questions) and which **leads** they are following.

**Recency** — "turns since X" queries. Every event, line, fact-learned and item-pickup records a timestamp (a turn counter, not wall-clock). Preconditions can then say "learned about the seal in the last 3 turns", "has not argued with the companion for 10 turns", "just tried the door". Recency is what lets conversations naturally feed off each other: a reply is only relevant if the topic was *just* raised; if the player wanders off, the reply dies and never comes back.

## 3.2 Layer 2 — Atoms

An **atom** is the smallest unit of authored content. It can be:

- a single line or bark
- an action on an object (examine, use, force, take)
- an option the player can pick
- a mini dialogue tree (a short exchange with its own little branches)
- a cutscene or set-piece trigger
- an animation/expression cue on a character

Every atom has (see Appendix A for the full schema):

- `id`, `scope`, `kind`
- `preconditions` — logical tests over world, knowledge and recency state
- `effects` — what it changes (facts learned, flags, items, relationships, leads granted, consumed atoms)
- `priority` / `salience` — tie-breaking within a scope
- `repeat` policy — once (default), N times, cooldown, or "replace-on-repeat" (a different variant the second time)
- `text` / content, with optional variants
- `tags` — free-form for queries and tooling

Atoms are **not connected to each other**. There is no tree. The game holds a bucket of atoms; at each beat, it asks "which atoms pass their preconditions right now?" and surfaces them. This is a shuffled deck where only relevant cards are ever dealt. Non-linearity is not authored — it is impossible to avoid.

The cost: you must state on each atom when it is inappropriate (in the dark? mid-argument? already knows the answer?). Layer 3 removes most of that cost.

## 3.3 Layer 3 — Scopes

Every atom lives in exactly one of four scopes. When selecting content, a higher scope **shadows** lower ones:

| Scope | Contains | Example |
|---|---|---|
| **Moment** | Content tied to what is happening *right now*: a conversation in progress, an argument, a set piece, a response to a line just spoken. | Replying to an accusation. |
| **Room** | Content tied to a physical place/area and its props. Includes dialogue that only makes sense standing here. | Pull the lever. "Where's the coffee?" |
| **Episode** | Content about the current episode/location/chapter as a whole, valid anywhere inside it. | Reflecting on the findings on this moon. Commenting on the city. |
| **Game** | Content valid any time: character development, world-building, synthesis across episodes, companion banter, bridging episodes. | The companion asks "What did you call your first robot?" |

Priority order: **Moment → Room → Episode → Game.** If there is a live moment, only moment content is offered. If not, room content first, then episode content, then game content fills gaps.

Why this matters:

1. **Relevance.** A cup with an ancient seal could trigger a line about the seal or a line about a friend who loves tea. Scopes mean the seal (room/episode) beats the tea friend (game) when it matters, and the tea friend only surfaces in a quiet moment.
2. **Fewer preconditions.** The scope says "only while in this room", so the atom does not have to.
3. **Trivial authoring.** Writing about the history of robots? Game scope. About this planet? Episode scope. About this door? Room scope. Takes no time to decide.
4. **No dead air.** Game scope is a reservoir that fills silence while travelling or when a room is exhausted, and it is where characters get to be people instead of quest dispensers.

## 3.4 Layer 4 — Episodes

Atoms give freedom but destroy long-term structure (content does not know *when* in the story it is). Episodes restore it. Think *Star Trek* episode or *Shadow of the Colossus* if you could find and fight the colossi in any order: you arrive somewhere, something self-contained happens, and you leave having moved the core narrative forward.

But — unlike classic episodic structure where "what happens in Vegas stays in Vegas" — **every episode must further the single continuous spine**. No standalone filler.

Each episode has:

- **Entry preconditions** — the reasons that allow it to be chosen (see Layer 5). An episode just sits there until its reasons are met.
- **Arrival** — establishes why we are here, what we hope to find, what tension exists.
- **Exploration** — the player wanders; room/episode/game atoms surface from the bucket based on state. The author does not control the order.
- **Minimum exit condition** — the earliest point where the protagonist can *reasonably* say "I want to leave now". It must be **narrative**, not mechanical: "I think I've seen enough", "I can't open that door anyway", "I've no idea why we came here", "We've cased the joint, let's go". Once met, leaving is offered.
- **Maximum exit condition** — the point where everything worthwhile is exhausted. The player should rarely see this. When reached, the world herds them out: the companion says "we've opened every cupboard, can we go?", lights go off, doors close, NPCs politely usher them to the exit. Like staff gently clearing a theme park at closing time.
- **Outputs** — facts learned, leads gained, relationship changes, consequences that later episodes react to.
- **Revisitability** — default: **not revisitable** once completed with enough leads. Only mark revisitable if the episode has a hub role or new content gated on later state.

Episode flow:

```
unlocked by leads → chosen by player → arrival → exploration (atoms)
  → min-exit reached → [player leaves OR keeps exploring]
  → max-exit reached → herded out → outputs applied → back to world/map
```

During any lull in an episode, game-scope content still flows in: talk about the last episode, connect this one to that one, banter.

## 3.5 Layer 5 — Leads

Borrowed from Raymond Chandler: Marlowe finds a laundry ticket in the dead man's coat, which takes him to the laundromat, where a woman takes him to the jazz club, where he gets hit on the head and wakes on the boat… Every location is unlocked by a **lead** found in a previous one.

A **lead** is a reason to go somewhere. Types:

- **Item lead** — an object traceable to a place (an old sword whose origin can be traced; a ring with an unknown king's seal).
- **Knowledge lead** — a fact pointing somewhere (a document mentions a library).
- **Contact lead** — a person worth visiting (a farmer you haven't checked on in a while).
- **Rumour lead** — something heard secondhand.
- **Consequence lead** — something your past actions caused (the guard you bribed is waiting).

An episode's entry precondition is satisfied by **any** of several leads. That is how one episode is the 3rd for one player, the 10th for another, and never found by a third, and the author has no control over that order unless they explicitly add a precondition.

**Rule: every non-starting episode must be reachable via at least 2 independent lead sources** (3+ for spine-critical episodes). There are always more possible clues than a player could need.

This is how a small number of locations generates a fully non-linear flow: 15 locations can produce countless orderings, and you always have something new to offer without building a new level.

## 3.6 Layer 6 — Evidence Director and the unlock curve

The problem with atomised content in a detective/exploration structure: some players are thorough "Roombas" who vacuum every corner and drown in redundant clues; others are skimmers who miss everything and get stuck. Both have a bad time. We want every player to have **just enough**.

Solution: make (some) evidence **procedural and generated on demand**. The author marks **evidence spots** ("a good place to find something: inside the coat", "under the bed", "in the drawer"). When the player searches a spot, the Director decides at that moment what — if anything — is there by **triangulating three questions**:

1. **What makes sense here?** (Diegetic fit.) A coat can hold a laundry chit, a matchbook, a boat ticket. It cannot hold a rifle or a tiger-skin rug.
2. **What does the story need?** (Pacing.) Which episode should the player be nudged toward next? Which lead are they short of?
3. **What does the game need?** (Variety.) We have handed out three laundry tickets; give something else.

The intersection becomes the find: "An ancient ring bearing the seal of an unknown king" — small, found where small things are found, points to the palace the story wants them to visit, and is interesting.

When the player already has enough leads, the Director returns **nothing**, and the character says so gracefully ("Nothing here.") — which is the player's cue to stop farming and move on.

Consequences:

- **No need to scour locations.** Look in the interesting places and you'll find what you need. Things are always in the last place you look because the Director *puts* them there.
- **Central control of pacing.** The **unlock curve** lives in one piece of code: how many episodes are available at once, how fast new ones open. Tweak it once and it affects every possible playthrough regardless of order.
- **Writers don't balance information.** Writers can put in hand-authored leads freely ("the jazz singer is in the laundromat and talks about the club"). The Director sees the player already has a lead to the club and gives less procedural evidence for it — maybe a single matchbook. No redundant clue-piles.
- **Better players are still rewarded.** Following richer hand-authored leads gets better, more interesting, authored content than the procedural fallback.
- **Procedural items become narrative.** Because the whole system is precondition-based, generated items can carry authored content: sell the ring at a shop and get a specific story beat; open a found book and read something; carry a crystal knife and unlock a crystal-knife joke. That content may never surface for a given player. That's fine — keep throwing it in.

**Unlock curve target** (default, tune per game): the player should see about **3 available destinations at any time** — never 1 (railroad), rarely more than 4 (choice paralysis, Witcher-style 20-side-quest fatigue). Hold steady through the middle, then **narrow toward the end** so the player feels funnelled toward one grand prize.

**Fallback grind:** for players who extract nothing from episodes, the open world/hub can yield a low-value procedural lead through some simple action (searching, asking around, travelling), so even the least engaged player is never stuck. It should be clearly less rewarding than following authored leads.

**Guard rails:** the generator will produce nonsense ("a chipped antlered jug shaped like a rabbit"). Keep generated vocabularies curated and small, add negative rules, and read generated output in simulator transcripts.

## 3.7 Layer 7 — Selection rules and UI guard rails

- **Option cap**: never show more than N options at once (default 4–5 player-facing). Rank by scope, then priority, then recency, then novelty.
- **Consumption**: an atom with `repeat: once` is removed when used. Hubs therefore always change.
- **Replace-on-repeat**: actions that can be repeated (rattling a door) get a variant chain: first attempt → "Still stuck." → frustrated/comic line → silence + hint lead.
- **Leave-is-always-an-option** once min-exit is met.
- **Idle filler**: if the player has done nothing for X seconds/turns and no moment is active, surface a game- or episode-scope atom (companion musing, connecting threads).
- **Never display errors in a pile.** Failed actions get one in-character response and then get out of the way.

**Artifact 2: `NARRATIVE_ARCHITECTURE.md`** — state model (fact list + chains), scope rules, episode list with entry/exit conditions, lead graph, Director parameters, unlock curve target, option caps, and the chosen engine mapping (Appendix B).

---

# Part 4 — Phase 3: Restructure the story (linear → atomic + episodic)

This is the decomposition. Follow the steps in order.

## Step 1 — Write the spine and the endgame funnel

- One central question. Several sub-questions that, when answered, resolve it.
- Decide which sub-questions are **spine-critical** (must be answerable before the finale) and which are **optional depth**.
- Decide the finale's **entry condition** in terms of knowledge, not order: "knows at least 3 of the 5 truths" or "has found where the roboticist went by any route". Different combinations of known facts should colour the finale differently.
- If the original game has multiple endings, re-express each as a function of accumulated state (relationships, knowledge, consequences), not of a single last-minute choice.

## Step 2 — Cut the linear script into episodes

Take the beat list from the audit. Group beats into episodes using location and dramatic unit. For each, write an **Episode Card**:

```
EPISODE: <id> — <title>
Location(s)/rooms: …
Dramatic question of this episode: …
Spine contribution (what sub-question it advances): …
Entry leads (≥2, ideally 3): …
Arrival beat: …
Key discoveries (facts this can teach): …
Evidence spots: …
Characters present + their wants here: …
Possible decisions & consequences: …
Min exit (narrative line): …
Max exit (herding method): …
Leads it can output (where it can point next): …
Revisitable?: …
Order-sensitivity notes (what changes if this is visited early vs late): …
```

**Order-independence pass:** for each episode, ask "What if this is the first episode played after the prologue? What if it's the last?" Any fact the episode *assumes* the player knows must either become a precondition on that specific atom, or be taught inside the episode, or the atom must have variants for knows/doesn't-know.

Keep a **prologue** (fixed, teaches the verbs and establishes the spine) and a **finale** (gated by knowledge). Everything in between should be as order-free as the story allows. Some sequencing is fine — enforce it with explicit preconditions only where the drama truly requires it (e.g. "the betrayal episode needs the companion relationship to have been established").

## Step 3 — Dissolve every chokepoint

For each chokepoint found in the audit:

| Linear pattern | Refactor |
|---|---|
| Need key X from NPC Y | Key, lockpick, alternative entrance, persuade guard, overheard code, Director-generated lead — any of these opens progress. Or make the locked door optional and route the spine elsewhere. |
| One puzzle blocks the story | Puzzle becomes *one* of several ways forward. Solving it gives richer content; failing or ignoring it still yields a lead. Repeated attempts become narrative (frustration, companion help, a hint lead). |
| One conversation gives the crucial clue | The clue is also findable as evidence, from another character, in a document, or synthesised from two other facts in game-scope reflection. |
| Must do A then B then C | A, B, C become episodes each unlocked by multiple leads; any order; content inside references what's already known via preconditions. |
| Fail state (death/game over → reload) | Fail forward: the failure becomes a consequence (captured, injured, lost an item, an NPC now distrusts you) and a new lead. |
| Mandatory backtrack | Remove it; bring the needed content to the player (a messenger, a found document, a companion remembering) or make the original episode close and grant the lead on exit. |

## Step 4 — Convert scenes into atoms

For each existing scene/dialogue:

1. **Explode it** into the smallest independently meaningful pieces (lines, exchanges, actions).
2. For each piece, decide its **scope**.
3. Write its **preconditions**: what world state, knowledge and recency make it appropriate; what makes it inappropriate (already knows the answer; mid-argument; in the dark).
4. Write its **effects**: facts taught, flags set, leads granted, relationship shifts, atoms consumed or unlocked.
5. Set its **repeat policy** (default once).
6. **Re-link conversation flow via recency**, not via tree edges: a reply atom requires "topic X raised within last 1–2 turns". If the player moves on, the reply dies.
7. Keep genuinely tight sequences (a set piece, a confrontation) as a **moment-scope mini-tree** — small trees inside atoms are fine.

## Step 5 — Build the lead graph and check redundancy

Draw a directed graph: nodes = episodes, edges = leads that can be obtained in A and unlock B (also edges from the hub/world for fallback leads). Check:

- Every non-start episode has in-degree ≥ 2 from *different* sources.
- From every episode, the player can exit with at least one lead to an unvisited, unlockable episode **or** to the finale.
- No cycle requires revisiting a closed episode.
- The finale is reachable from every reachable state.

## Step 6 — Design consequences ("Yikes, what have I done?")

For every meaningful decision point, define:

- **Immediate** response (the moment).
- **Persistent** state change.
- **Downstream echo**: at least one later atom somewhere else that reacts. The bigger the choice, the more echoes and the further away.
- **Opportunity cost**: what this closed. (Shouting at the trader closes bargaining with him; it should open something else — intimidation, a different informant, a grudge that becomes a plot thread.)
- **No dead branch**: every closed door has a sibling open door (redundancy invariant).

Aim for a mix: small, frequent consequences (moods, consumed options, remarks) everywhere; a handful of large, surprising ones the player will own and talk about.

**Artifact 3: `STORY_STRUCTURE.md`** — spine, episode cards, lead graph (as a list or Mermaid diagram), chokepoint resolution table, consequence map.

---

# Part 5 — Phase 4: Rewrite and expand the content

This is where the game becomes good. You are expected to **edit existing lines, rewrite whole scenes, and write substantial new content**.

## 5.1 Writing rules for atoms

1. **Write each atom to stand alone.** It may appear in any order relative to others. Don't open with "As I said earlier" unless a precondition guarantees the earlier thing happened.
2. **Handle the knows/doesn't-know split explicitly.** If a line refers to a fact, either precondition it on the fact or write a variant for both states. "Handle the fact that the player might already have been to the jazz club. Handle the fact that they might not know what jazz is. That's your job."
3. **Short.** Atoms are a sentence to a short exchange. Long exposition becomes several atoms gated by curiosity (the player has to ask, and can stop asking).
4. **Every option is a real decision.** If two options lead to the same result, either merge them or make their outcomes differ (even subtly: mood, knowledge, a remark later).
5. **Options express character.** Offer ways of *being* (kind, sharp, curious, evasive, flippant), not just routes. That is what freedom feels like moment to moment.
6. **Consume and replace.** After an option is used, it's gone; if the topic continues, the follow-up option should read differently so the hub visibly moves on.
7. **Repetition is narrative.** Second attempt, third attempt: escalate, joke, show frustration, then offer a hint or alternative. Never print the same failure twice.
8. **Write the "nothing here" lines.** For the Director's empty result, write a pool of in-character dismissals, so absence of evidence is still momentum.
9. **Body language and expression.** Add cues to atoms (glance, sigh, step back, companion's light flickers) — cheap, independent of art pipeline where possible, high value.
10. **Voice consistency.** Keep a short voice guide per character in the architecture doc and check every new line against it.

## 5.2 Content quotas (default per episode; scale with Part 8)

| Content type | Minimum per episode |
|---|---|
| Arrival atoms (incl. variants for how/why you came — which lead brought you) | 2–4 |
| Room interactables with real content | 3–8 per room |
| Discoverable facts | 3–6 |
| Evidence spots (Director-driven) | 3–6 |
| Hand-authored leads out | ≥ 2 |
| Episode-scope reflections | 4–8 |
| Decisions with consequences | ≥ 1 significant, several small |
| Replace-on-repeat chains | for every repeatable action |
| Min-exit lines (varied by how you got there) | 2–3 |
| Max-exit herding sequence | 1 |
| "Echo" atoms elsewhere reacting to this episode | 2–5 |

## 5.3 The game-scope reservoir (never skip)

This is what makes characters alive and kills dead air. Write a large pool of game-scope atoms, gated loosely by knowledge, relationship and recency:

- **Companion curiosity** — questions independent of the player's goals ("What did you call your first robot?"). These make NPCs feel sentient.
- **Synthesis** — the protagonist connects two facts from different episodes ("The seal on that ring… it matched the one in the library").
- **Bridging** — talk about the last episode, anticipate the next.
- **Backstory reveals** — small, earned by relationship level.
- **Running jokes and callbacks** to the player's past choices.
- **Reaction to the player's style** — if they have been rude repeatedly, the companion comments; if kind, warmth grows; extreme play gets extreme content (an epic slanging match, or tender moments).
- **Travel/hub chatter** — content for transitions and the map.

Target: at least as many game-scope atoms as there are episodes × 5, and keep adding. Writers should be able to keep adding these until release without breaking anything.

## 5.4 Rewriting existing linear dialogue — procedure

For each existing conversation:

1. List what information it conveys and what it changes.
2. Turn each piece of information into a fact; decide which are essential to the spine.
3. Turn the conversation into a **hub of topics** gated by knowledge (you can only ask about what you know of).
4. Make each topic consumable; add follow-ups gated by recency.
5. Add at least one **stance choice** (how the protagonist treats this person) with a lasting relationship effect.
6. Add a **closing condition**: the NPC can end the conversation (grumpy, busy, leaves) based on state — characters who get annoyed eventually wander off.
7. Make sure essential spine facts are *also* available somewhere else (redundancy).
8. Add **echo atoms**: lines elsewhere that react to how this conversation went.

## 5.5 Expanding the story — what to add

Beyond converting, actively add:

- **New episodes** using existing locations in new states (night, after an event, different occupants) — reuse art, multiply story.
- **Alternative routes** for each chokepoint (Part 4 Step 3).
- **Side threads** that still feed the spine (no standalone filler: every side thread should yield a lead, a fact or a relationship change that matters).
- **Character arcs** expressed as relationship-gated atom ladders.
- **Missable events** — timed or state-gated scenes that some players never see, giving the "my story" feeling and replay talk.
- **Procedural-item narratives** — authored content for generated objects (selling them, reading them, using them, jokes about them).
- **Finale variants** coloured by which truths are known and how relationships stand.

## 5.6 Editing pass checklist (run on every file you touch)

- [ ] No atom assumes knowledge it doesn't check for.
- [ ] No hub looks the same after use.
- [ ] No option is a funnel in disguise.
- [ ] No repeated failure prints the same line.
- [ ] Every spine fact has ≥ 2 sources.
- [ ] Every new line matches the character's voice.
- [ ] Every episode has min-exit, max-exit, ≥2 leads out.
- [ ] Game-scope pool grew.
- [ ] Typos, tense, names consistent.

**Artifact 4:** the rewritten and expanded narrative content in the project's native format, plus `CONTENT_CHANGELOG.md` listing what was rewritten, added, cut (and why).

---

# Part 6 — Phase 5: Implement the runtime

Keep logic data-driven and testable headlessly. Below is engine-agnostic pseudocode; map it to the engine using Appendix B.

## 6.1 Core state

```pseudo
State:
  turn: int
  world: map<string, value>          # flags, items, positions, relationships, moods
  knowledge: map<factId, FactState>  # unknown | suspected | known | confirmed | disproven
  history: map<eventId, int>         # eventId -> turn it last happened
  consumed: set<atomId>
  atomUseCount: map<atomId, int>
  leads: set<leadId>
  episodesDone: set<episodeId>
  currentEpisode, currentRoom, currentMoment
  directorLog: list                  # what the Director generated, for variety rules

turnsSince(eventId) = history has eventId ? (turn - history[eventId]) : INFINITY
```

## 6.2 Precondition evaluation

Support at least: equality/comparison on world values, `knows(f)`, `!knows(f)`, `has(item)`, `near(object)`, `canSee(object)`, `turnsSince(e) < n`, `relationship(c) >= n`, `episodeDone(e)`, `lead(l)`, boolean `and/or/not`. Keep the expression language small and readable for writers; writers must be able to read and write preconditions inline with the text.

## 6.3 Selection

```pseudo
function availableAtoms(state, kind):
  for scope in [MOMENT, ROOM, EPISODE, GAME]:
    if scope == MOMENT and state.currentMoment == null: continue
    pool = atoms where atom.scope == scope
                 and atom.kind == kind
                 and inScopeContext(atom, state)      # right room / episode / moment
                 and not exhausted(atom, state)       # repeat policy
                 and evalAll(atom.preconditions, state)
    if pool not empty:
      if scope == MOMENT: return rank(pool)           # moments fully shadow
      result += rank(pool)
      if count(result) >= OPTION_CAP: break           # room shadows episode shadows game
  return top(result, OPTION_CAP)

rank(pool): sort by priority desc, then recency relevance, then novelty (never-seen first), then stable random
```

Shadowing variants: strict (only the highest non-empty scope) is best for **lines/barks**; additive-with-cap (fill from higher scopes first) is best for **player options**. Choose per `kind`.

## 6.4 Firing an atom

```pseudo
function fire(atom, state):
  present(atom.content, variantFor(atom, state))
  apply(atom.effects, state)                # facts, flags, items, leads, relationships
  state.history[atom.id] = state.turn
  for tag in atom.emitsEvents: state.history[tag] = state.turn
  state.atomUseCount[atom.id] += 1
  if atom.repeat == ONCE: state.consumed.add(atom.id)
  state.turn += 1
```

## 6.5 Idle / dead-air filler

```pseudo
onIdle(seconds or turns):
  if state.currentMoment == null:
    line = availableAtoms(state, BARK) restricted to [EPISODE, GAME] scopes, top 1
    if line: fire(line)
```

Throttle it so it never chatters over the player (cooldown; skip if the player is mid-interaction).

## 6.6 Episodes

```pseudo
function availableEpisodes(state):
  return episodes where not done(ep) or ep.revisitable
                   and anySatisfied(ep.entryReasons, state)

function canLeave(state): eval(currentEpisode.minExit, state)
function mustLeave(state): eval(currentEpisode.maxExit, state)   # usually "no unexhausted content worth showing"

onEpisodeTick:
  if canLeave and not offeredLeave: offer leave atom (narrative line) ; offeredLeave = true
  if mustLeave: start herding sequence (companion nudge → environment closes → auto-exit)
```

A practical `maxExit`: "no room/episode atoms of kind ACTION or OPTION remain with priority ≥ threshold AND Director returns nothing for remaining spots".

## 6.7 Evidence Director

```pseudo
function searchSpot(spot, state):
  if leadsAvailableCount(state) >= curve.targetAvailable(state.progress) and spotHasNoAuthoredContent(spot):
    return nothingHereLine()

  candidates = []
  for target in episodesWantingLeads(state):           # unlockable-but-not-yet-unlocked, spine-weighted
    for item in evidenceVocabulary:
      if fits(item, spot) and pointsTo(item, target) and passesNegativeRules(item):
        score = storyNeed(target, state)                # pacing / unlock curve / spine priority
              + varietyBonus(item, state.directorLog)   # avoid repeating categories
              - redundancyPenalty(target, state)        # player already has authored lead → less needed
        candidates.add((item, target, score))

  if candidates empty: return nothingHereLine()
  pick = weightedTop(candidates)
  grantItem(pick.item); grantLead(pick.target)
  log(pick)
  return discoveryLine(pick.item, spot)
```

`curve.targetAvailable(progress)`: e.g. 2 at the start (after prologue), 3 through the middle, tapering to 2 then 1 (the finale) at the end. Expose it as data.

Hand-authored evidence always takes precedence over procedural evidence at a spot.

## 6.8 Saves and migration

The new state model is bigger. Version the save format. If old saves exist, either write a migration (derive facts from old flags) or explicitly declare old saves incompatible in the report.

## 6.9 Debug tooling (build it — it pays for itself)

- An in-game debug panel listing: current scope stack, available atoms per scope with failed preconditions explained, knowledge state, leads, available episodes, unlock curve status.
- A "why not?" query: given an atom id, list which preconditions fail.
- Hot-reload of narrative data if the engine allows.

**Artifact 5:** the runtime code/data, wired in, with the debug panel.

---

# Part 7 — Phase 6: Automated playthrough testing

Atomised, non-linear content chains are **fragile**. Classic free narrative games failed when players didn't play the way the designer expected: dead ends, loops, nothing left to do. The fix is to turn the whole narrative into a program that plays itself.

## 7.1 Build a headless simulator

Run the narrative logic (ideally the same script/data and selection code the game uses) without the engine's rendering. Abstract the world layer to a tiny model: rooms, adjacency, props, episode map. Then have bots play to the end thousands of times.

Bots:

- **Random bot** — picks uniformly among available options/moves. Finds edge cases. Note: random play is a terrible model of humans (up the stairs, down the stairs, up the stairs, ignores the giant shiny plot object) — that's useful for robustness, not for coverage.
- **Greedy/curious bot** — prefers unseen content and leads. Better coverage.
- **Roomba bot** — searches every spot. Tests the Director's "nothing here" behaviour and max-exit herding.
- **Skimmer bot** — leaves at min-exit immediately. Tests that the least thorough player still finishes.
- **Persona bots** — always kind / always rude / always picks the first option. Surfaces extreme-play content.
- **Directed bots** — forced to visit a specific side thread (debug-only code), for coverage of content that random play misses.

## 7.2 Invariants (fail the run if any break)

1. **Completion**: every run reaches an ending within a max turn budget.
2. **No dead end**: at every step, there is ≥1 available action, and outside the finale ≥1 forward route (lead to unvisited episode or finale).
3. **No soft-lock loop**: no state repeats N times without progress (detect via state hashing).
4. **Unlock curve**: available-destinations count stays within [min, max] of the target curve (report distribution).
5. **Option cap**: never more than OPTION_CAP options shown.
6. **Consumption**: no `once` atom fires twice.
7. **Knowledge consistency**: no atom fires that references a fact the player doesn't know (lint via tags: `refers: [factId]` must be ⊆ known).
8. **Exit sanity**: min-exit always reachable within each episode; max-exit herding triggers when appropriate.
9. **Redundancy**: for each spine fact, runs show it learned via ≥2 different sources across the population.

## 7.3 Outputs

- **Transcripts** — readable logs of each run. Read a sample. Transcripts are a drafting tool: spot weak lines, awkward segues, missed joke opportunities, typos, and content you never see when playing the same way yourself.
- **Coverage report** — % of atoms ever fired; list of never-fired atoms (either unreachable → fix preconditions, or rare → fine but intentional).
- **Order report** — distribution of the position each episode was played in.
- **Dead-end report** — failing state dumps with the last 20 actions.
- **Director report** — what was generated, how often, any nonsense combinations.

## 7.4 Loop

Run → fix → rerun. Make it a single command (and nightly if the project has CI). The simulator also lets you push logic complexity further, because you're no longer terrified of trivial mistakes.

Limits to state in the report: the simulator does not understand meaning (it won't notice you called a character the wrong name — read transcripts); it doesn't test the 3D/visual layer (props behind collision, cameras in bushes); it's extra code that can drift from the game — keep shared logic shared.

**Artifact 6:** simulator code + one-command runner + latest reports.

---

# Part 8 — Scope profiles

Pick one before Phase 2 and state it in the report.

## 8.1 Game jam (24–96 hours, tiny team)

Do the minimum that delivers the *feel*:

- Knowledge state: 15–40 facts, simple flags.
- Atoms with preconditions in a single data file (JSON/YAML/Ink/Yarn).
- Scopes: Room + Game at minimum; add Moment for conversations; Episode can equal "level".
- 3–5 episodes, prologue + finale fixed, the middle 2–3 order-free, each reachable by 2 leads.
- Director: skip procedural generation; instead **hand-place redundant clues** (2–3 per lead) and use a simple rule — picking up one clue for a lead retires its siblings (the *A Short Hike* shovel trick). Plus a fallback hint lead from the companion if the player is stuck for X seconds.
- Consequences: 2–3 memorable decisions with visible echoes in later episodes and the ending.
- Game-scope reservoir: 20–40 companion/protagonist lines. Highest value-per-minute content you can write.
- Testing: a tiny script that random-walks the narrative data 1,000 times and checks completion. Even 50 lines of code is worth it.
- Prioritise a polished vertical slice over breadth. A short game that respects momentum beats a long one that doesn't.

## 8.2 Small indie (months)

Full architecture; Director with a small curated vocabulary; 8–20 episodes reusing locations in multiple states; 200–1500 facts; nightly simulator.

## 8.3 Large production

Full architecture plus: writer tooling (inline precondition linting, "why not?" queries in the editor), localisation-aware atom IDs, Director tuning dashboards, CI simulation gating merges.

---

# Part 9 — Genre translation table

The architecture was demonstrated on an archaeology/detective adventure, but it generalises. Map the concepts:

| Concept | Detective/mystery | Exploration/adventure | RPG/quest | Horror | Romance/social | Mythic/folk storytelling | Visual novel |
|---|---|---|---|---|---|---|---|
| Fact | Clue, testimony | Lore, map knowledge | Quest info, faction secrets | What the monster is, rules of survival | What you know about each person | Verses/motifs of the myth discovered | Route-relevant knowledge |
| Lead | Laundry ticket | Rumour of a ruin | Letter, contact, bounty | A sound, a door ajar, a diary | An invitation, a mutual friend | A fragment pointing to the next tale | A flag unlocking a scene |
| Episode | Crime scene, suspect | Site/region visit | Quest location | A night, a room, a chase | A date, a party, an event | A panel/chapter of the tale | A day, a scene cluster |
| Evidence spot | Coat pocket, drawer | Ruins, chests | Bodies, desks | Hiding places | Phone, belongings, conversation topics | Painted panels, objects, songs | Investigable background props |
| Min exit | "Seen enough" | "We've mapped it" | "Got what we came for" | "We need to get out" | "It's getting late" | "That part of the tale is told" | Natural scene end |
| Max exit | Herded out | Weather/night closes in | Guards, closing time | The monster arrives | Host ends the party | The narrator moves on | Day ends |
| Consequence | Suspect clams up | Path collapses | Faction hostile | Someone dies | Relationship shifts | The tale is retold differently | Route locks/unlocks |
| Game-scope banter | Partner theorising | Companion musing | Party banter | Survivor whispers | Inner monologue | The storyteller's asides | Character side chat |

When the source game isn't investigation-based, the "lead" is still the same thing: **a reason the player wants to go somewhere next**, and there must always be more than one.

---

# Part 10 — Anti-pattern catalogue

Find and kill each of these:

1. **The funnel** — 3 options, same outcome. Fix: real divergence or merge.
2. **The amnesiac hub** — same options after use. Fix: consume and replace.
3. **The groundhog NPC** — repeats the same bark forever. Fix: consumed barks, mood, NPC leaves.
4. **The single key** — one item gates progress. Fix: redundancy.
5. **The cheese-sandwich doom** — missed trivial thing → unwinnable later. Fix: redundancy invariant + simulator.
6. **The pixel hunt** — progress requires finding a tiny object. Fix: Director puts what's needed where the player looks.
7. **The Roomba reward** — thorough players drown in redundant clues. Fix: Director suppresses redundant evidence.
8. **The empty museum** — explorable rooms with nothing left. Fix: max-exit herding; non-revisitable episodes.
9. **The backtrack** — return to an old area for no new reason. Fix: close it; bring content to the player.
10. **The error pile** — repeated failure messages stacking up. Fix: replace-on-repeat chains.
11. **The quest-log wall** — 20 available objectives. Fix: unlock curve ~3.
12. **Standalone filler** — side content that doesn't touch the spine. Fix: every thread yields a lead, fact or relationship change.
13. **The omniscient protagonist** — acts on info the player never got. Fix: knowledge preconditions.
14. **The oblivious protagonist** — fails to act on info the player has. Fix: knowledge-gated options (force the chest once you know it's locked).
15. **The info dump** — unavoidable exposition. Fix: curiosity-gated atoms.
16. **The reload fail state** — game over → replay. Fix: fail forward.
17. **The silent world** — nothing happens while travelling or idle. Fix: game-scope reservoir + idle filler.
18. **The undo button** — decisions reversible by revisiting. Fix: permanence; opportunity cost.
19. **The tree-insertion tax** — adding a line requires restructuring a tree. Fix: atoms.
20. **The untested freedom** — non-linear content never machine-played. Fix: simulator.

---

# Part 11 — Final deliverables and report format

When finished, the project should contain:

1. `NARRATIVE_AUDIT.md` (Phase 1)
2. `NARRATIVE_ARCHITECTURE.md` (Phase 2)
3. `STORY_STRUCTURE.md` (Phase 3)
4. Rewritten/expanded narrative content in native format + `CONTENT_CHANGELOG.md` (Phase 4)
5. Runtime implementation + debug panel (Phase 5)
6. Simulator + reports (Phase 6)
7. `REFACTOR_REPORT.md` with:
   - Scope profile chosen and why.
   - Sacred list and confirmation nothing on it was violated (or what was changed with permission).
   - Before/after diagnostic scores (Part 2.3 table, both columns).
   - Counts: facts, atoms by scope, episodes, leads, average inbound leads per episode, consequences, game-scope atoms, words written/rewritten.
   - Simulator results: runs, completion %, dead ends found/fixed, coverage %, episode order distribution, unlock-curve distribution.
   - Assumptions made without asking.
   - Known limitations and recommended next steps (what to write next, where art reuse could add episodes, what to playtest by hand).
   - **How to add content** — a short guide for the team's writers: how to write an atom, choose a scope, add preconditions, run the simulator.

---

# Appendix A — Schemas

Formats are illustrative (YAML). Use the project's native format; keep the fields.

## A.1 Fact

```yaml
id: chest_locked
text: "The chest in the study is locked."
requires: [chest_exists]          # chain parent(s)
spine: false
sources: [study_try_open, maid_mentions_lock]   # for redundancy auditing
```

## A.2 Atom

```yaml
id: study_force_chest_poker
scope: room
context: { episode: manor, room: study }
kind: action                      # line | bark | option | action | tree | cue | cutscene
priority: 50
repeat: once                      # once | n:3 | cooldown:5 | variants
preconditions:
  - has(poker)
  - near(chest)
  - knows(chest_locked)
  - not(flag(chest_open))
effects:
  - set(chest_open)
  - learn(chest_contains_ledger)
  - mood(companion, -1)           # noise disturbs them
  - event(loud_noise)
refers: [chest_locked]            # knowledge lint
text: "Aliya wedges the poker under the lid and leans. The wood shrieks, then gives."
cues: [companion_flinch]
```

## A.3 Replace-on-repeat atom

```yaml
id: cellar_door_rattle
scope: room
kind: action
repeat: variants
variants:
  - "Locked. The handle doesn't even turn."
  - "Still stuck."
  - "She kicks it. It's unimpressed."
  - text: "\"There'll be another way down,\" Six offers."
    effects: [grant_lead(cellar_via_kitchen)]
  - silent: true                  # stop responding; action greys out
```

## A.4 Conversation topic atoms (recency-linked)

```yaml
- id: ask_trader_about_seal
  scope: moment
  context: { moment: talk_trader }
  kind: option
  preconditions: [knows(seal_unknown_king)]
  effects: [event(topic_seal)]
  text: "Ever seen this seal before?"

- id: trader_reply_seal_kind
  scope: moment
  kind: line
  preconditions: [turnsSince(topic_seal) <= 1, relationship(trader) >= 0]
  effects: [learn(seal_from_palace), grant_lead(palace)]
  text: "\"Palace work. Old palace. Don't wave it around.\""

- id: trader_reply_seal_hostile
  scope: moment
  kind: line
  preconditions: [turnsSince(topic_seal) <= 1, relationship(trader) < 0]
  effects: [learn(trader_recognised_seal)]
  text: "He looks at it a beat too long. \"Never seen it. Buying or leaving?\""
```

## A.5 Episode

```yaml
id: palace
title: "The Drowned Palace"
spine: [who_sealed_the_vault]
entry_reasons:                    # any one suffices
  - lead(palace)
  - has_item_with_origin(palace)
  - knows(palace_mentioned_in_ledger)
arrival_atoms: [palace_arrive_via_ring, palace_arrive_via_ledger, palace_arrive_generic]
min_exit: "knows(throne_room_sealed) or knows(regent_name) or turnsInEpisode > 25"
max_exit: "noWorthwhileContent() and directorEmpty()"
herding: [six_nudge_leave, tide_rising, palace_doors_close]
outputs_possible: [lead(observatory), lead(regent_tomb), learn(regent_name)]
revisitable: false
```

## A.6 Lead

```yaml
id: palace
target_episode: palace
spine_weight: 3
authored_sources: [trader_reply_seal_kind, ledger_entry_palace, map_fragment]
procedural_tokens: [palace_seal_ring, palace_tile, courtier_letter]
```

## A.7 Evidence spot and vocabulary

```yaml
spot:
  id: study_coat
  context: { episode: manor, room: study }
  size: small                     # what fits
  material_hints: [cloth, paper]
  authored: []                    # hand-authored finds take precedence

vocabulary:
  - id: palace_seal_ring
    size: small
    points_to: palace
    category: jewellery
    text: "an ancient ring bearing the seal of an unknown king"
  negative_rules:
    - "no adjectives from both 'animal-shaped' and 'antlered'"
```

## A.8 Director config

```yaml
unlock_curve:            # progress = spine facts known / total
  - { progress: 0.00, target_available: 2 }
  - { progress: 0.15, target_available: 3 }
  - { progress: 0.75, target_available: 2 }
  - { progress: 0.95, target_available: 1 }
variety_window: 4         # avoid same category within last N finds
fallback_grind: { where: world_map, cooldown_turns: 10, value: low }
option_cap: 5
```

---

# Appendix B — Engine mapping

| Tool / engine | Atoms & preconditions | Scopes | Recency | Notes |
|---|---|---|---|---|
| **Ink** | Knots/stitches as atoms; conditions in `{ }` before choices; once-only choices `*` vs sticky `+`. | Separate files/knots per scope; game selects which knots to query. | `TURNS_SINCE(-> knot)`, `READ_COUNT`. | Ink's runtime (incl. its JavaScript port, inkjs) can be run headlessly for the simulator. |
| **Yarn Spinner** | Nodes + `<<if>>`; node groups with `when:` headers and saliency strategies are a natural fit for atoms. | Node tags per scope; custom saliency strategy implements shadowing. | Track visit counts/turns via variables or `visited()`. | Use a custom saliency strategy for priority + scope. |
| **Ren'Py** | Labels/menus with conditions; atoms as entries in a Python list of dicts. | Python selector over scoped lists. | Store turn counter in a variable. | Python layer makes the selector and simulator straightforward. |
| **Twine (Harlowe/SugarCube)** | Passages tagged by scope; `(if:)` / `<<if>>`. | Tag queries. | Story-level turn counters. | Good for jam prototypes; export JSON for simulation. |
| **Unity (C#)** | ScriptableObjects or JSON for atoms; small expression parser for preconditions. | Selector service with scope stack. | Turn counter in narrative state. | Keep narrative logic in a plain C# assembly with no Unity dependencies so it can run in tests. |
| **Godot** | Resources/JSON; Dialogic or custom. | Autoload selector singleton. | Turn counter in autoload. | GDScript or C# selector; run headless via `--headless`. |
| **Unreal** | DataTables/DataAssets; Blueprint or C++ evaluator. | Subsystem for selection. | Turn counter in GameInstance subsystem. | Consider keeping narrative data in Ink/Yarn via plugin. |
| **Custom / web** | JSON atoms + tiny evaluator. | Simple sort. | Turn counter. | Easiest to simulate. |

If the project already has a narrative tool, use it. Introduce a new one only if it cannot express preconditions + scoped selection, and say so.

---

# Appendix C — Worked before/after example

**Before (linear):**

```
Scene 3: Manor.
Player talks to Butler → Butler says "The master's study is upstairs, here's the key."
Player goes to study → finds Ledger in desk → reads "Palace" → Scene 4: Palace.
(If the player didn't talk to the Butler, the study is locked forever. If they talk again, he says the same thing.)
```

Problems: single-key chokepoint, single clue, repeatable NPC, no stance choice, no consequence, no dead-air handling, no order freedom.

**After (atomic + episodic):**

- Episode `manor` entry reasons: `lead(manor)` from the farmer **or** the dropped matchbook **or** a letter in the hub.
- Facts: `study_exists`, `study_locked`, `butler_has_key`, `window_ledge`, `chest_locked`, `ledger_mentions_palace`.
- Ways into the study: butler gives key (if relationship ≥ 0) / pickpocket butler (if knows `butler_has_key`) / window ledge (if knows `window_ledge`, learnable from gardener or by examining the ivy) / companion picks the lock after a delay with a grumble.
- Butler: topic hub gated by knowledge; consumable; stance choice (polite / pushy / bribe). Pushy → he refuses and later tells the police you were here (echo atom in a later episode). Bribe → he gives the key and becomes an informant (new contact lead later).
- Study: desk drawer, coat on the chair and fireplace are **evidence spots**. Hand-authored: the ledger in the drawer. Director may add the seal ring in the coat if the player is short of palace leads — or say "Nothing but lint" if not.
- Ways out pointing onward: ledger → palace; ring → palace; gardener's gossip → observatory; butler-as-informant → docks.
- Repeated cellar door rattling → replace-on-repeat chain that ends in a lead to the kitchen route.
- Min exit: "We've found what he was hiding. Let's go." Max exit: the butler, now nervous, asks you to leave; lights go out in the halls.
- Game-scope atoms unlocked here: companion asking why rich people keep ledgers on paper; protagonist connecting the seal to the library inscription if both known.
- Result: some players come here 2nd, some 6th, some never; nobody is ever stuck at the study door; how you treated the butler follows you.

---

# Appendix D — Glossary and sources

- **Atom** — smallest unit of authored content, gated by preconditions, unconnected to other atoms.
- **Precondition** — logic that must be true for an atom/episode to be available.
- **Scope** — Moment, Room, Episode, Game; higher shadows lower.
- **Knowledge state** — facts the protagonist knows, arranged in chains.
- **Recency** — "turns since" queries that let content react to what just happened.
- **Episode** — a self-contained unit of play at a location that advances the spine; entered via leads, exited via min/max exit conditions.
- **Lead** — a reason to go somewhere next.
- **Evidence Director** — on-demand generator of evidence that triangulates diegetic fit, story need and variety.
- **Unlock curve** — how many destinations are available over the course of the game.
- **Redundancy invariant** — never a single gate between player and progress.
- **Narrative momentum** — the feeling that something is happening now and something is about to happen.

**Sources this skill distils:** Jon Ingold (narrative director, inkle), GDC talk on Heaven's Vault — "Creating a Dynamic Detective Story" — covering the freedom axis, atomic content with preconditions, Moment/Room/Episode/Game scopes, Chandler-style lead-unlocked episodes, procedural evidence chains, the JavaScript-based automated playthrough testing and the conservation of narrative momentum; and a video essay, "Freedom in Pre-Written Stories — The Non-Linear Narrative Design of Heaven's Vault", summarising the same ideas (plus the *A Short Hike* shovel example and the Hitchhiker's Guide fail state). Related precedents mentioned there: Inform 7's rule-based design, the precondition-gated card structure of *Reigns*, *The Last Express* (real-time, always-moving world), and *Blade Runner* (1997) (locations as narrative progression).
