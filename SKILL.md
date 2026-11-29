# Shorts Creator — Skill: Viral Moment Extraction & Clip Caption Export

## What this skill does
Shorts Creator finds the strongest viral moments inside long videos and exports clip captions (SRT/VTT) usable in CapCut/Premiere. Includes trimmed MP4 downloads when ffmpeg is installed.

## Capabilities
- **YouTube URL ingestion** — Paste any YouTube URL for analysis
- **Real transcript extraction** — Fetches actual video captions
- **Viral moment detection** — AI identifies high-engagement clip segments
- **SRT/VTT caption export** — Download captions for video editing tools
- **Trimmed MP4 downloads** — When ffmpeg is installed locally

## How to invoke
```bash
git clone https://github.com/Rudra-Attri-Pandey/ai-shorts-creator.git
cd ai-shorts-creator
npm install
npm run dev
# Open http://localhost:3005

# Live app: https://ai-shorts-creator-three.vercel.app
```

## Input/Output
- **Input:** YouTube URL
- **Output:** Viral moment timestamps, SRT/VTT captions, optional trimmed MP4

## Stack
- Express.js backend + static frontend
- NVIDIA Nemotron 3 Ultra 550B

## License
MIT License 2026 — VoidReformer
