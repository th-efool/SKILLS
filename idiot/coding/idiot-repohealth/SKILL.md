---
name: idiot-repohealth
description: "Audit and surgically eliminate repository bloat, AI token waste, duplicate instructions/docs, missing search-ignore boundaries (.rgignore/.claudeignore/.cursorignore), dead legacy code pipelines, scratch accumulation, and broken git submodules without changing normal end-user behavior. Use when the user invokes IdiotRepoHealth, /idiot-repohealth, asks why a repo burns too many AI tokens/quota, asks to de-bloat or clean up a project, or wants a full repo health check and cleanup."
---

# IdiotRepoHealth

Audit — and when requested, safely remediate — every source of AI context waste, search pollution, dead legacy code, git/submodule rot, and workspace bloat while keeping **zero behavioral change for normal end-users** and **never deleting uncommitted user creative work**.

## Why repositories silently burn 5x–10x AI quota

Every agent turn (multiplied across every subagent) pays an input-token tax on:
1. **System-prompt bloat**: dozens of unrelated workspace skills in `.agents/skills` or `.claude/skills`, plus duplicated/bloated `AGENTS.md` + `GEMINI.md` + `CLAUDE.md` + `.cursorrules` files loaded twice or thrice per turn.
2. **Grep & file-index pollution**: missing `.rgignore` / `.claudeignore` / `.cursorignore` files causing broad code searches to match 15,000-line architecture books, old 300 KB handoff guides, build outputs (`dist/`, `.well-known/`), lockfiles, or binary/media metadata (including MPEG-TS `public/videos/**/*.ts` video chunks disguised as `.ts` TypeScript files!).
3. **Parallel legacy codebases**: dead wizards, retired routes, and old draft pipelines sitting next to live screens in `src/`, tricking agents into auditing and patching dead code.
4. **Burst subagent amplification**: spawning parallel subagents *before* cleaning items 1–3 multiplies all prompt/search overhead by $N$ agents and triggers rate-limit (`429`) exhaustion.

---

## Step 0: Run the deterministic scanner first (1 command, 0 wasted turns)

Before running manual greps, execute the bundled zero-dependency Node scanner against the target repository root:

```bash
node "<path-to-idiot-repohealth>/scripts/scan-repohealth.mjs" "<repo-root>"
```

The scanner deterministically reports:
- Top-level directory file counts and MB sizes (excluding `node_modules` and `.git`).
- Instruction/rule files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursorrules`, `.windsurfrules`), byte sizes, and exact SHA-256 duplicates.
- Workspace skill counts (`.agents/skills`, `.claude/skills`, `.codex/skills`) and agent log leftovers (`.agents/teamwork`, etc.).
- Missing ignore files (`.gitignore`, `.rgignore`, `.claudeignore`, `.cursorignore`).
- Exact duplicate Markdown/doc files across `docs/`, `plans/`, and root, plus large searchable files `>=60 KB` (including binary `.ts` video chunks masquerading as TypeScript).
- Loose root planning/guide/assessment Markdown clutter (`*plan*.md`, `*guide*.md`, `*assessment*.md`).
- Submodule pointer vs. working-tree vs. remote reachability (`git ls-remote`) health.

---

## Step 1: Evaluate all 7 RepoHealth pillars

### Pillar 1 — Per-Turn Prompt Tax (Skills & Rule Files)
- **Workspace skills**: Inspect `.agents/skills/` and workspace `.claude/skills/`. If unrelated generic skills (sports, sales, podcasts, unrelated DBs) are checked into an app repo, prune down to the ~5–25 skills matching the repo's actual stack — or move generic skills to the user's global skill directory.
- **Instruction deduplication**: Check `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md`.
  - Keep **one** concise (`~40–60` lines), stack-accurate `AGENTS.md` containing real architecture boundaries, operational memory index (`MEMORY/`), plan directory rules, and verification commands. Strip copy-pasted boilerplate for nonexistent folders or tools.
  - Set `CLAUDE.md` to `@AGENTS.md` (1 line) so Claude Code imports `AGENTS.md` without duplicating disk text.
  - Remove duplicate `GEMINI.md` in tools (like Antigravity) that already load `AGENTS.md` natively — having both injects the exact same rules twice on every turn.

### Pillar 2 — Search & Context Ignore Boundaries
- Ensure `.rgignore`, `.claudeignore`, and `.cursorignore` exist and exclude heavy non-code or generated paths from default broad searches while leaving `src/`, `packages/*/src/`, `prisma/`, `scripts/`, and `MEMORY/` searchable:
  - Scratch & caches: `.tmp/`, `scratch/`, `generated/`, `.vercel/`, `.swc/`, `.agents/skills/`, `.agents/teamwork/`
  - Workspace package build/deps: `packages/*/dist/`, `packages/*/node_modules/`
  - Heavy reference & archival prose: `docs/*.pdf`, giant reference manuals (`>100 KB`), `plans/`
  - Media & lock artifacts: `public/media/`, `public/videos/`, `*.tsbuildinfo`, `package-lock.json`, `pnpm-lock.yaml`

### Pillar 3 — Duplicate Docs, Obsolete Handoffs & Scratch Accumulation
- **Duplicate docs**: Delete exact duplicate copies when a canonical copy already exists in `docs/`.
- **Completed one-shot handoff/QA artifacts**: Remove or archive massive already-executed handoff/QA dumps (`>30 KB`) once their code is merged and verified, keeping concise architectural plans and `MEMORY/*.md` operational indexes.
- **Disposable scratch**: Empty gitignored scratch folders (`.tmp/`, `.agents/teamwork/`) ONLY after confirming they hold transient agent scripts/logs.
- **Sacred rule for untracked user folders**: **NEVER delete untracked user creative/research folders** (e.g., video/motion projects, design drafts, research notes). Keep them intact on disk and add them to `.gitignore` + `.rgignore` + `.claudeignore` + `.cursorignore` (or ask before moving them to a sibling folder).

### Pillar 4 — Dead Legacy Code & Parallel Pipelines (Graph Reachability)
- Never guess dead code with naive shell globs (note: PowerShell `Select-String -Path` treats Next.js `[param]` brackets as wildcards and will falsely claim live routes have zero callers!).
- Write a quick in-memory/temp Node reachability script using `fs.readdirSync` starting from **all real live roots**:
  - Framework routes/layouts/pages/middleware (`src/app/**`, `pages/**`)
  - Active workers, CLI scripts, `package.json` scripts, and `next.config.*` (`outputFileTracingIncludes`, redirects, worker strings `*.worker.mjs`)
  - Static `import`/`export ... from`, dynamic `import(...)`, and test `vi.mock(...)`
- Relocate any small shared UI primitives or pure domain helpers still imported by live code into the live module first, then delete the unreachable legacy screens, routes, workers, and dead tests cleanly.

### Pillar 5 — Git & Submodule Integrity
- Verify every submodule commit recorded in the parent repo index actually exists on the submodule's remote (`git ls-remote <submodule-url> <sha>`). An unpushed submodule SHA breaks CI/Vercel clones (`upload-pack: not our ref`).
- Check `git ls-files` for accidentally tracked build artifacts (`dist/`, `.next/`, `*.tsbuildinfo`, `.well-known/workflow/`, `__pycache__/`).
- Check repo root for loose `*plan*.md`, `*guide*.md`, `*assessment*.md` files and relocate them into the repo's canonical `plans/` subfolder.

### Pillar 6 — Dev Launcher, Build & Codegen Hygiene
- Inspect `package.json` and `scripts/dev.*` for spawned background workers whose queues/routes were retired (wasting local RAM/CPU on every `npm run dev`).
- Ensure codegen (`prisma generate`, workspace package `prebuild`) is fresh before running full TypeScript checks.

### Pillar 7 — Quota-Safe Execution Order & Verification
1. **If audit-only was requested**: Do not mutate files; output a plain-language Markdown table ranked by token/maintenance savings (with clickable file links and exact MB/file counts).
2. **If cleanup/remediation was requested**:
   - **Always execute Pillars 1–3 first** in a single deterministic pass *before* spawning any subagents, so subagents immediately inherit the lightweight prompt and `.rgignore` boundaries.
   - Stagger or cap concurrent heavy-model subagents (2–3 disjoint workstreams) to avoid burst rate-limit (`429`) errors.
   - Run full verification (`prisma generate` / `prebuild` if applicable, `tsc --noEmit --incremental false`, and focused test suites) before declaring completion.
   - Present the final plain-English before/after summary table showing exact files, MB, and per-turn overhead eliminated.
