# Ask My AI Workbench — Backend & Deployment Guide

This Express backend powers the **Ask My AI Workbench** endpoint (`POST /api/ai/ask`) using the Google Gemini API and `portfolioKnowledge.json`.

## 1. Run Locally

```bash
cd backend
npm install
cp .env.example .env
# Add your GEMINI_API_KEY in .env (optional: without a key, the portfolio-grounded fallback responds locally)
npm start
```

Server runs at `http://localhost:5000`:
- `GET /api/health` → `{ "success": true, "status": "online" }`
- `POST /api/ai/ask` → `{ "question": "...", "history": [] }`

## 2. Deploy Backend to Render

1. Push the repository to GitHub.
2. Create a new **Web Service** on Render pointing to `backend/` (Root Directory: `backend`).
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Add Environment Variables in Render:
   - `GEMINI_API_KEY` = your Google Gemini API key
   - `GEMINI_MODEL` = `gemini-2.0-flash`
   - `ALLOWED_ORIGINS` = `https://your-portfolio.vercel.app`

## 3. Connect Frontend on Vercel

1. Deploy the root directory (`index.html` + `assets/`) to Vercel.
2. In `index.html`, set `<meta name="ai-api-url" content="https://your-render-service.onrender.com">` so production requests go to your Render backend (while `localhost` automatically uses `http://localhost:5000`).
