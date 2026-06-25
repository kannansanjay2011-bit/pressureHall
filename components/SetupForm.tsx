import type { ReactNode } from "react";
import type { RehearsalSetup } from "@/types/rehearsal";

type SetupFormProps = {
  setup: RehearsalSetup;
  errors: Partial<Record<keyof RehearsalSetup, string>>;
  loading: boolean;
  onChange: (setup: RehearsalSetup) => void;
  onSubmit: () => void;
};

const tones = ["Polite", "Confident", "Professional", "Warm", "Witty", "Firm"];
const difficulties = ["Gentle", "Realistic", "Tough"];

const scenarios: { label: string; setup: RehearsalSetup }[] = [
  {
    label: "Ask a CFO a sharp stock question",
    setup: {
      targetPerson: "CFO of a listed small-cap company",
      goal: "Ask a sharp question about capex, margins, and order book sustainability",
      context: "I am meeting management and want to sound intelligent without being aggressive.",
      tone: "Professional",
      difficulty: "Tough"
    }
  },
  {
    label: "Negotiate tuition fees politely",
    setup: {
      targetPerson: "A respected but expensive physics teacher",
      goal: "Discuss fee concerns without losing the teacher's interest",
      context:
        "We value the teacher but individual classes are expensive. We want to indirectly explore group classes.",
      tone: "Polite",
      difficulty: "Realistic"
    }
  },
  {
    label: "Pitch a robotics club to a principal",
    setup: {
      targetPerson: "School principal",
      goal: "Get approval to start a robotics club",
      context: "The school may worry about time, cost, and student participation.",
      tone: "Confident",
      difficulty: "Realistic"
    }
  }
];

export function SetupForm({ setup, errors, loading, onChange, onSubmit }: SetupFormProps) {
  const update = (key: keyof RehearsalSetup, value: string) => {
    onChange({ ...setup, [key]: value });
  };

  return (
    <section className="glass rounded-3xl p-5 sm:p-6">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.2em] text-pulse/75">Setup</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-white">Build the room</h2>
      </div>

      <div className="space-y-5">
        <Field label="Who are you speaking to?" error={errors.targetPerson}>
          <input
            className="field"
            value={setup.targetPerson}
            onChange={(event) => update("targetPerson", event.target.value)}
            placeholder="Example: a skeptical investor, school principal, strict teacher, company CFO"
          />
        </Field>
        <Field label="What do you want to achieve?" error={errors.goal}>
          <input
            className="field"
            value={setup.goal}
            onChange={(event) => update("goal", event.target.value)}
            placeholder="Example: convince them to approve my idea"
          />
        </Field>
        <Field label="Situation/context" error={errors.context}>
          <textarea
            className="field min-h-28 resize-none"
            value={setup.context}
            onChange={(event) => update("context", event.target.value)}
            placeholder="Example: I have only 5 minutes and they may push back on cost"
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Desired tone" error={errors.tone}>
            <select className="field" value={setup.tone} onChange={(event) => update("tone", event.target.value)}>
              <option value="">Choose tone</option>
              {tones.map((tone) => (
                <option key={tone} value={tone}>
                  {tone}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Difficulty level" error={errors.difficulty}>
            <select
              className="field"
              value={setup.difficulty}
              onChange={(event) => update("difficulty", event.target.value)}
            >
              <option value="">Choose difficulty</option>
              {difficulties.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </div>

      <div className="mt-6">
        <p className="mb-3 text-sm text-mist/58">Try a scenario</p>
        <div className="grid gap-2">
          {scenarios.map((scenario) => (
            <button
              key={scenario.label}
              type="button"
              className="focus-ring rounded-2xl border border-white/10 bg-white/[0.055] px-4 py-3 text-left text-sm text-mist/80 transition hover:-translate-y-0.5 hover:border-pulse/35 hover:bg-pulse/10"
              onClick={() => onChange(scenario.setup)}
            >
              {scenario.label}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="focus-ring mt-6 w-full rounded-2xl bg-gradient-to-r from-violet to-pulse px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-55"
        disabled={loading}
        onClick={onSubmit}
      >
        {loading ? "Creating persona..." : "Start Rehearsal"}
      </button>
    </section>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-mist/78">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm text-rose-300">{error}</span> : null}
    </label>
  );
}
