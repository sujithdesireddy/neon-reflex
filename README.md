# Neon Reflex ⚡

A polished, responsive reaction-time mini game built with vanilla HTML, CSS and JavaScript.

## Play
Open the deployed Vercel URL, press **Start test**, wait for the panel to turn green, then click/tap as quickly as possible. Five rounds make one challenge. Your best score is saved locally in your browser.

## Features
- Five-round reaction challenge with randomized wait time
- False-start detection and round-by-round feedback
- Average, fastest and slowest reaction-time stats
- Personal best saved with localStorage
- Keyboard support (Space / Enter), touch-friendly controls
- Sound toggle, light/dark theme toggle, responsive layout
- Optional serverless health endpoint

## Project structure
```
neon-reflex/
├── frontend/
│   ├── index.html
│   ├── styles/
│   │   └── main.css
│   └── scripts/
│       └── game.js
├── backend/
│   ├── README.md
│   └── health.js
├── api/
│   └── health.js
├── docs/
│   └── ARCHITECTURE.md
├── .gitignore
├── LICENSE
├── vercel.json
└── README.md
```

## Run locally
No build tools or dependencies are required. Open `frontend/index.html` in a browser. For the optional API endpoint, deploy the repository to Vercel or run it with Vercel's local development tools.

## Backend note
The core game is intentionally client-side: it does not need a database or a server to measure reaction time. The `backend/` folder contains a small health handler, exposed through the Vercel function in `api/`. Scores remain private in the player's browser; no personal data is uploaded.

## Deploy to Vercel
Import this GitHub repository in Vercel. Keep the project root as `./`, use the Other framework preset (or let Vercel auto-detect), and leave build/install commands empty. Every push to `main` can trigger a new deployment.

## License
MIT. See [LICENSE](LICENSE).
