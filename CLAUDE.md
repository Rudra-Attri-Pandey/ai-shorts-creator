# CLAUDE.md

AI Shorts Creator is an Express app (ISC) that takes a YouTube URL, fetches
the transcript, and returns timestamped moments plus SRT/VTT captions. Gemini
picks are optional; without a key the app runs in transcript-only mode and
never invents scores or clips. There is no database.

Repo rules, layout and commands live in `AGENTS.md` and are imported below.
Task-level usage lives in `SKILL.md`.

@AGENTS.md

@SKILL.md

## Quick check before you finish

```bash
npm ci
node --test test/api.test.cjs
```
