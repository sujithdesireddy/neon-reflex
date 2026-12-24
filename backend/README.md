# Backend

The game itself runs entirely in the browser. A server is intentionally not required for reaction-time measurement, so the app stays fast, cheap to host, and usable without accounts.

A tiny Vercel serverless health endpoint is provided at `/api/health`. It is useful for verifying that the deployment's function runtime is responding. No scores or personal information are sent to this endpoint.