type ScoreCardProps = {
  label: string;
  score: number;
};

export function ScoreCard({ label, score }: ScoreCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 transition hover:-translate-y-1 hover:bg-white/[0.085]">
      <p className="text-sm text-mist/58">{label}</p>
      <div className="mt-4 flex items-end gap-2">
        <span className="font-display text-5xl font-semibold text-white">{score}</span>
        <span className="pb-2 text-mist/45">/ 10</span>
      </div>
      <div className="mt-4 h-2 rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet to-pulse"
          style={{ width: `${Math.max(5, Math.min(score, 10) * 10)}%` }}
        />
      </div>
    </div>
  );
}
