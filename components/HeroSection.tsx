type HeroSectionProps = {
  onEnter: () => void;
};

export function HeroSection({ onEnter }: HeroSectionProps) {
  return (
    <section className="card animate-riseIn relative overflow-hidden rounded-2xl px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
      <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="max-w-2xl">
          <p className="label mb-6 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-clay" aria-hidden />
            A studio for hard conversations
          </p>

          <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Pressure
            <span className="italic font-normal text-slate">Room</span>
          </h1>
          <div className="rule-mark mt-4 w-24" aria-hidden />

          <p className="mt-6 max-w-xl font-display text-xl italic leading-snug text-ink-soft sm:text-2xl">
            Rehearse the conversation before it&rsquo;s the one that counts.
          </p>

          <p className="mt-5 max-w-xl text-base leading-7 text-ink-soft">
            Name the person you have to face &mdash; a teacher, an investor, a parent, a CFO.
            Set your goal and the tone you want to hold. An AI plays them back to you,
            pushing the way they would, so you can find your footing in private.
          </p>

          <button
            className="focus-ring btn-primary mt-8 rounded-xl px-7 py-3.5 text-base font-semibold"
            onClick={onEnter}
          >
            Step into the room
          </button>
        </div>

        <aside className="inset-panel rounded-xl p-6">
          <div className="mb-5 flex items-center justify-between">
            <span className="label">Today&rsquo;s scene</span>
            <span className="chip rounded-full px-2.5 py-1">tough mode</span>
          </div>
          <dl className="space-y-px overflow-hidden rounded-lg border border-hairline">
            {[
              ["The other person", "A skeptical decision-maker"],
              ["Their pushback", "Direct, concise, hard to please"],
              ["Your aim", "Turn hesitation into a clear yes"]
            ].map(([label, value]) => (
              <div key={label} className="bg-raised px-4 py-3.5">
                <dt className="label text-ink-soft">{label}</dt>
                <dd className="mt-1.5 text-[15px] font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
