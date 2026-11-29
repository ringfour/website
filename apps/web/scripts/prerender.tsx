import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import App from "../src/site";
import { pageMetadata } from "../src/page-metadata";

const routes = [...Object.keys(pageMetadata), "/404"];
const metadata = pageMetadata;
const dist = path.resolve("dist");
const template = await readFile(path.join(dist, "index.html"), "utf8");
for (const route of routes) {
  const markup = renderToString(
    <StaticRouter location={route}>
      <App />
    </StaticRouter>,
  );
  const page = metadata[route] ?? { title: "Application not found — Ringfour Apps", description: "Explore the Ringfour Apps catalog." };
  let pageHead = `${route === "/404" ? '<meta name="robots" content="noindex"/>' : ""}<title>${page.title}</title><meta name="description" content="${page.description}"/><link rel="canonical" href="https://ringfour.eu${route === "/" ? "" : route}"/><meta property="og:title" content="${page.title}"/><meta property="og:description" content="${page.description}"/><meta property="og:type" content="website"/><meta property="og:url" content="https://ringfour.eu${route}"/><meta property="og:image" content="https://ringfour.eu${page.image ?? "/og-image.svg"}"/><meta name="twitter:card" content="summary_large_image"/>`;
  if (route === "/404") {
    pageHead = `<title>${page.title}</title><meta name="robots" content="noindex"/><meta name="description" content="${page.description}"/>`;
  }
  const bodyMarkup = markup
    .replace(/<title>.*?<\/title>/g, "")
    .replace(/<meta name="description"[^>]*\/>/g, "")
    .replace(/<meta name="robots"[^>]*\/>/g, "")
    .replace(/<link rel="canonical"[^>]*\/>/g, "")
    .replace(/<meta property="og:[^"]+"[^>]*\/>/g, "");
  const html = template
    .replace(/<title>.*?<\/title>/, pageHead)
    .replace('<div id="root"></div>', `<div id="root">${bodyMarkup}</div>`);
  const target =
    route === "/404"
      ? path.join(dist, "404.html")
      : route === "/"
      ? path.join(dist, "index.html")
      : path.join(dist, route.slice(1), "index.html");
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html);
}
