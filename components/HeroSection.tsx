type HeroSectionProps = {
  onEnter: () => void;
};

export function HeroSection({ onEnter }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] px-6 py-8 shadow-glass sm:px-10 lg:px-12">
      <div className="absolute right-8 top-8 hidden h-28 w-28 rounded-full border border-pulse/30 bg-pulse/10 blur-2xl lg:block" />
      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div className="max-w-3xl animate-fadeUp">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1 text-sm text-mist/75">
            <span className="h-2 w-2 rounded-full bg-signal shadow-[0_0_18px_rgba(217,249,157,0.75)]" />
            AI-native rehearsal room
          </div>
          <h1 className="font-display text-5xl font-semibold leading-[0.98] text-white sm:text-6xl lg:text-7xl">
            PressureRoom AI
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-mist/86">
            Practice the conversation before it matters.
          </p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-mist/68 sm:text-lg">
            Create an AI version of the person you need to face - a teacher, investor,
            boss, parent, customer, or management team - and rehearse until your message
            is sharp.
          </p>
          <button
            className="focus-ring mt-7 rounded-full bg-gradient-to-r from-violet to-pulse px-6 py-3 font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-[0_0_46px_rgba(56,189,248,0.3)]"
            onClick={onEnter}
          >
            Enter the Room
          </button>
        </div>

        <div className="glass animate-fadeUp rounded-3xl p-5 [animation-delay:120ms]">
          <div className="mb-4 flex items-center justify-between text-sm text-mist/62">
            <span>Live pressure preview</span>
            <span className="rounded-full bg-violet/18 px-3 py-1 text-violet-100">Realistic mode</span>
          </div>
          <div className="space-y-3">
            {[
              ["Persona", "Skeptical decision maker"],
              ["Pushback", "Concise, direct, useful"],
              ["Goal", "Turn hesitation into a clear ask"]
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-ink/35 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-pulse/80">{label}</p>
                <p className="mt-1 text-sm font-medium text-mist">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
