# Git and GitHub workflow

- Commit or push only when the owner asks. Work on a branch and open a PR into `main`, unless the owner
  asks to deploy (the `ship` skill pushes to `main`). Pushing to `main` deploys the site
  (`.github/workflows/deploy.yml`). The workflow does not run on PRs, so the local
  pre-commit (`npm run check`) is the only check before merge.
- Stage named paths (`git add web docs CLAUDE.md .claude .githooks THIRD_PARTY_NOTICES.md`), never
  `git add -A` / `git add .`. Leave generated files out: `tools/vocab/words.json`,
  `tools/vocab-audit/audit.json`, `tools/ipa/missing.txt`, `tools/ipa/review.txt`.
- Never `--no-verify` and never force-push (the `pre-bash` hook refuses both).
- Commit messages: English summary line, a few bullets on what changed for the learner.
- **GitHub accounts:** `gh` may be active on another account without write access to this repo (a 403 on
  push); the SessionStart hook warns about it. If the owner `tuyenvu9903-glitch` is also logged in
  (`gh auth status`), push and open PRs with the owner's token for that command only, without switching
  the active account:
  ```bash
  git -c credential.helper= -c 'credential.helper=!f(){ echo username=tuyenvu9903-glitch; echo "password=$(gh auth token --user tuyenvu9903-glitch)"; }; f' push -u origin <branch>
  GH_TOKEN=$(gh auth token --user tuyenvu9903-glitch) gh pr create --base main ...
  ```
- **Author identity:** if git has no user.name/email, use the repo's existing author for that command only
  (`git -c user.name=tuyenvu9903-glitch -c user.email=... commit`); do not write the global config.
