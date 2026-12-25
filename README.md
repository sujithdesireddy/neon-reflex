# Neon Reflex

A responsive reaction-time game built with **HTML, CSS, and vanilla JavaScript**. Test your reflexes across five rounds, track your performance, and try to beat your personal best.

## Play

Open the deployed application (add the public demo URL here when confirmed), or run it locally by opening `frontend/index.html` in a browser.

## Features

- Five-round reaction-time challenge with randomized wait periods.
- False-start detection and round-by-round feedback.
- Average, fastest, and slowest reaction-time statistics.
- Personal-best tracking with browser local storage.
- Keyboard support (Space / Enter) and touch-friendly controls.
- Sound toggle and light/dark theme toggle.
- Responsive interface for desktop and mobile screens.
- Optional serverless health endpoint.

## Tech stack

- **Frontend:** HTML5, CSS3, vanilla JavaScript.
- **Serverless endpoint:** JavaScript function for a lightweight health check.
- **Hosting workflow:** Designed for deployment through Vercel.
- **Persistence:** Browser local storage; game scores are not sent to a server.

## Project structure

```text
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

No package installation or build step is required for the core game.

1. Clone the repository:

   ```bash
   git clone https://github.com/sujithdesireddy/neon-reflex.git
   cd neon-reflex
   ```

2. Open `frontend/index.html` in your browser.

The optional API endpoint can be tested with the Vercel development workflow.

## Deploy with Vercel

1. Import this repository into Vercel.
2. Select the **Other** framework preset if automatic detection does not select one.
3. Keep the project root at the repository root.
4. Leave build and install commands empty for the static game.
5. Deploy and verify the game and optional health endpoint.

Subsequent pushes to the connected production branch can trigger deployments when Git integration is enabled.

## Privacy

The core game runs in the browser. Personal-best scores are stored locally using browser local storage; the game does not need an account or upload player scores to a backend.

## Roadmap

- [ ] Add a verified public demo link.
- [ ] Add a short gameplay preview.
- [ ] Expand keyboard and accessibility testing.
- [ ] Add automated checks for the health endpoint.

## License

MIT. See [LICENSE](LICENSE).

---

Built by [Sujith](https://github.com/sujithdesireddy).
