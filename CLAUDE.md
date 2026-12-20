# TNMWorld site guard

Right after cloning this repo, turn on its git hooks (the Claude Code hooks in `.claude/settings.json` also do this when they load):

    git config core.hooksPath .githooks

Every commit and push then runs `tools/hooks/site_guard.js`, which blocks:
- simulator wording in site text (the site talks only about storylines; code comments in `data/*.js` are fine),
- anything dated after the World Clock showing on the site (future shows marked `ran`, results links, Show Archive links, `asOf`, storylines or show reports out early),
- data changes committed without refreshed cache tags (`python3 tools/cache_bust.py`),
- at a push that moves `WORLD_DATE`: a failing `tools/finance_audit.js`,
- at a push that changes the front page: large blank gaps (`tools/hooks/frontpage_check.js` saves 1400px and 390px screenshots in `/tmp/tnm-frontpage/`; look at them).

After uploading to an official archive repo or running `publish_archives`, run `node tools/archive_check.js` (the Claude Code hook does it automatically) and fix every line it reports.

Never bypass the guard with `--no-verify`. A real exception goes in `tools/hooks/allow.txt`, only with Sean's OK. Only changes a commit adds are judged, so older copy never blocks.
