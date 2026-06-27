# PressureRoom AI

PressureRoom AI is a lightweight rehearsal room for difficult conversations. Users describe who they need to speak to, what they want, and the tone they want to use. The app generates a simulated listener, runs a chat-style practice session, and then returns a scorecard with sharper phrasing.

Before AI, rehearsal apps could only provide static scripts or generic tips. PressureRoom AI creates a live, adaptive simulated listener who reacts differently based on the user's goal, tone, and replies. That makes the app feel less like a chatbot and more like a private conversation gym.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Add OpenAI

Create `.env.local` in the project root:

```bash
OPENAI_API_KEY=your_api_key_here
OPENAI_MODEL=gpt-4o-mini
```

If `OPENAI_API_KEY` is missing, the app automatically uses high-quality mock persona, chat, and feedback responses so the full UI can still be demoed.

## AI feature

The simulated listener is now powered live by **OpenAI `gpt-5.4-nano`** through a
small Python backend, so the rehearsal chat is a real, adaptive conversation
(not a static script). The API key stays server-side — it is never sent to the
browser.

**What was added**

- `ai_server.py` — a tiny Flask backend exposing `POST /api/reply`. It takes the
  scenario setup (who, goal, tone, difficulty), the persona, and the
  conversation so far, and returns the listener's next in-character reply.
- `openai_helper.py` — thin wrapper over the OpenAI Responses API (`gpt-5.4-nano`).
- `lib/ai.ts` (`continueConversation`) now calls this backend first via
  `AI_SERVER_URL`; if the backend is down it falls back to the original
  behaviour, so the student's app still runs exactly as before.

**Run the AI listener**

1. Create `.env` in the project root (already gitignored):

   ```bash
   OPENAI_API_KEY=sk-...
   OPENAI_MODEL=gpt-5.4-nano
   AI_SERVER_PORT=8000
   ```

2. Start the Python backend:

   ```bash
   pip install -r requirements.txt
   python ai_server.py        # http://localhost:8000
   ```

3. Start the web app, pointing it at the backend, then chat as usual:

   ```bash
   AI_SERVER_URL=http://127.0.0.1:8000 OPENAI_MODEL=gpt-5.4-nano npm run dev
   ```

Quick check without the UI:

```bash
curl -s http://127.0.0.1:8000/api/reply -H "Content-Type: application/json" \
  -d '{"setup":{"targetPerson":"my manager","goal":"ask for a deadline extension","context":"","tone":"calm","difficulty":"high"},
       "persona":{"name":"Priya","role":"Manager","personality":"Sharp, fair","communicationStyle":"Direct"},
       "messages":[{"id":"1","role":"user","content":"I need to push the launch by two weeks."}]}'
```

## Structure

- `app/page.tsx` controls the local session flow.
- `app/api/rehearsal/route.ts` exposes the three AI actions: `generatePersona`, `continueConversation`, and `generateFeedback`.
- `lib/ai.ts` contains the modular AI calling logic and JSON fallback handling.
- `lib/mockData.ts` keeps demo mode responses separate from the UI.
- `components/` contains the reusable interface pieces.
- `types/rehearsal.ts` defines the core TypeScript models.

No database, login, or persistent session storage is used.
