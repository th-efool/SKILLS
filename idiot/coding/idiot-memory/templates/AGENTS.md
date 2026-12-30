# AGENTS.md — {{PROJECT}}

{{One line: what this is, stack + versions, repo root.}}

## Memory First
1. Open `MEMORY/00_INDEX_AND_RULES.md` → follow its routing table to **one** file, **one** section.
2. Update the owning `MEMORY/` section in the same turn as any contract/value/command change; add 1 changelog line to `MEMORY/{{NN_STATUS}}.md`.
3. Never create new `.md` files for a task, bug, or feature. Club into existing domain files.

## Hard Rules
<!-- Only rules that cause real damage if missed. ≤10 bullets. Long recipes go to MEMORY. -->
- {{rule}}

## Verify Before Done
<!-- One-liners only; full recipes + timeouts live in MEMORY/{{NN_BUILD}}.md -->
- Build/check: `{{command}}`
- Tests: `{{command}}`

## Ownership (only if multi-agent pipelines exist)
| Role | Owns | Memory |
| :--- | :--- | :--- |
| {{}} | `{{}}` | `{{}}` |
