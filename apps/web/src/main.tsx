import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./site";
import "./style.css";

const root = document.getElementById("root")!;
const application = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
if (root.hasChildNodes()) {
  hydrateRoot(root, application);
} else {
  createRoot(root).render(application);
}

import "./hero-exploration.css";

import "./ring-exploration.css";

import "./product-pages.css";
import "./studio-timeline-demo.css";

import "./robot-gallery.css";

import "./apps.css";

import "./studio-alignment.css";
