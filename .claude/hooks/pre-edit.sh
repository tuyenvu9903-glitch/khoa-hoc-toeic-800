#!/usr/bin/env bash
# PreToolUse (Edit|Write): refuse edits that break a project rule before they happen.
root="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
HOOK_INPUT=$(cat)
. "$root/.claude/hooks/lib.sh"
f=$(hook_field tool_input.file_path)
rel=${f#"$root"/}
case "$rel" in
  api/*|docker-compose.yml)
    deny "api/ và docker-compose.yml là thiết kế backend cũ, giữ nguyên (CLAUDE.md)." ;;
  web/dist/*)
    deny "web/dist là kết quả build, không sửa tay: sửa web/src rồi npm run build." ;;
  web/src/data/__fixtures__/*)
    deny "legacy-main.json là ảnh chụp main trước P0 để test tương thích. Không sửa fixture cho test qua (docs/HANDOFF.md)." ;;
  web/package-lock.json)
    deny "package-lock.json do npm quản lý: dùng npm install <gói>." ;;
esac
case "$rel" in
  web/src/*.ts|web/src/*.tsx)
    text="$(hook_field tool_input.new_string)
$(hook_field tool_input.content)"
    if grep -qF -e '(?<=' -e '(?<!' <<<"$text"; then
      deny "Regex lookbehind làm Safari iPhone cũ không tải được cả app. Viết lại không dùng lookbehind (xem collocations.ts)."
    fi ;;
esac
exit 0
