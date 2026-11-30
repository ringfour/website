import Link from "next/link";
import { source } from "@/lib/source";
export default function Home() {
  const quick = source.getPage(["getting-started", "introduction"]);
  return (
    <>
    <header className="docs-home-header"><Link className="docs-home-brand" href="https://ringfour.eu"><img src="/docs-logo.svg" width="32" height="32" alt="" /><span>ringfour <small>/ Docs</small></span></Link><nav aria-label="Main navigation"><Link href="https://ringfour.eu/sdk">SDK</Link><Link href="https://ringfour.eu/studio">Studio</Link><Link href="https://ringfour.eu/robots">Robots</Link><Link href="/docs">Documentation</Link></nav></header>
    <main className="docs-home">
      <span className="eyebrow">Ringfour documentation</span>
      <h1>
        Build your first
        <br />
        robot app.
      </h1>
      <p>
        Get started with the Ringfour SDK, connect your robot's capabilities,
        and run your first Python application.
      </p>
      <div className="home-actions">
        <Link href={quick?.url ?? "/docs/getting-started/introduction"}>
          Quickstart
        </Link>
        <Link href="/docs/guides">Explore guides</Link>
      </div>
      <div className="home-grid">
        <Link href="/docs/getting-started/introduction">
          <small>Start here</small>
          <strong>Get started</strong>
          <span>Install the SDK and make a first connection.</span>
        </Link>
        <Link href="/docs/concepts/robot-profiles">
          <small>Build a model</small>
          <strong>Concepts</strong>
          <span>Understand profiles, capabilities, and execution.</span>
        </Link>
        <Link href="/docs/reference/sdk">
          <small>Look it up</small>
          <strong>Reference</strong>
          <span>Browse the verified Python client surface.</span>
        </Link>
      </div>
      <p className="docs-status">
        The quickstart requires a running Ringfour Agent. A verified released
        CLI launch sequence is still being confirmed.
      </p>
    </main>
    </>
  );
}
