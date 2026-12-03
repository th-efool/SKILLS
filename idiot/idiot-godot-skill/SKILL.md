---
name: idiot-godot-skill
description: Drive Godot 4 straight from the command line, with no MCP and no plugin, to run, debug, screenshot, test and profile a game fast and cheaply. Use this whenever the user is working in a Godot project (project.godot, .gd, .tscn, .gdshader), says "run the game", "take a screenshot", "why does it crash", "check the shader", "does this scene load", "test it", "QA this", "profile it", "make a video", or mentions Godot MCP / editor plugins. Use it before reaching for any MCP server, editor add-on or manual clicking; the plain CLI does all of it, and does it faster.
---

# idiot-godot-skill: use Godot at full power from the CLI

Godot's executable is already a complete automation tool: it runs scenes, runs scripts, imports assets,
renders frames to PNG, records video, prints logs and returns exit codes. An MCP server adds setup cost
and failure modes without adding capability. The whole loop is: **edit file -> run exe with a timeout ->
grep the log -> Read the PNG -> repeat.** Everything below makes that loop short and cheap.

## 0. Find the executable once (never guess)

- Use the **console** build (`..._win64_console.exe`): it is the one that prints to the terminal.
- Windows: `godot.cmd` / `godot.bat` on PATH is only a wrapper. `cat` it to read the real path
  (`cat ~/.local/bin/godot.cmd`), then `ls` that folder for the `_console.exe`.
- Project docs often name it (CLAUDE.md, AGENTS.md, a MEMORY/ build note). Check those first, then `where godot`.
- Keep it in a variable for the session: `G="D:/path/Godot_v4.x_win64_console.exe"` (forward slashes in bash).
- Run from the project root (`cd` there, `--path .`). Read `project.godot` for the version and renderer.

## 1. The commands that cover 95% of work

| Goal | Command |
| :-- | :-- |
| Parse-check a script without running the game | `$G --headless --path . --check-only -s res://x.gd` |
| Import new/changed assets (after adding GLB/PNG/audio) | `$G --headless --path . --import` |
| Run a scene (windowed, renders) | `timeout 120 $G --path . res://scenes/x.tscn -- --myflag` |
| Run a tool/test script (SceneTree) | `$G --headless --path . -s res://tools/x.gd -- arg=1` ; exit code = pass/fail |
| Quit after N frames | `--quit-after 300` (frames, not seconds) |

Useful flags: `--resolution 1920x1080`, `--fixed-fps 30` (deterministic frame time, needed for video),
`--write-movie out.avi`, `--print-fps`, `--verbose`, `--rendering-driver vulkan|opengl3`, `--disable-vsync`.
Args after a lone `--` belong to the game: read them with `OS.get_cmdline_user_args()`.

## 2. Always wrap runs: timeout + log file + filter

A game never quits by itself, and a parse error can leave it hanging. Never run it bare.

```bash
cd PROJECT && timeout 150 "$G" --path . res://scenes/x.tscn -- --flag > LOG 2>&1; echo exit $?
grep -E "SCRIPT ERROR|SHADER ERROR|Parse Error|ERROR|WARNING|\[mytag\]" LOG | head -40
```

- `exit 124` means your timeout fired. If the run was supposed to quit by itself, investigate.
- Put the log in the session scratchpad, not the project; `head`/`tail`/grep it. Never dump a whole log into context.
- Run long things with `run_in_background` and keep working; you are notified on exit. Do not sleep-poll.
- Shader errors appear **only when a material using the shader is actually loaded**. To check a shader, run a scene
  that uses it, then grep `SHADER ERROR`. No error plus a good screenshot = verified.
- Pre-existing noise (unrecognised UID, empty Tween) is common. Compare with a baseline log instead of chasing it.

## 3. Screenshots: the unlock

You can see images (Read a PNG), so screenshots are your eyes. Two ways:

**A. Add a tiny QA hook to the game (best, ~10 lines).** Parse user args, wait, save the viewport, quit:
```gdscript
func _ready() -> void:
    for a in OS.get_cmdline_user_args():
        if a.begins_with("--shot="): _shot_path = a.get_slice("=", 1)
        elif a.begins_with("--shot-delay="): _shot_delay = float(a.get_slice("=", 1))
    if _shot_path != "":
        get_tree().create_timer(_shot_delay).timeout.connect(_take_shot)
func _take_shot() -> void:
    await RenderingServer.frame_post_draw
    get_viewport().get_texture().get_image().save_png(_shot_path)
    get_tree().quit()
```
Then run with `-- --shot=out.png --shot-delay=4` and Read `out.png`.

**B. Standalone script** (`scripts/shot.gd` in this skill): loads any scene, waits N frames, saves a PNG, quits.
`$G --path . -s PATH/shot.gd -- scene=res://x.tscn out=a.png frames=30 cam=px,py,pz,tx,ty,tz`

Rules that save hours:
- **Headless cannot screenshot** (dummy renderer gives a blank image). Anything visual needs a windowed run.
- Wait for `RenderingServer.frame_post_draw` before reading the texture, or you get the previous frame.
- Timers run on game time. On a slow machine (1-2 FPS in a VM/software renderer) delays stretch in wall-clock:
  budget `timeout` generously, or count frames instead (`--quit-after`, `await get_tree().process_frame`).
- **Series for motion/animation:** one timer that re-arms itself and saves `name_00.png, name_01.png ...`; Read the
  3-4 informative frames, not all of them; delete the series afterwards.
- **Free camera flag** (`--cam=px,py,pz,tx,ty,tz`, HUD hidden) lets you look at any part of the world: a dune, the
  sky, a prop. Add it once; it pays back every time.
- Judge the shot against what the user asked for, not just "no crash". To inspect a problem, re-shoot with the camera closer.

## 4. Make the game testable from the command line (do this early, reuse forever)

Add QA flags once, then every future check is one command:
- `--stage=NAME` jumps straight to the part under test (skips menus/intros).
- `--autoplay` / `--solve` lets the game play itself through the mechanic (call the logic or feed synthetic input).
- `--shot=`, `--shot-every=S --shot-count=N`, `--cam=...`.
- Print phase markers: `print("[sky] ", Phase.keys()[p], " at ", Time.get_ticks_msec() / 1000.0)`, then
  `grep "\[sky\]"` gives a timeline with zero screenshots.
- Document each flag in one line next to the code and in the project's notes file.

## 5. Tests and pass/fail

- Write checks as `extends SceneTree` scripts: run logic, `print("PASS ...")` / `print("FAIL ...")`, finish with
  `quit(1 if fails > 0 else 0)`. Run `--headless` when no rendering is needed (fast, CI-friendly).
- Loop: `for f in tests/*.gd; do timeout 60 "$G" --headless --path . -s $f; echo "$f $?"; done`
- Math-heavy features (sky, physics constants, generated tables): **compute the ground truth in Python first**
  (`py -3 -I script.py`; on Windows `python` may not exist but `py -3` does), generate the data file from the script,
  and keep the script in the repo so the numbers are reproducible. Then verify visually.

## 6. Debugging a crash or wrong behaviour, in order

1. Run with the log filter. Read the first `SCRIPT ERROR` (later ones are usually cascades).
2. `--check-only` on the changed script catches parse errors in a second without launching the game.
3. Add `print()` markers or `push_error()` at suspect points, rerun, grep the tag. Remove them after.
4. Reproduce minimally: a `-s` script that instantiates only the failing node beats launching the whole game.
5. Compare with git: swap a file with `git show HEAD:path > path`, rerun, then **restore your version at once**
   (copy yours to scratch first). Settles "is this slowness/error mine or pre-existing?" in one run.
6. For stutter use `--print-fps` or a hitch-probe script that prints frames over N ms. Uniformly terrible FPS
   (e.g. 1 FPS) means the machine/renderer is the limit, not your change: measure a baseline before blaming code.

## 7. Efficiency tricks (credit-savers)

- **Edit text, do not click.** `.tscn`/`.tres` are plain text: change a transform or parameter with one Edit/sed.
  Compute awkward values (a Transform3D basis pointing at a direction, etc.) in a throwaway Python script.
- Never hand-edit generated scenes; change the builder script and re-run it (check the project's rules).
- After adding assets, run `--import` once (headless) before any build or run.
- One launch should answer several questions: parse + shader + behaviour + screenshot together.
- Read only what you need: `grep -n` to locate, then `sed -n 'A,Bp'` or Read with offset/limit.
- Batch independent shell commands and edits in one turn.
- Write helper scripts as files (scratchpad or this skill's `scripts/`). Bash heredocs with nested quotes fail
  with "unexpected EOF"; use the Write tool for any script containing quotes, then run it.
- Do not stage Godot's churn (`.import`, `.uid` rewrites); stage only files you changed, and only commit when asked.
- Delete QA PNGs/logs when finished; keep at most one representative shot if the user will want it.
- Say plainly what you could not verify (FPS on their hardware, game feel, audio).

## 8. Video and deterministic capture

`$G --path . --fixed-fps 30 --resolution 1280x720 --write-movie out.avi res://scene.tscn -- --stage=x`
renders every frame at exactly 1/30 s regardless of machine speed. Use it for animation QA when real time is too
slow to catch a moving thing; extract frames with ffmpeg if installed.

## 9. Common gotchas

- No output at all: you used the non-console exe, or the redirect swallowed it. Use `_console.exe`.
- Blank/black screenshot: headless run, or the texture was read before `frame_post_draw`.
- `Unrecognized UID` / missing resource after moving files: run `--import`; if it persists it is usually pre-existing.
- `-s` scripts: `extends SceneTree` (or `MainLoop`), do work in `_initialize()`/`_process`, and call `quit()`.
  Autoload singletons may not exist as globals there: use `root.get_node_or_null("/root/Name")`.
- Windows: forward slashes in bash; PowerShell needs `&` to call a quoted exe path.
- Builders that need a renderer (raycasts, MultiMesh) must not run with `--headless`; check the project notes.
- Project rules (art style, "do not edit generated files", notes to update) live in CLAUDE.md / AGENTS.md:
  read them before changing things and update the named notes when behaviour changes.

## Bundled helpers
- `scripts/shot.gd`: universal screenshot script (scene, frames, out, optional free camera).
- `scripts/run.sh`: finds Godot, runs with a timeout, logs, prints filtered errors:
  `sh run.sh PROJECT_DIR res://scene.tscn -- --flag`.
