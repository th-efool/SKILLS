---
name: skill-vault
description: "Finds and loads archived skills that are not listed here. Use when the user names a skill you do not see, or before a task in a specialised area: UI design, Figma, Three.js, XR, games and Godot, video and motion graphics, SEO, marketing, writing, databases, APIs, Docker, security, testing, performance, code review, sales, research, agent teams. Not for ordinary edits or questions."
---

# Skill vault

The other skills live outside every app's skill list, so they cost nothing until one is needed.

1. Search, with the skill's name or two to five words about the task:

   `node <this folder>/vault.mjs find <words>`

   It prints the best matches, each with its description and the path of its `SKILL.md`.
2. If one clearly fits, read that `SKILL.md` and follow it as if it had been loaded normally. Take one, or two when the task really has two parts. If none fits, carry on without; do not search again with other words more than once.
3. Tell the user in a few words which skill you are using.

A skill may name its own files by an old place such as `~/.claude/skills/<name>/…`. Use the folder the search gave you.

Other commands: `vault.mjs list` prints every name by subject. `vault.mjs tidy` shows which skills in the apps' folders are not always-on; `tidy --yes` moves them into the vault. The always-on list is `always` in `vault.json` beside this file.
