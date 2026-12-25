# Rally — Badminton AI Coach (V2 test build)

A local-first badminton match library and coaching workspace. This V2 test build uses **Vite on port 5180** and an **Express API on port 4001**.

## Requirements
- Node.js 20+
- npm 10+

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5180. The API health endpoint is http://localhost:4001/health.

## Workspace
- Add YouTube match links and keep a browser-local match library.
- Navigate between overview, match library, rally review, training plan and progress.
- Record review observations manually; training checklist and notes are stored in browser localStorage.
- API accepts validated YouTube match submissions and provides a Telegram webhook intake endpoint.

## Configuration
Copy `apps/api/.env.example` to `apps/api/.env` and configure values as needed. Never commit real secrets.

## Current limitations
This is a test build, not an automated AI coach. It does not perform automatic pose estimation, rally detection, shuttle tracking or evidence-based AI video analysis. Match, observation, training and progress data are stored locally in the browser; there is no cross-device sync. Telegram webhook is a starter endpoint and requires bot setup. YouTube embeds remain subject to the video owner's settings and YouTube policies.
