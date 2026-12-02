import type { ReactNode } from "react";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { docsNavigation } from "@/lib/docs-navigation";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={docsNavigation(source.pageTree)}
      {...baseOptions()}
      sidebar={{
        footer: (
          <nav className="rf-doc-site-links" aria-label="Ringfour website">
            <a href="/">Ringfour website</a>
            <a href="https://github.com/ringfour">GitHub</a>
          </nav>
        ),
      }}
    >
      {children}
    </DocsLayout>
  );
}
