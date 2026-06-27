"use client";

import { useMemo, useRef, useState } from "react";
import { EmptyState } from "@/components/EmptyState";
import { FeedbackPanel } from "@/components/FeedbackPanel";
import { HeroSection } from "@/components/HeroSection";
import { PersonaCard } from "@/components/PersonaCard";
import { ProgressSteps } from "@/components/ProgressSteps";
import { RehearsalChat } from "@/components/RehearsalChat";
import { SetupForm } from "@/components/SetupForm";
import type { ChatMessage, Feedback, Persona, RehearsalSetup } from "@/types/rehearsal";

const emptySetup: RehearsalSetup = {
  targetPerson: "",
  goal: "",
  context: "",
  tone: "",
  difficulty: ""
};

type Step = "setup" | "rehearsal" | "feedback";

export default function Home() {
  const appRef = useRef<HTMLDivElement>(null);
  const [setup, setSetup] = useState<RehearsalSetup>(emptySetup);
  const [persona, setPersona] = useState<Persona | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [input, setInput] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof RehearsalSetup, string>>>({});
  const [status, setStatus] = useState("");
  const [mockMode, setMockMode] = useState(false);
  const [loading, setLoading] = useState<"persona" | "chat" | "feedback" | null>(null);

  const userReplyCount = messages.filter((message) => message.role === "user").length;
  const currentStep: Step = feedback ? "feedback" : persona ? "rehearsal" : "setup";

  const statusText = useMemo(() => {
    if (loading === "persona") return "Creating persona...";
    if (loading === "chat") return "Persona is thinking...";
    if (loading === "feedback") return "Analyzing your performance...";
    return status;
  }, [loading, status]);

  const jumpToApp = () => {
    appRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof RehearsalSetup, string>> = {};
    (Object.keys(setup) as (keyof RehearsalSetup)[]).forEach((key) => {
      if (!setup[key].trim()) nextErrors[key] = "This field is required.";
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const callApi = async <T,>(payload: object): Promise<T> => {
    const response = await fetch("/api/rehearsal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error ?? "The rehearsal engine had trouble responding. Please try again.");
    }

    return data as T;
  };

  const startRehearsal = async () => {
    if (!validate()) return;

    setLoading("persona");
    setStatus("");
    setFeedback(null);

    try {
      const data = await callApi<{ persona: Persona; firstMessage: string; mockMode: boolean }>({
        action: "generatePersona",
        setup
      });
      setPersona(data.persona);
      setMockMode(data.mockMode);
      setMessages([
        {
          id: crypto.randomUUID(),
          role: "persona",
          content: data.firstMessage
        }
      ]);
      setStatus(data.mockMode ? "Mock mode active. Add OPENAI_API_KEY for live AI." : "Persona generated.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not create persona. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  const sendMessage = async () => {
    if (!persona || !input.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: input.trim()
    };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setLoading("chat");
    setStatus("");

    try {
      const data = await callApi<{ message: string; mockMode: boolean }>({
        action: "continueConversation",
        setup,
        persona,
        messages: nextMessages
      });
      setMockMode(data.mockMode);
      setMessages([
        ...nextMessages,
        {
          id: crypto.randomUUID(),
          role: "persona",
          content: data.message
        }
      ]);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "The persona could not respond. Please retry.");
    } finally {
      setLoading(null);
    }
  };

  const getFeedback = async () => {
    if (!persona) return;
    if (userReplyCount < 3) {
      setStatus("Complete at least 3 replies before feedback.");
      return;
    }

    setLoading("feedback");
    setStatus("");

    try {
      const data = await callApi<{ feedback: Feedback; mockMode: boolean }>({
        action: "generateFeedback",
        setup,
        persona,
        messages
      });
      setFeedback(data.feedback);
      setMockMode(data.mockMode);
      setStatus("Feedback ready.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not generate feedback. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  const reset = () => {
    setSetup(emptySetup);
    setPersona(null);
    setMessages([]);
    setFeedback(null);
    setInput("");
    setErrors({});
    setStatus("");
    setMockMode(false);
    setLoading(null);
    jumpToApp();
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <HeroSection onEnter={jumpToApp} />

      <div ref={appRef} className="grid scroll-mt-6 gap-5">
        <ProgressSteps current={currentStep} />

        {statusText ? (
          <div className="flex items-center gap-3 rounded-xl border border-hairline bg-raised px-4 py-3 text-sm text-ink-soft">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-slate" aria-hidden />
            {statusText}
          </div>
        ) : null}

        <div className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="grid content-start gap-5">
            {persona ? (
              <PersonaCard persona={persona} setup={setup} mockMode={mockMode} />
            ) : (
              <SetupForm
                setup={setup}
                errors={errors}
                loading={loading === "persona"}
                onChange={setSetup}
                onSubmit={startRehearsal}
              />
            )}
          </div>

          <div>
            {feedback ? (
              <FeedbackPanel feedback={feedback} onNew={reset} />
            ) : persona ? (
              <RehearsalChat
                messages={messages}
                input={input}
                loading={loading === "chat"}
                canGetFeedback={userReplyCount >= 3}
                error={status.includes("Complete at least") ? status : undefined}
                onInputChange={setInput}
                onSend={sendMessage}
                onFeedback={getFeedback}
              />
            ) : (
              <EmptyState
                title="The room is waiting"
                body="Describe the person, the outcome, and the pressure level. PressureRoom will create the listener and start the first challenge."
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
