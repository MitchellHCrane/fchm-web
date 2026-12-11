import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCompanyTenant, companyContent } from "@content/company";
import { aboutContent, LICENSED_STATES } from "@content/companyPages";
import { officers } from "@content/officers";
import { shared, telHref } from "@config/site";
import { buildPageMetadata } from "@seo/pageMetadata";
import { JsonLd } from "@seo/JsonLd";
import { webPageSchema } from "@seo/schema";
import { MainCTA } from "@ui/company/MainCTA";

export const dynamic = "error";

type Params = Promise<{ domain: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { domain } = await params;
  const tenant = getCompanyTenant(domain);
  if (!tenant) return {};
  return buildPageMetadata({
    url: `https://${tenant.host}/about/`,
    title: aboutContent.title,
    description: aboutContent.description,
    ogImage: `https://${tenant.host}${companyContent.ogImages.home}`,
  });
}

export default async function AboutPage({ params }: { params: Params }) {
  const { domain } = await params;
  const tenant = getCompanyTenant(domain);
  if (!tenant) notFound();
  const { founder } = aboutContent;
  const team = officers
    .filter((o) => o.status === "live" && !o.redirectTo)
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <JsonLd
        data={webPageSchema({
          type: "AboutPage",
          name: aboutContent.title,
          description: aboutContent.description,
          url: `https://${tenant.host}/about/`,
          image: `https://${tenant.host}${companyContent.ogImages.home}`,
        })}
      />
      <section className="bg-white px-6 py-16 md:py-24 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl md:text-5xl font-bold text-[#004e82]">About First Class Home Mortgage</h1>
          <div className="mt-6 space-y-4 text-lg text-gray-700">
            {aboutContent.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <ul role="list" className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {aboutContent.highlights.map((h) => (
              <li key={h.label} className="rounded-2xl bg-gray-50 p-6 text-center ring-1 ring-gray-900/5">
                <span className="block text-3xl font-bold text-[#004e82]">{h.value}</span>
                <span className="mt-1 block text-sm text-gray-600">{h.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-16 rounded-2xl bg-gray-50 p-8 shadow-sm ring-1 ring-gray-900/5 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#2ca4f2]">Meet our founder</p>
            <div className="mt-4 flex flex-col gap-8 md:flex-row md:items-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={founder.headshot}
                alt={`${founder.name}, ${founder.title} of First Class Home Mortgage`}
                width={200}
                height={204}
                className="w-40 md:w-48 shrink-0 rounded-2xl shadow-md"
              />
              <div>
                <h2 className="text-3xl font-semibold text-gray-900">{founder.name}</h2>
                <p className="mt-1 text-lg text-gray-600">
                  {founder.title} · NMLS #{founder.nmls}
                </p>
                <div className="mt-4 space-y-4 text-lg text-gray-700">
                  {founder.bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block rounded-md bg-[#004e82] px-4 py-2 font-semibold text-white hover:bg-[#2ca4f2]"
                >
                  Connect with Troy on LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-gray-900">Where we&apos;re licensed</h2>
            <ul role="list" className="mt-4 flex flex-wrap gap-2">
              {LICENSED_STATES.map((s) => (
                <li key={s} className="rounded-full bg-[#004e82]/10 px-4 py-1.5 font-semibold text-[#004e82]">
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-gray-600">
              Company NMLS #{shared.company.corporateNmls} ·{" "}
              <a href={shared.company.nmlsConsumerAccessUrl} target="_blank" rel="noreferrer" className="text-[#004e82] underline">
                Verify on NMLS Consumer Access
              </a>
            </p>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-gray-900">Our offices</h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              {shared.company.offices.map((o) => (
                <address key={o.id} className="not-italic rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-900/5 text-gray-700">
                  <span className="block text-lg font-semibold text-gray-900">{o.label}</span>
                  <a href={o.address.mapsUrl} target="_blank" rel="noreferrer" className="mt-2 block hover:underline">
                    {o.address.line1}
                    <br />
                    {o.address.line2}
                  </a>
                  <span className="mt-2 block">
                    {o.phoneLabel}:{" "}
                    <a href={telHref(o.phone)} className="font-semibold text-[#004e82] hover:underline">
                      {o.phone}
                    </a>
                  </span>
                </address>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-gray-900">Our loan officers</h2>
            <ul role="list" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((o) => (
                <li key={o.slug} className="rounded-xl bg-gray-50 p-4 ring-1 ring-gray-900/5">
                  <a href={shared.officerBaseUrl(o.slug)} className="font-semibold text-[#004e82] hover:underline">
                    {o.name}
                  </a>
                  <p className="text-sm text-gray-600">
                    {o.credentialTitle} · NMLS #{o.nmls}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <MainCTA phone={tenant.phone} />
    </>
  );
}
