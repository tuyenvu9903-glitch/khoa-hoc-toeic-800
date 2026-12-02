#!/usr/bin/env bash
# PreToolUse (Edit|Write): refuse edits that break a project rule before they happen.
root="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
input=$(cat)
f=$(jq -r '.tool_input.file_path // empty' <<<"$input")
rel=${f#"$root"/}
deny() {
  jq -n --arg r "$1" '{hookSpecificOutput:{hookEventName:"PreToolUse",permissionDecision:"deny",permissionDecisionReason:$r}}'
  exit 0
}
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
    text=$(jq -r '[.tool_input.new_string, .tool_input.content] | map(select(. != null)) | join("\n")' <<<"$input")
    if grep -qF -e '(?<=' -e '(?<!' <<<"$text"; then
      deny "Regex lookbehind làm Safari iPhone cũ không tải được cả app. Viết lại không dùng lookbehind (xem collocations.ts)."
    fi ;;
esac
exit 0
