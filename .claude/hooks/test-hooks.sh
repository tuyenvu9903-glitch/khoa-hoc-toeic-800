#!/usr/bin/env bash
# Tests for the hook scripts: feed them the JSON Claude Code would send and check the answer.
# Run: npm run test:hooks (in web/). Needs bash, node and git; jq is not needed (and is hidden in
# one run below to prove it).
root="$(cd "$(dirname "$0")/../.." && pwd)"
export CLAUDE_PROJECT_DIR="$root"
H="$root/.claude/hooks"
pass=0; fail=0
ok() { pass=$((pass+1)); }
ko() { fail=$((fail+1)); echo "✗ $1"; }
check() { # name, expected (deny|allow), hook, json
  out=$(printf '%s' "$4" | "$H/$3" 2>/dev/null)
  got=allow; grep -q '"permissionDecision": *"deny"' <<<"$out" && got=deny
  if [ "$got" = "$2" ]; then ok; else ko "$1: mong $2, nhận $got"; fi
}
json() { node -e 'const [k, ...v] = process.argv.slice(1); const o = {};
  for (let i = 0; i < v.length; i += 2) o[v[i]] = v[i + 1];
  console.log(JSON.stringify({ tool_name: k, tool_input: o }))' "$@"; }
edit() { json Edit file_path "$root/$1" old_string x new_string "$2"; }
write() { json Write file_path "$root/$1" content "$2"; }
bash_() { json Bash command "$1"; }
NL=$'\n'
D=EOF  # heredoc delimiter used in the commands below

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
check "đường dẫn có dấu nháy"       deny  pre-edit.sh "$(edit 'api/a "b".py' 'x')"

check "git add web"                 allow pre-bash.sh "$(bash_ 'git add web docs CLAUDE.md')"
check "git add -A"                  deny  pre-bash.sh "$(bash_ 'git add -A && git commit -m x')"
check "git add ."                   deny  pre-bash.sh "$(bash_ 'cd web; git add .')"
check "git add ./web/src"           allow pre-bash.sh "$(bash_ 'git add ./web/src')"
check "git add --all"               deny  pre-bash.sh "$(bash_ 'git add --all')"
check "commit --no-verify"          deny  pre-bash.sh "$(bash_ 'git commit --no-verify -m x')"
check "push --force"                deny  pre-bash.sh "$(bash_ 'git push --force origin main')"
check "push -f"                     deny  pre-bash.sh "$(bash_ 'git push -f')"
check "push bình thường"            allow pre-bash.sh "$(bash_ 'git push -u origin feature-x')"
check "heredoc nhắc git add -A"     allow pre-bash.sh "$(bash_ "git commit -F - <<'$D'${NL}never use git add -A${NL}$D")"
check "lệnh sau heredoc vẫn bị xét" deny  pre-bash.sh "$(bash_ "cat > x.txt <<'$D'${NL}hello${NL}$D${NL}git add -A")"

# Without jq on PATH the guards must still work (they used to let everything through).
nojq=$(mktemp -d)
for b in bash node grep cat dirname git mktemp sed; do ln -s "$(command -v "$b")" "$nojq/$b"; done
out=$(edit api/main.py x | PATH="$nojq" "$H/pre-edit.sh" 2>&1)
if grep -q '"deny"' <<<"$out"; then ok; else ko "không có jq: pre-edit không chặn api/ ($out)"; fi
out=$(bash_ 'git add -A' | PATH="$nojq" "$H/pre-bash.sh" 2>&1)
if grep -q '"deny"' <<<"$out"; then ok; else ko "không có jq: pre-bash không chặn git add -A ($out)"; fi
rm -rf "$nojq"

# settings.json: valid JSON, and every hook command points to an executable script that exists.
out=$(node -e '
  const fs = require("fs"); const root = process.argv[1]; const errs = [];
  let s; try { s = JSON.parse(fs.readFileSync(root + "/.claude/settings.json", "utf8")); }
  catch (e) { console.log("settings.json không đọc được: " + e.message); process.exit(1); }
  for (const [ev, groups] of Object.entries(s.hooks ?? {}))
    for (const g of groups) for (const h of g.hooks ?? []) {
      const m = /\$CLAUDE_PROJECT_DIR"?\/([^" ]+)/.exec(h.command ?? "");
      if (!m) { errs.push(ev + ": lệnh không trỏ tới script trong repo: " + h.command); continue; }
      const p = root + "/" + m[1];
      if (!fs.existsSync(p)) errs.push(ev + ": thiếu " + m[1]);
      else if (!(fs.statSync(p).mode & 0o111)) errs.push(ev + ": " + m[1] + " chưa có quyền chạy (chmod +x)");
    }
  if (errs.length) { console.log(errs.join("\n")); process.exit(1); }' "$root")
if [ $? -eq 0 ]; then ok; else ko "settings.json: $out"; fi

out=$(printf '{}' | "$H/session-start.sh")
if grep -q "Nhánh:" <<<"$out"; then ok; else ko "session-start không in trạng thái"; fi
out=$(json Edit file_path /tmp/x.md | "$H/related-tests.sh"; echo "exit=$?")
if grep -q "exit=0" <<<"$out"; then ok; else ko "related-tests chạy cho file ngoài web/src"; fi

echo "hook tests: $pass passed, $fail failed"
[ "$fail" -eq 0 ]
