import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCompanyTenant, companyContent } from "@content/company";
import { companyLicenseLines, shared, telHref } from "@config/site";
import { buildPageMetadata } from "@seo/pageMetadata";
import { JsonLd } from "@seo/JsonLd";
import { webPageSchema } from "@seo/schema";
import { MainCTA } from "@ui/company/MainCTA";

export const dynamic = "error";

type Params = Promise<{ domain: string }>;

const TITLE = "Contact First Class Home Mortgage | South Jordan, Utah Offices";
const DESCRIPTION =
  "Call, email or visit First Class Home Mortgage (NMLS #1843). Corporate headquarters at 10808 River Front Parkway, Suite 3035 and loan origination office at 10416 S. 1055 W., Suite 102, South Jordan, UT 84095.";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { domain } = await params;
  const tenant = getCompanyTenant(domain);
  if (!tenant) return {};
  return buildPageMetadata({
    url: `https://${tenant.host}/contact/`,
    title: TITLE,
    description: DESCRIPTION,
    ogImage: `https://${tenant.host}${companyContent.ogImages.home}`,
  });
}

export default async function ContactPage({ params }: { params: Params }) {
  const { domain } = await params;
  const tenant = getCompanyTenant(domain);
  if (!tenant) notFound();
  const { offices, emails, fax } = shared.company;

  return (
    <>
      <JsonLd
        data={webPageSchema({
          type: "ContactPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `https://${tenant.host}/contact/`,
          image: `https://${tenant.host}${companyContent.ogImages.home}`,
        })}
      />
      <section className="bg-white px-6 py-16 md:py-24 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl md:text-5xl font-bold text-[#004e82]">Contact First Class Home Mortgage</h1>
          <p className="mt-4 text-lg text-gray-700">
            Two offices in South Jordan, Utah. Call, email or stop by — we&apos;re happy to help with your home
            purchase or refinance.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {offices.map((office) => (
              <address key={office.id} className="not-italic rounded-2xl bg-gray-50 p-8 shadow-sm ring-1 ring-gray-900/5">
                <p className="text-sm font-semibold uppercase tracking-wide text-[#2ca4f2]">
                  {shared.company.legalEntityName}
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-gray-900">{office.label}</h2>
                <p className="mt-4 text-gray-700">
                  <a href={office.address.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-[#004e82] underline-offset-4 hover:underline">
                    {office.address.line1}
                    <br />
                    {office.address.line2}
                  </a>
                </p>
                <p className="mt-4 text-gray-700">
                  {office.phoneLabel}:{" "}
                  <a href={telHref(office.phone)} className="font-semibold text-[#004e82] hover:underline">
                    {office.phone}
                  </a>
                </p>
                <p className="mt-1 text-gray-700">
                  {office.nmlsLabel} #{office.nmls}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={telHref(office.phone)}
                    className="rounded-md bg-[#004e82] px-4 py-2 font-semibold text-white hover:bg-[#2ca4f2]"
                  >
                    Call {office.phone}
                  </a>
                  <a
                    href={office.address.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md bg-white px-4 py-2 font-semibold text-[#004e82] ring-1 ring-[#004e82] hover:bg-gray-100"
                  >
                    Get directions
                  </a>
                </div>
              </address>
            ))}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Email &amp; fax</h2>
              <ul role="list" className="mt-4 space-y-2 text-gray-700">
                {emails.map((email) => (
                  <li key={email}>
                    Email:{" "}
                    <a href={`mailto:${email}`} className="font-semibold text-[#004e82] hover:underline break-all">
                      {email}
                    </a>
                  </li>
                ))}
                <li>Fax: {fax}</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Licensing</h2>
              <ul role="list" className="mt-4 space-y-1 text-sm text-gray-700">
                {companyLicenseLines().map((line) => (
                  <li key={line}>{line}</li>
                ))}
                <li>
                  <a href={shared.company.nmlsConsumerAccessUrl} target="_blank" rel="noreferrer" className="text-[#004e82] underline">
                    Verify on NMLS Consumer Access
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <MainCTA phone={tenant.phone} />
    </>
  );
}
