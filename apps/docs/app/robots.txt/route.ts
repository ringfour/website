export const dynamic = "force-static";

export function GET() {
  return new Response(
    "User-agent: *\nAllow: /\nSitemap: https://ringfour.eu/sitemap.xml\n",
    { headers: { "Content-Type": "text/plain" } },
  );
}
