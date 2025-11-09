# Decisions, trade-offs and next steps

Design decisions and trade-offs
- Single small Express backend:
  - Simplicity and faster development.
  - Trade-off: monolith becomes harder to scale; can be split into API + worker later.
- Direct call to Gemini from request handler:
  - Simple and synchronous UX.
  - Trade-off: high latency per request and potential rate-limits. A queue + worker would improve throughput and reliability.
- Storing only username + score in leaderboard:
  - Keeps DB schema minimal.
  - Trade-off: lacks provenance (no businessLogic copy, request id or full JSON). Consider storing full payload or a reference for audits.
- Frontend reads uploaded JSON into a textarea:
  - Good UX for quick edits and previews.
  - Trade-off: client-side validation only; backend still validates JSON shape.

Next steps / improvements
- Add a background worker (e.g., BullMQ / RabbitMQ) to handle expensive Gemini calls asynchronously and return results via websocket or polling.
- Add request tracing / logging and store raw model output for debugging.
- Harden prompt engineering and add stricter parsing/validation (e.g., JSON schema for the `fieldData`).
- Add authentication for submissions and leaderboard moderation.
- Add E2E tests and CI (frontend + backend).
- Add pagination & caching for leaderboard; add user profiles.

References to code
- Backend entry: [backend/server.js](backend/server.js)  
- Frontend submit: [frontend/src/pages/Submit.js](frontend/src/pages/Submit.js)  
- Frontend leaderboard: [frontend/src/pages/Leaderboard.js](frontend/src/pages/Leaderboard.js)