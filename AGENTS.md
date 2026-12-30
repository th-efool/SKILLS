# Skills repository

- Asked to install these skills? Follow [INSTALL.md](INSTALL.md): run `node install.mjs`. Never copy everything into an app's skill folder by hand.
- `always-on/<skill>/`: loaded in every chat. Keep it very small, and its descriptions short.
- `vault/<subject>/<skill>/`: found on demand by `always-on/skill-vault`. New skills go here. Our own are in `vault/idiot/<subject>/`.
- Folder name = `name:` in `SKILL.md`, and unique in the whole repository. The description is what the search reads: name the things people would type.
- After adding, moving or removing a skill, run `node scripts/readme.mjs`. It rewrites the skill tables in the README and stops on mistakes.
