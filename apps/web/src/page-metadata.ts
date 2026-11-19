import { robotPageMetadata } from "./robot-catalog";

export const pageMetadata: Record<string, { title: string; description: string }> = {
  ...robotPageMetadata,
  "/": {
    title: "Ringfour — Build Apps for Robots",
    description:
      "Build robot applications with Python, connect your robotics stack, and run applications with Ringfour.",
  },
  "/sdk": {
    title: "Ringfour SDK — Build Robot Apps in Python",
    description:
      "Develop robot applications in Python with the open-source Ringfour SDK and Agent.",
  },
  "/studio": {
    title: "Ringfour Studio — Deploy and Manage Robot Applications",
    description:
      "Manage application deployments, involve operators, and maintain an operational history with Ringfour Studio.",
  },
};
