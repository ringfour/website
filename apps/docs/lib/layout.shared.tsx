import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <img className="rf-doc-mark" src="/docs-logo.svg" alt="" width="28" height="28" />
          <span>Ringfour Docs</span>
        </>
      ),
      url: "/docs",
    },
    links: [
      { text: "SDK", url: "https://ringfour.eu/sdk" },
      { text: "Studio", url: "https://ringfour.eu/studio" },
      { text: "Robots", url: "https://ringfour.eu/robots" },
      { text: "GitHub", url: "https://github.com/ringfour", external: true },
    ],
  };
}
