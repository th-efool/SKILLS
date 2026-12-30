#!/bin/sh
# sh run.sh PROJECT_DIR [godot args...]
#   e.g. sh run.sh . res://scenes/x.tscn -- --shot=a.png
# Env: GODOT=path/to/console.exe  TMO=150 (timeout s)  LOG=path  LINES_MAX=40
# Finds the console exe (godot.cmd wrapper -> *_console.exe), runs with a timeout, logs, prints only interesting lines.
PROJ="$1"; shift
G="${GODOT:-}"
if [ -z "$G" ]; then
  W="$(grep -o '"[^"]*"' "$HOME/.local/bin/godot.cmd" 2>/dev/null | head -1 | tr -d '"')"
  if [ -n "$W" ]; then
    D="$(dirname "$W")"; B="$(basename "$W" .exe)"
    G="$D/${B}_console.exe"
  fi
fi
[ -f "$G" ] || G="$(command -v godot)"
LOG="${LOG:-${TMPDIR:-/tmp}/godot_run.log}"
cd "$PROJ" || exit 2
timeout "${TMO:-150}" "$G" --path . "$@" > "$LOG" 2>&1
echo "exit $?  (log: $LOG)"
grep -E "SCRIPT ERROR|SHADER ERROR|Parse Error|ERROR|WARNING|\[[a-z_]+\]" "$LOG" | head -"${LINES_MAX:-40}"
