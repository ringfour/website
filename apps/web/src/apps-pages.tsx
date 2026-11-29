import { Link, useParams } from "react-router-dom";
import { appCatalog, compatibilityLabels, releaseLabels, type AppListing } from "./app-catalog";

export function ConceptPreview({ app, compact = false }: { app: AppListing; compact?: boolean }) {
  return (
    <figure className={`app-concept app-concept-${app.slug}`}>
      {!compact && <figcaption>Concept preview · illustrative configuration</figcaption>}
      <div className="app-concept-sheet">
        {!compact && <p className="app-concept-name">{app.name}</p>}
        <dl>
          {app.configuration.slice(0, 3).map((setting) => (
            <div key={setting.key}><dt>{setting.label}</dt><dd>{setting.example}</dd></div>
          ))}
        </dl>
      </div>
    </figure>
  );
}

export function FeaturedApps({ exclude }: { exclude?: string }) {
  return (
    <div className="app-cards">
      {appCatalog.filter((app) => app.slug !== exclude).map((app) => (
        <article className="app-card" key={app.slug}>
          <Link className="app-card-link" to={`/apps/${app.slug}`} aria-label={`Explore ${app.name}`}>
            <ConceptPreview app={app} />
            <div className="app-card-meta"><span>{app.category}</span><span className="app-status">{releaseLabels[app.status]}</span></div>
            <h3>{app.name}</h3>
            <p>{app.summary}</p>
            <ul className="app-features" aria-label={`${app.name} configuration capabilities`}>
              {app.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <span className="app-card-action">Explore the concept</span>
          </Link>
        </article>
      ))}
    </div>
  );
}

function AppsClosing() {
  return (
    <section className="closing apps-closing">
      <div className="wrap">
        <h2>Have an application worth sharing?</h2>
        <p>Build with the Ringfour SDK. Help shape the first generation of robot apps.</p>
        <Link className="button button-orange" to="/sdk">Explore the SDK</Link>
      </div>
    </section>
  );
}

export function AppsLanding() {
  return (
    <main className="product-page apps-page">
      <section className="page-hero apps-hero">
        <div className="wrap">
          <span className="eyebrow">Ringfour / Apps</span>
          <h1>Good robots deserve good apps.</h1>
          <p className="lead">Discover applications for real robots. Configure them for your task, adapt them to your hardware, and make them your own.</p>
          <p>We’re building toward a shared catalog of complete robot applications. The first three listings are concepts that show the direction.</p>
          <div className="actions">
            <a className="button button-orange" href="#featured-apps">Explore apps</a>
            <Link className="button button-outline" to="/sdk">Build an app</Link>
          </div>
        </div>
      </section>
      <section className="apps-section light" id="featured-apps" aria-labelledby="featured-apps-heading">
        <div className="wrap">
          <header className="apps-section-heading"><h2 id="featured-apps-heading">An app. Your way.</h2><p>Three starting points for a configurable robot application ecosystem. Explore the task, the settings, and the integration each concept would need.</p></header>
          <FeaturedApps />
        </div>
      </section>
      <section className="apps-section dark" aria-labelledby="apps-how-heading">
        <div className="wrap">
          <header className="apps-section-heading"><h2 id="apps-how-heading">Discover. Configure. Deploy.</h2><p>Build an application once. Configure it for different tasks. Adapt it to different robots. Share it with the world.</p></header>
          <ol className="apps-steps">
            <li><h3>Discover</h3><p>Find a reusable workflow and understand the robot capabilities, runtime, and integrations it needs.</p></li>
            <li><h3>Configure</h3><p>Set targets, models, parameters, and supported hardware integration within the app’s configuration contract.</p></li>
            <li><h3>Deploy</h3><p>Run implemented applications with Ringfour tooling. Studio’s integrated deployment and operating workflows are Coming Soon.</p></li>
          </ol>
          <p className="apps-section-note">New hardware or capabilities can require developer or integrator work. Each app defines the behavior its configuration supports.</p>
        </div>
      </section>
      <section className="apps-section light" aria-labelledby="ecosystem-heading">
        <div className="wrap apps-editorial-grid">
          <div><h2 id="ecosystem-heading">Your application. Their robot. Everyone wins.</h2><p>A shared ecosystem gives useful software a path beyond its first robot and deployment.</p></div>
          <dl className="apps-roles">
            <div><dt>Developers</dt><dd>Publish useful applications and build a reputation or commercial opportunity around your work.</dd></div>
            <div><dt>Integrators</dt><dd>Adapt applications for specific robots, environments, and customers, working directly with them.</dd></div>
            <div><dt>Manufacturers</dt><dd>Expose documented capabilities so independent developers can build for your hardware.</dd></div>
            <div><dt>Operators</dt><dd>Choose workflows with clear configuration and requirements, then adapt them to the work at hand.</dd></div>
            <div><dt>Ringfour</dt><dd>Build the shared application tooling, discovery surface, and operational infrastructure that connect those roles.</dd></div>
          </dl>
        </div>
      </section>
      <AppsClosing />
    </main>
  );
}

export function AppDetail() {
  const { slug } = useParams();
  const app = appCatalog.find((item) => item.slug === slug);
  if (!app) {
    return (
      <main className="product-page apps-page">
        <section className="page-hero apps-not-found"><div className="wrap">
          <span className="eyebrow">404</span><h1>Application not found.</h1>
          <p>This application isn’t in the catalog. Explore the current concepts or start building with the SDK.</p>
          <Link className="button button-orange" to="/apps">Back to Apps</Link>
        </div></section>
      </main>
    );
  }
  const groups = [...new Set(app.configuration.map((setting) => setting.group))];
  return (
    <main className="product-page apps-page app-detail">
      <section className="page-hero app-detail-hero">
        <div className="wrap">
          <nav className="app-breadcrumb" aria-label="Breadcrumb"><Link to="/apps">Apps</Link><span aria-hidden="true">/</span><span aria-current="page">{app.name}</span></nav>
          <div className="apps-editorial-grid">
            <div>
              <div className="app-card-meta"><span>{app.category}</span><span className="app-status">{releaseLabels[app.status]}</span></div>
              <h1>{app.name}</h1><p className="lead">{app.tagline}</p><p>{app.summary}</p>
              <div className="actions">
                {app.status === "available" && app.repositoryUrl ? <a className="button button-orange" href={app.repositoryUrl}>View source</a> : <a className="button button-orange" href="#overview">Explore the concept</a>}
                <Link className="button button-outline" to="/sdk">Build with SDK</Link>
              </div>
            </div>
            <ConceptPreview app={app} />
          </div>
        </div>
      </section>
      <section className="apps-section light" id="overview" aria-labelledby="overview-heading">
        <div className="wrap apps-editorial-grid">
          <div><h2 id="overview-heading">{app.tagline}</h2>{app.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <div className="app-task"><h3>What it does</h3><ul>{app.steps.map((step) => <li key={step}>{step}</li>)}</ul><p className="app-provenance">Concept — implementation and availability not yet announced</p></div>
        </div>
      </section>
      <section className="apps-section dark app-configuration" aria-labelledby="configuration-heading">
        <div className="wrap">
          <header className="apps-section-heading"><h2 id="configuration-heading">Make it yours.</h2><p>Read-only example configuration. These settings illustrate the proposed app contract. Values are examples and require an implemented app and hardware integration to run.</p></header>
          <div className="app-settings-groups">
            {groups.map((group) => (
              <section className="app-settings-group" key={group} aria-label={`${group} settings`}>
                <h3>{group}</h3>
                <dl className="app-settings">
                  {app.configuration.filter((setting) => setting.group === group).map((setting) => (
                    <div key={setting.key}>
                      <dt>{setting.label}<span>{setting.type} · {setting.required ? "Required" : "Optional"}</span></dt>
                      <dd><code>{setting.example}</code><p>{setting.description}</p>{setting.prerequisite && <p className="app-prerequisite">Needs {setting.prerequisite.charAt(0).toLowerCase() + setting.prerequisite.slice(1)}</p>}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </div>
      </section>
      <section className="apps-section light" aria-labelledby="requirements-heading">
        <div className="wrap">
          <header className="apps-section-heading"><h2 id="requirements-heading">What it needs.</h2><p>Hardware support depends on the robot's drivers, capabilities, and integration. Some deployments require an integrator.</p></header>
          <div className="apps-editorial-grid app-requirements">
            <div><h3>Required capabilities</h3><ul>{app.capabilities.required.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>Optional capabilities</h3><ul>{app.capabilities.optional.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
          <dl className="app-compatibility">{app.compatibility.map((item) => <div key={item.platform}><dt>{item.platform}<span>{compatibilityLabels[item.status]}</span></dt><dd>{item.notes}</dd></div>)}</dl>
          <div className="apps-editorial-grid app-runtime"><div><h3>Compute and runtime</h3><p>{app.runtime}</p></div><div><h3>Limitations and adaptation</h3><ul>{app.limitations.map((item) => <li key={item}>{item}</li>)}</ul></div></div>
        </div>
      </section>
      <section className="apps-section dark" aria-labelledby="workflow-heading">
        <div className="wrap">
          <header className="apps-section-heading"><h2 id="workflow-heading">From inputs to outcomes.</h2><p>ROS 2 drivers supply hardware interfaces through the robot profile. The application defines the task logic, and the Ringfour Agent manages scoped robot operations and execution boundaries.</p></header>
          <ol className="apps-steps app-flow">{app.stages.map((stage) => <li key={stage.title}><h3>{stage.title}</h3><p>{stage.description}</p></li>)}</ol>
        </div>
      </section>
      <section className="apps-section light" aria-labelledby="scenarios-heading">
        <div className="wrap">
          <header className="apps-section-heading"><h2 id="scenarios-heading">One app. Different tasks.</h2><p>Illustrative scenarios for the same proposed workflow, with task-specific configuration and integration.</p></header>
          <div className="apps-steps">{app.scenarios.map((scenario) => <article key={scenario.title}><h3>{scenario.title}</h3><p>{scenario.description}</p></article>)}</div>
        </div>
      </section>
      <section className="apps-section dark" aria-labelledby="developers-heading">
        <div className="wrap apps-editorial-grid">
          <div><h2 id="developers-heading">Build on the contract.</h2><p>App authors define configuration schemas, behavior, and handlers. Integrators can adapt the code and work directly with customers on hardware, site setup, and output integrations.</p><Link className="text-link" to="/sdk#profiles">Explore robot profiles</Link></div>
          <div><h3>Developer and integrator extension points</h3><ul>{app.extensions.map((item) => <li key={item}>{item}</li>)}</ul><p className="app-provenance">Concept — implementation and availability not yet announced</p><p>Maintainer and release details will be published with an implementation. The visual above is an illustrative configuration preview.</p></div>
        </div>
      </section>
      <section className="apps-section light" aria-labelledby="related-heading">
        <div className="wrap"><header className="apps-section-heading"><h2 id="related-heading">More app concepts.</h2><Link className="text-link" to="/apps">Back to Apps</Link></header><FeaturedApps exclude={app.slug} /></div>
      </section>
      <section className="closing apps-closing"><div className="wrap"><h2>Build your own robot app.</h2><Link className="button button-orange" to="/sdk">Explore the SDK</Link></div></section>
    </main>
  );
}
