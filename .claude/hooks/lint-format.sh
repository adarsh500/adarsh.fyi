#!/bin/bash
# PostToolUse hook: auto-fix and format the file Claude just edited.
# Exit code 2 sends any remaining errors back to Claude.
file=$(jq -r '.tool_input.file_path // empty')
root=${CLAUDE_PROJECT_DIR:-$(pwd)}

case "$file" in
  "$root"/*) ;;
  *) exit 0 ;;
esac
[ -f "$file" ] || exit 0
cd "$root" || exit 0
# Dependencies not installed yet, e.g. in a fresh worktree.
[ -x node_modules/.bin/eslint ] && [ -x node_modules/.bin/prettier ] || exit 0

status=0
case "$file" in
  *.js | *.ts | *.tsx)
    node_modules/.bin/eslint --fix --max-warnings 0 "$file" >&2 || status=2
    ;;
esac
node_modules/.bin/prettier --write --ignore-unknown --loglevel warn "$file" >&2 || status=2
exit $status
