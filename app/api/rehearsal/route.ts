import { NextResponse } from "next/server";
import { continueConversation, generateFeedback, generatePersona } from "@/lib/ai";
import type { ChatMessage, Persona, RehearsalSetup } from "@/types/rehearsal";

type RehearsalRequest =
  | { action: "generatePersona"; setup: RehearsalSetup }
  | { action: "continueConversation"; setup: RehearsalSetup; persona: Persona; messages: ChatMessage[] }
  | { action: "generateFeedback"; setup: RehearsalSetup; persona: Persona; messages: ChatMessage[] };

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RehearsalRequest;

    if (body.action === "generatePersona") {
      return NextResponse.json(await generatePersona(body.setup));
    }

    if (body.action === "continueConversation") {
      return NextResponse.json(await continueConversation(body));
    }

    if (body.action === "generateFeedback") {
      const userReplies = body.messages.filter((message) => message.role === "user").length;

      if (userReplies < 3) {
        return NextResponse.json(
          { error: "Complete at least 3 replies before feedback." },
          { status: 400 }
        );
      }

      return NextResponse.json(await generateFeedback(body));
    }

    return NextResponse.json({ error: "Unsupported rehearsal action." }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "The rehearsal engine had trouble responding. Please try again." },
      { status: 500 }
    );
  }
}
