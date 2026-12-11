import { buildRobotsTxt } from "@seo/robots";
import { referral } from "@content/referral";

export const dynamic = "force-static";

export async function GET() {
  const body = buildRobotsTxt({ sitemapUrl: `https://${referral.host}/sitemap.xml` });
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
