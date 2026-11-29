import { useState } from "react";
import { RunTimelineView, type TimelineMarker, type TimelineRun } from "./vendor/RunTimelineView";

const robots = [
  { id: "iris", name: "Iris" },
  { id: "taro", name: "Taro" },
  { id: "moss", name: "Moss" },
];

const time = (minute: number) => new Date(Date.UTC(2026, 0, 1, 9, minute)).toISOString();
const clock = (timestamp: number) => new Date(timestamp).toISOString().slice(11, 16);
const stateLabels: Record<string, string> = { failed: "Failed", succeeded: "Completed", running: "Running" };
const stateLabel = (state: string) => stateLabels[state] ?? state;

const runs = [
  { id: "inspect", robot: robots[0], app: "Gauge Inspection", version: "1.4.0", state: "failed", created_at: time(2), updated_at: time(33), outcome: "The run ended when the gauge camera stopped sending frames." },
  { id: "route", robot: robots[1], app: "Patrol", version: "0.9.2", state: "succeeded", created_at: time(8), updated_at: time(48), outcome: "The robot reached every stop and published the route report." },
  { id: "capture", robot: robots[2], app: "Camera Snapshot", version: "2.1.0", state: "running", created_at: time(20), outcome: "The App resumed capture after an operator chose to retry." },
] satisfies (TimelineRun & { outcome: string })[];

function event(run: TimelineRun, minute: number, kind: string, label: string, message: string): TimelineMarker {
  return { event_id: `${run.id}-${minute}`, robot_id: run.robot.id, run_id: run.id,
    occurred_at: time(minute), kind, label, message };
}

const events = [
  event(runs[0], 2, "run", "Run started", "Gauge Inspection started on Iris."),
  event(runs[0], 14, "evidence", "Image published", "The App saved its first gauge image."),
  event(runs[0], 26, "failure", "Camera stream lost", "The App stopped receiving frames."),
  event(runs[0], 33, "failure", "Run failed", "The final gauge reading was unavailable."),
  event(runs[1], 8, "run", "Run started", "Taro left for its first stop."),
  event(runs[1], 32, "note", "Last stop reached", "All waypoints were visited."),
  event(runs[1], 48, "evidence", "Run completed", "The App published its route report."),
  event(runs[2], 20, "run", "Run started", "Camera Snapshot started on Moss."),
  event(runs[2], 36, "interaction", "Decision requested", "The App asked whether to retry a blurry capture."),
  event(runs[2], 45, "interaction", "Operator chose Retry", "Moss applied the response and resumed capture."),
];

export function StudioTimelineDemo() {
  const [selection, setSelection] = useState<{ runId: string; eventId?: string }>({ runId: runs[0].id });
  const run = runs.find(({ id }) => id === selection.runId) ?? runs[0];
  const runEvents = events.filter(({ run_id }) => run_id === run.id)
    .sort((a, b) => Date.parse(a.occurred_at) - Date.parse(b.occurred_at));

  return (
    <div className="studio-demo">
      <div className="studio-demo-heading">
        <h3>Example workspace</h3>
        <p>Select a run or event to inspect it.</p>
      </div>
      <div className="studio-demo-layout">
        <div className="studio-timeline studio-demo-tracks" aria-label="Example robot timeline" role="group">
          <RunTimelineView
            robots={robots}
            runs={runs}
            events={events}
            start={Date.parse(time(0))}
            end={Date.parse(time(60))}
            now={Date.parse(time(55))}
            clock={clock}
            stateLabel={stateLabel}
            selectedRunId={run.id}
            selectedEventId={selection.eventId}
            onSelectRun={(selected) => setSelection({ runId: selected.id })}
            onSelectMarker={([marker], eventId) => {
              if (marker.run_id) setSelection({ runId: marker.run_id, eventId });
            }}
          />
        </div>
        <section className="studio-demo-inspector" aria-label="Run inspector" aria-live="polite">
          <h3>{run.app}</h3>
          <dl className="studio-demo-meta">
            <div><dt>Robot</dt><dd>{run.robot.name}</dd></div>
            <div><dt>App release</dt><dd>v{run.version}</dd></div>
            <div><dt>Status</dt><dd className="studio-demo-status" data-state={run.state}>{stateLabel(run.state)}</dd></div>
          </dl>
          <p>{run.outcome}</p>
          <ol>
            {runEvents.map(({ event_id, occurred_at, label, message, kind }) => (
              <li key={event_id} data-kind={kind} data-selected={event_id === selection.eventId}>
                <time dateTime={occurred_at}>{clock(Date.parse(occurred_at))}</time>
                <div><strong>{label}</strong><span>{message}</span></div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
