# GEMINI.md

AI Shorts Creator is an Express app (ISC) that takes a YouTube URL, fetches
the transcript, and returns timestamped moments plus SRT/VTT captions. Gemini
picks are optional; without a key the app runs in transcript-only mode and
never invents scores or clips. There is no database.

Project instructions, layout and commands:

@./AGENTS.md

When you need to use the app rather than change it, load the API quick
reference:

@./SKILL.md

Verify any change with `node --test test/api.test.cjs`. The suite sets its own
env and needs no network or AI key.
