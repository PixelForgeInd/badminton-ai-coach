# Product specification — V1

## User journey
1. User sends a YouTube URL to a Telegram bot or pastes it into the dashboard.
2. The URL is validated and recorded as a match submission.
3. The match appears in the library.
4. The user watches it through the official YouTube embed when available.
5. Later analysis workers will attach timestamped observations and drills.

## Coaching taxonomy
- Footwork and split-step timing
- Base-position recovery
- Court positioning and coverage
- Overhead, forehand and backhand technique
- Defence and attack
- Shot selection and rally construction
- Balance, timing and consistency

## Evidence requirements for AI reports
Every finding should include a timestamp or short time range, visible evidence, tactical/technical relevance, confidence, corrective cue and drill. Mark uncertain observations as uncertain.

## Telegram integration
V1 webhook accepts text/caption messages containing YouTube URLs. Configure a webhook secret in production. The bot token must remain server-side.

## Known V1 limitations
- Match submissions in the web app are stored in browser localStorage.
- API intake is acknowledged but not yet persisted.
- Telegram webhook confirms receipt but does not yet write to a database.
- No automatic video download, rally detection, pose estimation, or AI report generation.
- YouTube embed availability depends on video owner settings and YouTube policies.

## V2 test scope
V2 adds manual timestamped rally observations, a checkable training plan, and a player progress log. These are local-first features for early testing. Automatic computer-vision analysis, persistent multi-device sync, and Telegram ingestion remain future integration milestones.
