import { notFound } from "next/navigation";
import CodeBlock from "@/components/CodeBlock";
import StepNav from "@/components/StepNav";
import Accordion from "@/components/Accordion";
import StepsSidebar from "@/components/StepsSidebar";
import { getStepBySlug, steps } from "@/lib/steps";

export function generateStaticParams() {
  return steps.map((step) => ({ slug: step.slug }));
}

export default function StepPage({ params }) {
  const step = getStepBySlug(params.slug);

  if (!step) {
    notFound();
  }

  return (
    <div className="steps-layout">
      <StepsSidebar currentSlug={step.slug} steps={steps} />

      <div>
        <section className="hero">
          <span className="badge">Step {step.number}</span>
          <h1>{step.title}</h1>
          <p>{step.goal}</p>
        </section>

        <section className="card section-block">
          <h2>What students should understand in this step</h2>
          <p>{step.explanation}</p>
        </section>

        <section className="card section-block">
          <h2>What students will do</h2>
          <ul>
            {step.tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </section>

        <Accordion title="Frontend explanation and example" defaultOpen>
          <p>{step.frontendDescription}</p>
          <ul>
            {step.frontendPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <h3>Frontend example</h3>
          <CodeBlock code={step.frontendCode} />
        </Accordion>

        <Accordion title="Backend explanation and example">
          <p>{step.backendDescription}</p>
          <ul>
            {step.backendPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <h3>Backend example</h3>
          <CodeBlock code={step.backendCode} />
        </Accordion>

        <section className="card section-block">
          <h2>After this step, students should be able to say</h2>
          <ul>
            {step.checkpoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <StepNav currentStep={step.number} totalSteps={steps.length} />
      </div>
    </div>
  );
}
