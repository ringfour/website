import { useEffect, useState } from "react";

const choices = [
  { id: "keep", label: "Keep photo", outcome: "The App saved the photo and continued." },
  { id: "retry", label: "Take another", outcome: "The App took another photo and continued." },
] as const;

type Choice = (typeof choices)[number];

export function StudioRequestDemo() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    if (!choice) return;
    const timer = window.setTimeout(() => setApplied(true), 750);
    return () => window.clearTimeout(timer);
  }, [choice]);

  return (
    <section className="studio-request-demo" aria-labelledby="studio-request-demo-title">
      <header className="studio-request-header">
        <div>
          <span className="studio-request-meta">Example request</span>
          <h3 id="studio-request-demo-title">Operator requests</h3>
        </div>
        <span className="studio-request-state" data-applied={applied}>
          {applied ? "Response applied" : choice ? "Response submitted" : "Action requested"}
        </span>
      </header>
      <div className="studio-request-body">
        <p className="studio-request-meta">virt2 · Camera Snapshot Loop</p>
        <h4>Is the subject fully in frame?</h4>
        <p>The App paused after taking a photo. Keep it or ask the robot to take another.</p>
        <div className="studio-request-actions" role="group" aria-label="Response choices">
          {choices.map((option) => (
            <button key={option.id} type="button" aria-disabled={choice !== null}
              data-chosen={choice?.id === option.id}
              onClick={() => { if (!choice) setChoice(option); }}>
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className="studio-request-footer">
        <p role="status">
          {applied ? choice?.outcome : choice ? "Waiting for robot confirmation…" : "Choose a response to try the demo."}
        </p>
        <button type="button" className="studio-request-reset" aria-disabled={choice === null}
          onClick={() => { setChoice(null); setApplied(false); }}>
          Reset demo
        </button>
      </div>
    </section>
  );
}
