import Link from "next/link";

export default function StepsSidebar({ currentSlug, steps }) {
  return (
    <aside className="steps-sidebar card">
      <h2>Steps</h2>
      <p className="small">Follow the app-building flow from About page to full Todo app.</p>
      <nav className="steps-sidebar-nav">
        {steps.map((step) => (
          <Link
            key={step.slug}
            href={`/steps/${step.slug}`}
            className={currentSlug === step.slug ? "active" : ""}
          >
            <span className="step-number">Step {step.number}</span>
            <span>{step.title}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
