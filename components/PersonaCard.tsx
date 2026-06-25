import type { Persona, RehearsalSetup } from "@/types/rehearsal";

type PersonaCardProps = {
  persona: Persona;
  setup: RehearsalSetup;
  mockMode?: boolean;
};

export function PersonaCard({ persona, setup, mockMode }: PersonaCardProps) {
  return (
    <section className="glass rounded-3xl p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="chip rounded-full px-3 py-1 text-xs">Persona generated</span>
        <span className="chip rounded-full px-3 py-1 text-xs">{setup.difficulty || "Realistic"} mode</span>
        <span className="chip rounded-full px-3 py-1 text-xs">Tone: {setup.tone || "Professional"}</span>
        {mockMode ? <span className="rounded-full bg-signal/12 px-3 py-1 text-xs text-signal">Mock mode</span> : null}
      </div>

      <div className="rounded-3xl border border-white/10 bg-ink/38 p-5">
        <p className="text-sm uppercase tracking-[0.2em] text-pulse/75">Simulated listener</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-white">{persona.name}</h2>
        <p className="mt-1 text-mist/70">{persona.role}</p>
      </div>

      <div className="mt-5 grid gap-4">
        <Info label="Personality" value={persona.personality} />
        <Info label="Communication style" value={persona.communicationStyle} />
        <div>
          <p className="mb-3 text-sm font-medium text-mist/72">Likely objections</p>
          <div className="flex flex-wrap gap-2">
            {persona.likelyObjections.map((objection) => (
              <span key={objection} className="chip rounded-full px-3 py-2 text-xs">
                {objection}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-mist/42">{label}</p>
      <p className="mt-2 text-sm leading-6 text-mist/82">{value}</p>
    </div>
  );
}
