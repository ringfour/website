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
  };
}
