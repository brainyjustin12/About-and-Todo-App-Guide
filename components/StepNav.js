import Link from "next/link";

export default function StepNav({ currentStep, totalSteps }) {
  const previousHref = currentStep > 1 ? `/steps/step-${currentStep - 1}` : null;
  const nextHref = currentStep < totalSteps ? `/steps/step-${currentStep + 1}` : null;

  return (
    <div className="step-nav">
      {previousHref ? <Link href={previousHref}>← Previous</Link> : <span className="disabled">← Previous</span>}
      {nextHref ? <Link href={nextHref}>Next →</Link> : <span className="disabled">Next →</span>}
    </div>
  );
}
