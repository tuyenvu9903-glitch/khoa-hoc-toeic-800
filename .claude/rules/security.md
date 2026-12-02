# Security and privacy

The repo and the site are public; the app is static and keeps progress in the learner's `localStorage`.

- No secrets in the repo: no tokens, `.env`, keys, or `gh auth token` output in files, logs or commit
  messages.
- No personal data in content or commits: learner names in stories are fictional; never the owner's email
  or other people's details.
- No network calls from the app except the browser's own speech voices. No analytics, no third-party
  scripts, no CDNs: everything ships from `web/dist`.
- Saved state and backup import go through the zod `stateSchema`; never trust imported JSON without it,
  and keep backup/import error messages clear and serious.
- Third-party data: only open licences, recorded in `THIRD_PARTY_NOTICES.md` with source, licence and the
  files that use it (CMUdict, NGSL lists, WordNet). Photos only from Unsplash/Pexels with credits in
  `PHOTO_CREDITS`. Music is synthesised, never copyrighted songs.
- Dependencies: add one only when needed, with `npm install` (the lock file is not edited by hand).
