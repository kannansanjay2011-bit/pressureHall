type ScoreCardProps = {
  label: string;
  score: number;
};

export function ScoreCard({ label, score }: ScoreCardProps) {
  const pct = Math.max(6, Math.min(score, 10) * 10);
  return (
    <div className="inset-panel rounded-xl p-5">
      <p className="label">{label}</p>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="font-display text-5xl font-semibold leading-none text-ink">{score}</span>
        <span className="font-mono text-sm text-ink-faint">/10</span>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-hairline">
        <div className="h-full rounded-full bg-slate transition-[width] duration-700" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
