import type { ChatMessage, Feedback, Persona, RehearsalSetup } from "@/types/rehearsal";
import { buildMockFirstMessage, buildMockPersona, buildMockReply, mockFeedback } from "@/lib/mockData";

type JsonValue = Record<string, unknown>;

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

// Python listener backend (ai_server.py). When reachable, the in-character
// chat replies are produced by gpt-5.4-nano server-side (key stays in Python).
const AI_SERVER_URL = process.env.AI_SERVER_URL ?? "http://127.0.0.1:8000";

async function callListenerBackend(payload: {
  setup: RehearsalSetup;
  persona: Persona;
  messages: ChatMessage[];
}): Promise<string | null> {
  try {
    const response = await fetch(`${AI_SERVER_URL}/api/reply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      // Don't let a stalled backend hang the request forever.
      signal: AbortSignal.timeout(30000)
    });

    if (!response.ok) return null;

    const data = (await response.json()) as { message?: string };
    return data.message?.trim() ? data.message : null;
  } catch {
    return null;
  }
}

function extractJson<T>(text: string, fallback: T): T {
  try {
    return JSON.parse(text) as T;
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return fallback;

    try {
      return JSON.parse(match[0]) as T;
    } catch {
      return fallback;
    }
  }
}

async function callOpenAI(messages: { role: "system" | "user" | "assistant"; content: string }[]) {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  const response = await fetch(OPENAI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages
    })
  });

  if (!response.ok) {
    throw new Error(`OpenAI request failed with ${response.status}`);
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };

  return data.choices?.[0]?.message?.content ?? null;
}

export async function generatePersona(setup: RehearsalSetup): Promise<{ persona: Persona; firstMessage: string; mockMode: boolean }> {
  const fallback = {
    persona: buildMockPersona(setup),
    firstMessage: buildMockFirstMessage(setup)
  };

  if (!process.env.OPENAI_API_KEY) {
    return { ...fallback, mockMode: true };
  }

  const content = await callOpenAI([
    {
      role: "system",
      content:
        "You are creating a realistic simulated listener for a rehearsal app. Based on the user's situation, create a believable persona who can challenge the user constructively. Do not be abusive. Do not be overly agreeable. The persona should be useful for practice. Return JSON only."
    },
    {
      role: "user",
      content: JSON.stringify({
        setup,
        requiredShape: {
          persona: {
            name: "string",
            role: "string",
            personality: "string",
            likelyObjections: ["string"],
            communicationStyle: "string"
          },
          firstMessage: "string"
        }
      })
    }
  ]);

  const parsed = extractJson<typeof fallback>(content ?? "", fallback);
  return { ...parsed, mockMode: false };
}

export async function continueConversation(payload: {
  setup: RehearsalSetup;
  persona: Persona;
  messages: ChatMessage[];
}): Promise<{ message: string; mockMode: boolean }> {
  const fallback = buildMockReply(payload.messages, payload.setup);

  // Prefer the gpt-5.4-nano listener backend (ai_server.py) when it is up.
  const backendReply = await callListenerBackend(payload);
  if (backendReply) {
    return { message: backendReply, mockMode: false };
  }

  if (!process.env.OPENAI_API_KEY) {
    return { message: fallback, mockMode: true };
  }

  const content = await callOpenAI([
    {
      role: "system",
      content:
        "You are the simulated person in a difficult conversation rehearsal. Stay in character. Ask realistic follow-up questions. Push back based on difficulty. Keep replies concise. Do not coach the user during role-play. Return JSON only as {\"message\":\"...\"}."
    },
    {
      role: "user",
      content: JSON.stringify(payload)
    }
  ]);

  const parsed = extractJson<{ message: string }>(content ?? "", { message: fallback });
  return { message: parsed.message || fallback, mockMode: false };
}

export async function generateFeedback(payload: {
  setup: RehearsalSetup;
  persona: Persona;
  messages: ChatMessage[];
}): Promise<{ feedback: Feedback; mockMode: boolean }> {
  const fallback = mockFeedback;

  if (!process.env.OPENAI_API_KEY) {
    return { feedback: fallback, mockMode: true };
  }

  const content = await callOpenAI([
    {
      role: "system",
      content:
        "Analyze the rehearsal conversation and return structured JSON feedback. Be practical, specific, and concise. Scores must be numbers from 1 to 10. Tone risk must be Low, Medium, or High. Return JSON only."
    },
    {
      role: "user",
      content: JSON.stringify({
        ...payload,
        requiredShape: {
          clarityScore: 7,
          confidenceScore: 6,
          persuasivenessScore: 8,
          toneRisk: "Medium",
          strongestLine: "string",
          weakestLine: "string",
          improvedAnswer: "string",
          phrasesToAvoid: ["string", "string", "string"],
          finalScript: "string"
        }
      } satisfies JsonValue)
    }
  ]);

  const feedback = extractJson<Feedback>(content ?? "", fallback);
  return { feedback, mockMode: false };
}
