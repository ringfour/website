import { useState } from "react";

const features = [
  {
    id: "install",
    title: "Get and install Apps",
    shortTitle: "Install",
    description: "Find an App in Hub or import one someone shared with you. Pick a compatible robot and install it.",
    alt: "The Studio Hub listing for Camera Snapshot Loop with its robot picker open.",
  },
  {
    id: "configure",
    title: "Configure and run",
    shortTitle: "Run",
    description: "Set up the App for the job, start a run, and see its current state.",
    alt: "The installed Camera Snapshot Loop App with virt2 selected and the Start action visible.",
  },
  {
    id: "robots",
    title: "See what’s running",
    shortTitle: "Robots",
    description: "See which robots are online, what they’re doing, and which ones are idle.",
    alt: "Studio Home showing Camera Snapshot Loop running on virt2 and an idle robot.",
  },
  {
    id: "decision",
    title: "Step in when needed",
    shortTitle: "Decisions",
    description: "When an App asks for a decision, review the request and respond in Studio.",
    alt: "An active Studio run with a pending request and response choices.",
  },
  {
    id: "results",
    title: "Review runs and results",
    shortTitle: "Results",
    description: "Follow a run in Logbook and open the photos, reports, or other files it produced.",
    alt: "A completed Studio run with its Logbook events and published snapshot.",
  },
] as const;

export function HomeStudioPreview() {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? selected;

  return (
    <div className="home-studio-preview">
      <div
        className="home-studio-features"
        role="group"
        aria-label="Studio features"
        onPointerLeave={() => setHovered(null)}
      >
        {features.map(({ id, title, shortTitle, description }, index) => (
          <button
            key={id}
            type="button"
            className="home-studio-feature"
            aria-label={title}
            aria-describedby={`studio-feature-copy-${id}`}
            aria-pressed={index === selected}
            data-previewed={index === shown}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && window.matchMedia("(hover: hover)").matches) {
                setHovered(index);
              }
            }}
            onClick={() => {
              setSelected(index);
              setHovered(null);
            }}
          >
            <span className="home-studio-feature-title">{title}</span>
            <span className="home-studio-feature-short" aria-hidden="true">{shortTitle}</span>
            <span className="home-studio-feature-copy" id={`studio-feature-copy-${id}`}>{description}</span>
          </button>
        ))}
      </div>
      <div className="home-studio-mobile-copy">
        {features.map(({ id, description }, index) => (
          <p key={id} data-previewed={index === shown} aria-hidden={index !== shown}>{description}</p>
        ))}
      </div>
      <div className="home-studio-preview-frame">
        {features.map(({ id, alt }, index) => (
          <picture key={id} data-previewed={index === shown}>
            <source
              media="(max-width: 520px)"
              srcSet={`/studio-screenshots/preview-${id}-mobile.webp`}
              width="460"
              height="700"
            />
            <img
              src={`/studio-screenshots/preview-${id}.webp`}
              width="1120"
              height="760"
              loading="lazy"
              decoding="async"
              alt={alt}
            />
          </picture>
        ))}
      </div>
    </div>
  );
}
