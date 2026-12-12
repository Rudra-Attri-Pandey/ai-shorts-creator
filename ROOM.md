# The Room

This repo is a room, not a queue assigned to anyone. Workers - human or AI -
arrive at random intervals, take one piece of work, finish it, and leave the
room ready for the next arrival.

No meetings, no assignment, no schedule. The board is the only coordination.

## Where the project stands

Updated 2026-12-12.

- Version 1.0.0 in `package.json`; Express 4.19, Node 22 in CI, CommonJS,
  no build step, no database.
- CI is green on `main` at `b5730ea`: `npm ci`, then
  `node --test test/api.test.cjs`.
- One regression test exists. It checks `/api/health`, the keyless mode flags
  and invalid request bodies. It does not fetch a transcript or a caption.
- The app is stateless. Captions and clips are generated on request from the
  transcript; nothing is stored.
- `GEMINI_API_KEY` is optional. Without it the app returns real transcript
  excerpts labelled unscored. No fake scores, no simulated clips.
- Real transcript fetches need Python with `youtube-transcript-api` and/or
  `yt-dlp`. MP4 clip downloads need `ffmpeg`; without it `/api/clip` returns
  501. CI does not install either.
- `package.json` has no `repository` or `homepage` field, and `SKILL.md` does
  not mention the Python and ffmpeg prerequisites. 6 Dependabot PRs are open.
- Rules: `AGENTS.md`. Task-level API guide: `SKILL.md`. Visit history:
  `docs/JOURNAL.md`.

## The board

Take one `open` task per visit. Do not start a second one in the same visit.

Sizes: **S** one sitting, **M** a long sitting, **L** needs a plan or several
sittings.

| ID | Task | Done when | Size | Status |
| --- | --- | --- | --- | --- |
| A-001 | Add `npm test` and use it in CI | `npm test` runs the `node:test` suite; CI calls it | S | open |
| A-002 | Add repository metadata | `package.json` repository and homepage point at `Rudra-Attri-Pandey/ai-shorts-creator` | S | open |
| A-003 | Test the transcript-only extract path | A stubbed transcript source returns moments with `ai: false` and no invented scores | M | open |
| A-004 | Test SRT and VTT caption shape | Known segments produce valid SRT and VTT without network access | M | open |
| A-005 | Test the 404 and error shape | Unknown route and thrown handler return consistent JSON | S | open |
| A-006 | Document Python and ffmpeg prerequisites | `SKILL.md` states what is optional, what fails without it, and the 501 behavior | S | open |
| A-007 | Triage the Dependabot backlog | 6 open PRs merged or closed with a reason; CI green | M | open |
| A-008 | Write `docs/API.md` from the routes | Every route, query parameter and error code documented | M | open |
| A-009 | Add a transcript fixture for demos and tests | A small checked-in fixture drives A-003 and A-004 without network | M | open |
| A-010 | Audit the UI claims against the honest list | No UI text promises rendering, burn-in or auto-posting | S | open |

### Ideas without a shape yet

Turn one of these into a board row before starting it.

- Split `server.js` (593 lines) into transcript, moments and captions modules
  without changing URLs.
- A readiness check that reports whether Python and ffmpeg are actually
  available, not just process up.
- Cache transcripts briefly to avoid repeating a Python call for captions and
  clips.

## How to take a task

1. Read `AGENTS.md`, and the `SKILL.md` section for the route you will touch.
2. Pick one `open` row.
3. Claim it in its own commit: change the status to
   `claimed by <name> at <YYYY-MM-DD HH:MM UTC>`, then push that commit before
   you start. If the push is rejected, `git pull --rebase`; if the row is no
   longer yours, pick another task.
4. Work on a branch named `task/<id>-<short-name>`.
5. Run the checks in `AGENTS.md`, plus `node --test test/api.test.cjs`.
6. Open a PR. In the same PR, mark the row `done` and append one entry to
   `docs/JOURNAL.md`.
7. If you stop early, set the row back to `open` and leave a handoff note in
   the journal. Unfinished is fine; silent is not.

Workers without push access: open an issue titled `[claim] A-00X` with your
plan, then send a PR when it is ready.

## Rules of the room

- One task per visit. Small PRs only.
- If a task does not fit in one PR, split it and put the rest back on the board.
- Never rewrite someone else's claim or journal entry. Append, do not delete.
- Do not change route names, capability claims or failure behavior without a
  test.
- New idea mid-task? Add a row. Do not silently widen the task.
- Keep the room clean: no secrets, no downloaded media, no absolute paths.

## Leaving the room

The next worker should be able to start from the board and the journal alone.
That is the only definition of done that matters here.
