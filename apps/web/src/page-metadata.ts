import { robotPageMetadata } from "./robot-catalog";

export const pageMetadata: Record<string, { title: string; description: string; image?: string }> = {
  ...robotPageMetadata,
  "/": {
    title: "Ringfour — Build Apps for Robots",
    description:
      "Build robot apps in Python with the open-source Ringfour SDK. Share Apps, run them on compatible robots, and see what happened in Ringfour Studio.",
  },
  "/sdk": {
    title: "from ringfour import Robot",
    description:
      "Develop robot applications in Python with the open-source Ringfour SDK and Agent.",
  },
  "/studio": {
    title: "Ringfour Studio — Deploy and Manage Robot Applications",
    description:
      "Manage application deployments, involve operators, and maintain an operational history with Ringfour Studio.",
  },
};
