#!/usr/bin/env bash
# PostToolUse (Edit|Write): after a file in web/src changes, run only the tests that
# import it (vitest related). On failure, exit 2 so Claude sees the errors at once.
root="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
HOOK_INPUT=$(cat)
. "$root/.claude/hooks/lib.sh"
f=$(hook_field tool_input.file_path)
[ -n "$f" ] || f=$(hook_field tool_response.filePath)
case "$f" in
  "$root"/web/src/*.ts|"$root"/web/src/*.tsx) ;;
  *) exit 0 ;;
esac
. "$root/.claude/hooks/node.sh"; [ "$NODE_OK" = 1 ] || exit 0
cd "$root/web" || exit 0
out=$(npx vitest related "$f" --run --passWithNoTests --reporter=dot 2>&1) && exit 0
{
  echo "Harness: test liên quan tới ${f#"$root"/} đang FAIL. Sửa nội dung/code (không sửa test, trừ khi test sai rõ ràng):"
  echo "$out" | grep -E '×|FAIL|Error|Expected|Received|expected|→|❯ .*test\.ts' | head -40
} >&2
exit 2
