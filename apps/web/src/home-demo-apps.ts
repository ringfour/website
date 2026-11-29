type DemoApp = {
  slug: string;
  name: string;
  icon: "camera" | "gauge" | "route";
  alt: string;
  summary: string;
  capabilities: readonly string[];
  method: string;
  githubUrl: string;
  hubUrl: string;
};

const cameraBot: DemoApp = {
  slug: "camera-bot",
  name: "Camera Bot",
  icon: "camera",
  alt: "A robot-mounted camera aimed at a small device on a workbench.",
  summary: "Film smooth, repeatable product shots at the workbench.",
  capabilities: ["RGB camera", "Arm kinematics", "Joint trajectories"],
  method: "Choose the subject and the shot. The App moves a robot-mounted camera around the subject, keeps it in frame, and records the clip.",
  githubUrl: "",
  hubUrl: "",
};

const inspection: DemoApp = {
  slug: "inspection",
  name: "Inspection",
  icon: "gauge",
  alt: "Close-up of a pipe-mounted analog pressure gauge with an orange needle.",
  summary: "Read an analog pressure gauge and keep a record of each check.",
  capabilities: ["RGB camera"],
  method: "Capture a photo of the dial. The App reads the needle against the scale and saves the reading with the image. If it can’t read the dial clearly, it flags the image for review.",
  githubUrl: "",
  hubUrl: "",
};

const patrol: DemoApp = {
  slug: "patrol",
  name: "Patrol",
  icon: "route",
  alt: "A small wheeled robot follows an orange route around a corner toward a closed door.",
  summary: "Send a robot around the same route and see which stops it reached.",
  capabilities: ["Waypoint navigation", "Map-frame pose"],
  method: "Choose the stops and their order. The App follows the saved route, logs each stop it reaches, and flags any it couldn’t reach.",
  githubUrl: "",
  hubUrl: "",
};

export const homeDemoApps = [cameraBot, inspection, patrol];
