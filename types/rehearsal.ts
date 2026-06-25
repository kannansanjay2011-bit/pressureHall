export type RehearsalSetup = {
  targetPerson: string;
  goal: string;
  context: string;
  tone: string;
  difficulty: string;
};

export type Persona = {
  name: string;
  role: string;
  personality: string;
  likelyObjections: string[];
  communicationStyle: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "persona" | "system";
  content: string;
};

export type Feedback = {
  clarityScore: number;
  confidenceScore: number;
  persuasivenessScore: number;
  toneRisk: "Low" | "Medium" | "High";
  strongestLine: string;
  weakestLine: string;
  improvedAnswer: string;
  phrasesToAvoid: string[];
  finalScript: string;
};
