import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="rf-doc-brand">
          <span className="rf-doc-mark" aria-hidden="true" />
          <span>Ringfour Docs</span>
        </span>
      ),
      url: "/docs",
    },
    links: [
      {
        type: "custom",
        children: (
          <nav className="rf-doc-site-links" aria-label="Ringfour website">
            <a href="/sdk">SDK</a>
            <a href="/studio">Studio</a>
            <a href="/robots">Robots</a>
            <a href="https://github.com/ringfour">GitHub</a>
          </nav>
        ),
      },
    ],
  };
}
