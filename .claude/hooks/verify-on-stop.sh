#!/usr/bin/env bash
# Stop: before Claude ends a turn, run typecheck + the whole test suite when web/
# changed since the last green run. On failure, exit 2: Claude cannot stop and
# gets the errors to fix. Runs once per stop (stop_hook_active) to avoid loops.
root="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
HOOK_INPUT=$(cat)
. "$root/.claude/hooks/lib.sh"
[ "$(hook_field stop_hook_active)" = "true" ] && exit 0

cd "$root" || exit 0
# Fingerprint of the working tree under web/ (tracked diff + untracked files).
stamp_file="$root/web/node_modules/.tmp/verify-stamp"
stamp=$( { git diff HEAD -- web; git ls-files -o --exclude-standard -z -- web | xargs -0 -r sha1sum; } | sha1sum | cut -d' ' -f1)
[ -f "$stamp_file" ] && [ "$(cat "$stamp_file")" = "$stamp" ] && exit 0

. "$root/.claude/hooks/node.sh"; [ "$NODE_OK" = 1 ] || exit 0
cd "$root/web" || exit 0
if ! tc=$(npx tsc -b --noEmit 2>&1); then
  { echo "Harness: typecheck FAIL — sửa trước khi báo xong:"; echo "$tc" | head -30; } >&2
  exit 2
fi
if ! t=$(npx vitest run --reporter=dot 2>&1); then
  { echo "Harness: npm test FAIL — sửa trước khi báo xong:"
    echo "$t" | grep -E '×|FAIL|Error|Expected|Received|expected|→|Tests ' | head -40; } >&2
  exit 2
fi
mkdir -p "$(dirname "$stamp_file")" && echo "$stamp" > "$stamp_file"
exit 0
