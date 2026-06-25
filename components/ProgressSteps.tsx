type Step = "setup" | "rehearsal" | "feedback";

type ProgressStepsProps = {
  current: Step;
};

const steps: { key: Step; label: string }[] = [
  { key: "setup", label: "Setup" },
  { key: "rehearsal", label: "Rehearsal" },
  { key: "feedback", label: "Feedback" }
];

export function ProgressSteps({ current }: ProgressStepsProps) {
  const currentIndex = steps.findIndex((step) => step.key === current);

  return (
    <div className="glass rounded-2xl p-3">
      <div className="grid grid-cols-3 gap-2">
        {steps.map((step, index) => {
          const active = index <= currentIndex;
          return (
            <div
              key={step.key}
              className={`rounded-xl px-3 py-2 text-center text-sm transition ${
                active ? "bg-white/12 text-white" : "text-mist/45"
              }`}
              aria-current={step.key === current ? "step" : undefined}
            >
              <span className={active ? "text-pulse" : "text-mist/35"}>{index + 1}</span>
              <span className="mx-2 text-mist/30">/</span>
              {step.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
