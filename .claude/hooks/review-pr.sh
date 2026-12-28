#!/bin/bash
# PostToolUse hook: after Claude opens a PR, have a separate subagent review it.
input=$(cat)
jq -r '.tool_input.command // empty' <<<"$input" | grep -qE '(^|[^[:alnum:]_-])gh +pr +create' || exit 0
url=$(jq -r '.tool_response | if type == "object" then .stdout // empty else tostring end' <<<"$input" |
  grep -oE 'https://[^/ ]+/[^/ ]+/[^/ ]+/pull/[0-9]+' | tail -1)
[ -n "$url" ] || exit 0

jq -n --arg url "$url" '{hookSpecificOutput: {hookEventName: "PostToolUse", additionalContext:
  ("PR created: \($url). This project requires a code review of every new PR. Use the Agent tool to start a separate general-purpose subagent now, and tell it to invoke the Skill tool with skill \"code-review:code-review\" and args \"\($url)\", then report the findings. Do not review the PR in this conversation. If the skill is unavailable, tell the user to install the code-review plugin instead of substituting another review. Relay the findings to the user.")}}'
