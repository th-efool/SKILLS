---
name: idiot-memory
description: "One-shot project memory bootstrap. Builds (or upgrades) a lean, clubbed MEMORY/ knowledge base, rewires CLAUDE.md / AGENTS.md / GEMINI.md / .cursorrules / copilot-instructions into one canonical source, adds search-ignore boundaries, and installs self-maintenance rules so every future agent reads less, writes memory in the right place, and keeps the repo healthy without ever running this skill again. Use when the user invokes IdiotMemory, /idiot-memory, or asks to set up memory files, agent instruction files, or token-efficient project knowledge for a repo."
---

# IdiotMemory

Run **once per repo**. Output: a `MEMORY/` folder + thin instruction files whose rules make the setup self-sustaining. After this, agents maintain memory on their own; nobody re-runs the skill.

Goals, in priority order:
1. **Fewer tokens per turn** — always-loaded files stay tiny; detail lives in on-demand MEMORY files read by section.
2. **Faster builds** — exact build/test/verify commands and known pitfalls written once, so agents stop rediscovering them.
3. **Repo health** — no doc sprawl, no duplicated rules, no stale facts, bounded changelog, search ignores for heavy junk.

Templates live in `templates/` next to this file. The survey script lives in `scripts/`.

---

## Step 0 — Survey (1 command)

```bash
node "<this-skill-dir>/scripts/survey-memory.mjs" "<repo-root>"
```

It reports: stack markers, top-level dir sizes, instruction files (lines, bytes, cross-file duplicated lines), every Markdown file outside `MEMORY/` (harvest candidates), an existing `MEMORY/` (sizes, budget overruns, broken path references), ignore files, and the last 40 commit subjects.

No Node? Gather the same facts with `git ls-files`, `wc -l`, and `git log --oneline -40`.

Then read: existing instruction files, `README*`, the top harvest candidates, and the build manifest (`package.json`, `project.godot`, `Cargo.toml`, `pyproject.toml`, `Makefile`, `*.csproj`, …). Skim entry-point code only enough to confirm architecture claims.

**Mode:**
- **Fresh** — no `MEMORY/` → build from scratch (Steps 1–6).
- **Upgrade** — `MEMORY/` exists → keep its file names, numbering and content; add what is missing (routing table, hot facts, budgets, rotation, write rules), split/merge only files that break budget, fix broken refs. Never rename a memory file without updating every reference to it.

---

## Step 1 — Choose domains (club, never sprawl)

Pick **4–8 domain files**, cut by *ownership area* (what an agent would be editing), not by task, bug, or date. Always include:

| # | File | Holds |
|---|---|---|
| `00` | `00_INDEX_AND_RULES.md` | Routing table + read/write protocol. Only file an agent *must* open. |
| `01` | `01_OVERVIEW_AND_SCOPE.md` | What the product is, goals, non-goals / scope lock, glossary |
| `02` | `02_ARCHITECTURE.md` | Module map, entry points, contracts/interfaces, data flow, invariants |
| `0N` | 1–4 stack-specific domains | e.g. `03_GAMEPLAY`, `03_API_AND_DATA`, `04_FRONTEND_UI`, `05_ASSETS_AND_PIPELINE` |
| `0X` | `0X_BUILD_TEST_AND_GOTCHAS.md` | Exact build/run/test/lint/export commands, timeouts, env setup, **lessons learned / pitfalls** |
| last | `0Y_STATUS_AND_CHANGELOG.md` | Current state, open milestones, rolling changelog (last 30 entries) |

Small repo (<5k LOC)? Merge down to `00` + 3 files. Never create a file for a single script, bug, room, or feature. In **Upgrade** mode, map existing files onto these roles instead of renaming.

## Step 2 — Harvest, don't invent

Move knowledge *into* domain files from: existing instruction files, README, docs/, plans/, handoff/QA dumps, code comments that state contracts, and commit subjects (for gotchas and status).

What to write:
- **Current truth only.** Decisions + the *why*, contracts, tuning numbers, coordinates, ports, paths, commands, invariants, pitfalls that cost time.
- **Pointers over copies.** `See scripts/core/realm_manager.gd:request_shift()` beats pasting code.
- **Verified facts only.** Every path you write must exist. Unknowns go under `## Open Questions`, never guessed.

Never write: history in domain files (that's the changelog/git), code duplicated from source, secrets/keys/tokens, personal user preferences (those belong in the agent's private auto-memory, not the repo).

After harvesting, leave original docs in place unless they are exact duplicates or fully absorbed one-shot artifacts — then **ask** before deleting/archiving them. Never touch untracked user creative folders.

## Step 3 — Write MEMORY files (shape for section-reads)

Use `templates/domain_file.md`. Every domain file:
1. Starts with `> Owns:` (one line: what code/paths this file covers) and a `## Hot Facts` block of **≤10 bullets** — the things 80% of tasks need.
2. Uses stable, greppable `## N. Heading` sections so agents can `grep -n '^## ' file` then read just one section.
3. Ends with `## Gotchas` (domain pitfalls) and optionally `## Open Questions`.

Budgets (written into `00` so agents enforce them later):
- Domain file ≤ **300 lines / 30 KB**. Over budget → compact (delete stale, collapse prose into tables) before splitting; split only into another *domain*, never per-topic crumbs.
- `00` index ≤ **80 lines**.
- Changelog: one line per entry, ≤ 300 chars, newest last; keep **30** entries; older ones move to `MEMORY/archive/CHANGELOG_ARCHIVE.md` (the only sanctioned archive file; search-ignored).

Write `00` from `templates/00_INDEX_AND_RULES.md`: fill the routing table (*"Touching X → read file Y §Z"*) using real paths, and keep the Read/Write/Hygiene protocol sections verbatim except for numbers/names. Those protocols are what make the setup self-maintaining.

Write the status/changelog file from `templates/status_and_changelog.md`. Seed it with one entry: `YYYY-MM-DD — MEMORY bootstrapped by idiot-memory`. In **Upgrade** mode, rotate any entries beyond 30 into the archive and trim overlong entries (keep date + what + where).

## Step 4 — Rewire instruction files (one source of truth)

Always-loaded files are paid on **every turn by every agent and subagent** — keep them tiny and never duplicate.

- **`AGENTS.md`** = canonical, from `templates/AGENTS.md`, **≤ 60 lines**: one-line project identity, memory-first protocol (short — details live in `00`), hard rules that must never be missed, verify commands summary, role/ownership table only if multi-agent pipelines exist.
- **`CLAUDE.md`** = from `templates/CLAUDE.md`: `@AGENTS.md` import + only Claude-Code-specific lines (MCP tools, skills, CLI quirks). **≤ 20 lines.**
- **`GEMINI.md`, `.cursorrules`, `.windsurfrules`, `.github/copilot-instructions.md`**: only if they already exist or the user uses that tool → reduce to a 2–3 line pointer to `AGENTS.md` + `MEMORY/00_INDEX_AND_RULES.md`. If the tool natively reads `AGENTS.md`, delete the duplicate (ask first).
- Rules that are long (tables, command recipes, pitfall lists) move into `MEMORY/` (usually the build/gotchas file); the instruction file keeps a one-line pointer.
- Preserve every real rule: before overwriting, diff old vs new and confirm each old rule is either kept, moved to MEMORY, or deliberately dropped as stale/duplicate (list dropped ones in the final report).

## Step 5 — Search & context boundaries

Claude Code's Grep/Glob use ripgrep, which honors `.gitignore`, `.ignore`, and `.rgignore`. Add (or extend) **`.ignore`** at the repo root — not `.gitignore`, so files stay tracked — covering what pollutes searches but isn't source:
- `MEMORY/archive/`, `MEMORY/reference_images/` or other binary refs
- build outputs, caches, generated code, vendored/third-party addons the agent never edits
- lockfiles, large data dumps, media, already-executed handoff/QA dumps
- engine caches already in `.gitignore` don't need repeating

Keep `src/`, scripts, scenes, tests, and `MEMORY/*.md` searchable. If `MEMORY/` contains binaries in an engine project, add the engine's import-ignore marker (e.g. Godot `MEMORY/.gdignore`).

## Step 6 — Verify & report

1. Re-run the survey. Must hold: no budget overruns, zero broken path refs in `MEMORY/`, no line duplicated across `AGENTS.md`/`CLAUDE.md`/`00`, every domain file listed in `00`'s routing table, `CLAUDE.md` imports `AGENTS.md`.
2. Sanity read-through: could a fresh agent, reading only `CLAUDE.md` → `00` → one section, start a typical task in this repo? If not, fix the routing table.
3. Report to the user in a short table: files created/changed, always-loaded line count before → after, docs harvested, rules dropped (with reason), anything awaiting their OK (deletions, archive moves).
4. Do **not** commit unless asked. Suggest commit message `docs(memory): bootstrap MEMORY knowledge base and unify agent instructions`.

---

## Anti-patterns (refuse to produce)
- A `MEMORY/` file per feature/bug/date, or `notes_v2.md`, `TODO_final.md`.
- The same rule in `CLAUDE.md` and `AGENTS.md` and `00`.
- Changelog prose paragraphs or an unbounded changelog.
- Facts copied from code that will rot (function bodies, full config dumps).
- "Read all MEMORY files before starting" — the protocol is *index → one file → one section*.
