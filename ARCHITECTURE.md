# Architecture

Below is a high-level diagram and a short sequence flow describing how the system components interact.

```mermaid
flowchart LR
  U[User (browser)] -->|Submit form / Upload JSON| FE[Frontend (React)]
  FE -->|POST /evaluate (JSON)| API[Backend (Express) - /evaluate]
  API -->|prompt| Gemini[Google Gemini (Generative API)]
  Gemini -->|JSON response| API
  API -->|INSERT username, score| DB[(Postgres leaderboard table)]
  API -->|reply {score, feedback}| FE
  FE -->|render| U

  subgraph repo
    FE --> |code| FEfile[frontend/src/pages/Submit.js]
    FE --> |code| LBfile[frontend/src/pages/Leaderboard.js]
    API --> |code| APIfile[backend/server.js]
  end
```

Sequence flow (short)
1. User fills Username + Business Logic and either pastes JSON or uploads a .json file in the frontend ([frontend/src/pages/Submit.js](frontend/src/pages/Submit.js)).
2. Frontend sends POST to `/evaluate` on backend ([backend/server.js](backend/server.js)).
3. Backend validates payload, constructs prompt (includes Business Logic + Field Data) and calls Gemini model.
4. Backend parses model response (expects strict JSON with `score` and `feedback`), persists `username` + `score` to Postgres `leaderboard` table, and returns the parsed JSON to frontend.
5. Frontend shows Score and Feedback. Leaderboard page fetches top results from `/leaderboard` and displays top 10 ([frontend/src/pages/Leaderboard.js](frontend/src/pages/Leaderboard.js)).

Files of interest
- Backend: [backend/server.js](backend/server.js)  
- Frontend submit: [frontend/src/pages/Submit.js](frontend/src/pages/Submit.js)  
- Frontend leaderboard: [frontend/src/pages/Leaderboard.js](frontend/src/pages/Leaderboard.js)