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

## Structure

- `app/page.tsx` controls the local session flow.
- `app/api/rehearsal/route.ts` exposes the three AI actions: `generatePersona`, `continueConversation`, and `generateFeedback`.
- `lib/ai.ts` contains the modular AI calling logic and JSON fallback handling.
- `lib/mockData.ts` keeps demo mode responses separate from the UI.
- `components/` contains the reusable interface pieces.
- `types/rehearsal.ts` defines the core TypeScript models.

No database, login, or persistent session storage is used.
