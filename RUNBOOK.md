# Runbook — Run locally

Prerequisites
- Node.js (>=16) and npm/yarn
- PostgreSQL (or any Postgres-compatible DB)
- (Optional) Google Generative AI API key (GEMINI). If unavailable, you can mock the backend or temporarily skip the Gemini call.

1) Backend setup
```bash
cd /home/ayush/ayush/AIM/backend
npm install
```

Create environment file `.env` (example)
```
DATABASE_URL=postgres://postgres:password@localhost:5432/aim
GEMINI_API_KEY=YOUR_GEMINI_KEY_HERE
PORT=4000
```

Create the leaderboard table (run in psql)
```sql
CREATE TABLE IF NOT EXISTS leaderboard (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL,
  score NUMERIC NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
```

Start backend
```bash
npm run dev
# server will listen on http://localhost:4000
```

2) Frontend setup
```bash
cd /home/ayush/ayush/AIM/frontend
npm install
npm start
# open http://localhost:3000
```

3) Test with sample inputs

Sample field JSON (save as `sample-fields.json`)
```json
{
  "customer_id": "string",
  "amount": 120.5,
  "currency": "USD",
  "date": "2025-11-01",
  "status": "pending"
}
```

Use the UI:
- Open Submit page — fill Username, Business Logic description, upload `sample-fields.json` or paste JSON, then Submit.

Use curl (direct test)
```bash
curl -X POST http://localhost:4000/evaluate \
  -H "Content-Type: application/json" \
  -d '{
    "username":"alice",
    "businessLogic":"If status is pending and amount > 100 then require manager approval",
    "fieldData": {"customer_id":"c1","amount":120.5,"currency":"USD","date":"2025-11-01","status":"pending"}
  }'
```

Get leaderboard
```bash
curl http://localhost:4000/leaderboard
```

Notes / troubleshooting
- If Gemini API calls fail (rate limit / key invalid) check `GEMINI_API_KEY` and network access.
- If DB connection fails, verify `DATABASE_URL` and Postgres availability.
- Backend expects the Gemini model to return strict JSON. If the model returns extra text, backend does a basic strip of ```json fences but you may still need to adjust the prompt or add stronger parsing.