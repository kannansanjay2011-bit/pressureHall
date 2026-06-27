import type { Persona, RehearsalSetup } from "@/types/rehearsal";

type PersonaCardProps = {
  persona: Persona;
  setup: RehearsalSetup;
  mockMode?: boolean;
};

export function PersonaCard({ persona, setup, mockMode }: PersonaCardProps) {
  return (
    <section className="card animate-riseIn rounded-2xl p-5 sm:p-7">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="chip rounded-full px-3 py-1">{setup.difficulty || "Realistic"} mode</span>
        <span className="chip rounded-full px-3 py-1">tone &middot; {setup.tone || "Professional"}</span>
        {mockMode ? (
          <span className="rounded-full border border-clay/40 bg-clay/10 px-3 py-1 font-mono text-xs text-clay">
            mock mode
          </span>
        ) : null}
      </div>

      <div className="inset-panel rounded-xl p-6">
        <p className="label">The listener you&rsquo;ll face</p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink">
          {persona.name}
        </h2>
        <p className="mt-1 font-display text-lg italic text-ink-soft">{persona.role}</p>
      </div>

      <div className="mt-5 grid gap-4">
        <Info label="How they carry themselves" value={persona.personality} />
        <Info label="How they speak" value={persona.communicationStyle} />
        <div>
          <p className="label mb-3">Where they&rsquo;ll push</p>
          <ul className="space-y-2">
            {persona.likelyObjections.map((objection) => (
              <li
                key={objection}
                className="flex gap-3 rounded-lg border border-hairline bg-paper/60 px-3.5 py-2.5 text-sm text-ink"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" aria-hidden />
                <span className="leading-6">{objection}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l-2 border-slate/40 pl-4">
      <p className="label">{label}</p>
      <p className="mt-2 text-[15px] leading-7 text-ink">{value}</p>
    </div>
  );
}
