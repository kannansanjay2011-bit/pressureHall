import type { Feedback } from "@/types/rehearsal";
import { ScoreCard } from "@/components/ScoreCard";

type FeedbackPanelProps = {
  feedback: Feedback;
  onNew: () => void;
};

export function FeedbackPanel({ feedback, onNew }: FeedbackPanelProps) {
  const copyScript = async () => {
    await navigator.clipboard.writeText(feedback.finalScript);
  };

  const riskClass =
    feedback.toneRisk === "Low"
      ? "border-slate/40 bg-slate/10 text-slate-deep"
      : feedback.toneRisk === "Medium"
        ? "border-clay/40 bg-clay/10 text-clay"
        : "border-clay bg-clay/15 text-clay";

  return (
    <section className="card animate-riseIn rounded-2xl p-5 sm:p-7">
      <div className="mb-7 flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-6">
        <div>
          <p className="label">Step three</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink">The debrief</h2>
        </div>
        <span className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider ${riskClass}`}>
          tone risk &middot; {feedback.toneRisk}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <ScoreCard label="Clarity" score={feedback.clarityScore} />
        <ScoreCard label="Confidence" score={feedback.confidenceScore} />
        <ScoreCard label="Persuasion" score={feedback.persuasivenessScore} />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <LineCard label="Your strongest moment" text={feedback.strongestLine} tone="strong" />
        <LineCard label="Where you lost ground" text={feedback.weakestLine} tone="weak" />
      </div>

      <div className="mt-5 inset-panel rounded-xl border-l-2 border-slate p-5">
        <p className="label">Try it this way instead</p>
        <p className="mt-3 text-[15px] leading-7 text-ink">{feedback.improvedAnswer}</p>
      </div>

      <div className="mt-5 rounded-xl border border-hairline bg-paper/50 p-5">
        <p className="label">Phrases to leave at the door</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {feedback.phrasesToAvoid.map((phrase) => (
            <span
              key={phrase}
              className="rounded-full border border-clay/35 bg-clay/8 px-3 py-1.5 text-sm text-clay line-through decoration-clay/50"
            >
              {phrase}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-slate-deep bg-slate p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-paper/70">Your polished line</p>
          <button
            type="button"
            className="focus-ring rounded-lg border border-paper/30 bg-paper/10 px-4 py-2 text-sm font-semibold text-paper transition hover:bg-paper/20"
            onClick={copyScript}
          >
            Copy
          </button>
        </div>
        <p className="mt-4 font-display text-xl italic leading-9 text-paper">
          &ldquo;{feedback.finalScript}&rdquo;
        </p>
      </div>

      <button
        type="button"
        className="focus-ring btn-quiet mt-7 rounded-xl px-6 py-3 font-semibold"
        onClick={onNew}
      >
        Rehearse another conversation
      </button>
    </section>
  );
}

function LineCard({
  label,
  text,
  tone
}: {
  label: string;
  text: string;
  tone: "strong" | "weak";
}) {
  return (
    <div
      className={`rounded-xl border-l-2 bg-raised p-5 ${
        tone === "strong" ? "border-slate" : "border-clay"
      } border-y border-r border-y-hairline border-r-hairline`}
    >
      <p className="label" style={{ color: tone === "strong" ? "var(--slate)" : "var(--clay)" }}>
        {label}
      </p>
      <p className="mt-3 text-[15px] leading-7 text-ink">{text}</p>
    </div>
  );
}
