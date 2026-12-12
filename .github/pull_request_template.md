# Pull request

**Task:** A-00X (from `ROOM.md`)

**What changed:**
-
-

**Checks:**
- [ ] `node --test test/api.test.cjs` passes
- [ ] App starts with no AI key and reports transcript-only mode
- [ ] `GET /api/health` returns `{ ok, mode, ai, ffmpeg, simulated }`
- [ ] No fake scores, simulated clips or unsupported claims added
- [ ] No `.env`, logs, media or keys added
- [ ] Board row updated in `ROOM.md`
- [ ] Journal entry added to `docs/JOURNAL.md`

**Notes for the next worker:**
