---
name: idiot-quick-branch
description: "Do a task in its own fast git worktree and branch, with small meaningful commits along the way, without a slow npm install. Use when the user says IdiotQuickBranch, asks to work on a separate branch, folder or worktree, or wants their checkout left alone while a task is done."
---

# IdiotQuickBranch

The user's checkout stays untouched. `scripts/wt.mjs` (beside this file) makes the worktree in seconds; do not run `git worktree add` or an install by hand.

## 1. Start
From anywhere in the repository:

`node <this skill>/scripts/wt.mjs start <short-task-name>`

It fetches, makes a branch from the newest default branch in `<repo>/.tmp/worktrees/`, and prints the folder and the **mode**. Work only in that folder, with absolute paths.

- **full**: a parked worktree with its own installed packages was reused. Everything works.
- **links**: packages are links into another checkout. Fine for editing, tests, types and lint.
  - Never install, add or update packages in this mode: it would write into the other checkout.
  - If the app has to run or build, or packages change, first run `node …/wt.mjs full <folder>` in the background and go on editing meanwhile. This slow install happens once; the folder is reused afterwards.
- **old** or **none**: packages are out of date or missing. In a Node project run `full` as above; from **old** it only fetches what changed.

Do the follow-up steps it prints, such as generating code. Copy no `.env` unless the task needs one, and check first which database it points to.

## 2. Work in small commits
Split the task into steps that each make sense alone. After each one: check it, look at `git status`, stage files by name, commit. The message says what changed and why, in the repository's style. Every commit should work; order them so the branch reads like the story of the task. Do not save everything for one commit at the end, and do not commit secrets or generated files.

## 3. Finish
Run the project's checks, then report the branch, the commits and what was not checked. Push, open a PR or merge only if the user asked.

When the user no longer needs the folder: `node …/wt.mjs park <folder>`. The branch and its commits stay; the folder waits for the next task. `node …/wt.mjs list` shows all of them. `remove <folder>` deletes one safely; never delete a worktree with `rm -rf`, since links could lead into another checkout.
