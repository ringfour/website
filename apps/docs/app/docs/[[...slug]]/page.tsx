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
  const page = source.getPage(slug.length ? slug : ["getting-started", "introduction"]);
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
  const page = source.getPage(slug.length ? slug : ["getting-started", "introduction"]);
  if (!page) return {};
  return {
    title: page.data.title,
    description: page.data.description,
    alternates: {
      canonical: `https://ringfour.eu${page.url}`,
    },
  };
}
