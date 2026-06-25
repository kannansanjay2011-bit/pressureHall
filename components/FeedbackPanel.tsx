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

  return (
    <section className="glass rounded-3xl p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-pulse/75">Feedback</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-white">Your pressure scorecard</h2>
        </div>
        <span
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            feedback.toneRisk === "Low"
              ? "bg-emerald-400/12 text-emerald-200"
              : feedback.toneRisk === "Medium"
                ? "bg-amber-300/14 text-amber-100"
                : "bg-rose-400/14 text-rose-100"
          }`}
        >
          Tone risk: {feedback.toneRisk}
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ScoreCard label="Clarity" score={feedback.clarityScore} />
        <ScoreCard label="Confidence" score={feedback.confidenceScore} />
        <ScoreCard label="Persuasiveness" score={feedback.persuasivenessScore} />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <LineCard label="Strongest line" text={feedback.strongestLine} />
        <LineCard label="Weakest line" text={feedback.weakestLine} muted />
      </div>

      <div className="mt-5 rounded-3xl border border-pulse/25 bg-pulse/10 p-5">
        <p className="text-sm font-semibold text-pulse">Better version</p>
        <p className="mt-3 leading-7 text-mist/88">{feedback.improvedAnswer}</p>
      </div>

      <div className="mt-5 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
        <p className="text-sm font-semibold text-mist/75">Phrases to avoid</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {feedback.phrasesToAvoid.map((phrase) => (
            <span key={phrase} className="rounded-full border border-rose-200/15 bg-rose-400/10 px-3 py-2 text-sm text-rose-100">
              {phrase}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-3xl border border-violet/30 bg-gradient-to-br from-violet/16 to-pulse/10 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-white">Final polished script</p>
          <button
            type="button"
            className="focus-ring rounded-full border border-white/12 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/16"
            onClick={copyScript}
          >
            Copy Script
          </button>
        </div>
        <p className="mt-4 text-lg leading-8 text-white">{feedback.finalScript}</p>
      </div>

      <button
        type="button"
        className="focus-ring mt-6 rounded-2xl bg-white/12 px-5 py-3 font-semibold text-white transition hover:bg-white/18"
        onClick={onNew}
      >
        Start New Rehearsal
      </button>
    </section>
  );
}

function LineCard({ label, text, muted }: { label: string; text: string; muted?: boolean }) {
  return (
    <div className={`rounded-3xl border border-white/10 p-5 ${muted ? "bg-white/[0.035]" : "bg-white/[0.065]"}`}>
      <p className="text-sm font-semibold text-mist/72">{label}</p>
      <p className="mt-3 leading-7 text-mist/86">{text}</p>
    </div>
  );
}
