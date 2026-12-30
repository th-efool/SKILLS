# {{PROJECT}} — Memory Index & Rules

> Single source of truth for project knowledge. Open this file first, then **one** domain file, then **one** section. Nothing else is required reading.

## 1. Routing Table

| Touching… | Read | Section |
| :--- | :--- | :--- |
| {{path/glob or task}} | [{{NN_FILE}}.md]({{NN_FILE}}.md) | §{{n}} {{heading}} |
| Build / run / test / export, any failing command | [{{NN_BUILD}}.md]({{NN_BUILD}}.md) | §1 Commands, Gotchas |
| Scope or "should we add X?" | [01_OVERVIEW_AND_SCOPE.md](01_OVERVIEW_AND_SCOPE.md) | §Scope Lock |
| Starting or finishing a session | [{{NN_STATUS}}.md]({{NN_STATUS}}.md) | §1 Current Status |

## 2. Read Protocol (token budget)

1. Read this index → pick the row matching your task.
2. In the target file, read `## Hot Facts`, then `grep -n '^## '` and read only the needed section (Read with offset/limit).
3. Read code only after memory tells you where to look. Don't open other MEMORY files "for context".

## 3. Write Protocol (same turn as the code change)

| You changed… | Update |
| :--- | :--- |
| Contract, interface, module, signal, layer, port, path | {{NN_ARCH}} §{{n}} |
| Tuning value, coordinate, constant with design meaning | owning domain file, in its table (replace the value, don't append) |
| Build/test command, tool version, env setup | {{NN_BUILD}} §Commands |
| Hit a pitfall that cost >10 min | owning file's `## Gotchas` (1 bullet: symptom → cause → fix) |
| External asset/dependency added | owning file's register table (path, source, license) |
| Anything finished | 1 line in {{NN_STATUS}} §Changelog |

Rules:
- **Current truth, not history.** Overwrite stale facts; history lives in the changelog and git.
- **Pointers, not copies.** Reference `path/file.ext:symbol`; never paste code bodies.
- **No new `.md` files** for a feature, bug, or task. Only exception: a genuinely new ownership domain, added as the next number *and* as a routing-table row here.
- **Memory contradicts code?** Code wins; fix the memory in the same turn.
- Never store secrets, tokens, or personal preferences here.

## 4. Hygiene Budgets (enforce when you touch a file)

- Domain file ≤ {{300}} lines. Over → delete stale, collapse prose to tables; split into another domain only as a last resort.
- This index ≤ 80 lines. `AGENTS.md` ≤ 60, `CLAUDE.md` ≤ 20 — detail belongs here, not there.
- Changelog: 1 line per entry (≤ 300 chars), newest last, keep 30. On adding #31, move the oldest to `archive/CHANGELOG_ARCHIVE.md`.
- `archive/` is search-ignored and never required reading.
