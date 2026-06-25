type EmptyStateProps = {
  title: string;
  body: string;
};

export function EmptyState({ title, body }: EmptyStateProps) {
  return (
    <div className="flex min-h-[18rem] flex-col items-center justify-center rounded-3xl border border-dashed border-white/14 bg-white/[0.035] p-8 text-center">
      <div className="mb-4 h-14 w-14 rounded-2xl border border-pulse/25 bg-pulse/10 shadow-glow" />
      <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-mist/58">{body}</p>
    </div>
  );
}
