#!/usr/bin/env bash
# PreToolUse (Bash): refuse git commands the project forbids. Only the command itself is
# checked, not heredoc bodies (commit messages may quote these commands).
input=$(cat)
cmd=$(jq -r '.tool_input.command // empty' <<<"$input")
head=${cmd%%<<*}
deny() {
  jq -n --arg r "$1" '{hookSpecificOutput:{hookEventName:"PreToolUse",permissionDecision:"deny",permissionDecisionReason:$r}}'
  exit 0
}
if grep -Eq 'git[^;&|]* add[^;&|]*( -A| --all| \.)([ ;&|]|$)' <<<"$head"; then
  deny "Không dùng git add -A / git add . : api/ và docker-compose.yml có thể hiện là bị xoá. Stage đúng đường dẫn (git add web docs CLAUDE.md .claude ...)."
fi
if grep -Eq 'git[^;&|]* commit[^;&|]* --no-verify' <<<"$head"; then
  deny "Không bỏ qua pre-commit: sửa cho npm run check xanh rồi commit."
fi
if grep -Eq 'git[^;&|]* push[^;&|]*( -f| --force)([ ;&|=]|$)' <<<"$head"; then
  deny "Không force-push. Nếu thật sự cần, hỏi chủ repo trước."
fi
exit 0
