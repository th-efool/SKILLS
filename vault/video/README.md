# Sources of the video and Three.js skills

Third-party skills for 3D, video and motion work, copied unmodified from their authors.
They are in `vault/video`, `vault/threejs` and `vault/engineering`. Each folder carries its upstream license.

| Skill | Source (commit) | License |
|-------|-----------------|---------|
| `threejs-*` (18 skills) | [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) (bf10113) | MIT |
| `watch` | [bradautomates/claude-video](https://github.com/bradautomates/claude-video) (03ceb42) | MIT |
| `rea-video` | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) (80deb2b) | Apache-2.0 |
| `shot-director` | [AustinZ21/cinematic-skills](https://github.com/AustinZ21/cinematic-skills) (0e5b3fe) | MIT |
| `webapp-testing` | [anthropics/skills](https://github.com/anthropics/skills) (719bc4d) | Apache-2.0 |

## Runtime requirements

The skills install as files only. Some need tools at run time:

- `watch`: Python 3.10+, ffmpeg, yt-dlp (or a Gemini API key for YouTube links)
- `rea-video`: Python 3.10+, ffmpeg and the `rea-video` CLI (see `rea-video/references/setup.md`)
- `webapp-testing`: Python with Playwright
