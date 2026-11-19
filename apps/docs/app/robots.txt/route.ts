export function GET() {
  return new Response(
    "User-agent: *\nAllow: /\nSitemap: https://docs.ringfour.eu/sitemap.xml\n",
    { headers: { "Content-Type": "text/plain" } },
  );
}
