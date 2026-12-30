# Installing these skills

For Claude Code, Codex and Antigravity. Needs Node 18 or newer and git. Nothing is downloaded besides this repository.

## How it works

Every installed skill puts its description into every chat, used or not. With this many skills that is thousands of tokens each time. So they are split:

- **`always-on/`** goes into each app's own skill folder. These few are always visible.
- **`vault/`** goes into one shared folder, `~/.skill-vault`, which no app looks at. The always-on skill `skill-vault` searches it when you name a skill or when a task needs one.

Nothing is lost: ask for any skill by its name ("use idiot-xr-director"), or type `/skill-vault idiot-xr-director`. Typing `/idiot-xr-director` on its own does not work, since the app does not know the skill until the vault finds it.

## Install

```
git clone https://github.com/th-efool/SKILLS.git
cd SKILLS
node install.mjs
```

It finds the apps on this computer, installs, and leaves every skill that is already there alone. At the end it **shows** which of your other skills could move to the vault, without moving them.

| Option | What it does |
|--------|--------------|
| `--dry` | Only says what would happen |
| `--tidy` | Moves your other skills into the vault too. Nothing is deleted; a second copy of a skill goes to `.duplicates` in the vault |
| `--update` | Replaces installed skills that differ from this repository, after keeping your version in `.duplicates` |
| `--apps claude,codex` | Only these: `claude`, `codex`, `antigravity` |
| `--vault <folder>` | Another place for the vault |
| `--home <folder>` | Another person's home folder |

Start a new chat afterwards.

| App | Always-on skills go to |
|-----|------------------------|
| Claude Code | `~/.claude/skills` |
| Codex | `~/.codex/skills` |
| Antigravity | `~/.gemini/config/skills` |

## If you are an AI agent asked to install these

1. Clone or update the repository, then run `node install.mjs --dry` and read what it says.
2. Run `node install.mjs`. Do not copy the folders in `vault/` into an app's skill folder: that brings back the cost this layout avoids.
3. If it lists skills under "Tidy", show the user that list and ask whether to move them. Run `node install.mjs --tidy` only on a yes. Skills built into an app or brought by a plugin are not touched.
4. If it lists skills as "different", tell the user before using `--update`; they may have changed them on purpose.
5. Check it: `node <app's skill folder>/skill-vault/vault.mjs find idiot-memory` prints one skill with its path. Then tell the user to start a new chat.

## Changing what is always on

- Installed: edit `always` in `skill-vault/vault.json` in the app's skill folder, and move the skill's folder between there and the vault. `node …/skill-vault/vault.mjs tidy --yes` moves everything that is not on the list.
- For everybody: move the skill between `always-on/` and `vault/<subject>/` in this repository.

New skills you install from elsewhere land in the app's folder. Run `tidy` now and then to put them away.

## Update and remove

Update: `git pull`, then `node install.mjs --update`. Remove: delete the skill folders listed in `always-on/` from the app's folder, and `~/.skill-vault`.
