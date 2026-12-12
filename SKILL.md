# ai-shorts-creator — Application guide

Extract available YouTube captions using Python caption tools; optional Gemini moment suggestions and SRT/VTT exports. Local MP4 trimming requires ffmpeg. See README for Python dependencies.

## Local usage

```bash
npm install
npm start
```

Default port: 3016, or the first free port in 3016-3099. Consult the README and environment example for configuration. Express.js backend. Existing package manifest declares ISC; licensing terms are unchanged.

`GEMINI_API_KEY` is optional. Without it the server runs in transcript-only
mode: real transcript excerpts are returned and labelled unscored. There is no
fake score and no simulated clip in either mode.

Real transcript fetching needs Python with `youtube-transcript-api` (primary)
and/or `yt-dlp` (fallback). `ffmpeg` is only needed for MP4 clip downloads;
without it `GET /api/clip` returns 501.

## API

- `GET /api/health` -> `{ ok, mode, ai, ffmpeg, simulated: false }`
- `POST /api/extract { url }` -> transcript segments and moments
- `GET /api/captions?videoId=&start=&end[&format=srt|vtt]` -> caption slice
- `GET /api/clip?videoId=&start=&end` -> MP4 only when ffmpeg is installed

## Verify

```bash
node --test test/api.test.cjs
```

The suite boots the app on a random port and needs no network, AI key or
Python. There is no `npm test` script yet.
