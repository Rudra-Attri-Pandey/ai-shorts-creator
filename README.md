# AI Shorts & Clips Creator (real backend)

[![CI](https://github.com/Rudra-Attri-Pandey/ai-shorts-creator/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Rudra-Attri-Pandey/ai-shorts-creator/actions/workflows/ci.yml)

**AI-assisted video analysis for viral moment discovery, timestamped clip suggestions, and SRT/VTT subtitle exports.**

> **[Open the live app →](https://ai-shorts-creator-three.vercel.app)**
>
> Free to use, no signup. This repo is the source; the deployment runs on Vercel's free tier.

Paste a YouTube URL → get a **real transcript**, **viral-moment picks**, and
**downloadable SRT/VTT captions** for each moment (usable in CapCut/Premiere).
Trimmed MP4 downloads work only when `ffmpeg` is installed.

## Run locally

```bash
npm install
npm start        # http://localhost:3016 (or first free 30xx port)
```

Python 3 required with `youtube-transcript-api` (primary) and `yt-dlp`
(fallback for captions):

```bash
pip install youtube-transcript-api yt-dlp
```

Optional AI picks — copy `.env.example` to `.env` and set a key
(server runs keyless in transcript-only mode otherwise):

```bash
GEMINI_API_KEY=your-key-here
```

---

## Working on this repo (humans and agents)

This repo is a room: take one task from the board, finish it, and leave the
journal entry that helps the next worker.

- [`AGENTS.md`](AGENTS.md) - rules, layout and commands
- [`SKILL.md`](SKILL.md) - task-level API and usage guide
- [`ROOM.md`](ROOM.md) - current state, board and claim protocol
- [`docs/JOURNAL.md`](docs/JOURNAL.md) - append-only visit history

Verify a change with `node --test test/api.test.cjs`. Claude Code and Gemini
CLI/Antigravity load `CLAUDE.md` and `GEMINI.md`; other agents can start from
`llms.txt`.

---

## API

- `GET /api/health` → `{ ok, mode, ai, ffmpeg, simulated:false }`
- `POST /api/extract { url }` → transcript segments + moments.
  With key: Gemini returns 3–5 `{ start, end, hook, why, caption_style, score? }`.
  Keyless: real transcript excerpts labeled **unscored** (`ai:false`).
  No captions → `422`; bad URL → `400`.
- `GET /api/captions?videoId=&start=&end[&format=srt|vtt]` → real SRT + VTT
  for the slice (JSON by default, raw file download with `format=`).
- `GET /api/clip?videoId=&start=&end=` → trimmed MP4 **only if ffmpeg is
  installed**; otherwise `501` with an honest message.

## Honest capability list

- ✅ Real: YouTube transcript fetching, AI or excerpt moment detection,
  SRT/VTT caption slices, moments-JSON export.
- ⚠️ Optional: MP4 clip downloads (needs `ffmpeg` on PATH; absent here —
  endpoint returns `501`).
- ❌ Not real / not included: video rendering or caption burn-in, auto-posting
  to TikTok/Shorts/Reels, file-upload transcription (v1 is URL-only).
- Scores are shown **only** when the AI supplies them; transcript mode shows
  "unscored" instead of fake percentages. No mock clips remain in the UI.
