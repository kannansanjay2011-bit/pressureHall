import type { ChatMessage, Feedback, Persona, RehearsalSetup } from "@/types/rehearsal";

export const mockPersona: Persona = {
  name: "Mr. Rao",
  role: "Skeptical Decision Maker",
  personality: "Sharp, practical, time-conscious, and not easily impressed",
  likelyObjections: [
    "This sounds too vague.",
    "What exactly do you want from me?",
    "Why should I agree now?",
    "What is the risk if this does not work?"
  ],
  communicationStyle: "Direct, probing, and mildly impatient"
};

export const mockFirstMessage =
  "Let's get straight to it. You have two minutes. What exactly are you asking me to agree to, and why should I take it seriously?";

export const mockFeedback: Feedback = {
  clarityScore: 7,
  confidenceScore: 6,
  persuasivenessScore: 8,
  toneRisk: "Medium",
  strongestLine: "I am not asking for an immediate decision, only for permission to test this in a small way.",
  weakestLine: "I think this might be useful somehow.",
  improvedAnswer:
    "I am asking for approval to run a small, low-risk pilot for two weeks. If it works, we will have clear evidence. If it does not, we stop without major cost.",
  phrasesToAvoid: ["Maybe we can try", "I am not sure", "It might help somehow"],
  finalScript:
    "I would like your approval to run a small two-week pilot. The goal is to test whether this idea improves engagement without adding extra workload. I am not asking for a large commitment today. I am asking for permission to prove the concept in a controlled, low-risk way."
};

export function buildMockPersona(setup: RehearsalSetup): Persona {
  if (!setup.targetPerson.trim()) return mockPersona;

  const scenario = detectScenario(setup);
  if (scenario === "leave") {
    return {
      name: setup.targetPerson.toLowerCase().includes("teacher") ? "Ms. Mehta" : "Mr. Rao",
      role: setup.targetPerson,
      personality: "Strict but humane, careful about rules, and willing to listen when the reason is clear",
      likelyObjections: [
        "How many days of leave do you need?",
        "Do your parents or guardians know?",
        "How will you catch up on missed work?",
        "Why are you telling me only now?"
      ],
      communicationStyle: `${setup.difficulty || "Realistic"} mode: firm, procedural, and compassionate without being casual`
    };
  }

  return {
    ...mockPersona,
    role: setup.targetPerson,
    communicationStyle: `${setup.difficulty || "Realistic"} mode: direct, attentive, and willing to push for specifics`
  };
}

export function buildMockReply(messages: ChatMessage[], setup: RehearsalSetup): string {
  const userReplies = messages.filter((message) => message.role === "user").length;
  const latestReply = [...messages].reverse().find((message) => message.role === "user")?.content ?? "";
  const scenario = detectScenario(setup, latestReply);

  if (scenario === "leave") {
    const mentionsDeath = /\b(died|death|passed away|funeral|bury|burial|grandfather|grandmother|grandparent)\b/i.test(
      latestReply
    );
    const questions = mentionsDeath
      ? [
          "I am sorry to hear that. How many days of leave do you need, and have your parents informed the school formally?",
          "Understood. What classes or assignments will you miss, and what is your plan to catch up when you return?",
          "Say this to me in one clear sentence: the reason, the dates, and the responsibility you will take for missed work.",
          "I can consider it, but I need specifics. Which dates are you requesting leave for, and who can confirm the situation?"
        ]
      : [
          "What is the exact reason for the leave, and how many days are you asking for?",
          "Why should I approve this now, and what work will you miss while you are away?",
          "Give me the responsible version: dates, reason, parent confirmation, and catch-up plan.",
          "I need less vagueness. What commitment are you making so this leave does not affect your studies?"
        ];

    return questions[Math.min(userReplies - 1, questions.length - 1)] ?? buildMockFirstMessage(setup);
  }

  if (scenario === "finance") {
    const questions = [
      "That is a fair area to question. Be specific: are you asking about capex timing, margin pressure, or order book quality?",
      "What evidence makes you think the order book may not convert into sustainable revenue?",
      "Ask it without sounding accusatory. What is the exact management answer you want to hear?",
      "Good. Now tighten it into one respectful question with numbers, timeframe, and risk."
    ];
    return questions[Math.min(userReplies - 1, questions.length - 1)] ?? buildMockFirstMessage(setup);
  }

  if (scenario === "negotiation") {
    const questions = [
      "I understand cost is a concern, but what arrangement are you actually proposing?",
      "Why should I lower or restructure my fee if my time is already limited?",
      "Can you phrase this so it respects my value while still being direct about your budget?",
      "Give me one practical option: group class, fewer sessions, or a trial structure."
    ];
    return questions[Math.min(userReplies - 1, questions.length - 1)] ?? buildMockFirstMessage(setup);
  }

  if (scenario === "approval") {
    const questions = [
      "What exactly are you asking me to approve, and what will it require from the school?",
      "What is the cost, who supervises it, and how do I know students will actually participate?",
      "What is the smallest version we could approve first without disrupting classes?",
      "Summarize this like a proposal: purpose, logistics, risk control, and next step."
    ];
    return questions[Math.min(userReplies - 1, questions.length - 1)] ?? buildMockFirstMessage(setup);
  }

  const questions = [
    `I hear the ask, but connect it to your actual situation: what do you need from me, and by when?`,
    `You mentioned "${trimForQuote(latestReply)}". What specific decision are you asking me to make?`,
    `That is closer. Now give me the clean version: one ask, one reason, one next step.`,
    `I still hear a little hesitation. What are you willing to be accountable for if I agree?`
  ];

  return questions[Math.min(userReplies - 1, questions.length - 1)] ?? mockFirstMessage;
}

export function buildMockFirstMessage(setup: RehearsalSetup): string {
  const scenario = detectScenario(setup);

  if (scenario === "leave") {
    return `Tell me clearly: why do you need leave, how many days are you asking for, and how will you handle missed work?`;
  }

  if (scenario === "finance") {
    return `You have one question for management. Make it sharp: what exactly do you want to know about capex, margins, or the order book?`;
  }

  if (scenario === "negotiation") {
    return `I am listening, but be direct. What fee arrangement are you proposing, and why should I consider it?`;
  }

  if (scenario === "approval") {
    return `What exactly do you want approved, and why should I believe this will be useful without creating extra problems?`;
  }

  return `Let's get straight to it. What exactly are you asking me to agree to, and why should I take it seriously?`;
}

function detectScenario(setup: RehearsalSetup, latestReply = "") {
  const text = `${setup.targetPerson} ${setup.goal} ${setup.context} ${latestReply}`.toLowerCase();

  if (/\b(leave|absence|absent|funeral|died|death|passed away|grandfather|grandmother|grandparent|bury|burial)\b/.test(text)) {
    return "leave";
  }

  if (/\b(cfo|capex|margin|order book|small-cap|stock|management)\b/.test(text)) {
    return "finance";
  }

  if (/\b(fee|tuition|negotiate|expensive|budget|group class)\b/.test(text)) {
    return "negotiation";
  }

  if (/\b(approve|approval|principal|club|proposal|pitch)\b/.test(text)) {
    return "approval";
  }

  return "generic";
}

function trimForQuote(text: string) {
  if (!text.trim()) return "your point";
  return text.trim().length > 70 ? `${text.trim().slice(0, 67)}...` : text.trim();
}
