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

const SPINE_SEGMENTS = 8;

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
  const replies = messages.filter((message) => message.role === "user").length;
  // The composure spine fills as the conversation deepens; the last reaches
  // run "hot" (clay) — you are now well under pressure.
  const lit = Math.min(SPINE_SEGMENTS, replies + 1);

  return (
    <section className="card animate-riseIn flex min-h-[36rem] flex-col rounded-2xl p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-hairline pb-5">
        <div>
          <p className="label">Step two &middot; live</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink">In the room</h2>
        </div>
        <p className="max-w-xs text-right text-xs leading-5 text-ink-soft">
          Stay in character. Three replies in, you can ask for a review.
        </p>
      </div>

      <div className="flex flex-1 gap-4">
        {/* Signature: the composure spine */}
        <div className="hidden flex-col items-center gap-3 pt-2 sm:flex" aria-hidden>
          <div className="spine flex-1">
            {Array.from({ length: SPINE_SEGMENTS }).map((_, index) => {
              const seg = SPINE_SEGMENTS - 1 - index; // top = latest
              const isLit = seg < lit;
              const isHot = isLit && seg >= SPINE_SEGMENTS - 2 && lit >= SPINE_SEGMENTS - 1;
              return (
                <span
                  key={index}
                  className={`spine-seg ${isLit ? "is-lit" : ""} ${isHot ? "is-hot" : ""}`}
                />
              );
            })}
          </div>
          <span className="spine-breath" />
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-ink-faint [writing-mode:vertical-rl]">
            composure
          </span>
        </div>

        <div className="inset-panel flex-1 overflow-hidden rounded-xl">
          <div className="flex h-full max-h-[26rem] flex-col gap-5 overflow-y-auto p-4 sm:p-5">
            {messages.length ? (
              messages.map((message) => <MessageBubble key={message.id} message={message} />)
            ) : (
              <EmptyState
                title="The room is quiet"
                body="Generate a listener from the setup and they will open with the first hard question."
              />
            )}
            {loading ? (
              <div className="flex flex-col items-start gap-1.5">
                <span className="label text-[0.62rem]">Them</span>
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-hairline bg-raised px-4 py-3">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-faint" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-faint [animation-delay:160ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink-faint [animation-delay:320ms]" />
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {error ? <p className="mt-3 text-sm font-medium text-clay">{error}</p> : null}

      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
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
          placeholder="Say it the way you mean to say it…"
          aria-label="Your rehearsal reply"
        />
        <button
          type="button"
          className="focus-ring btn-quiet rounded-xl px-5 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          onClick={onSend}
          disabled={loading || !input.trim()}
        >
          Send
        </button>
        <button
          type="button"
          className="focus-ring btn-primary rounded-xl px-5 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-45"
          onClick={onFeedback}
          disabled={loading || !canGetFeedback}
          aria-label="Get rehearsal feedback"
          title={canGetFeedback ? "Review your rehearsal" : "Reply at least three times first"}
        >
          Review
        </button>
      </div>
    </section>
  );
}
