import { StudioRequestDemo } from "./studio-request-demo";
import { StudioTimelineDemo } from "./studio-timeline-demo";
import { HomeStudioPreview } from "./home-studio-preview";
import { AppDetail } from "./apps-pages";
import { homeDemoApps } from "./home-demo-apps";
import { useRotatingWord } from "./use-rotating-word";
import { pageMetadata } from "./page-metadata";
import { HomeRobots, RobotGallery, RobotDetail } from "./robot-gallery";
import { homePythonExample } from "./homepage-details";
import { ProgressionHero } from "./ring-exploration";
import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";

const DOCS = "https://docs.ringfour.eu/docs/getting-started/introduction";
const STUDIO = "https://studio.ringfour.eu/";
const GITHUB = "https://github.com/ringfour";

function Metadata() {
  const pathname = useLocation().pathname;
  const route = pathname.replace(/\/+$/, "") || "/";
  const isMissingApp = route.startsWith("/apps/") && !pageMetadata[route];
  if (isMissingApp || route === "/404") {
    return <>
      <title>Application not found — Ringfour Apps</title>
      <meta name="robots" content="noindex" />
      <meta name="description" content="Explore the Ringfour Apps catalog." />
    </>;
  }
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
      <meta property="og:image" content={`https://ringfour.eu${data.image ?? "/og-image.svg"}`} />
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
      <a className="site-brand" href="/" aria-label="Ringfour home">
        <span className="site-brand-tile" aria-hidden="true">
          <span className="site-brand-mark" />
        </span>
      </a>
      <nav
        id="primary-nav"
        className={open ? "nav nav-open" : "nav"}
        aria-label="Main navigation"
      >
        <NavLink to="/sdk">SDK</NavLink>
        <NavLink to="/studio">Studio</NavLink>
        <NavLink to="/robots">Robots</NavLink>
        <a className="nav-secondary-start" href={DOCS}>Docs</a>
        <a href={GITHUB}>GitHub</a>
      </nav>
      <div className="site-header-actions">
        <a className="button button-orange studio-launch" href={STUDIO}>Open Studio</a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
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
        <a href="/#apps">Apps</a>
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
function AudienceHeading() {
  const word = useRotatingWord(4);
  const words = ["make robots useful.", "build robots.", "integrate robots.", "work with robots."];
  return (
    <h2 className="audience-heading">
      <span className="sr-only">For the people who make robots useful.</span>
      <span aria-hidden="true">For the people who<span className="audience-verb"><span key={word}>{words[word]}</span></span></span>
    </h2>
  );
}

function DemoAppDestination({ url, label, hub = false }: { url: string; label: string; hub?: boolean }) {
  const className = hub ? "home-demo-hub" : undefined;
  return url
    ? <a className={className} href={url}>{label}</a>
    : <span className={className}>{label}</span>;
}

function HomeApps() {
  return (
    <section id="apps" className="home-apps dark" aria-labelledby="home-apps-title">
      <div className="wrap">
        <div className="home-apps-intro">
          <h2 id="home-apps-title">Build Apps around capabilities.</h2>
          <p>A patrol App needs a robot that can navigate between waypoints. An inspection App needs a way to get a clear view of a gauge. With the Ringfour SDK, you write your App around the capabilities it needs. Publish it to your workspace, then use Studio to install and configure it on robots whose profiles provide those capabilities.</p>
        </div>
        <div className="home-app-flow">
          <ol className="home-app-steps">
            <li><h3>Write</h3><p>Use the Python SDK to define the job, what it needs from the robot, and which settings people can change.</p></li>
            <li><h3>Publish</h3><p>Release a version to your Ringfour workspace so your team can install and run it.</p></li>
            <li><h3>Use</h3><p>Pick a compatible robot in Studio, configure the App, and start a run. Find its output and history in Logbook.</p></li>
          </ol>
          <a className="button button-orange home-app-template" href="https://github.com/ringfour/ringfour-template">Build your first App <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <section className="home-app-examples" aria-labelledby="home-demo-title">
        <div className="wrap">
          <h3 className="home-demo-title" id="home-demo-title">What you could build</h3>
          <div className="home-demo-apps">
            {homeDemoApps.map((app) => (
              <article id={app.slug} className="home-demo-app" key={app.slug} aria-labelledby={`${app.slug}-title`}>
                <img
                  className="home-demo-cover"
                  src={`/images/${app.slug}.png`}
                  srcSet={`/images/${app.slug}-384.png 384w, /images/${app.slug}-640.png 640w, /images/${app.slug}-960.png 960w, /images/${app.slug}.png 1672w`}
                  sizes="(max-width: 400px) calc(100vw - 40px), (max-width: 800px) 90vw, (max-width: 1600px) 29vw, 470px"
                  alt={app.alt}
                  width="1672"
                  height="941"
                  loading="lazy"
                />
                <div className="home-demo-body">
                  <div className="home-demo-heading">
                    <span className="home-demo-icon"><img src={`/images/${app.icon}.svg`} alt="" width="24" height="24" loading="lazy" /></span>
                    <h4 id={`${app.slug}-title`}>{app.name}</h4>
                  </div>
                  <ul className="home-demo-capabilities" aria-label="Required robot capabilities">
                    {app.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
                  </ul>
                  <p className="home-demo-summary">{app.summary}</p>
                  <details className="home-demo-method">
                    <summary>How it works</summary>
                    <p>{app.method}</p>
                  </details>
                </div>
                <div className="home-demo-links">
                  <DemoAppDestination url={app.githubUrl} label="View on GitHub" />
                  <DemoAppDestination url={app.hubUrl} label="Open in App Hub" hub />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}

function HomeStudio() {
  return (
    <section className="home-studio" aria-labelledby="home-studio-title">
      <div className="wrap">
        <header className="home-studio-intro">
          <h2 id="home-studio-title">The control panel for your robots.</h2>
          <p>Install Apps, see what your robots are doing, and step in when they need you.</p>
        </header>
        <HomeStudioPreview />
        <div className="actions">
          <Link className="button button-orange" to="/studio">Explore Studio</Link>
          <a className="button button-line" href={STUDIO}>Open Studio</a>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Metadata />
      <main className="home-page">
        <section className="hero dark home-hero">
          <div className="ring-exploration"><ProgressionHero studioUrl={STUDIO} /></div>
        </section>
        <section className="philosophy light">
          <div className="wrap two-col">
            <div>
              <h2>
                Your robot. <span className="heading-code">Your code.</span>
              </h2>
              <p className="lead">Write Python that reads a camera, follows a route, or controls a tool through the capabilities your robot exposes. Keep using your existing ROS 2 drivers and controllers.</p>
              <p>Robot profiles expose the hardware capabilities. Your App decides what to do with them.</p>
              <Link className="text-link" to="/sdk">
                See how the SDK works
              </Link>
            </div>
            <SdkCodePanel title="Read battery and follow navigation · Python" source={homePythonExample} />
          </div>
        </section>

        <HomeApps />
        <HomeStudio />

        <HomeRobots />
        <section id="audience" className="audience audience-stacked">
          <div className="wrap audience-row">
            <div>
              <AudienceHeading />
            </div>
            <div>
              <dl className="audience-list">
                <div><dt>Robotics developers</dt><dd>Write Apps in Python on top of your ROS 2 stack.</dd></div>
                <div><dt>Integrators</dt><dd>Reuse a workflow across robots that expose the capabilities it needs.</dd></div>
                <div><dt>Robot manufacturers</dt><dd>Give developers a documented way to use your hardware.</dd></div>
                <div><dt>Researchers</dt><dd>Write repeatable experiments and inspect what each run produced.</dd></div>
                <div><dt>AI teams</dt><dd>Use models and learned policies inside a robot App.</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="home-app-packaging dark" aria-labelledby="home-app-packaging-title">
          <div className="wrap">
            <h2 id="home-app-packaging-title">Built on the tech you trust.</h2>
            <div className="home-app-packaging-columns">
              <div>
                <h3>Keep your ROS 2 stack.</h3>
                <p>Keep the drivers, controllers, and navigation you already use. A Ringfour profile gives your App access to the robot capabilities it needs.</p>
              </div>
              <div>
                <h3>Use the libraries you want.</h3>
                <p>Run a LeRobot policy with PyTorch, load an ONNX model, process images with OpenCV, or add a web UI with FastAPI or Gradio. If a Python package or native dependency runs in your target container, you can bring it along.</p>
              </div>
              <div>
                <h3>Ship it all as one App.</h3>
                <p>Use your own Dockerfile to package your code, model weights, dependencies, and UI. Publish it as one release. Studio installs and runs it on compatible robots.</p>
              </div>
            </div>
            <a className="text-link" href="https://github.com/ringfour/ringfour-template">See the App template <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="closing">
          <div className="wrap closing-inner">
            <div>
              <h2>Make something.</h2>
              <p>Start with the open-source SDK, or clone a small Python App and follow it from your terminal to a run in Studio.</p>
            </div>
            <div className="actions">
              <a className="button button-orange" href={DOCS}>Read the docs</a>
              <a className="button button-line" href="https://github.com/ringfour/ringfour-template">Get the App template</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
function SdkCode({ source, language = "python" }: { source: string; language?: "python" | "yaml" }) {
  const keywords = /^(?:from|import|with|as|for|in|if|is|and|or|not|return|def|class)$/;
  const pattern = language === "yaml"
    ? /(#[^\n]*|"[^"\n]*"|'[^'\n]*'|\b[\w-]+:(?=\s|$)|\/[^\s,}]+|\b(?:true|false|\d+(?:\.\d+)?)\b)/g
    : /(#[^\n]*|"[^"\n]*"|'[^'\n]*'|\b(?:from|import|with|as|for|in|if|is|and|or|not|None|True|False|return|def|class)\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*(?=\s*\())/g;
  return <code>{source.split(pattern).map((part, i) => {
    if (i % 2 === 0) return part;
    let kind = "call";
    if (part.startsWith("#")) kind = "comment";
    else if (/^["'/]/.test(part)) kind = "string";
    else if (/^(?:\d|None$|True$|False$|true$|false$)/.test(part)) kind = "literal";
    else if (language === "yaml") kind = "key";
    else if (keywords.test(part)) kind = "keyword";
    return <span className={`sdk-token-${kind}`} key={i}>{part}</span>;
  })}</code>;
}

const sdkDocs = "https://docs.ringfour.eu/docs";
const sdkRepository = "https://github.com/ringfour/ringfour-sdk";
const firstApp = `${sdkDocs}/getting-started/first-application#read-a-camera-frame`;

function SdkCodePanel({ title, source, language }: {
  title: string;
  source: string;
  language?: "python" | "yaml";
}) {
  return (
    <figure className="sdk-code-panel">
      <figcaption>{title}</figcaption>
      <pre tabIndex={0} aria-label={title}><SdkCode source={source} language={language} /></pre>
    </figure>
  );
}

const profileExamples = [
  {
    id: "camera",
    label: "Camera frames",
    mapping: `cameras:
  base:
    rgb: /camera/color/image_raw
    info: /camera/color/camera_info`,
    source: `camera = robot.cameras["base"]
frame = camera.get_frame()
image = frame.image`,
    detail: "Read a color frame from the camera named base. Its pixels arrive as a NumPy array.",
  },
  {
    id: "mapping",
    label: "Map and pose",
    mapping: `slam:
  backend: slam_toolbox
  map_dir: /var/lib/robocore/maps`,
    source: `grid = robot.get_map()
pose = robot.get_pose()`,
    detail: "Read the occupancy grid from SLAM Toolbox and locate the robot in the map frame.",
  },
  {
    id: "movement",
    label: "Base velocity",
    mapping: `mobility:
  locomotion: differential
  cmd_vel: /cmd_vel_agent
  cmd_vel_stamped: true
  odom_topic: /odom`,
    source: `velocity = robot.get_velocity()
forward = velocity.linear.x
turn = velocity.angular.z`,
    detail: "Odometry tells you how fast the base is moving forward (m/s) and turning (rad/s).",
  },
  {
    id: "arm",
    label: "Arm kinematics",
    mapping: `joint_states: /joint_states
groups:
  arm:
    kind: arm
    tip: wrist_flange
    dof_mask: [1, 1, 1, 1, 1, 0]`,
    source: `from ringfour import kinematics as kin

arm = robot.arms["arm"]
positions = arm.get_joint_positions()
solution = kin.ik(arm, target_pose)`,
    detail: "Read the joint positions, then solve for a target wrist pose in the model’s root frame. The profile leaves rotation about z unconstrained.",
  },
] as const;

function ProfilePair({ example }: {
  example: { mapping: string; source: string };
}) {
  return (
    <div className="sdk-profile-pair">
      <SdkCodePanel title="Robot profile · YAML" language="yaml" source={example.mapping} />
      <SdkCodePanel title="Your application · Python" source={example.source} />
    </div>
  );
}

function SdkProfileComparison() {
  return (
    <section className="sdk-section sdk-profiles" id="profiles" aria-labelledby="sdk-profiles-heading">
      <div className="wrap">
        <div className="sdk-chapter-intro">
          <h2 id="sdk-profiles-heading">Different robots.<br /> A familiar interface.</h2>
          <div>
            <p>A robot profile maps ROS 2 interfaces to the capabilities your application uses. Topic names and hardware configuration live in YAML. Your Python code can be reused wherever a profile provides the capabilities and behavior it needs.</p>
            <a className="text-link" href={`${sdkDocs}/concepts/robot-profiles`}>Explore robot profiles →</a>
          </div>
        </div>
        {profileExamples.map((example) => (
          <article className="sdk-profile-example" key={example.id} aria-labelledby={`profile-${example.id}`}>
            <div>
              <h3 id={`profile-${example.id}`}>{example.label}</h3>
              <p>{example.detail}</p>
            </div>
            <ProfilePair example={example} />
          </article>
        ))}
      </div>
    </section>
  );
}

const sdkFeatures = [
  {
    title: "Perception and state",
    rows: [
      {
        name: "Put a pixel on the map",
        code: `frame, depth = camera.get_synced()
point = camera.deproject(
    (u, v), frame, in_frame="@map"
)`,
        result: "Pick a pixel with a valid depth return. Ringfour uses that capture’s depth, intrinsics, and saved camera-to-map transform, even if the robot has since moved. Use the frame before its handle expires.",
      },
      {
        name: "Stream camera frames",
        code: `for frame in camera.stream(fps=5):
    print(frame.stamp, frame.image.shape)`,
        result: "A Python generator yields RGB frames at up to the requested rate. The Agent handles the subscription. Closing the generator releases the stream.",
      },
      {
        name: "Look up a past pose",
        code: `pose = robot.tf.pose_of(
    camera_frame, "@map", stamp=frame.stamp
)`,
        result: "Ask where the camera was when it took a picture. The lookup uses the timestamp against the robot’s available transform history.",
      },
      {
        name: "Require fresh feedback",
        code: `sample = robot.get_pose_measurement(
    max_age=0.5, timeout=1.0
)`,
        result: "Give a pose read a freshness budget. Get the pose and its timing evidence, or a typed error when usable feedback never arrives.",
      },
      {
        name: "Downsample a point cloud",
        code: `cloud = camera.get_cloud(voxel=0.02)
points = cloud.points`,
        result: "Turn a depth frame into XYZ points with two-centimetre voxels. Set the spatial resolution before sending the array to your application.",
      },
    ],
  },
  {
    title: "Arm geometry",
    rows: [
      {
        name: "Predict a wrist pose",
        code: `pose = kin.fk(arm, q=joints)`,
        result: "Forward kinematics gives the wrist pose in the model’s root frame for a proposed vector of joint positions.",
      },
      {
        name: "Solve inverse kinematics",
        code: `solution = kin.ik(arm, target_pose)`,
        result: "Give the solver a wrist pose in the root frame. It returns a named joint configuration under the profile’s axis constraints, or raises Unreachable.",
      },
      {
        name: "Check self-collision",
        code: `pairs = kin.collisions(arm, q=joints)`,
        result: "Find overlapping link pairs at a proposed configuration. The query covers the robot geometry represented in its collision model.",
      },
      {
        name: "Look up sampled reach",
        code: `reach = kin.reach_map(arm)
if reach is not None:
    seen = reach.can_reach((x, y, z))`,
        result: "A recorded reach map lets you screen candidate tip positions with a voxel lookup. An empty cell means that position was never sampled. Use IK to check a specific orientation.",
      },
    ],
  },
  {
    title: "Navigation and motion",
    rows: [
      {
        name: "Iterate through navigation",
        code: `with robot.start_navigation(goal) as op:
    for update in op.updates():
        print(update.state, update.progress)
    arrival = op.result()`,
        result: "Start a goal once. The iterator yields progress as the robot drives, and the result includes its measured final pose. Breaking out of the loop ends observation. Leaving the operation scope cleans up unfinished motion.",
      },
      {
        name: "Follow a whole route",
        code: `result = robot.run_route(waypoints)`,
        result: "Pass a sequence of framed poses. The Agent keeps ownership of the mobile base and checks arrival and rest at each waypoint before advancing.",
      },
      {
        name: "Execute timed joint targets",
        code: `path = JointTrajectory.from_waypoints(
    configurations, step_duration=0.5
)
result = control.run(path)`,
        result: "Execute named targets in an open control session. Ringfour checks model identity and joint bounds and reports the measured endpoint for each joint.",
      },
    ],
  },
];

const featuredSdkCapabilities = new Set([
  "Put a pixel on the map",
  "Require fresh feedback",
  "Check self-collision",
  "Iterate through navigation",
]);

function SdkFeatureList({ rows }: { rows: (typeof sdkFeatures)[number]["rows"] }) {
  return (
    <div className="sdk-tool-list">
      {rows.map(({ name, code, result }) => (
        <article key={name}>
          <div>
            <h3>{name}</h3>
            <p>{result}</p>
          </div>
          <pre><SdkCode source={code} /></pre>
        </article>
      ))}
    </div>
  );
}

function SDK() {
  return (
    <>
      <Metadata />
      <main className="product-page sdk-page">
        <section className="page-hero sdk-hero">
          <div className="wrap sdk-hero-inner">
            <div className="sdk-hero-copy">
              <span className="eyebrow"><i className="accent-dot sdk-dot" /> Ringfour SDK · Open source</span>
              <h1><SdkCode source="from ringfour import Robot" /></h1>
              <div className="actions">
                <a className="button button-orange" href={firstApp}>Get started</a>
                <a className="button button-outline" href={sdkRepository}>Explore on GitHub</a>
              </div>
            </div>
          </div>
        </section>

        <SdkProfileComparison />

        <section className="sdk-section light" id="stack" aria-labelledby="integration-heading">
          <div className="wrap">
            <h2 id="integration-heading">Keep the stack you already have.</h2>
            <div className="sdk-split sdk-split-reversed">
              <div className="sdk-copy">
                <h3>Connect to your ROS 2 stack.</h3>
                <p>Your drivers and controllers keep doing their jobs. The Ringfour Agent connects their ROS 2 interfaces to your Python application through the robot profile.</p>
                <p>Run Python on your workstation or on the robot. The SDK and Agent work locally without a Studio account.</p>
                <a className="text-link" href={`${sdkDocs}/concepts/ros-2-interoperability`}>How Ringfour works with ROS 2 →</a>
              </div>
              <figure className="sdk-architecture sdk-visual">
                <figcaption className="sr-only">How the Python app reaches the robot stack</figcaption>
                <ol>
                  <li><strong>Python application</strong><span>Ringfour SDK</span></li>
                  <li className="sdk-transport"><span aria-hidden="true">↓</span> WebSocket or local Unix socket</li>
                  <li><strong>Ringfour Agent</strong><span>Loads the robot profile</span></li>
                  <li className="sdk-transport"><span aria-hidden="true">↓</span> ROS 2 topics, services and actions</li>
                  <li><strong>Existing robot stack</strong><span>Drivers and controllers</span></li>
                </ol>
              </figure>
            </div>
          </div>
        </section>

        <section className="sdk-section" id="ai" aria-labelledby="models-heading">
          <div className="wrap">
            <header className="sdk-models-intro">
              <h2 id="models-heading">Intelligence, meet machinery.</h2>
              <p>Connect model predictions to robot coordinates and controlled motion. Setup and application adapters are included in the complete examples.</p>
            </header>
            <article className="sdk-split sdk-model-example" id="vision" aria-labelledby="vision-heading">
              <div className="sdk-copy">
                <h3 id="vision-heading">Detect, locate, and move</h3>
                <ul className="sdk-model-points">
                  <li>Detect a pixel and deproject it into the arm’s root frame.</li>
                  <li>Solve IK, check sampled configurations for self-collision, and execute the approach.</li>
                  <li>Application helpers provide detection, tool approach, and path sampling.</li>
                </ul>
                <a className="text-link" href="/sdk/examples/detect-locate-move.py">Complete Python example →</a>
              </div>
              <div className="sdk-model-code">
                <SdkCodePanel title="Python · excerpt" source={`frame, _ = camera.get_synced()
pixel = detect_pixel(frame.image, "cup")
point = camera.deproject(pixel, frame, in_frame=kin.fk(arm).frame)
waypoints = [
    arm.configuration(arm.get_joint_positions()),
    kin.ik(arm, wrist_approach(point)),
]
for q in sample_joint_path(waypoints):
    if kin.collisions(arm, q=q):
        raise RuntimeError("Approach intersects the robot")
path = JointTrajectory.from_waypoints(waypoints, step_duration=2.0)
with arm.control() as control:
    control.run(path)`} />
              </div>
            </article>

            <article className="sdk-split sdk-split-reversed sdk-model-example sdk-subsection" id="vision-language" aria-labelledby="door-heading">
              <div className="sdk-copy">
                <h3 id="door-heading">From “there” to a position on the map.</h3>
                <ul className="sdk-model-points">
                  <li>Ask Gemma for the door’s pixel coordinates.</li>
                  <li>Deproject with the original capture’s depth and camera transform, even after the robot moves.</li>
                  <li>The complete example includes image encoding and response, bounds, and depth validation.</li>
                </ul>
                <a className="text-link" href="/sdk/examples/visual-grounding.py">Complete Python example →</a>
              </div>
              <div className="sdk-model-code sdk-visual">
                <SdkCodePanel title="Python · excerpt" source={`frame, _ = camera.get_synced()
reply = chat(model="gemma3:4b", format="json", messages=[{
    "role": "user",
    "content": 'Find the door centre. Return {"x": int, "y": int} in pixels.',
    "images": [image_to_jpeg(frame.image)],
}])
pixel = json.loads(reply.message.content)
door = camera.deproject(
    (pixel["x"], pixel["y"]), frame, in_frame="@map",
)`} />
              </div>
            </article>

            <article className="sdk-split sdk-model-example sdk-subsection" id="learned-policy" aria-labelledby="policy-heading">
              <div className="sdk-copy">
                <h3 id="policy-heading">Run a learned policy</h3>
                <ul className="sdk-model-points">
                  <li>Turn ACT predictions into named joint targets.</li>
                  <li>Check sampled configurations before executing each trajectory inside an Agent guard.</li>
                  <li>Application adapters handle checkpoint preprocessing, joint units, path sampling, and task completion.</li>
                </ul>
                <a className="text-link" href="/sdk/examples/learned-policy.py">Complete Python example →</a>
              </div>
              <div className="sdk-model-code">
                <SdkCodePanel title="Python · excerpt" source={`battery = robot.signals.battery.level
with robot.guard(battery.below(10., max_age=1.)):
    with arm.control() as control:
        while task_running():
            observation = observe(camera, arm)
            with torch.inference_mode():
                chunk = policy.predict_action_chunk(observation)
            waypoints = [arm.configuration(arm.get_joint_positions())]
            waypoints += [
                arm.configuration(q) for q in decode_actions(chunk)
            ]
            for q in sample_joint_path(waypoints):
                if kin.collisions(arm, q=q):
                    raise RuntimeError("Chunk intersects the robot")
            path = JointTrajectory.from_waypoints(
                waypoints, step_duration=0.1,
            )
            control.run(path)`} />
              </div>
            </article>

          </div>
        </section>

        <section className="sdk-section light" id="spatial-tools" aria-labelledby="spatial-heading">
          <div className="wrap">
            <header className="sdk-capabilities-intro">
              <h2 id="spatial-heading">The parts you usually write yourself.</h2>
              <p>A model picks a pixel. By the time it answers, the camera has moved. Ringfour can still place that pixel in the map using the original capture. The same SDK lets you test an arm pose or follow a moving robot one update at a time.</p>
            </header>
            <SdkFeatureList rows={sdkFeatures.flatMap(({ rows }) => rows.filter(({ name }) => featuredSdkCapabilities.has(name)))} />
            <details className="sdk-more-features">
              <summary>Explore more SDK capabilities</summary>
              {sdkFeatures.map(({ title, rows }) => (
                <div className="sdk-tool-group" key={title}>
                  <p className="sdk-group-label">{title}</p>
                  <SdkFeatureList rows={rows.filter(({ name }) => !featuredSdkCapabilities.has(name))} />
                </div>
              ))}
            </details>
            <a className="sdk-quiet-link" href={`${sdkRepository}/blob/main/docs/api-reference.md`}>Explore the SDK reference →</a>
          </div>
        </section>

        <section className="sdk-section" id="application-ui" aria-labelledby="interface-heading">
          <div className="wrap">
            <h2 id="interface-heading">Give the operator a view.</h2>
            <div className="sdk-split">
              <div className="sdk-copy">
                <h3>Operate Apps in Studio.</h3>
                <p>Configure an installed App, start or stop a run, and inspect its logs, files and Logbook. Apps can request human decisions through the Platform runtime.</p>
                <a className="text-link" href={`${sdkDocs}/guides/building-a-ui`}>Explore the operator workflow →</a>
              </div>
            </div>
          </div>
        </section>

        <section className="sdk-section light" id="safety-lifecycle" aria-labelledby="safety-heading">
          <div className="wrap">
            <div className="sdk-chapter-intro">
              <h2 id="safety-heading">When <span className="sdk-motion-word">motion</span> stops.</h2>
              <div>
                <p>A cancellation receipt tells you the Agent received the request. To verify that a robot has come to rest, the Agent needs fresh measurements that stay within the configured limits.</p>
                <a className="text-link" href={`${sdkDocs}/concepts/agent-lifecycle#guard-a-navigation-operation`}>See a safety guard in Python →</a>
              </div>
            </div>
            <div className="sdk-questions">
              <div><h3>Who can move the robot?</h3><p>The Agent checks motion permission, the operator e-stop, and resource ownership. A second client cannot take over an arm while another client owns its motion.</p></div>
              <div><h3>What trips a guard?</h3><p>A battery guard can require at least 10% charge and a reading no more than one second old. Crossing the threshold or losing fresh feedback latches the guard, blocks new motion, and starts stopping active work.</p></div>
              <div><h3>What if commands go quiet?</h3><p>A teleop watchdog halts the base when velocity commands stop arriving within the granted interval. If the application disconnects, the Agent stops and cleans up the motion that client owned.</p></div>
              <div><h3>How is rest verified?</h3><p>For an arm, each joint must stay within its configured velocity limit for the required dwell time. The Agent checks both reported speed and changes in measured position. Repeated copies of one sample cannot satisfy the check.</p></div>
              <div><h3>What if verification fails?</h3><p><strong>Further motion is blocked when cleanup cannot be verified.</strong> The Agent keeps that inhibit in place for recovery. Restarting the application does not clear it.</p></div>
              <div><h3>When can the task resume?</h3><p>Resetting a tripped application guard requires fresh feedback inside its limits. The e-stop and any other inhibits still apply. Once motion is permitted, the application must submit a new operation.</p></div>
            </div>
          </div>
        </section>

        <aside className="closing sdk-close" aria-labelledby="sdk-close-title">
          <div className="wrap">
            <p id="sdk-close-title" className="sdk-close-title">What will you build?</p>
            <p>Connect to a robot, read your first camera frame, and start writing your application.</p>
            <div className="actions">
              <a className="button button-orange" href={firstApp}>Build your first app</a>
              <a className="button button-line" href={sdkRepository}>Explore on GitHub</a>
            </div>
            <p className="sdk-caption">Ready to deploy and operate your applications? <Link className="text-link" to="/studio">Explore Ringfour Studio →</Link></p>
          </div>
        </aside>
      </main>
      <Footer />
    </>
  );
}
const exampleRunEvents = [
  { title: "Policy started", detail: "Policy v0.4.2", state: "started" },
  { title: "Action rejected", detail: "App guard flagged a possible collision", state: "rejected" },
  { title: "Operator correction recorded", state: "intervention" },
  { title: "Outcome saved", state: "completed" },
];

const exampleRunTakeaways = ["Collect examples", "Compare outcomes", "Build training datasets"];

function StudioRunIllustration() {
  return <div className="studio-run-illustration">
    <div className="studio-run-panels">
      <div className="studio-run-events">
        <h3>Example run</h3>
        <ol>
          {exampleRunEvents.map(({ title, detail, state }) => (
            <li key={state} data-state={state}><strong>{title}</strong>{detail && <span>{detail}</span>}</li>
          ))}
        </ol>
      </div>
      <div className="studio-run-artifacts">
        <h3>Run artifacts</h3>
        <p>Example files published by the App</p>
        <ul>
          {["Depth frame", "Action record", "Outcome record"].map(name => <li key={name}>{name}</li>)}
        </ul>
      </div>
    </div>
    <ul className="studio-run-takeaways">
      {exampleRunTakeaways.map(title => <li key={title}>{title}</li>)}
    </ul>
  </div>;
}

function Studio() {
  return (
    <>
      <Metadata />
      <main className="product-page studio-page">
        <section className="page-hero studio-hero dark" aria-labelledby="studio-title">
          <div className="wrap">
            <span className="eyebrow"><i className="accent-dot studio-dot" /> Ringfour Studio</span>
            <h1 id="studio-title">Operate with <span className="product-title-accent">confidence.</span></h1>
            <p>Install Apps on your robots, see what they’re doing, and step in when they need you.</p>
            <div className="actions">
              <a className="button button-orange" href={STUDIO}>Open Studio</a>
              <a className="button button-line" href="#studio">See how Studio works</a>
            </div>
          </div>
        </section>

        <section id="studio" className="studio-section light" aria-labelledby="studio-install-title">
          <div className="wrap studio-workflow-split">
            <div>
              <h2 id="studio-install-title">From Hub to your first run.</h2>
              <p>Find an App in Hub or import one someone shared with you. Choose a compatible robot, install the App, and configure it for the job. Start a run in Studio and see what the robot is doing.</p>
              <p className="studio-supporting-note">Home shows which robots are connected. Open a robot to see its installed App releases, or open a run in Logbook to check its current state.</p>
              <p className="studio-supporting-note">For Apps that support live settings, Studio shows whether a change was applied during the run.</p>
            </div>
            <img className="studio-hub-illustration" src="/images/app_tile.png" width="1672" height="941" loading="lazy"
              alt="An App tile connected to a robot with a play symbol above it." />
          </div>
        </section>

        <section className="studio-section dark" aria-labelledby="studio-decision-title">
          <div className="wrap studio-workflow-split studio-decision-layout">
            <div>
              <h2 id="studio-decision-title">Robot is calling…</h2>
              <p>Some decisions need a person who knows the job. An App can ask for judgment while it’s running, show the operator what they need to decide, and use their answer to choose what happens next.</p>
              <p>The App decides when to ask and what each answer means. Studio gives the operator a place to respond and shows whether the robot applied the response.</p>
            </div>
            <StudioRequestDemo />
          </div>
        </section>

        <section className="studio-section light" aria-labelledby="studio-logbook-title">
          <div className="wrap">
            <h2 id="studio-logbook-title">Understand what happened.</h2>
            <p>When a run behaves unexpectedly, you need to know what the robot did, what changed, and who stepped in. Logbook puts that history in order so you can decide what to do next.</p>
            <StudioTimelineDemo />
          </div>
        </section>

        <section className="studio-section dark" aria-labelledby="studio-data-title">
          <div className="wrap">
            <div className="studio-workflow-split">
              <div>
                <h2 id="studio-data-title">Good runs. Bad runs. Useful data.</h2>
                <p>Successful runs show what worked. Failed runs show where behavior broke down. Human corrections show what someone changed.</p>
                <p>When your App publishes images, measurements, actions, or outcomes, those files stay with the run that produced them. Review and download the examples you want to use for evaluation or training.</p>
              </div>
              <StudioRunIllustration />
            </div>
            <div id="contact" className="actions studio-final-actions">
              <a className="button button-orange" href={STUDIO}>Open Studio</a>
              <a className="text-link" href={GITHUB}>Contact</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
function SiteAnchor() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if ((pathname === "/" || pathname === "/sdk") && hash) {
      const anchor = pathname === "/" && hash === "#object-inventory" ? "apps" : hash.slice(1);
      document.getElementById(anchor)?.scrollIntoView();
    }
  }, [pathname, hash]);
  return null;
}

function LegacyApp() {
  const { slug } = useParams();
  if (slug === "object-inventory") {
    return <Navigate to="/#apps" replace />;
  }
  if (homeDemoApps.some((app) => app.slug === slug)) {
    return <Navigate to={`/#${slug}`} replace />;
  }
  return <><Metadata /><AppDetail /><Footer /></>;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <SiteAnchor />
      <div id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sdk" element={<SDK />} />
          <Route path="/apps" element={<Navigate to="/#apps" replace />} />
          <Route path="/apps/:slug" element={<LegacyApp />} />
          <Route path="/apps/*" element={<><Metadata /><AppDetail /><Footer /></>} />
          <Route path="/404" element={<><Metadata /><AppDetail /><Footer /></>} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/robots" element={<><Metadata /><RobotGallery /><Footer /></>} />
          <Route path="/robots/:slug" element={<><Metadata /><RobotDetail /><Footer /></>} />
        </Routes>
      </div>
    </>
  );
}
