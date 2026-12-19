# AGENTS.md

Guidance for AI coding agents working on AI Shorts Creator.

## What this is

AI Shorts Creator is a single-process Express application (ISC) that takes a
YouTube URL, fetches the available transcript, and returns timestamped moments
plus SRT/VTT captions. With `GEMINI_API_KEY` set it asks Gemini for viral
moment picks; without a key it runs in transcript-only mode and labels every
moment unscored. It is stateless: there is no database.

## Start here

Contributing at random? `ROOM.md` holds the live board, the claim protocol and
the current state. This file holds the rules you must follow while you work.
Task-level usage lives in `SKILL.md`.

## Hard constraints

- Node 22 is what CI runs. CommonJS (`require`) only, no build step.
- The app must work with no AI key. `GEMINI_API_KEY` is optional; transcript
  mode is a supported product state, not an error.
- Transcript fetching shells out to Python. `youtube-transcript-api` is the
  primary path and `yt-dlp` is the fallback. `ffmpeg` is optional and only
  needed for MP4 clip downloads; without it `GET /api/clip` returns 501.
- Do not label transcript excerpts as AI-picked, do not invent scores, and do
  not ship simulated clips. The README's honest capability list is a promise.
- `server.js` is the whole API. Do not rename or reshape existing routes
  without updating `README.md`, `SKILL.md` and the tests.
- Never commit `.env`, `.env.local`, `*.log`, `node_modules/` or secrets.
  Only `.env.example` is tracked.
- One Express process and no new frameworks. No database unless the board
  says so.

## Layout

- `server.js` - Express app, routes, transcript fetch, Gemini calls, captions
- `transcript_helper.py` - Python bridge for transcript and caption fetching
- `index.html`, `app.js`, `styles.css` - the single-page UI
- `test/api.test.cjs` - `node:test` API regression suite
- `SKILL.md` - task-level API guide; `CLAUDE.md`, `GEMINI.md` and `llms.txt`
  are thin entry points - change this file or `SKILL.md`, not them

## Commands

```bash
npm install
npm start
# http://localhost:3016, or the first free port in 3016-3099

node --test test/api.test.cjs
```

`pip install youtube-transcript-api yt-dlp` is needed for real transcript
fetches. There is no `npm test` script yet (board task A-001). CI runs
`npm ci` and the `node --test` line above on Node 22. The test sets its own
env, stubs no network and only exercises health plus request validation.

## Style rules

- CommonJS, two-space indent, single quotes; match the file you edit.
- Validate request bodies at the route boundary and return JSON errors.
- Do not log secrets, API keys or full transcripts.
- New routes need a test in `test/api.test.cjs` that boots the app on port 0.
- Keep changes focused. Put follow-up ideas on the board instead of widening
  the task.

## Before committing

- `node --test test/api.test.cjs` passes
- The app starts with no AI key and `GET /api/health` reports
  `mode: "transcript-only"`, `ai: false`, `simulated: false`
- `git status` shows no `.env`, logs or `node_modules`
- The board row is updated in `ROOM.md` and an entry is appended to
  `docs/JOURNAL.md`

## Launch remediation (18 Dec 2026)

- Launch remediation (18 Dec 2026): same-origin browser CORS is accepted on any deployment host; `CORS_ORIGINS` is only a cross-origin allowlist and disallowed state-changing requests get HTTP 403 (not 500). Production verification is pending redeploy. Dashboard screenshot: `docs/screenshots/dashboard.png` (local synthetic capture).
- Run `node --test test/api.test.cjs` before committing API changes; tests set `CORS_ORIGINS` explicitly for the CORS regression test.
