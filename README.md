# Rally — Badminton AI Coach V2

V2 test branch for the Rally badminton coaching dashboard.

## Features in this test build
- Match library and embedded YouTube playback.
- Add a YouTube match URL.
- Rally Review: manually record timestamped coaching observations.
- Coaching categories: footwork, positioning, recovery, shot selection, technique, defence, attack and consistency.
- Training Plan: starter drills with completion tracking.
- Progress: log training time, sessions, consistency and other player metrics.

## Run locally
Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

- Web dashboard: http://localhost:5180
- API health: http://localhost:4001/health

## Important
Rally Review notes are manually entered. This build does not automatically detect rallies, player pose, shuttle location, footwork or mistakes. Training and progress data are stored in browser local storage and are not synced across devices. Telegram ingestion and persistent database sync are not yet implemented.

YouTube playback is subject to YouTube embedding permissions. This project does not bypass private-video restrictions, DRM or access controls.
