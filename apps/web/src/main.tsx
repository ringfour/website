import React from "react";
import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./site";
import "./style.css";

hydrateRoot(
  document.getElementById("root")!,
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);

import "./hero-exploration.css";

import "./ring-exploration.css";

import "./product-pages.css";

import "./robot-gallery.css";
