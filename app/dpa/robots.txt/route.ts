import { buildRobotsTxt } from "@seo/robots";
import { dpa } from "@content/dpa";

export const dynamic = "force-static";

export async function GET() {
  const body = buildRobotsTxt({ sitemapUrl: `https://${dpa.host}/sitemap.xml` });
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
