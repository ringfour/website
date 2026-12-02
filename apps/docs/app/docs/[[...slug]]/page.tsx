import { createRelativeLink } from "fumadocs-ui/mdx";
import { notFound } from "next/navigation";
import {
  DocsBody,
  DocsPage,
  DocsTitle,
  DocsDescription,
} from "fumadocs-ui/page";
import { source } from "@/lib/source";
import { getMDXComponents } from "@/mdx-components";
const intro = "Build an App, run it on a robot, and see what happened in Studio.";
const sections = [
  ["Concepts", ["meta", "concepts"], "Understand how Apps, releases, installations, and runs fit together."],
  ["CLI", ["cli"], "Sign in, build an App, and publish a release."],
  ["Robots", ["meta", "robots"], "Check which robot configurations and capabilities have been tested."],
  ["Profiles", ["agent"], "Map ROS 2 interfaces and validate a robot profile."],
  ["Studio", ["meta", "studio"], "Find a run and open the files it produced."],
] as const;

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  if (!slug.length) {
    const hello = source.getPage(["meta", "hello"]);
    return (
      <DocsPage full breadcrumb={{ enabled: false }} footer={{ enabled: false }} className="rf-doc-home">
        <DocsTitle>Ringfour Docs</DocsTitle>
        <DocsDescription>{intro}</DocsDescription>
        <div className="rf-doc-paths">
          <section aria-labelledby="first-app">
            <h2 id="first-app">{hello ? <a href={hello.url}>Run your first App</a> : "Run your first App"}</h2>
            <p>Start an XLeRobot in simulation, write a small Python App, and see its result in Studio.</p>
            {!hello && <p className="rf-doc-path-status">The walkthrough is awaiting an end-to-end simulator check.</p>}
          </section>
          <section aria-labelledby="python-sdk">
            <h2 id="python-sdk"><a href="/docs/sdk/">Explore the Python SDK</a></h2>
            <p>Read a camera, move an arm, send a navigation goal, or use NumPy and SciPy to explore a map.</p>
            {source.getPage(["sdk", "frontier-exploration"]) && (
              <a className="rf-doc-example" href="/docs/sdk/frontier-exploration/">Try the frontier example</a>
            )}
          </section>
        </div>
        <ul className="rf-doc-sections" aria-label="More documentation">
          {sections.map(([title, slug, description]) => {
            const section = source.getPage([...slug]);
            return section && (
              <li key={title}>
                <a href={section.url}>{title}</a>
                <span>{description}</span>
              </li>
            );
          })}
        </ul>
      </DocsPage>
    );
  }
  const page = source.getPage(slug);
  if (!page) notFound();
  const MDX = page.data.body;
  const titleAnchor = slug.join("/") === "cli/install-and-run" ? "install-and-run-an-app" : undefined;
  const toc = page.data.toc.filter(item => item.depth > 1);
  const showToc = toc.length > 1;
  const components = getMDXComponents({ a: createRelativeLink(source, page) });
  return (
    <DocsPage
      className="rf-doc-article"
      toc={toc}
      full={page.data.full}
      tableOfContent={{ enabled: showToc && !page.data.full }}
      tableOfContentPopover={{ enabled: showToc }}
    >
      <DocsTitle id={titleAnchor}>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody className="rf-doc-body">
        <MDX components={{
          ...components,
          h1: ({ children, id, ...props }) => children === page.data.title
            ? <span id={id} />
            : <h2 id={id} {...props}>{children}</h2>,
        }} />
      </DocsBody>
    </DocsPage>
  );
}
export function generateStaticParams() {
  return [{ slug: [] }, ...source.generateParams()];
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  if (!slug.length) {
    return {
      title: { absolute: "Ringfour Docs" },
      description: intro,
      alternates: { canonical: "https://ringfour.eu/docs/" },
    };
  }
  const page = source.getPage(slug);
  if (!page) return {};
  return {
    title: page.data.title,
    description: page.data.description,
    alternates: {
      canonical: `https://ringfour.eu${page.url}`,
    },
  };
}
