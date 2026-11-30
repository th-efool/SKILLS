---
name: idiot-fair-mystery-and-theme
description: Turn a game's story into a fair, knowledge-driven mystery whose solution the player must genuinely understand to finish, guided by a trustworthy in-world "detective" (a log, journal or companion), populated with plausible suspects and explained red herrings, capped by a fair recontextualising twist, and fused with a theme that the gameplay itself enacts (the design lessons of Outer Wilds read as detective fiction). Audits fairness, writes the hidden truth, designs clue trails, converts item/upgrade gates into knowledge gates, rewrites and expands lore and dialogue, plans unforgettable "capital-M Moments", wires the knowledge log, and tests solvability. Works standalone, before, or after idiot-nonlinear-narrative-refactor. Use this skill whenever the user wants a better mystery, lore, twist, reveal, ending, theme or "meaning" in their game; wants exploration or puzzles to feel like detective work; wants a journal/codex/ship-log/clue board; says the story is confusing, unfair, predictable, shallow or doesn't say anything; or wants players to have an "aha" moment, even if they never say "mystery".
---

# Idiot Fair Mystery and Theme

Most games hide their story behind locks. This skill hides it behind **understanding**.

The model is Outer Wilds read as a detective story: a central question the player cannot brute-force; a world whose every rule is fair, explained and available from minute one; a trustworthy narrator-proxy (the ship log) that tells you what matters without solving anything; several suspects that are each guilty of *something*; a culprit and a twist that feel inevitable in hindsight; and a theme that the act of playing enacts, so the ending lands as meaning instead of information.

The skill has two halves that must be built together:

1. **The mystery machine**: questions, truth, clues, suspects, detective, knowledge gates, twist, summation.
2. **The meaning machine**: theme, genre–theme fit, mechanics-as-metaphor, cast-as-traits, bookends, Moments, ending-as-thesis.

Read Part 0 and Part 1 fully before touching anything.

---

## Table of contents

- Part 0 — Philosophy
- Part 1 — Operating rules and run modes (standalone / before / after the refactor skill)
- Part 2 — Phase 1: Audit (mystery, fairness, progression, theme)
- Part 3 — Phase 2: The Truth Bible (write the answer first)
- Part 4 — Phase 3: Fair-play clue design and knowledge gates
- Part 5 — Phase 4: Suspects, red herrings and the twist
- Part 6 — Phase 5: The detective proxy (log, journal, companion)
- Part 7 — Phase 6: Theme, the meaning machine
- Part 8 — Phase 7: Capital-M Moments
- Part 9 — Phase 8: Summation, ending and epilogue
- Part 10 — Phase 9: Rewrite and expand the content
- Part 11 — Phase 10: Implementation
- Part 12 — Phase 11: Testing solvability and fairness
- Part 13 — Interop with idiot-nonlinear-narrative-refactor
- Part 14 — Scope profiles
- Part 15 — Translating "mystery" to non-mystery genres
- Part 16 — Anti-pattern catalogue
- Part 17 — Deliverables and report
- Appendix A — Schemas
- Appendix B — Fair-play checklist for games
- Appendix C — Worked example
- Appendix D — Glossary and sources

---

# Part 0 — Philosophy

## 0.1 A mystery is a contract

A mystery is a game between author and audience with one promise: **if you are sharp enough, you can reach the truth yourself from the evidence you were given.** Break it and the audience feels cheated, and cheated players do not come back for the ending. Every rule in this skill exists to keep that promise.

A mystery must be:

- **Intriguing**: its questions are non-trivial, and the player is somehow assured the payoff is worth the effort.
- **Satisfying**: its answers sit at the end of a logical evidence trail that runs from question to answer and is **fair**.

## 0.2 Who, how, why (and the "what" is a given)

Every essential question-and-answer pair reduces to one of three kinds:

- **Who** did it (the culprit: a person, faction, force, process).
- **How** they did it (the mechanism, the world rule that made it possible).
- **Why** they did it (motive, purpose, or the reason the thing happens at all).

The **what** (the crime itself: the sun explodes, someone is murdered) is usually a given and can be told up front. Knowing Roger Ackroyd is murdered spoils nothing. Knowing there's a time loop and the sun explodes spoils nothing. The premise is the hook; it can go in the marketing. The who/how/why is what must stay hidden.

## 0.3 Knowledge is the only progression

The purest form is a game where nothing gates progress except what the player understands. No keys, no upgrades, no XP. From the very first minute the player *could* finish, if only they knew what to do. Many discoveries are things the player could always have done (photograph a quantum object to keep it observed). This makes the payoff feel planned and intentional: the answers were never pulled from thin air.

A corollary: **the game cannot be brute-forced.** In dialogue-option mysteries the player can often cycle answers until one works. Here, to reach the ending you must have understood who the ancient people were, what they achieved and what they were trying to do. Understanding is the key, so nobody gets in without it.

## 0.4 The player is Watson; the detective is a trustworthy proxy

The player is not the detective. The player is the audience, the reader, at best the detective's friend: expected to form wrong theories, die testing bad hypotheses and be laughably mistaken before the truth arrives. That's the fun.

The **detective** is a narrative device that notices what matters, links information, knows when there's more to find, and never lies. In Outer Wilds it's the **ship log**. Anything that enters it is important somehow. It flags connections, marks places with more to explore, and highlights odd details (the "advanced warp core" note) whose significance only becomes clear much later: the strand of hair the detective pockets in chapter one that convicts the killer in the last chapter.

Two rules from classic detective fiction apply directly: the detective must never be the culprit, and the detective must never be undermined. The proxy is the one source of truth the player can count on.

## 0.5 Suspects are guilty of something

A good mystery needs multiple plausible suspects, so theories are real and the answer isn't obvious. The hardest craft is making **innocent suspects act suspiciously for reasons other than guilt**. Otherwise the mystery is unfair. The common, reliable solution: **every suspect is guilty of something, just not the crime.** The planet-eating plant really did destroy a planet and will eat yours, but it didn't kill the sun. The comet really did kill the ancients, but it's a red herring for the supernova. The sun-killing station really was built to destroy the sun, but it failed.

And the "red-handed" moment (the comet hits the sun just before it explodes) must have a good explanation.

## 0.6 The twist can have its cake and eat it

The classic rule says the crime can't be an accident or suicide, because that feels like cheating. Outer Wilds manages both at once: the sun died a natural death (no crime), **and** there is still a culprit at a deeper layer (the force that set the universe's lifespan). The twist works because (a) it was fair, (b) it was foreshadowed, (c) it recontextualises everything, and (d) it *is* the theme. A twist that isn't the theme is just a trick.

## 0.7 Genre serves theme; gameplay enacts theme

Outer Wilds chose mystery because its theme is the pursuit of knowledge and critical thinking, and mysteries are the best stories for making an audience think. Its DLC chose stealth horror because its theme is facing fear, and horror is the best genre for making a player overcome scary situations. **Pick the genre and the core loop that make the player *do* the theme.** Then the gameplay "loops back on itself" into meaning.

## 0.8 Meaning arrives as experience, not lecture

Theme in this model is delivered through symbol, staging, structure and play:

- **Macro and micro layers**: acceptance of death at cosmic scale *and* at the scale of one life's phases.
- **Mechanics as metaphor**: quantum observation becomes "possibilities must be collapsed by choosing".
- **Cast as traits**: each companion embodies a way of living (gratitude, learning from history, daring, rest, science, curiosity); gathering them at the end gathers those traits into the new self.
- **Bookends**: the title screen *is* the final scene; beginning and end connected.
- **Staging that argues**: a celebration of life held in a "dark forest" rejects the dark-forest hypothesis without a line of exposition.
- **Fear as a gate**: the barrier to a discovery is the player's own fear (abandoning your only light), not a lock.
- **Recontextualisation**: later content reframes what came before (the ancients only saw further because of someone else's sacrifice: standing on the shoulders of giants).

## 0.9 Capital-M Moments

Great games create Moments that stay with players for years. Three archetypes recur: **despair** (reaching the place that was supposed to save you and learning it failed), **wonder** (meeting the impossible person you thought was gone), and **tension-with-confirmation** (carrying the key item through danger while the music swells, then the music muffles as you enter the final place, the instant you *know* your theory was right). Moments are earned by knowledge; they cannot be bolted on.

## 0.10 Spoiler fragility is a feature

A knowledge-gated game can truly be experienced once. Design for that: never leak answers through UI, achievements, item names, loading tips, store pages or chapter titles. The premise and hook can be public; the who/how/why cannot.

---

# Part 1 — Operating rules and run modes

## 1.1 Rules for you, the agent

1. **Write the answer before the questions.** You cannot design a fair mystery without a complete, consistent truth. Phase 2 comes first, always.
2. **Preserve the soul.** Protect the creator's premise, tone, setting, characters and intended ending. If the existing story has no clear truth, propose one consistent with what exists and present it before large rewrites. A proposed truth that changes the ending needs the human's approval.
3. **Fairness over cleverness.** If a twist cannot be made fair, it is cut or reworked, not kept and hidden harder.
4. **Real content, no placeholders.** Write the lore, the log entries, the dialogue, the inscriptions. "Lore goes here" is a failed deliverable.
5. **Reversible passes**: branch or back up before editing. Keep the game runnable.
6. **Spoiler hygiene in your own outputs.** Keep the Truth Bible in a clearly named file (`MYSTERY_TRUTH_BIBLE.md`) marked SPOILERS. Never put answers in player-facing strings by accident.
7. **Ask only for expensive decisions**: changing the ending, the culprit, the core genre or loop, adding new locations/art. Otherwise decide, record assumptions, continue.
8. **Prove it**: the solvability tests in Part 12 must pass.

## 1.2 Run modes

Detect the mode by looking for artifacts from the companion skill `idiot-nonlinear-narrative-refactor` (`NARRATIVE_AUDIT.md`, `NARRATIVE_ARCHITECTURE.md`, `STORY_STRUCTURE.md`, a knowledge-fact list, an atom bucket, episodes, an evidence director).

**Standalone mode** (no refactor artifacts). Run every phase. Build a lightweight knowledge state and log yourself (Part 11). Keep structure changes proportional: you may leave the game's overall flow alone and focus on truth, clues, gates, detective, theme and Moments.

**Before mode** (refactor not run yet, but will be). Produce the Truth Bible, question tree, clue trails, suspect matrix, theme plan and Moment plan, plus `MYSTERY_HANDOFF.md`, a fact list with stable IDs and spine-critical flags that the refactor skill will adopt as its knowledge state and spine. Do implementation lightly or not at all; the refactor will build the runtime.

**After mode** (refactor already run). Do not rebuild the architecture. Adopt its fact IDs, atoms, scopes, episodes and director. Your job is to audit and upgrade: make the spine a fair mystery, attach clue trails to existing atoms and episodes, add suspects and the twist, build the detective proxy on top of the existing knowledge state, add theme and Moments, rewrite and expand content, and extend its simulator with fairness checks. Read Part 13 for the integration rules, especially the one about procedural evidence.

State the detected mode at the top of every artifact.

---

# Part 2 — Phase 1: Audit

## 2.1 Mystery audit

- What is the central question the game asks (explicitly or implicitly)? If none, note "no central mystery".
- What are the sub-questions? Classify each as who/how/why/what.
- What is the current answer to each, if any? Where is it revealed?
- Are there suspects or competing explanations? How many? Are they plausible?
- Is there a twist? Is it foreshadowed? Is it the theme or just a trick?

## 2.2 Fairness audit

For every answer, trace the evidence the player sees before the reveal. Flag:

- Answers revealed with no prior evidence (asserted, not deduced).
- World rules/technology/magic introduced at or after the moment they're needed.
- Culprits introduced late.
- Crucial evidence withheld from the player but known to the protagonist.
- Contradictions in the lore.
- Clues that only work if you read the developer's mind (cryptic logic).
- Reveals that can only be reached via one obscure path.
- "Distractions" that compete with the mystery for attention without serving it (unrelated romance, a secret cult that goes nowhere, competing detectives).

## 2.3 Progression audit

List every gate (door, area, ability, item, level, cutscene trigger). Classify:

- **Item/upgrade gate**: need object or stat.
- **Knowledge gate**: need to understand something.
- **Skill gate**: need execution ability.
- **Fear/psychology gate**: need to overcome discomfort.
- **Time/sequence gate**: need to have reached a point in the script.

Count how many could be converted to knowledge gates (Part 4.5). Note which discoveries are "things you could always have done".

## 2.4 Detective audit

Does the game have a log, journal, codex, quest log, companion commentary or clue board? Is it trustworthy? Does it flag importance, link facts, show where more remains? Or is it a checklist that solves for the player, or a dump nobody reads?

## 2.5 Theme audit

- What is the game *about*, beyond its plot? Write one sentence. If you can't, note "theme unclear".
- Does the genre and core loop make the player enact that theme?
- What symbols, motifs, music, staging carry meaning?
- Does the ending state a thesis, or just stop?
- Are there candidate Moments? Which are earned, which are cutscenes?

**Artifact 1: `MYSTERY_AUDIT.md`**, with a 0–3 score on each of: Intrigue, Fairness, Knowledge progression, Brute-force resistance, Suspects, Twist quality, Detective proxy, Theme–gameplay fit, Moments, Ending. Keep the scores for the before/after report.

---

# Part 3 — Phase 2: The Truth Bible

Write the complete hidden truth before any clue. File: `MYSTERY_TRUTH_BIBLE.md` (marked SPOILERS).

## 3.1 The what (public)

One paragraph that may be told in marketing: the premise and the hook.

## 3.2 The hidden history

A dated timeline of everything that *actually* happened before and during the game, including events no character fully understands. Include: the people/forces involved, what each wanted, what each did, what went wrong, what remains as traces. Traces are where clues come from.

## 3.3 The world rules

List every rule of the world (physics, magic, technology, social customs, biology) that any answer depends on. For each:

- `rule_id`, statement, which answers depend on it.
- **Where it is taught**, and confirm it is taught *before* any answer that depends on it is reachable.
- How the player can **observe or test it** directly (an experiment they can run is worth ten paragraphs of exposition).

No answer may depend on a rule not on this list. No rule may be introduced at the last second.

## 3.4 The answers

For each central and sub-question: the who, the how, the why. Plus the **layered** answer if there is a twist (surface answer → deeper answer → thematic answer).

## 3.5 The question tree

```
Central question (e.g. "Why does the world end every N minutes?")
├── Q1 who/how/why …   (spine-critical)
│   ├── Q1.1 …
│   └── Q1.2 …
├── Q2 …               (spine-critical)
└── Q3 …               (optional depth / red herring resolution)
```

Mark spine-critical questions: the ones a player must understand to reach the ending.

## 3.6 The final lock

Define what the player must **understand** to reach the ending, expressed as a set of truths, and design the **final action** so that only someone holding those truths would think to do it (enter the hidden project, find the coordinates, carry the core to the vessel). Write out why a player without the understanding would not stumble into it, and why a player with it will think of it.

## 3.7 Consistency pass

Read the whole bible looking for contradictions, timeline errors, and motive gaps. Fix them now; they are 100× more expensive later.

---

# Part 4 — Phase 3: Fair-play clue design and knowledge gates

## 4.1 Clue types

- **Observation**: something the player sees in the world (a seed rooted in the ground, a comet's path).
- **Testimony**: what characters say (unreliable characters allowed; the detective is not).
- **Document/inscription**: lore, logs, messages; best written as conversations between named people (see 10.2).
- **Experiment**: the player tests a rule and sees the result. The strongest kind.
- **Pattern/timing**: something that happens at a set time or under set conditions (the "red-handed" event).
- **Absence**: what isn't there (a missing body, a silent signal).
- **Highlighted oddity**: a detail the detective proxy flags as strange long before it means anything (the strand of hair).

## 4.2 Evidence trails and the three-clue rule

For every spine-critical answer, build a trail:

- At least **three independent clues** pointing to each necessary conclusion, in different places and of different types. Players miss clues, misread clues and draw the wrong conclusion from clues; redundancy is what makes a mystery reliably solvable. (This is the "three clue rule" from tabletop mystery design.)
- Each trail runs from **question → clues → inference → answer** with no leap that requires information outside the trail.
- At least one clue per trail should be an **experiment or observation** the player performs, not only reading.
- Write the **inference** explicitly in the design doc ("From C1 and C3 the player can infer X because…"). If you can't write it, the trail is broken.

## 4.3 Rules before reliance

Every world rule an answer depends on is taught, ideally demonstrated, *before* any point where the answer is reachable. Prefer teaching a rule in a low-stakes context first (a small, safe demonstration) and relying on it later in a high-stakes one.

## 4.4 Fair-play constraints (game edition)

Adapted from the classic codes of detective fiction (Knox's Decalogue and Van Dine's twenty rules), treated as a baseline whose reasons you must understand before breaking any of them. See Appendix B for the checklist. The most important for games:

- The culprit (or true cause) appears early and can be observed.
- No unexplained supernatural or technological solution beyond what the world established.
- Every technology/power is explained and justified in-universe before it matters.
- No secret twins, no last-minute unseen characters.
- The detective proxy never withholds what it knows and never lies.
- The crime isn't a mere accident unless a deeper layer (theme, culprit-behind-the-cause) makes that the point.
- No distractions that compete with the mystery without serving it.

## 4.5 Convert gates to knowledge gates

For each item/upgrade/sequence gate from the audit, try in order:

1. **Replace with understanding.** The door was always openable; you need to know how (a rule, a timing, a code learned in lore, a behaviour of the world).
2. **Make it a "you could always have done this" discovery.** Teach the verb late, but make it valid from minute one.
3. **Make it a fear gate**, where the barrier is the player's reluctance (letting go of the light, walking into the dark). Add soft discouragement so it isn't easily sequence-broken by accident.
4. **Keep as item/skill gate** only if the game's genre needs it, and say why.

Then check **brute-force resistance**: can a player who doesn't understand reach the ending by trying everything? If yes, tighten the final lock (3.6) so the needed action is non-obvious without the understanding, while remaining obvious with it.

## 4.6 Partial knowledge feels good

Design so that half-understood theories are rewarded with *new questions*, not dead ends. A wrong theory tested should produce a fair, informative result (often a death or failure in a loop game) that teaches something.

**Artifact 2: `CLUE_MAP.md`**: for every spine-critical question, the trail (clues with IDs, locations, types), the written inference, and the rule-teaching order; the gate conversion table; the brute-force analysis.

---

# Part 5 — Phase 4: Suspects, red herrings and the twist

## 5.1 Suspect matrix

Design **3–5 suspects** for the central question (for smaller games, 2–3). For each, fill in:

| Field | Meaning |
|---|---|
| Suspect | Person, faction, force, object, process |
| Why suspicious | The evidence and staging that point at them |
| What they're actually guilty of | Their real crime or real significance (must be something!) |
| Innocent explanation | Why their suspicious behaviour makes sense without the main crime |
| Exoneration clue(s) | Fair evidence that clears them of the main crime |
| Role after clearing | How they still matter (threat, ally, theme carrier, obstacle) |

Every suspect must be plausible *and* fairly clearable. Every suspect's suspicious behaviour must have a non-guilt explanation available in the evidence.

## 5.2 The red-handed moment

Design one moment where a suspect is seen apparently committing the crime (the comet hitting the sun right before the explosion). It must have a fair explanation the player can eventually find. These moments drive theorising and are the best-remembered clues.

## 5.3 Red herrings that pay their way

A red herring is fine only if it (a) is fun to investigate, (b) yields real lore or a real answer to *something*, and (c) can be fairly dismissed. Mark which red herrings are optional to finish the game.

## 5.4 The twist: design checklist

A twist passes only if all four are true:

1. **Fair**: deducible in hindsight from clues already seen.
2. **Foreshadowed**: at least three seeds planted early, including one highlighted oddity.
3. **Recontextualising**: it changes the meaning of earlier content, not just adds a fact.
4. **Thematic**: it *is* the theme (the natural death of the sun → acceptance of death).

Layered twist pattern ("cake and eat it"): **surface crime → no crime (natural/systemic cause) → yet a deeper culprit or purpose**. This satisfies the player who wants a culprit and the theme that wants a truth bigger than blame.

## 5.5 Twists to avoid

- The secret twin / unseen character.
- The rule invented at the reveal.
- "It was a dream / simulation" with no seeds and no thematic payoff.
- The detective proxy did it or lied.
- Pure accident with no deeper layer.
- A twist that contradicts earlier fair evidence.

**Artifact 3: `SUSPECTS_AND_TWIST.md`**: suspect matrix, red-handed moment, red herrings, twist layers with seed list.

---

# Part 6 — Phase 5: The detective proxy

Build an in-world device that does the detective's job: the player's trustworthy partner. It can be a ship log, journal, notebook, codex, companion, AI, map, clue board, or a combination.

## 6.1 Contract of the proxy

1. **Never lies; never wrong.** Entries are facts or clearly marked open questions. No false entries, ever.
2. **Never the culprit.** Don't make the proxy guilty, compromised or secretly unreliable. (Breaking this needs a very deliberate reason and strong foreshadowing; default is never.)
3. **Records importance.** If it's in the log, it matters somehow. Don't log trivia.
4. **Links facts.** Shows when two pieces of information are related, without saying what the relationship *means*.
5. **Signals "more here".** Marks locations or topics where unexplored information remains.
6. **Highlights oddities.** Pockets the strand of hair: notes specific strange details ("contains an advanced warp core") whose meaning comes much later.
7. **Never solves.** It does not state conclusions the player hasn't reached. It records what was found and what remains unknown. The inference is the player's.
8. **Spoiler-safe.** Unknown entries show as questions or rumours, not as redacted answers whose length or name gives them away.

## 6.2 Two views

- **Rumour / map view**: nodes are places and topics; lines connect related information; markers show "more to explore"; unvisited-but-rumoured nodes appear as questions.
- **Detail view**: per node, the facts learned, in order, written as terse, neutral notes in the protagonist's voice.

## 6.3 Writing log entries

- Short, factual, neutral: "The ancients built a station orbiting the sun." Not "The evil station!"
- One fact per entry; link entries via IDs.
- Phrase open questions as questions: "What was the station for?"
- Mark oddities without explanation: "The project contains an advanced warp core." (No "this will be important".)
- When an entry is superseded, update it rather than leaving a contradiction. Never mark the player "wrong"; just record the new fact.

## 6.4 Player theories (optional)

Optionally let players pin their own theories (a free-text or tag-based board). The proxy never validates or rejects them. It just keeps recording facts. Watson is allowed to be wrong.

## 6.5 Companion-as-detective variant

If the proxy is a character: it comments on findings with neutral observations, asks good questions, notices oddities, never guesses the answer aloud, and never says anything false. Its personality lives in *how* it says true things.

**Artifact 4:** the log design in `DETECTIVE_PROXY.md` plus all log entries written (Appendix A.4 schema).

---

# Part 7 — Phase 6: Theme, the meaning machine

## 7.1 State the theme

Write:

- **Core theme** (one phrase): e.g. acceptance of death; pursuit of knowledge; facing fear; legacy.
- **Thesis** (one sentence: what the game *says* about the theme): e.g. "Everything ends, and that is the condition for anything new to begin, so celebrate now and keep learning."
- **Counter-thesis** (the position the game argues against): e.g. "Hide in fear and keep things as they are" (the dark forest; the inhabitants who blocked the signal).

Keep the existing game's intent; if the theme is unclear, derive one from what's already there (its setting, its loop, its ending) and propose it.

## 7.2 Genre–theme fit check

Ask: does the core loop make the player **do** the theme?

| Theme | Loops that enact it |
|---|---|
| Pursuit of knowledge / critical thinking | Knowledge-gated mystery, experimentation, deduction |
| Facing fear / courage | Stealth horror where hiding fails and confronting works; fear gates |
| Acceptance of death / impermanence | Loops that reset, permanent loss, endings you can't prevent |
| Legacy / standing on shoulders of giants | Using the dead's tools and knowledge to progress; recontextualising them |
| Connection / community | Mechanics that need others; gathering characters |
| Choice / commitment | Irreversible decisions; possibilities that must be collapsed |

If the loop fights the theme, either adjust the loop (cheaply: a new verb, a new gate type, a changed fail state) or adjust the theme toward what the loop already enacts.

## 7.3 Macro and micro layers

Express the theme at two scales:

- **Macro**: the world/cosmos/society scale (the universe ends; something new begins).
- **Micro**: the personal scale (the phases of one life end; a new self begins).

Give each scale at least one scene, symbol and line.

## 7.4 Mechanics as metaphor

Pick 1–3 mechanics and give them a thematic reading the game makes legible near the end. Example pattern: a mechanic of *uncertainty that collapses when observed* becomes a metaphor for possibilities that only become real when you choose. Make one character say it once, plainly but in-world, at the right moment. Once is enough.

## 7.5 Cast as traits

Give each major companion/NPC **one defining life-trait** (gratitude, history, daring, rest, science, curiosity, courage…). Make it consistent across all their content. In the ending, **gather them** so the gathering assembles those traits into the protagonist's next self. Add one character whose trait is the thesis-critical one (the prisoner's courage to do what's right under pressure).

## 7.6 Symbols and staging

- **Bookends**: connect the first image and the last (title screen = final scene; first campfire = last campfire).
- **Staging that argues**: set the thesis scene in a place that names the counter-thesis and overturns it (a celebration of life in a dark forest).
- **Recurring motif**: one image/sound that appears at key turns and changes meaning by the end.
- **Music**: a theme that recurs; a remix for the climax; a strategic silence or muffling at the instant of confirmation.

## 7.7 Recontextualisation and legacy

Plan at least one late reveal that reframes earlier heroes, villains or ruins (the ancients could only see further because someone before them sacrificed). Visualise legacy once (the skeletons of the dead forming the ship that carries you).

## 7.8 Fear as gate (if the theme involves courage)

Place one discovery behind the player's own fear: the safe-looking option (keep the light, stay hidden) fails; the brave option (drop the light, shine it in their eyes, step into the dark) works. Add mild discouragement so players don't sequence-break it by accident, but don't lock it.

## 7.9 Don't preach

No theme speeches. Theme lands through: what the player does, what the world shows, one or two lines placed perfectly, and the ending. If a line explains the metaphor, it must be in-character and arrive only after the player has *felt* it.

**Artifact 5: `THEME_PLAN.md`**: theme, thesis, counter-thesis, fit check, macro/micro, mechanics-as-metaphor, cast traits, symbols, music cues, recontextualisation, fear gate.

---

# Part 8 — Phase 7: Capital-M Moments

Plan **at least three** Moments. Each must be earned by knowledge and placed where the player arrives by their own reasoning.

| Archetype | Ingredients | Example shape |
|---|---|---|
| **Despair** | The player arrives somewhere they believed held the solution; the place itself tells them it failed. Slow framing, haunting music, no rescue. | Reaching the station that was meant to save/explain everything and learning it never worked. |
| **Wonder** | Meeting what should be impossible (the last survivor, the lost voice), with a real conversation the player can steer. | Finding the one living ancient on the shifting moon. |
| **Tension + confirmation** | The player carries out their theory through danger; the music builds; at the threshold the music muffles or cuts; the silence confirms they were right. | Carrying the core past the monsters; music muffles as you enter the final place. |
| Optional: **Joy / release** | A long-delayed emotional payoff where someone learns their sacrifice mattered. | Telling the prisoner their stand changed the universe. |

For each Moment, write: trigger conditions (knowledge-based), staging (camera, light, space), audio cues, the one line (if any), what it recontextualises, and why the player arrives here by choice.

**Artifact 6: `MOMENTS.md`** + implementation of each.

---

# Part 9 — Phase 8: Summation, ending and epilogue

## 9.1 The summation

Classic mysteries end with the detective laying out the case. Build an in-world **summation sequence** (a museum, a gallery, a memory walk, a final conversation, a log replay) that fills remaining gaps and *insures* that every player who reaches the end understands the truth. It is a recap, not a new reveal. Make it a space the player walks through, not a text dump.

## 9.2 The ending as thesis

The ending should *perform* the thesis: in Outer Wilds, a final campfire where friends play their instruments, a fleeting doppelganger that becomes the fire, a new universe born from their music. Design:

- What the player does in the last minutes (an act that expresses the thesis: gather, choose, let go, observe).
- Who is present and what traits they bring (7.5).
- The bookend image (7.6).
- The final music.
- What the last frame says without words.

## 9.3 Wrong theories at the end

If the player reaches the ending holding a wrong theory, the summation should gently correct it without shame. Watson is allowed to be wrong; the proxy was never wrong.

**Artifact 7:** summation and ending content, implemented.

---

# Part 10 — Phase 9: Rewrite and expand the content

## 10.1 What to rewrite

- Every reveal that asserts instead of evidences → convert to clue trails.
- Every exposition dump → split into documents, observations and experiments.
- Every log/journal/codex entry → rewrite to the proxy contract (6.3).
- Every gate converted in 4.5 → new teaching content, new hints-in-lore.
- Every suspect → add suspicious traces, innocent explanations, exoneration clues.
- Every companion → align their lines to their single trait (7.5).
- The ending → thesis performance (9.2).

## 10.2 Lore as conversation

Write ancient texts, logs and documents as **conversations between named people** with distinct voices who banter, disagree, joke and grow up across texts (recurring names whose childhood notes and adult research you can both find). Rules:

- Each text teaches at most one or two facts.
- Facts emerge from character, not exposition ("I told you the core would overheat." "You told me *one* thing that was right.")
- Recurring characters let players track people across the world. Write a mini-arc for at least three.
- Mix registers: research notes, children's lessons, arguments, love notes, warnings, jokes, last words.
- Include texts where the ancients themselves held wrong theories. Suspects live in their speculation too.

## 10.3 Environmental storytelling

For each location, write what the space itself says: what happened here, what remains, what is oddly missing, what changed over time. Every location must contribute to at least one trail.

## 10.4 Content quotas (default; scale with Part 14)

| Content | Minimum |
|---|---|
| Clues per spine-critical conclusion | 3, of ≥2 types, in ≥2 places |
| Experiments the player can run | ≥1 per world rule that answers depend on |
| Suspects | 3–5 (2–3 small games) |
| Exoneration clues per suspect | ≥2 |
| Twist seeds | ≥3, incl. 1 highlighted oddity |
| Lore conversations | ≥4 per major location |
| Recurring named ancients/historians | ≥3 with mini-arcs |
| Log entries | one per meaningful fact; open questions for each unexplored lead |
| Moments | ≥3 |
| Companion trait lines | ≥5 per companion |

## 10.5 Editing pass checklist

- [ ] Every answer has a trail; every inference is written.
- [ ] No rule is used before it's taught.
- [ ] No player-facing string spoils an answer (names, titles, achievements, tips).
- [ ] Every suspect is plausible and fairly clearable.
- [ ] Twist passes the four tests.
- [ ] Proxy entries are true, neutral, non-solving.
- [ ] Theme appears in play, symbol, staging; never as a lecture.
- [ ] Voices consistent; names and dates consistent with the Truth Bible.

**Artifact 8:** rewritten/expanded content in the project's native format + `MYSTERY_CONTENT_CHANGELOG.md`.

---

# Part 11 — Phase 10: Implementation

Engine-agnostic. In **after mode**, reuse the refactor skill's state model and selector; add only what's below and missing.

## 11.1 Knowledge state

Facts with IDs (from the Truth Bible's question tree and the clue map), each with `unknown / rumoured / known` and links. Clues map to facts. Knowledge persists across deaths/loops/retries if the game has them, which is the only persistent progression in a pure knowledge game.

## 11.2 The log

```pseudo
LogNode { id, title, location, entries: [EntryId], links: [NodeId], hasMore: bool, isRumour: bool }
LogEntry { id, nodeId, text, revealedBy: [ClueId], supersedes?: EntryId, oddity: bool }

onClueFound(clue):
  for fact in clue.facts: knowledge[fact] = known
  for entry in entriesRevealedBy(clue): reveal(entry)
  for node in nodesTouched(clue): node.hasMore = anyUnrevealedEntries(node)
  for rumour in clue.rumours: ensureNode(rumour.target, isRumour=true)
  notify("Log updated")            # neutral; never "You solved X!"
```

`hasMore` must be accurate: it's the proxy telling the truth about where more remains.

## 11.3 Knowledge gates

Gates check world interactions that only make sense with understanding (timing, location, a code, a behaviour), not hidden flags. Avoid "you can't do this until you've read document X" flags where possible: if the player figures it out early, let them. Where a flag is unavoidable, gate on *any* of the clues in the trail, never one specific clue.

## 11.4 Spoiler safety

- Audit all strings: item names, achievement names/descriptions, chapter titles, loading tips, save-slot labels, store copy, trailer captions.
- Unknown log nodes display as questions, not redacted blocks with telling lengths.
- No achievement that names the culprit before the reveal.

## 11.5 Moments and summation

Implement Moments as scripted sequences triggered by knowledge + location, with audio states (music layers, muffle/low-pass at the confirmation threshold).

---

# Part 12 — Phase 11: Testing solvability and fairness

## 12.1 Automated checks

1. **Trail integrity**: for each spine-critical conclusion, ≥3 clues reachable; each clue's location reachable from the start state without that conclusion (no circular dependencies).
2. **Rule-before-reliance**: for each answer, every rule it depends on is reachable-and-taught strictly before the answer's gate. Compute from the clue map's ordering constraints.
3. **Solvable from minute one**: a bot that is *given* the full truth (all facts known) can reach the ending from the initial state using only actions available from the start (or the minimal set your design allows). If it can't, there's a hidden non-knowledge gate.
4. **Brute-force resistance**: a bot with *no* knowledge that tries all available actions randomly for a large budget should rarely reach the final lock. If it does often, the lock is too guessable.
5. **Spoiler scan**: grep all player-facing strings for answer keywords from the Truth Bible.
6. **Proxy truth**: every log entry maps to a fact marked true in the bible.
7. **Suspect clearability**: each suspect has ≥2 reachable exoneration clues.
8. **Twist seeds**: ≥3 seeds reachable before the twist reveal.

If the refactor skill's simulator exists, add these as invariants to it.

## 12.2 Blind playtest protocol (for humans)

- Playtesters must be unspoiled. Don't tell them the who/how/why; telling them the premise is fine.
- Ask them to think aloud and keep a theory journal (what they believe and why, timestamped).
- Measure: where they got stuck (asking "what am I supposed to do?"), when theories changed, which clue triggered each change, whether the twist felt fair ("Could you have guessed it?"), whether any reveal felt like cheating, which Moments they remember a day later.
- A good result: lots of wrong theories early, convergence late, "I should have seen it!" at the twist, nobody saying "that came out of nowhere".

**Artifact 9:** test scripts + `FAIRNESS_REPORT.md`.

---

# Part 13 — Interop with idiot-nonlinear-narrative-refactor

The two skills are designed to compose. Mapping:

| This skill | Refactor skill |
|---|---|
| Truth Bible facts, question tree | Knowledge state facts + spine |
| Spine-critical questions | Spine-critical facts and finale entry condition |
| Clues | Atoms (observation, dialogue, document) and evidence spots |
| Locations of clues | Episodes and rooms |
| Leads to locations in lore | Leads (episode entry reasons) |
| Detective proxy / log | Player-facing view of the knowledge state; links mirror fact chains and leads |
| "More to explore" marker | Episode/room has unconsumed atoms or unsearched evidence spots |
| Moments | Moment-scope atoms / set pieces, gated by knowledge |
| Cast traits | Game-scope reservoir content |
| Summation | Finale episode |
| Fairness tests | Extra simulator invariants |

**The critical integration rule: procedural evidence never carries answers.** The refactor's Evidence Director may generate items that are *leads* (reasons to go somewhere). It must never generate clues that are part of a spine-critical answer trail. Answer clues are always hand-authored and fixed in the Truth Bible, so fairness is guaranteed. Mark these clues `authored_only: true` and exclude their facts from the Director's vocabulary.

Other rules:

- **Redundancy agrees**: the refactor's "≥2 leads per episode" and this skill's "≥3 clues per conclusion" stack. Satisfy both.
- **Order independence**: since episodes can be played in any order, every clue text must make sense whether the player has seen the other clues in its trail or not. Each clue should be useful alone and more useful combined.
- **Rule-before-reliance under non-linearity**: if a rule is taught in one episode and relied on in another that can be visited first, either teach the rule in both, or make the reliant content precondition-gated on knowing the rule (and provide another path forward meanwhile).
- **Consequences vs fairness**: the refactor's missable content is fine for leads and flavour; spine-critical clues must never be missable by an earlier choice without an alternative clue remaining.
- **Running order**: before → this skill produces `MYSTERY_HANDOFF.md`; the refactor adopts its fact IDs and spine. After → this skill adopts the refactor's IDs and adds `authored_only` markings.

---

# Part 14 — Scope profiles

## 14.1 Game jam (24–96 h)

- One central question; truth bible of ≤1 page; 3–6 world rules.
- 2–3 suspects; one red-handed moment; one twist with 3 seeds.
- 3 clues per spine conclusion; at least one experiment.
- A minimal log (a list of facts + open questions + "more here" markers) or a companion who comments truthfully.
- Convert at least the final gate to a knowledge gate.
- Theme: one thesis, one symbol, one bookend, one Moment done really well.
- Testing: a solvability checklist walked by hand plus one blind playtester.

## 14.2 Small indie

Full process; 3–5 suspects; full log with rumour/detail views; ≥3 Moments; automated checks.

## 14.3 Large production

Plus: a lore database with consistency tooling, localisation-safe spoiler scans, multiple blind playtest rounds, a narrative QA pass on every string.

---

# Part 15 — Translating "mystery" to non-mystery genres

The mystery machine applies to any game with an unknown worth understanding:

| Game type | The central question | Suspects | Detective proxy |
|---|---|---|---|
| Exploration / metroidvania | How does this world work, what happened here? | Competing explanations for a ruin/catastrophe | Map + codex |
| RPG | Who is really behind the war/curse? | Factions, each guilty of something | Journal + companion |
| Horror | What is the thing and what does it want? | Possible sources of the haunting | Notes, a sceptical companion |
| Folk/myth storytelling | What does the old tale really mean? | Rival tellings of the myth | A storyteller, a scroll, a painted panel sequence |
| Puzzle game | What is the puzzle machine for? | Theories about its builder | An annotated notebook |
| Visual novel | What is the truth behind the relationships? | Characters with secrets | Protagonist's notes |
| Survival | Why did the colony fail? | Disease, sabotage, nature, the founders | Recovered logs |

The "crime" can be a disaster, a disappearance, a curse, a lost civilisation, a broken machine, a hidden identity. The contract (fair evidence, knowledge progression, trustworthy proxy, guilty-of-something suspects, thematic twist) stays the same.

---

# Part 16 — Anti-pattern catalogue

1. **Assertion reveal**: the answer is told, not deduced.
2. **Late rule**: a world rule invented when needed.
3. **Late culprit**: the true cause appears in the final act.
4. **Secret twin**: an unseen character did it.
5. **Lying log**: the proxy records something false.
6. **Spoiling log**: the proxy states conclusions the player hasn't reached.
7. **Trivia log**: the proxy records unimportant things, so importance means nothing.
8. **Cartoon suspect**: so obviously guilty or innocent that no theory forms.
9. **Unjustified suspicion**: an innocent suspect acts in a way only guilt explains.
10. **Dead red herring**: a false lead that yields nothing and can't be fairly cleared.
11. **Trick twist**: surprising but not thematic or not fair.
12. **Accident cop-out**: "it just happened" with no deeper layer.
13. **Key-and-door story**: progress gated by items, not understanding.
14. **Brute-forceable finale**: the ending reachable by trying everything.
15. **Single-clue gate**: one missed clue blocks the answer.
16. **Exposition dump**: lore as encyclopedia, not conversation.
17. **Theme lecture**: a character explains the moral before the player feels it.
18. **Theme–loop conflict**: the game's verbs argue against its message.
19. **Bolted-on Moment**: a cinematic the player didn't earn by reasoning.
20. **Spoiler leaks**: achievements, titles, item names, tips giving answers away.
21. **Distraction subplot**: unrelated romance/cult/rival detective competing with the mystery.
22. **Ending that stops**: the story ends without performing its thesis.

---

# Part 17 — Deliverables and report

1. `MYSTERY_AUDIT.md`
2. `MYSTERY_TRUTH_BIBLE.md` (SPOILERS)
3. `CLUE_MAP.md`
4. `SUSPECTS_AND_TWIST.md`
5. `DETECTIVE_PROXY.md` + all log entries
6. `THEME_PLAN.md`
7. `MOMENTS.md`
8. Summation + ending content
9. Rewritten/expanded content + `MYSTERY_CONTENT_CHANGELOG.md`
10. Implementation (knowledge state/log/gates/Moments) as needed by mode
11. Tests + `FAIRNESS_REPORT.md`
12. `MYSTERY_HANDOFF.md` (before mode) or integration notes (after mode)
13. `MYSTERY_REPORT.md` containing: run mode; scope profile; before/after scores; counts (questions, rules, clues, experiments, suspects, seeds, log entries, Moments, words written/rewritten); test results; assumptions; known limitations; a short guide for writers on adding a clue, a log entry, a suspect trace, and keeping it fair.

---

# Appendix A — Schemas

## A.1 World rule

```yaml
id: rule_seeds_bigger_inside
statement: "Bramble seeds are larger inside than outside and can trap ships."
answers_depending: [q_vessel_lost]
taught_at: [clue_seed_village_note, clue_seed_probe_experiment]
experiment: "Fly a probe into a seed and watch the scale shift."
```

## A.2 Question

```yaml
id: q_sun_dying
kind: why            # who | how | why | what
text: "Why does the sun explode?"
spine_critical: true
answer: "It reached the natural end of its life."
deeper_answer: "The universe itself is ending; the Eye-equivalent set its span."
trail: [clue_sun_station_log, clue_star_ages_lesson, clue_other_stars_dying, clue_station_failed_test]
inference: "If the station failed (C4) and other stars are dying of age (C3), the sun is dying naturally."
```

## A.3 Clue

```yaml
id: clue_station_failed_test
type: document       # observation | testimony | document | experiment | timing | absence | oddity
location: sun_station/control
facts: [station_never_worked]
authored_only: true  # never procedurally generated (spine-critical)
order_independent_text: true
reveals_log: [log_station_failed]
text: |
  — "Third test. Nothing. The sun simply drinks the charge."
  — "Then we are too small for what we hoped to do."
```

## A.4 Log node and entry

```yaml
node:
  id: log_node_sun_station
  title: "Sun Station"
  is_rumour: false
  links: [log_node_ash_project, log_node_eye_signal]
entries:
  - id: log_station_built
    text: "The ancients built a station in orbit around the sun."
  - id: log_station_purpose_q
    text: "What was the station built to do?"
    open_question: true
  - id: log_station_failed
    text: "The station's tests never succeeded."
    supersedes: log_station_purpose_q
  - id: log_project_core
    text: "The project contains an advanced warp core."
    oddity: true
```

## A.5 Suspect

```yaml
id: suspect_comet
suspicious_because: [timing_comet_hits_sun_before_explosion, comet_erratic_orbit]
actually_guilty_of: "Released the matter that killed the ancients."
innocent_explanation: "Its orbit simply intersects the sun near the loop's end."
exoneration: [clue_comet_core_inert, clue_sun_age_lesson]
role_after: "Explains the ancients' extinction; optional to finish."
optional_to_finish: true
```

## A.6 Moment

```yaml
id: moment_confirmation_run
archetype: tension_confirmation
trigger: "has(warp_core) and knows(vessel_coords_needed) and enters(bramble)"
staging: "Slow drift past the anglerfish; headlamp off."
audio: ["endtimes_remix layer up", "on threshold: low-pass + volume to 20%"]
line: null
recontextualises: "The oddity log entry about the warp core."
```

---

# Appendix B — Fair-play checklist for games

Paraphrased and adapted from the classic codes of detective fiction (Ronald Knox's 1929 "Decalogue" and S. S. Van Dine's 1928 "Twenty Rules"), which you should treat as a baseline whose reasons you understand before you break any rule.

- [ ] The true cause/culprit is introduced early and can be observed or encountered.
- [ ] No supernatural or technological explanation beyond what the world established and explained.
- [ ] No secret passages, mechanisms or powers that weren't foreshadowed.
- [ ] No undiscovered technology or concept that needs a long explanation at the reveal.
- [ ] The detective proxy is never the culprit and never lies.
- [ ] The detective proxy does not reach answers by luck or unexplained intuition; it records evidence.
- [ ] Every clue the protagonist knows, the player can see.
- [ ] No twins or doubles unless thoroughly prepared.
- [ ] Accidents and self-inflicted causes are allowed only with a deeper, fair, thematic layer.
- [ ] No distractions (romance, cults, rival detectives) that compete with the mystery without serving it.
- [ ] The culprit/cause matters in the story (not a nobody).
- [ ] The reveal is deducible from the evidence, and the trail can be written out.

---

# Appendix C — Worked example (original, small)

**Premise (public):** A lighthouse keeper's island floods every night at midnight, and you wake on the morning of the same day.

**Central question:** Why does the island flood?

**Suspects:**
1. *The sea-wall engineer's old pumps*: suspicious (they roar just before the flood); actually guilty of draining the village wells years ago; innocent explanation: they kick on automatically when the tide rises; exoneration: pump logs show they lift water *out*, and an experiment where you shut them off still floods.
2. *The drowned chapel bell*: suspicious (it rings at 11:59, the red-handed moment); actually guilty of nothing but grief, rung by the tide; exoneration: tide-table lesson + watching the bell swing with no ringer.
3. *The lighthouse lamp*: suspicious (villagers' superstition); actually guilty of luring a ship onto the rocks decades ago (real crime, real guilt); exoneration: the flood comes even with the lamp out.

**Truth:** The island is sinking naturally; the moon's pull and the land's age make this the last high tide it can survive (no crime). **Deeper layer:** the keeper's predecessor knew and built the tide-clock that restarts the day to give the islanders time to say goodbye; the restart is a gift, not a curse.

**Rules taught early:** tides follow the moon (children's lesson on the schoolroom wall; experiment: mark the waterline at two times); the clock restarts when struck at midnight (the keeper's own note, found early; experiment: strike it at 6pm, nothing; strike it at midnight, morning again).

**Final lock (knowledge):** Ring the evacuation bell and gather the villagers on the boat *before* midnight, knowing the flood can't be stopped. A player who still thinks the pumps or lamp are guilty will keep trying to stop the flood; a player who understands will stop trying and start gathering.

**Detective proxy:** the keeper's logbook, which records facts neutrally and flags the oddity on day one: "The tide-clock has been wound recently. Not by me."

**Theme:** acceptance and letting go; counter-thesis: clinging (the villagers who refuse to leave). Mechanic as metaphor: the restart is time to say goodbye, not to undo. Cast traits: the fisher (patience), the teacher (memory), the child (curiosity), the drunk (joy). Bookend: the title screen is the boat at dawn, seen from the sea.

**Moments:** despair (opening the predecessor's sealed room to find the tide charts that prove the island can't be saved); wonder (a conversation with the predecessor's recorded voice on the clock's cylinder); tension + confirmation (rowing out as the water rises; the bell's ringing muffles as the boat clears the reef, and you know you were right).

---

# Appendix D — Glossary and sources

- **Fair play**: the audience can in principle solve the mystery from the evidence presented.
- **Trail**: question → clues → inference → answer.
- **Knowledge gate**: progress that requires understanding, not items.
- **Detective proxy**: a trustworthy in-world device that records, links and flags without solving.
- **Highlighted oddity**: a detail flagged early whose meaning arrives late.
- **Suspect matrix**: suspicious-because / guilty-of / innocent explanation / exoneration.
- **Red-handed moment**: a suspect seen apparently committing the crime, later fairly explained.
- **Layered twist**: surface crime → natural cause → deeper culprit/purpose.
- **Capital-M Moment**: an earned, unforgettable set piece.
- **Summation**: the in-world recap that ensures understanding.

**Sources this skill distils:** a video essay analysing *Outer Wilds* (Mobius Digital) as a murder mystery and as a meditation on death, knowledge, possibility and courage, including the who/how/why framework, fairness and knowledge-only progression, the ship log as detective, the suspects and red herrings, the layered "natural death with a culprit" twist, the Eye/campfire ending, cast-as-traits, the dark-forest staging, quantum observation as metaphor, and *Echoes of the Eye*'s fear gates, recontextualisation and standing on the shoulders of giants. Also: Ronald Knox's *Decalogue* (1929) and S. S. Van Dine's *Twenty Rules for Writing Detective Stories* (1928), paraphrased and adapted; and the "three clue rule" from tabletop mystery scenario design (Justin Alexander). Agatha Christie's *The Murder of Roger Ackroyd* is cited as the example of a known "what" that spoils nothing.
