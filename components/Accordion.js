export default function Accordion({ title, children, defaultOpen = false }) {
  return (
    <details className="accordion card section-block" open={defaultOpen}>
      <summary>{title}</summary>
      <div className="accordion-content">{children}</div>
    </details>
  );
}
