# Shared helpers for the hooks, sourced after `HOOK_INPUT=$(cat)`.
# JSON is read and written with node (always installed for this project), not jq: on a machine without
# jq the guard hooks used to read nothing and silently let everything through.

if ! command -v node >/dev/null 2>&1; then
  echo "Harness: không tìm thấy node, hook bị bỏ qua. Cài Node 22 (nvm install 22)." >&2
  exit 0
fi

# hook_field a.b.c: print that field of the hook input ("" when missing; non-strings as JSON).
hook_field() {
  printf '%s' "$HOOK_INPUT" | node -e '
    let s = ""; process.stdin.on("data", (d) => (s += d)).on("end", () => {
      let v; try { v = JSON.parse(s); } catch { v = undefined; }
      for (const k of process.argv[1].split(".")) v = v == null ? undefined : v[k];
      process.stdout.write(v == null ? "" : typeof v === "string" ? v : JSON.stringify(v));
    });' "$1"
}

# deny "reason": refuse the tool call (PreToolUse) and tell Claude why.
deny() {
  node -e 'console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: "PreToolUse",
    permissionDecision: "deny", permissionDecisionReason: process.argv[1] } }))' "$1"
  exit 0
}

# strip_heredocs: read a shell command on stdin, print it without the bodies of its heredocs, so a commit
# message that quotes "git add -A" is not taken for the command itself (the rest of each line is kept).
strip_heredocs() {
  node -e '
    let s = ""; process.stdin.on("data", (d) => (s += d)).on("end", () => {
      const out = []; let end = null;
      for (const line of s.split("\n")) {
        if (end !== null) { if (line.trim() === end) end = null; continue; }
        const m = /<<-?\s*["\x27]?([A-Za-z_][A-Za-z0-9_]*)["\x27]?/.exec(line);
        if (m) end = m[1];
        out.push(line);
      }
      process.stdout.write(out.join("\n"));
    });'
}
