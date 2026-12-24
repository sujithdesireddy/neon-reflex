# Architecture

## Frontend
- `frontend/index.html`: semantic page structure and accessible game controls.
- `frontend/styles/main.css`: responsive visual system, themes, and game states.
- `frontend/scripts/game.js`: round state machine, timing, score aggregation, keyboard/touch input, and local best score.

## Backend
- `api/health.js`: small Vercel serverless health endpoint.
- `backend/README.md`: rationale and backend boundary.

## Data flow
Reaction timestamps are measured with the browser's high-resolution `performance.now()` clock. The five round durations are aggregated in memory. Only the player's best average is stored in their own browser via localStorage. There is no database, account system, analytics, or score upload.

## Hosting
Vercel serves the static frontend and maps `/api/health` to the serverless function. GitHub is the source of truth; connecting the repository to Vercel enables automatic deployments from the production branch.