#!/usr/bin/env bash
# Tests for the hook scripts: feed them the JSON Claude Code would send and check the answer.
# Run: npm run test:hooks (in web/). Fast, no vitest involved.
root="$(cd "$(dirname "$0")/../.." && pwd)"
export CLAUDE_PROJECT_DIR="$root"
H="$root/.claude/hooks"
pass=0; fail=0
check() { # name, expected (deny|allow), hook, json
  out=$(printf '%s' "$4" | "$H/$3" 2>/dev/null)
  got=allow; grep -q '"permissionDecision": *"deny"' <<<"$out" && got=deny
  if [ "$got" = "$2" ]; then pass=$((pass+1)); else fail=$((fail+1)); echo "✗ $1: mong $2, nhận $got"; fi
}
edit() { jq -cn --arg f "$root/$1" --arg s "$2" '{tool_name:"Edit",tool_input:{file_path:$f,old_string:"x",new_string:$s}}'; }
write() { jq -cn --arg f "$root/$1" --arg s "$2" '{tool_name:"Write",tool_input:{file_path:$f,content:$s}}'; }
bash_() { jq -cn --arg c "$1" '{tool_name:"Bash",tool_input:{command:$c}}'; }

check "sửa data bình thường"        allow pre-edit.sh "$(edit web/src/data/reading.ts 'const a = 1;')"
check "sửa api/"                    deny  pre-edit.sh "$(edit api/main.py 'x')"
check "sửa docker-compose.yml"      deny  pre-edit.sh "$(write docker-compose.yml 'x')"
check "sửa web/dist"                deny  pre-edit.sh "$(write web/dist/index.html 'x')"
check "sửa fixture legacy"          deny  pre-edit.sh "$(edit web/src/data/__fixtures__/legacy-main.json 'x')"
check "sửa package-lock"            deny  pre-edit.sh "$(edit web/package-lock.json 'x')"
check "lookbehind (?<= trong .ts"   deny  pre-edit.sh "$(edit web/src/lib/x.ts 'const r = /(?<=a)b/;')"
check "lookbehind (?<! trong .tsx"  deny  pre-edit.sh "$(write web/src/pages/X.tsx 'const r = /(?<!a)b/;')"
check "lookahead (?= vẫn được"      allow pre-edit.sh "$(edit web/src/lib/x.ts 'const r = /a(?=b)/;')"
check "lookbehind trong docs .md"   allow pre-edit.sh "$(edit docs/NOTES.md '(?<= là lookbehind')"

check "git add web"                 allow pre-bash.sh "$(bash_ 'git add web docs CLAUDE.md')"
check "git add -A"                  deny  pre-bash.sh "$(bash_ 'git add -A && git commit -m x')"
check "git add ."                   deny  pre-bash.sh "$(bash_ 'cd web; git add .')"
check "git add ./web/src"           allow pre-bash.sh "$(bash_ 'git add ./web/src')"
check "git add --all"               deny  pre-bash.sh "$(bash_ 'git add --all')"
check "commit --no-verify"          deny  pre-bash.sh "$(bash_ 'git commit --no-verify -m x')"
check "push --force"                deny  pre-bash.sh "$(bash_ 'git push --force origin main')"
check "push -f"                     deny  pre-bash.sh "$(bash_ 'git push -f')"
check "push bình thường"            allow pre-bash.sh "$(bash_ 'git push -u origin feature-x')"
check "heredoc nhắc git add -A"     allow pre-bash.sh "$(bash_ "git commit -F - <<'EOF'
never use git add -A
EOF")"

out=$(printf '{}' | "$H/session-start.sh")
if grep -q "Nhánh:" <<<"$out"; then pass=$((pass+1)); else fail=$((fail+1)); echo "✗ session-start không in trạng thái"; fi
out=$(jq -cn --arg f "/tmp/x.md" '{tool_input:{file_path:$f}}' | "$H/related-tests.sh"; echo "exit=$?")
if grep -q "exit=0" <<<"$out"; then pass=$((pass+1)); else fail=$((fail+1)); echo "✗ related-tests chạy cho file ngoài web/src"; fi

echo "hook tests: $pass passed, $fail failed"
[ "$fail" -eq 0 ]
