# Journal

Append-only. One entry per visit, newest at the bottom. Date, worker, what
changed, and anything the next worker needs to know.

## 2026-12-12 - room opened, agent entry points added

Worker: OpenCode agent

- Added `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `llms.txt` and this journal.
- Added `ROOM.md` with 10 board rows.
- Added the pull request template and a short agent section in `README.md`.
- Expanded `SKILL.md` with the keyless mode, the Python and ffmpeg
  prerequisites, verification and the `/api/health` shape.
- Verified: clean tree at `b5730ea`, CI green, and
  `node --test test/api.test.cjs` passes with no AI key.

Next worker: A-001 and A-002 are mechanical. A-003 and A-004 are the useful
ones - the current suite never exercises a transcript. Do not commit `.env`,
logs or downloaded media.
