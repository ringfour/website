export type ReleaseStatus = "concept" | "in-development" | "preview" | "available";
export type CompatibilityStatus = "verified" | "community-reported" | "requires-adaptation" | "not-tested";

type AppSetting = {
  key: string;
  label: string;
  group: string;
  type: "string" | "number" | "boolean" | "enum" | "list" | "reference";
  required: boolean;
  example: string;
  description: string;
  prerequisite?: string;
};

export type AppListing = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  category: string;
  status: ReleaseStatus;
  features: string[];
  overview: string[];
  steps: string[];
  configuration: AppSetting[];
  capabilities: { required: string[]; optional: string[] };
  compatibility: { platform: string; status: CompatibilityStatus; notes: string }[];
  runtime: string;
  limitations: string[];
  stages: { title: string; description: string }[];
  scenarios: { title: string; description: string }[];
  extensions: string[];
  repositoryUrl?: string;
  documentationUrl?: string;
  demoUrl?: string;
};

export const releaseLabels: Record<ReleaseStatus, string> = {
  concept: "Concept",
  "in-development": "In Development",
  preview: "Preview",
  available: "Available",
};
export const compatibilityLabels: Record<CompatibilityStatus, string> = {
  verified: "Verified",
  "community-reported": "Community-reported",
  "requires-adaptation": "Requires adaptation",
  "not-tested": "Not tested",
};

export const appCatalog: AppListing[] = [
  {
    slug: "object-inventory",
    name: "Object Inventory",
    tagline: "Know what's where.",
    summary: "Find, identify, and catalog objects in your environment.",
    category: "Perception / Inventory",
    status: "concept",
    features: ["Target objects", "Detection model", "Survey area", "Confidence threshold", "Reporting"],
    overview: [
      "A proposed mobile survey application that identifies selected objects in a defined area and produces a structured inventory. You would choose what to look for, where to observe, and how to report the findings.",
      "The application would own the survey, detection, and reporting workflow. A robot profile and site integration would supply the camera and access to observation points. Location and image evidence would depend on the sensors and storage configured for that deployment.",
    ],
    steps: ["Visit the configured observation points.", "Identify the selected object classes and record qualifying observations.", "Export objects, timestamps, and optional locations or images."],
    configuration: [
      { key: "targets", label: "Target objects", group: "Task", type: "list", required: true, example: "toolbox, extinguisher, pallet", description: "Object classes to include in the inventory.", prerequisite: "The selected detector must recognize these classes." },
      { key: "survey_area", label: "Survey area", group: "Task", type: "reference", required: true, example: "lab-west", description: "Named area or observation plan to survey.", prerequisite: "Navigation or an external integration must provide access to the observation points." },
      { key: "detector", label: "Detection model", group: "Perception", type: "reference", required: true, example: "configured detector", description: "Detector and weights selected for the target objects.", prerequisite: "Model weights and suitable inference compute must be available." },
      { key: "confidence", label: "Confidence threshold", group: "Perception", type: "number", required: false, example: "0.75", description: "Illustrative minimum confidence, from 0 to 1, for recording a detection." },
      { key: "record_images", label: "Record images", group: "Output", type: "boolean", required: false, example: "true", description: "Attach image evidence to inventory observations.", prerequisite: "Configured storage and an appropriate image retention policy." },
      { key: "output_format", label: "Output format", group: "Output", type: "enum", required: true, example: "CSV / JSON", description: "Illustrative report formats for downstream processing." },
    ],
    capabilities: {
      required: ["Camera feed", "Access to a defined observation path or area", "Object detection inference", "Data storage"],
      optional: ["Robot navigation", "Depth camera and localization for spatial observations", "GPU or NPU for the selected detector"],
    },
    compatibility: [{ platform: "Robot and platform integrations", status: "not-tested", notes: "No tested integration for this concept has been published. A robot or external integration must provide the observation path." }],
    runtime: "Planned as a Python application using the Ringfour SDK. Inference compute and storage depend on the detector and reporting configuration. A release and installation procedure have not been announced.",
    limitations: ["Detection accuracy depends on the model, lighting, occlusion, and camera placement.", "Spatial location requires calibrated sensors and a suitable localization integration.", "Repeated observations need app-defined association rules to avoid double-counting objects."],
    stages: [
      { title: "Inputs", description: "Camera frames, target classes, and a survey plan." },
      { title: "Application logic", description: "Detect objects, associate observations, and apply reporting rules." },
      { title: "Robot actions", description: "Visit observation points through the robot's configured motion integration." },
      { title: "Outputs", description: "Object list, timestamps, and optional locations and image evidence." },
    ],
    scenarios: [
      { title: "Lab equipment audit", description: "Survey lab-west for toolboxes and record image evidence in JSON." },
      { title: "Warehouse shelf survey", description: "Follow an aisle observation plan and export selected stock classes to CSV." },
      { title: "Tool tracking", description: "Revisit work areas and compare timestamped observations of configured tools." },
    ],
    extensions: ["Add object classes or replace the detector through the app's model adapter.", "Adapt survey access and localization to another robot profile.", "Connect inventory reports to a customer's storage or reporting system."],
  },
  {
    slug: "camera-bot",
    name: "Camera Bot",
    tagline: "Your robot, your camera crew.",
    summary: "Your own autonomous camera operator.",
    category: "Tracking / Video",
    status: "concept",
    features: ["Tracking target", "Framing", "Following distance", "Recording mode", "Optional voice commands"],
    overview: [
      "A proposed mobile camera operator that follows a designated subject and adjusts movement and framing within configured rules. You would set the subject, shot style, following distance, and recording behavior.",
      "Optional voice or language-model input could interpret an operator's direction. Deterministic tracking, validated commands, speed limits, and the robot's motion safeguards would govern execution. Following behavior has not been demonstrated as a released Ringfour application.",
    ],
    steps: ["Select a subject and establish a tracking lock.", "Adjust framing and follow within the commissioned motion limits.", "Record video and tracking events according to the selected mode."],
    configuration: [
      { key: "target", label: "Tracking target", group: "Task", type: "reference", required: true, example: "person / selected object", description: "Subject selector used by the tracking integration." },
      { key: "distance", label: "Following distance", group: "Motion", type: "number", required: true, example: "1.5 m", description: "Illustrative target separation, constrained by the robot and environment.", prerequisite: "A tracking and distance-estimation integration." },
      { key: "framing", label: "Framing mode", group: "Motion", type: "enum", required: false, example: "center / rule-of-thirds", description: "Preferred composition for the tracked subject.", prerequisite: "Available camera actuation or supported base positioning." },
      { key: "speed", label: "Maximum speed", group: "Motion", type: "number", required: true, example: "0.4 m/s", description: "Illustrative app speed cap, bounded by commissioned robot safety settings." },
      { key: "recording", label: "Recording mode", group: "Output", type: "enum", required: true, example: "manual / while tracking", description: "When the application should capture video.", prerequisite: "Video recording and storage integration." },
      { key: "voice", label: "Voice commands", group: "Optional AI", type: "boolean", required: false, example: "false", description: "Enable spoken operator requests.", prerequisite: "Microphone and speech-processing pipeline." },
      { key: "llm", label: "LLM direction", group: "Optional AI", type: "boolean", required: false, example: "false", description: "Interpret operator directions through a language model.", prerequisite: "Model access and explicit validation of permitted commands." },
    ],
    capabilities: {
      required: ["Camera feed", "Target tracking", "Mobile motion interface", "Appropriate collision avoidance and motion safeguards", "Video recording and storage"],
      optional: ["Pan/tilt camera", "Microphone and speech recognition", "Local or remote language model"],
    },
    compatibility: [{ platform: "Mobile camera platforms", status: "not-tested", notes: "No platform has been verified for this concept. Following control and collision avoidance require robot-specific integration and commissioning." }],
    runtime: "Planned as a Python application using the Ringfour SDK. Video processing, tracking compute, and storage requirements depend on the selected camera and model. Optional voice and LLM providers require their own integrations.",
    limitations: ["Occlusion, lighting, and motion blur can interrupt tracking.", "Following near people requires tested robot-specific safeguards and operating limits.", "Recording deployments must account for audio/video consent and retention."],
    stages: [
      { title: "Inputs", description: "Camera frames, a selected subject, and optional operator commands." },
      { title: "Application logic", description: "Track the subject and calculate framing within validated command rules." },
      { title: "Robot actions", description: "Adjust the base or camera within configured motion limits." },
      { title: "Outputs", description: "Video, tracking events, and an optional command log." },
    ],
    scenarios: [
      { title: "Solo creator filming", description: "Follow a selected person with centered framing and manual recording." },
      { title: "Educational demonstrations", description: "Track a demonstration subject with a short route and a low speed cap." },
      { title: "Telepresence content", description: "Frame an operator-selected subject and log approved voice directions." },
    ],
    extensions: ["Replace the subject tracker or add a supported camera interface.", "Integrate base following and pan/tilt behavior for a specific robot.", "Add recording destinations or a validated voice-command provider."],
  },
  {
    slug: "inspection",
    name: "Inspection",
    tagline: "Observe what matters.",
    summary: "Observe what matters. Report what changes.",
    category: "Inspection / Automation",
    status: "concept",
    features: ["Inspection targets", "Observation plan", "Evaluation criteria", "Alerts", "Reporting"],
    overview: [
      "A proposed application for repeatable observations at designated locations. You would choose targets, define how observations are evaluated, and decide which results become reports or requests for human review.",
      "The app would provide the observation and reporting workflow. The inspection domain, sensors, evaluation rules, and robot access would be configuration and integration decisions. Scheduling and operator review remain planned extensions until supported by a released integration.",
    ],
    steps: ["Visit the configured targets and capture observations.", "Evaluate each observation using the selected rule or model.", "Write a report and flag results that require review."],
    configuration: [
      { key: "targets", label: "Inspection targets", group: "Task", type: "list", required: true, example: "gauge-1, valve-3", description: "Named targets and the observations expected at each." },
      { key: "plan", label: "Observation plan", group: "Task", type: "reference", required: true, example: "plant-round-a", description: "Route or observation sequence to execute.", prerequisite: "Robot-specific access to the targets." },
      { key: "evaluation", label: "Evaluation method", group: "Perception", type: "reference", required: true, example: "threshold / vision model", description: "App-defined evaluator for the configured observations." },
      { key: "alert", label: "Alert condition", group: "Output", type: "reference", required: false, example: "out-of-range", description: "Named, explicitly validated rule for flagging an observation." },
      { key: "report", label: "Report destination", group: "Output", type: "reference", required: true, example: "local JSON", description: "Destination for observations and evaluation results.", prerequisite: "Additional destinations require output connectors." },
      { key: "schedule", label: "Schedule", group: "Optional operation", type: "string", required: false, example: "daily 09:00", description: "Illustrative repeat schedule.", prerequisite: "A scheduling integration. Studio scheduling is Coming Soon." },
      { key: "review", label: "Human review", group: "Optional operation", type: "boolean", required: false, example: "true", description: "Request a person’s decision for flagged observations.", prerequisite: "A working request/response integration. Studio review workflows are Coming Soon." },
    ],
    capabilities: {
      required: ["Sensors appropriate to the observation", "Repeatable access to configured targets", "Output storage and logging"],
      optional: ["Robot navigation", "Thermal or depth sensors", "LLM-assisted interpretation", "Human-review integration"],
    },
    compatibility: [{ platform: "Inspection platforms", status: "not-tested", notes: "No tested platform integration for this concept has been published. Target access and sensor/evaluator bindings require adaptation to each deployment." }],
    runtime: "Planned as a Python application using the Ringfour SDK. Sensors, evaluator compute, and report connectors determine the runtime requirements. Scheduling and human review require additional integrations.",
    limitations: ["Reliability depends on the sensors, model or rule, environment, and review policy.", "The proposed workflow has no certified industrial inspection status.", "Alerting, scheduling, and human review depend on integrations that support them."],
    stages: [
      { title: "Inputs", description: "Target observations, an access plan, and evaluation criteria." },
      { title: "Application logic", description: "Evaluate readings or images and flag configured conditions." },
      { title: "Robot actions / review", description: "Access observation points and request human review when an integration supports it." },
      { title: "Outputs", description: "Observations, anomalies, an audit trail, and reports." },
    ],
    scenarios: [
      { title: "Machinery visual checks", description: "Observe configured gauges and flag readings outside the selected range." },
      { title: "Facility rounds", description: "Visit a defined route and record visual changes for operator review." },
      { title: "Laboratory monitoring", description: "Capture repeatable observations and write local JSON reports." },
    ],
    extensions: ["Define new evaluation handlers and their configuration schema.", "Adapt sensor access and target navigation to a site's robot profile.", "Integrate report destinations, validated alerts, or a supported review interface."],
  },
];

export const appPageMetadata = Object.fromEntries(appCatalog.map((app) => [
  `/apps/${app.slug}`,
  { title: `${app.name} — Ringfour Apps`, description: `${app.tagline} ${app.summary} Explore the concept, configuration, and robot requirements.`, image: `/apps/og-${app.slug}.png` },
]));
