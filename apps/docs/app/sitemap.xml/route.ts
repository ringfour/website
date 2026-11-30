import { source } from "@/lib/source";
export const dynamic = "force-static";

export function GET() {
  const urls = source
    .getPages()
    .map((page) => `<url><loc>https://ringfour.eu${page.url}</loc></url>`)
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
