#!/usr/bin/env bash
# SessionStart: print the state of the working copy so Claude starts with the facts that
# caused trouble before (Node version, GitHub account, uncommitted work, hooks not enabled).
root="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
cd "$root" || exit 0
echo "Harness — trạng thái lúc mở phiên:"
echo "- Nhánh: $(git branch --show-current 2>/dev/null); file chưa commit: $(git status --porcelain 2>/dev/null | wc -l); stash: $(git stash list 2>/dev/null | wc -l)"
nv=$(node -v 2>/dev/null || echo "không có")
case "$nv" in v2[2-9]*|v[3-9]*) echo "- Node: $nv" ;;
  *) echo "- Node mặc định: $nv (< 22). Hook tự chuyển sang Node 22 qua nvm; tự chạy tay thì: cd web && nvm use" ;;
esac
if [ "$(git config core.hooksPath)" = ".githooks" ]; then echo "- Git pre-commit: đang bật"
else echo "- Git pre-commit: CHƯA bật. Chạy npm install trong web/ (hoặc git config core.hooksPath .githooks)"; fi
if command -v gh >/dev/null; then
  owner=$(git remote get-url origin 2>/dev/null | sed -E 's#.*github.com[:/]([^/]+)/.*#\1#')
  active=$(gh config get -h github.com user 2>/dev/null)
  if [ -n "$owner" ] && [ "$active" != "$owner" ]; then
    echo "- GitHub: gh đang dùng '$active', repo thuộc '$owner'. Push/PR theo .claude/rules/git-workflow.md"
  fi
fi
exit 0
