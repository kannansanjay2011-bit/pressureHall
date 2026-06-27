type Step = "setup" | "rehearsal" | "feedback";

type ProgressStepsProps = {
  current: Step;
};

const steps: { key: Step; label: string; note: string }[] = [
  { key: "setup", label: "Set the scene", note: "Who, goal, tone" },
  { key: "rehearsal", label: "Rehearse", note: "Hold your ground" },
  { key: "feedback", label: "Review", note: "What to sharpen" }
];

export function ProgressSteps({ current }: ProgressStepsProps) {
  const currentIndex = steps.findIndex((step) => step.key === current);

  return (
    <nav aria-label="Rehearsal progress" className="card rounded-xl p-2">
      <ol className="grid grid-cols-3 gap-2">
        {steps.map((step, index) => {
          const done = index < currentIndex;
          const active = index === currentIndex;
          return (
            <li
              key={step.key}
              aria-current={active ? "step" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3.5 py-3 transition ${
                active ? "bg-slate text-paper" : done ? "bg-paper" : ""
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs ${
                  active
                    ? "border-paper/40 bg-paper/15 text-paper"
                    : done
                      ? "border-slate bg-slate text-paper"
                      : "border-hairline text-ink-faint"
                }`}
              >
                {done ? "✓" : index + 1}
              </span>
              <span className="min-w-0">
                <span
                  className={`block truncate text-sm font-semibold ${
                    active ? "text-paper" : done ? "text-ink" : "text-ink-faint"
                  }`}
                >
                  {step.label}
                </span>
                <span
                  className={`hidden text-xs sm:block ${
                    active ? "text-paper/70" : "text-ink-faint"
                  }`}
                >
                  {step.note}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
