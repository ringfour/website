import { StudioWorkflow } from "./studio-workflow";
import { pageMetadata } from "./page-metadata";
import { RobotGallery, RobotDetail } from "./robot-gallery";
import { CodeSpecimen } from "./code-specimen";
import { RobotCodeExample, CapabilityMapping, homePythonExample } from "./homepage-details";
import { ProgressionHero } from "./ring-exploration";
import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";

const DOCS = "https://docs.ringfour.eu/docs/getting-started/introduction";
const GITHUB = "https://github.com/ringfour";

function Metadata() {
  const route = useLocation().pathname;
  const data = pageMetadata[route] ?? pageMetadata["/"];
  return (
    <>
      <title>{data.title}</title>
      <meta name="description" content={data.description} />
      <link
        rel="canonical"
        href={`https://ringfour.eu${route === "/" ? "" : route}`}
      />
      <meta property="og:title" content={data.title} />
      <meta property="og:description" content={data.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`https://ringfour.eu${route}`} />
    </>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Ringfour home">
        <img src="/logo.svg" alt="" />
        <span>ringfour</span>
      </a>
      <button
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id="primary-nav"
        className={open ? "nav nav-open" : "nav"}
        aria-label="Main navigation"
      >
        <NavLink to="/sdk">Ringfour SDK</NavLink>
        <NavLink to="/studio">Ringfour Studio</NavLink>
        <NavLink to="/robots">Robots</NavLink>
        <a href={DOCS}>Docs</a>
        <a href={GITHUB}>GitHub</a>
        <a className="nav-cta" href={DOCS}>
          Get started
        </a>
      </nav>
    </header>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div>
        <a className="brand" href="/">
          <img src="/logo.svg" alt="" />
          <span>ringfour</span>
        </a>
        <p>Build apps for robots.</p>
        <a href="/robots/credits.html" className="photo-credit-link">Photo credits</a>
      </div>
      <div className="footer-links">
        <Link to="/sdk">SDK</Link>
        <Link to="/studio">Studio</Link>
        <Link to="/robots">Robots</Link>
        <a href={DOCS}>Documentation</a>
        <a href={GITHUB}>GitHub</a>
        <Link to="/studio#contact">Contact</Link>
      </div>
      <small>© Ringfour · Open source at its foundation.</small>
    </footer>
  );
}
function CTA({
  title = "Make something.",
  body = "Start with the open-source SDK, explore the examples, and build your first robot application.",
  light = false,
}: {
  title?: string;
  body?: string;
  light?: boolean;
}) {
  return (
    <section className={`closing ${light ? "closing-light" : ""}`}>
      <div className="wrap closing-inner">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="actions">
          <a className="button button-orange" href={DOCS}>
            Read the docs
          </a>
          <a className="button button-line" href={GITHUB}>
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
function AudienceHeading() {
  const [word, setWord] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => setWord((current) => (current + 1) % 4), 3500);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);
  const words = ["building", "integrating", "using", "playing with"];
  return <>
    <h2 className="audience-heading">
      <span className="sr-only">For humans building, integrating, using, and playing with robots.</span>
      <span aria-hidden="true">For humans<span className="audience-verb"><span key={word}>{words[word]}</span></span>robots.</span>
    </h2>
  </>;
}

function Home() {
  return (
    <>
      <Metadata />
      <main className="home-page">
        <section className="hero dark home-hero">
          <div className="ring-exploration"><ProgressionHero /></div>
        </section>
        <section className="philosophy light">
          <div className="wrap two-col">
            <div>
              <span className="home-product-label">Ringfour SDK / Open source</span>
              <h2>
                Your robot. <span className="heading-code">Your code.</span>
              </h2>
              <p className="lead">
                Your robot provides capabilities. Your application puts them to
                work. Write Python that reads sensors, follows a route, or controls
                a tool through the interfaces your robot exposes.
              </p>

              <p>
                Keep hardware-specific integration in the robot profile and
                application logic in your code. Use your existing ROS 2 drivers
                and controllers.
              </p>
              <Link className="text-link" to="/sdk">
                See how the SDK works
              </Link>
            </div>
            <div>


              <RobotCodeExample />


            </div>
          </div>
        </section>

        <section className="home-studio" aria-labelledby="home-studio-title">
          <div className="wrap home-studio-grid">
            <div className="home-studio-copy">
              <span className="home-product-label">Ringfour Studio / Operations</span>
              <h2 id="home-studio-title">Your applications.<br /><span>In good hands.</span></h2>
              <p className="lead">Building the application is just the beginning.</p>
              <p>Bring deployments, operator decisions, and execution history together. Studio is being developed to give the people behind your robots a shared place to work.</p>
              <Link className="text-link" to="/studio">Explore Studio</Link>
            </div>
            <StudioWorkflow />
          </div>
        </section>

        <section className="profiles dark" aria-labelledby="home-profiles-title">
          <div className="wrap profile-row">
            <div><h2 id="home-profiles-title">Different robots.<br />One approach.</h2></div>
            <div>
              <p>From robot arms to mobile platforms, Ringfour applications can target reusable capabilities instead of being tied to a particular machine.</p>
              <p>Reuse application logic when another profile provides the required capabilities. Keep hardware-specific implementation in the profile.</p>
              <Link to="/robots" className="text-link">Explore the robot gallery</Link>
            </div>
          </div>
          <div className="wrap home-robot-showcase">
            <div className="home-robot-grid" aria-label="Robot examples">
              {[
                { name: 'XLeRobot', kind: 'Dual-arm mobile robot · Simulation', image: '/robots/xlerobot-single.png', imageAlt: 'XLeRobot in its simulated environment', slug: 'xlerobot' },
                { name: 'SO-101', kind: 'Desktop robot arm', image: '/robots/so101-gallery.webp', imageAlt: 'SO-101 arm with its gripper open', slug: 'so-101' },
                { name: 'LeKiwi', kind: 'Mobile manipulator', image: '/robots/lekiwi-gallery.jpg', imageAlt: 'LeKiwi arm mounted on a three-wheel mobile base', slug: 'lekiwi' },
              ].map((robot) => (
                <Link className="home-robot-card" key={robot.slug} to={`/robots/${robot.slug}`}>
                  <div className="home-robot-image"><img src={robot.image} alt={robot.imageAlt} loading="lazy" width="640" height="480" /></div>
                  <div className="home-robot-caption"><h3>{robot.name}</h3><p>{robot.kind}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section id="audience" className="audience audience-stacked">
          <div className="wrap audience-row">
            <div>
              <AudienceHeading />
              <p className="audience-intro">
                Whether you're developing new hardware, integrating existing systems,
                or experimenting with AI, Ringfour gives your applications a foundation to build on.
              </p>
            </div>
            <div>
              <dl className="audience-list">
                <div><dt>Robotics developers</dt><dd>Write robot apps in Python using your existing ROS 2 stack.</dd></div>
                <div><dt>Integrators</dt><dd>Reuse application logic across deployments where the required interfaces match.</dd></div>
                <div><dt>Robot vendors</dt><dd>Give developers explicit interfaces to the capabilities of your hardware.</dd></div>
                <div><dt>Researchers</dt><dd>Run experiments in Python and adapt the open-source implementation to your research.</dd></div>
                <div><dt>AI-native teams</dt><dd>Combine models and learned policies with application logic and explicit execution boundaries.</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
const robots = [
  {
    id: "quadruped",
    name: "Quadruped",
    tag: "MOBILITY PROFILE",
    caps: ["mobility", "pose feedback", "stop confirmation"],
  },
  {
    id: "humanoid",
    name: "Humanoid",
    tag: "MOTION PROFILE",
    caps: ["joint groups", "trajectory control", "stop confirmation"],
  },
  {
    id: "workcell",
    name: "Industrial workcell",
    tag: "CELL PROFILE",
    caps: ["arm group", "tool positioning", "operator request"],
  },
];
function Silhouette({ type }: { type: string }) {
  if (type === "quadruped")
    return (
      <svg viewBox="0 0 240 150" aria-hidden="true">
        <path d="M63 60h90l20 22-18 16H71L49 84zM77 96l-8 34m31-34-1 34m43-34 3 34m22-43 19 40M70 63 48 50m96 10 17-17" />
        <circle cx="165" cy="77" r="3" />
      </svg>
    );
  if (type === "humanoid")
    return (
      <svg viewBox="0 0 240 150" aria-hidden="true">
        <circle cx="120" cy="32" r="15" />
        <path d="M120 48v43m0-28-29 17-20-16m49 0 28 17 19-20m-47 25-23 34m23-34 23 34M109 29h22" />
      </svg>
    );
  return (
    <svg viewBox="0 0 240 150" aria-hidden="true">
      <path d="M40 120h165M59 120V94h37v26m-17-27V51h10l21 18-17 19m-5-37V35h25v16m-17 18 23-13 25 4 11 24-20 14-19-12-15 3m33-29 14-13 15 9-14 16m-38 28-3 20m30-21 8 21" />
      <circle cx="105" cy="33" r="4" />
    </svg>
  );
}
function SDK() {
  const [selected, setSelected] = useState(0);
  const chosen = robots[selected]!;
  return (
    <>
      <Metadata />
      <main className="product-page sdk-page">
        <section className="page-hero sdk-hero">
          <div className="wrap page-hero-grid">
            <div className="product-hero-heading">
              <span className="eyebrow">
                <i className="accent-dot sdk-dot" /> Ringfour SDK · Open source
              </span>
              <h1>
                Build robot apps,
                <br />
                <span className="product-title-accent">not infrastructure.</span>
              </h1>
            </div>
            <div>
              <p>
                Write applications in Python, connect to your robot's
                capabilities, and run them with a dedicated application runtime.
              </p>
              <p>
                Spend less time assembling infrastructure and more time building
                what makes your robot useful.
              </p>
              <div className="actions">
                <a className="button button-violet" href={DOCS}>
                  Get started
                </a>
                <a className="button button-outline" href={GITHUB}>
                  View source
                </a>
              </div>
            </div>
            <CodeSpecimen
              title="Read a sensor. Follow a route."
              source={homePythonExample}
              caption="Connects to a running Agent with battery, places, and navigation capabilities."
            />
          </div>
        </section>
        <section className="sdk-profile light">
          <div className="wrap sdk-profile-grid">
            <div>
              <span className="eyebrow">Robot profiles</span>
              <h2>
                Your hardware,
                <br />
                your capabilities.
              </h2>
            </div>
            <div>
              <p className="lead">
                Every robot is different. Your application logic doesn't always
                have to be.
              </p>
              <p>
                Robot profiles describe and expose the capabilities of a
                machine, keeping hardware-specific integration separate from the
                applications that use them.
              </p>
              <ul className="check-list">
                <li>Describe the capabilities your robot provides.</li>
                <li>Connect them to existing hardware and software.</li>
                <li>Build applications against explicit interfaces.</li>
                <li>
                  Reuse logic when another robot meets those requirements.
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section id="portability" className="portability dark">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  Compatibility depends on capabilities
                </span>
                <h2>
                  One application.
                  <br />
                  Different machines.
                </h2>
              </div>
              <p>
                A quadruped, a humanoid, and an industrial workcell may have
                little in common mechanically. Shared application logic is
                possible when the robot provides the capabilities the
                application requires.
              </p>
            </div>
            <div className="portability-demo">
              <div className="portable-code">
                <div className="code-header">
                  <span>APPLICATION · UNCHANGED</span>
                  <span>PYTHON</span>
                </div>
                <pre>
                  <code>
                    <b>required</b> = &#123;"camera.capture",
                    "operator.request"&#125;
                    <br />
                    <br />
                    <b>def</b> supports_application(capabilities):
                    <br /> return required &lt;= capabilities
                  </code>
                </pre>
                <div className="requires">
                  <strong>REQUIRES</strong>
                  <span>camera capture</span>
                  <span>operator request</span>
                </div>
              </div>
              <div className="robot-selector">
                <div
                  className="robot-options"
                  role="group"
                  aria-label="Choose illustrative robot profile"
                >
                  {robots.map((r, i) => (
                    <button
                      key={r.id}
                      onClick={() => setSelected(i)}
                      aria-pressed={selected === i}
                      className={
                        selected === i
                          ? "robot-option selected"
                          : "robot-option"
                      }
                    >
                      <Silhouette type={r.id} />
                      <span>{r.name}</span>
                    </button>
                  ))}
                </div>
                <div className="profile-mapping" aria-live="polite">
                  <div className="mapping-label">
                    <span>{chosen.tag}</span>
                    <span>ILLUSTRATIVE MAPPING</span>
                  </div>
                  <h3>{chosen.name}</h3>
                  <p>
                    Example profile requirements supplied for illustration. No
                    named hardware integration is claimed.
                  </p>
                  <div className="capabilities">
                    {chosen.caps.map((cap) => (
                      <span key={cap}>{cap}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <p className="compat-note">
              Illustrative Python compatibility logic, not an SDK API example.
              Capability names and profile mappings are sample data, not
              validated hardware integrations.
            </p>
            <div className="sdk-capability-mapping"><CapabilityMapping /></div>
          </div>
        </section>
        <section className="execution light">
          <div className="wrap two-col">
            <div>
              <span className="eyebrow">Agent and runtime</span>
              <h2>Give your application a runtime.</h2>
            </div>
            <div>
              <p className="lead">
                Robot applications need more than a Python entry point.
              </p>
              <p>
                The Ringfour Agent provides an execution environment with
                lifecycle handling, execution boundaries, and controlled
                stopping behavior. Application logic stays separate from the
                underlying robotics middleware.
              </p>
              <div className="inline-points">
                <span>Application lifecycle</span>
                <span>Execution state</span>
                <span>Failure handling</span>
                <span>Controlled stopping</span>
              </div>
              <p className="note">
                Software execution controls do not replace hardware safety
                functions or deployment commissioning.
              </p>
            </div>
          </div>
        </section>
        <section className="ros-section dark">
          <div className="wrap split-feature">
            <div>
              <span className="eyebrow">Interoperability</span>
              <h2>Keep the robotics stack you already have.</h2>
            </div>
            <div>
              <p className="lead">Ringfour isn't here to replace ROS 2.</p>
              <p>
                Keep your drivers, controllers, perception pipelines, and
                existing robotics integrations. Use Ringfour for the application
                logic that brings them together.
              </p>
              <div className="callout-line">
                <span>ROS 2</span>
                <b>robotics infrastructure</b>
                <i>+</i>
                <span>Ringfour</span>
                <b>application logic</b>
              </div>
              <a
                className="text-link"
                href={`https://docs.ringfour.eu/docs/concepts/ros-2-interoperability`}
              >
                Explore ROS 2 integration
              </a>
            </div>
          </div>
        </section>
        <section className="ai-section light">
          <div className="wrap two-col">
            <div>
              <span className="eyebrow">AI and learned behavior</span>
              <h2>Bring AI into the application.</h2>
            </div>
            <div>
              <p className="lead">
                Use the models and tools that fit your robot.
              </p>
              <p>
                Combine conventional perception pipelines, learned policies, and
                language-model-driven behaviors with application logic, explicit
                checks, and defined execution boundaries.
              </p>
              <div className="inline-points">
                <span>LeRobot policies</span>
                <span>LLM-driven workflows</span>
                <span>VLA integration</span>
                <span>Conventional robotics</span>
              </div>
              <p className="note">
                Model integration patterns depend on your robot profile and
                application. Ringfour does not certify model behavior or make a
                VLA safe.
              </p>
              <a
                className="text-link"
                href={`https://docs.ringfour.eu/docs/guides/integrating-ai-models`}
              >
                Explore AI integration
              </a>
            </div>
          </div>
        </section>
        <section className="workflow dark">
          <div className="wrap workflow-grid">
            <div>
              <span className="eyebrow">Developer workflow</span>
              <h2>
                From code
                <br />
                to robot.
              </h2>
              <p>
                Develop locally, test your application, and run it through the
                Ringfour toolchain. A cloud dashboard is not required to
                experiment with the open-source SDK.
              </p>
              <a className="text-link" href={DOCS}>
                Run your first application
              </a>
            </div>
            <div className="workflow-terminal">
              <div className="terminal-bar">
                <span>MISSION STARTER · SOURCE VERIFIED</span>
                <span>PY</span>
              </div>
              <pre>
                <code>
                  <span className="terminal-comment">
                    # mission.toml entrypoint
                  </span>
                  <br />
                  <b>name</b> = <em>"hello"</em>
                  <br />
                  <b>entrypoint</b> = <em>"main.py"</em>
                  <br />
                  <br />
                  <span className="terminal-comment"># main.py</span>
                  <br />
                  <b>print</b>(<em>"Hello from Ringfour!"</em>, flush=
                  <b>True</b>)
                </code>
              </pre>
              <p>
                Starter mission files are verified. A released CLI launch
                command still needs confirmation.
              </p>
            </div>
          </div>
        </section>
        <section className="ui-section light">
          <div className="wrap two-col">
            <div>
              <span className="eyebrow">Application interfaces</span>
              <h2>Give your robot an interface.</h2>
            </div>
            <div>
              <p className="lead">
                Build interactive interfaces for your applications with Python
                and Gradio.
              </p>
              <p>
                From quick experiments to custom developer tools, application
                interfaces can expose controls, visualize state, and let a
                person interact with a robot.
              </p>
              <p className="note">
                The ringfour-ui package and a runnable Gradio example were not
                available to verify, so no product interface preview is shown
                here.
              </p>
              <a className="text-link" href={`https://docs.ringfour.eu/docs/guides/building-a-ui`}>
                ringfour-ui documentation status
              </a>
            </div>
          </div>
        </section>
        <section className="catalog dark">
          <div className="wrap catalog-row">
            <div>
              <span className="eyebrow">Works with</span>
              <h2>
                Find your robot.
                <br />
                Or bring your own.
              </h2>
            </div>
            <div>
              <p>
                Start with an existing robot profile, explore its capabilities,
                or create an integration for your hardware.
              </p>
              <p className="note">Explore XLeRobot, SO-101, and LeKiwi. Each entry distinguishes simulation testing from integrations awaiting validation.</p>
              <Link className="text-link" to="/robots">Explore the robot gallery</Link>
              <a className="text-link" href={`https://docs.ringfour.eu/docs/robots`}>
                Browse robot profile docs
              </a>
            </div>
          </div>
        </section>
        <section className="opensource light">
          <div className="wrap two-col">
            <div>
              <span className="eyebrow">Open source</span>
              <h2>Built in the open.</h2>
            </div>
            <div>
              <p className="lead">
                The Ringfour SDK, Agent, and developer tools are developed as
                open-source software.
              </p>
              <p>
                Inspect the implementation, build on the interfaces, and
                contribute integrations for the robots and workflows you care
                about. Check each repository for its license and current source
                availability.
              </p>
              <div className="actions">
                <a className="button button-violet" href={GITHUB}>
                  Explore GitHub
                </a>
                <a className="button button-outline" href={DOCS}>
                  Read the documentation
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
function Studio() {
  return (
    <>
      <Metadata />
      <main className="product-page studio-page">
        <section className="page-hero studio-hero dark">
          <div className="wrap page-hero-grid">
            <div className="product-hero-heading">
              <span className="eyebrow">
                <i className="accent-dot studio-dot" /> Ringfour Studio
              </span>
              <h1>
                Operate with
                <br />
                <span className="product-title-accent">confidence.</span>
              </h1>
            </div>
            <div>
              <p>
                Bring your robot applications into an environment built for
                real-world operations.
              </p>
              <p>
                Manage deployments, keep people involved, and maintain a clear
                record of what happens.
              </p>
              <div className="actions">
                <a className="button button-blue" href="#contact">
                  Contact us
                </a>
                <a className="button button-line" href="#studio">
                  Explore Studio
                </a>
              </div>
            </div>
            <div className="studio-hero-visual">
              <StudioWorkflow />
            </div>
          </div>
        </section>
        <section id="studio" className="studio-feature light">
          <div className="wrap studio-feature-grid">
            <div>
              <span className="eyebrow">Applications and deployments</span>
              <h2>Know what's running.</h2>
              <p>
                Keep track of robot applications, their revisions, and where
                they're deployed. Give your team a consistent place to manage
                application changes as robotics projects grow.
              </p>
            </div>
            <dl className="studio-feature-sheet">
              <div><dt>Application</dt><dd>The code and revision your team intends to run.</dd></div>
              <div><dt>Deployment</dt><dd>Where that application is assigned.</dd></div>
              <div><dt>Execution</dt><dd>The operational context of each run.</dd></div>
            </dl>
            <div className="inline-points">
              <span>Application versions</span>
              <span>Deployment history</span>
              <span>Robot assignments</span>
              <span>Operational state</span>
            </div>
          </div>
        </section>
        <section className="studio-hitl dark">
          <div className="wrap two-col">
            <div>
              <span className="eyebrow">Human in the loop</span>
              <h2>Keep people in the loop.</h2>
            </div>
            <div>
              <p className="lead">
                Some decisions shouldn't happen without a person.
              </p>
              <p>
                Bring requests from running applications into a place where
                operators can review them, respond, and continue the workflow.
              </p>
              <p className="pull-quote">
                The application defines what a decision means. Studio gives
                people a place to make it.
              </p>
              <p className="note">
                This workflow is under development; the Studio request and
                response interface is not yet available to verify.
              </p>
            </div>
          </div>
        </section>
        <section className="studio-logbook light">
          <div className="wrap studio-feature-grid">
            <div>
              <span className="eyebrow">Operational history</span>
              <h2>Understand what happened.</h2>
              <p>
                When something changes, fails, or needs investigation, your team
                should have more than a guess. Logbook is intended to bring
                application events and execution history together.
              </p>
              <p className="note">
                Logbook coverage depends on the events captured by each integration.
                Studio is in development.
              </p>
            </div>
            <dl className="studio-feature-sheet">
              <div><dt>Events</dt><dd>Follow the recorded activity of an application.</dd></div>
              <div><dt>Decisions</dt><dd>Review operator responses where captured.</dd></div>
              <div><dt>Investigation</dt><dd>Use execution context to understand a problem.</dd></div>
            </dl>
            <div className="inline-points">
              <span>Execution history</span>
              <span>Application events</span>
              <span>Failures</span>
              <span>Operator decisions, where captured</span>
            </div>
          </div>
        </section>
        <section className="accountability dark">
          <div className="wrap accountability-inner">
            <div>
              <span className="eyebrow">Operational responsibility</span>
              <h2>Built for accountable robotics.</h2>
            </div>
            <div>
              <p className="lead">
                As robots move beyond prototypes, software changes and
                operational decisions become part of a larger responsibility.
              </p>
              <p>
                Studio is designed to help teams maintain visibility into
                application versions, deployments, and recorded operational
                events.
              </p>
              <p>
                A clearer operational history can help teams investigate
                problems, review changes, and support their documentation
                processes.
              </p>
            </div>
          </div>
        </section>
        <section className="regulatory light">
          <div className="wrap regulatory-grid">
            <div>
              <span className="eyebrow">European context</span>
              <h2>Designed with European robotics in mind.</h2>
            </div>
            <div>
              <p>
                The EU Machinery Regulation introduces important requirements
                for manufacturers and other responsible economic operators.
                Ringfour Studio is being developed with attention to software
                traceability, operational records, and human oversight.
              </p>
              <div className="regulatory-note">
                <strong>Qualified statement</strong>
                <p>
                  Studio can support aspects of an organization's compliance
                  processes, but it does not make a machine compliant by itself.
                  Applicable obligations depend on the machine, its intended
                  use, and the manufacturer's conformity assessment.
                </p>
              </div>
              <a
                className="text-link"
                href="https://eur-lex.europa.eu/eli/reg/2023/1230/en"
                target="_blank"
                rel="noreferrer"
              >
                Read Regulation (EU) 2023/1230
              </a>
            </div>
          </div>
        </section>
        <section id="contact" className="studio-cta dark">
          <div className="wrap studio-cta-row">
            <div>
              <span className="eyebrow">Ringfour Studio</span>
              <h2>Ready to take your applications further?</h2>
              <p>
                Let's talk about how Ringfour Studio can support your robots,
                your team, and your operational workflows.
              </p>
            </div>
            <a
              className="button button-blue"
              href="https://github.com/ringfour"
              target="_blank"
              rel="noreferrer"
            >
              Contact Ringfour on GitHub
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <div id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sdk" element={<SDK />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/robots" element={<><Metadata /><RobotGallery /><Footer /></>} />
          <Route path="/robots/:slug" element={<><Metadata /><RobotDetail /><Footer /></>} />
        </Routes>
      </div>
    </>
  );
}
