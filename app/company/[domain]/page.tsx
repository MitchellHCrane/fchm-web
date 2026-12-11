import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCompanyTenant, companyContent } from "@content/company";
import { buildPageMetadata } from "@seo/pageMetadata";
import { JsonLd } from "@seo/JsonLd";
import { webPageSchema } from "@seo/schema";
import { HeroOne } from "@ui/company/HeroOne";
import { GetStarted } from "@ui/company/GetStarted";
import { Reviews } from "@ui/company/Reviews";
import { MainCTA } from "@ui/company/MainCTA";

export const dynamic = "error";

type Params = Promise<{ domain: string }>;

const HOME_TITLE = "First Class Home Mortgage | Home Loans in South Jordan, Utah";
const HOME_DESCRIPTION =
  "First Class Home Mortgage (NMLS #1843) takes the hassle out of buying or refinancing a home. Two South Jordan, Utah offices — call 385-999-1871 or 801-597-8832.";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { domain } = await params;
  const tenant = getCompanyTenant(domain);
  if (!tenant) return {};
  const url = `https://${tenant.host}/`;
  return buildPageMetadata({
    url,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    ogImage: `https://${tenant.host}${companyContent.ogImages.home}`,
  });
}

export default async function CompanyHome({ params }: { params: Params }) {
  const { domain } = await params;
  const tenant = getCompanyTenant(domain);
  if (!tenant) notFound();
  const url = `https://${tenant.host}/`;

  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: HOME_TITLE,
          description: HOME_DESCRIPTION,
          url,
          image: `https://${tenant.host}${companyContent.ogImages.home}`,
        })}
      />
      <HeroOne phone={tenant.phone} />
      <GetStarted />
      <Reviews />
      <MainCTA phone={tenant.phone} />
    </>
  );
}
