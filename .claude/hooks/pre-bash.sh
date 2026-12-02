#!/usr/bin/env bash
# PreToolUse (Bash): refuse git commands the project forbids. Heredoc bodies are ignored
# (commit messages may quote these commands); everything else in the command is checked.
root="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
HOOK_INPUT=$(cat)
. "$root/.claude/hooks/lib.sh"
cmd=$(hook_field tool_input.command | strip_heredocs)
if grep -Eq 'git[^;&|]* add[^;&|]*( -A| --all| \.)([ ;&|]|$)' <<<"$cmd"; then
  deny "Không dùng git add -A / git add . : api/ và docker-compose.yml có thể hiện là bị xoá. Stage đúng đường dẫn (git add web docs CLAUDE.md .claude ...)."
fi
if grep -Eq 'git[^;&|]* commit[^;&|]* --no-verify' <<<"$cmd"; then
  deny "Không bỏ qua pre-commit: sửa cho npm run check xanh rồi commit."
fi
if grep -Eq 'git[^;&|]* push[^;&|]*( -f| --force)([ ;&|=]|$)' <<<"$cmd"; then
  deny "Không force-push. Nếu thật sự cần, hỏi chủ repo trước."
fi
exit 0
