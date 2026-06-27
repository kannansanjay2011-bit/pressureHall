type EmptyStateProps = {
  title: string;
  body: string;
};

export function EmptyState({ title, body }: EmptyStateProps) {
  return (
    <div className="flex min-h-[18rem] flex-col items-center justify-center rounded-xl border border-dashed border-hairline bg-paper/40 p-8 text-center">
      <div className="mb-5 flex items-end gap-1.5" aria-hidden>
        <span className="h-5 w-1 rounded-full bg-hairline" />
        <span className="h-8 w-1 rounded-full bg-slate/60" />
        <span className="h-6 w-1 rounded-full bg-hairline" />
        <span className="h-10 w-1 rounded-full bg-slate" />
        <span className="h-7 w-1 rounded-full bg-clay/70" />
      </div>
      <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-ink-soft">{body}</p>
    </div>
  );
}
