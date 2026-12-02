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
export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  if (!slug.length) {
    return (
      <DocsPage>
        <DocsTitle>Ringfour documentation</DocsTitle>
        <DocsDescription>Build Apps, connect robots, and run Apps in Studio.</DocsDescription>
        <DocsBody>
          <ul>
            <li><a href="/docs/cli/">CLI</a> — sign in, build an App, and publish a release.</li>
            <li><a href="/docs/sdk/">Python SDK</a> — connect to an Agent and use robot capabilities.</li>
            <li><a href="/docs/agent/">Profiles</a> — map ROS 2 interfaces and validate the profile.</li>
            {source.getPage(["meta"]) && (
              <li><a href="/docs/meta/">Using Ringfour</a> — read the Concepts, Robots, and Studio guides.</li>
            )}
          </ul>
        </DocsBody>
      </DocsPage>
    );
  }
  const page = source.getPage(slug);
  if (!page) notFound();
  const MDX = page.data.body;
  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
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
      title: "Ringfour documentation",
      description: "Build Apps, connect robots, and run Apps in Studio.",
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
