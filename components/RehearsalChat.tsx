import type { ChatMessage } from "@/types/rehearsal";
import { EmptyState } from "@/components/EmptyState";
import { MessageBubble } from "@/components/MessageBubble";

type RehearsalChatProps = {
  messages: ChatMessage[];
  input: string;
  loading: boolean;
  canGetFeedback: boolean;
  error?: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
  onFeedback: () => void;
};

export function RehearsalChat({
  messages,
  input,
  loading,
  canGetFeedback,
  error,
  onInputChange,
  onSend,
  onFeedback
}: RehearsalChatProps) {
  return (
    <section className="glass flex min-h-[36rem] flex-col rounded-3xl p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-pulse/75">Rehearsal</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-white">Inside the room</h2>
        </div>
        <span className="chip rounded-full px-3 py-1 text-xs">You are now inside the rehearsal.</span>
      </div>

      <div className="flex-1 overflow-hidden rounded-3xl border border-white/10 bg-ink/38">
        <div className="flex h-full max-h-[28rem] flex-col gap-4 overflow-y-auto p-4 sm:p-5">
          {messages.length ? (
            messages.map((message) => <MessageBubble key={message.id} message={message} />)
          ) : (
            <EmptyState
              title="No rehearsal yet"
              body="Fill the setup form and generate a persona to begin the first challenging question."
            />
          )}
          {loading ? (
            <div className="flex justify-start">
              <div className="rounded-3xl rounded-bl-md border border-white/10 bg-white/[0.075] px-4 py-3 text-sm text-mist/60">
                Persona is thinking...
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <textarea
          className="field min-h-14 resize-none"
          value={input}
          onChange={(event) => onInputChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              onSend();
            }
          }}
          placeholder="Type your reply..."
          aria-label="Your rehearsal reply"
        />
        <button
          type="button"
          className="focus-ring rounded-2xl bg-white/12 px-5 py-3 font-semibold text-white transition hover:bg-white/18 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={onSend}
          disabled={loading || !input.trim()}
        >
          Send
        </button>
        <button
          type="button"
          className="focus-ring rounded-2xl bg-gradient-to-r from-violet to-pulse px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
          onClick={onFeedback}
          disabled={loading || !canGetFeedback}
          aria-label="Get rehearsal feedback"
        >
          Get Feedback
        </button>
      </div>
    </section>
  );
}
