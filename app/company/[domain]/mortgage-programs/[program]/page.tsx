import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircleIcon, ExclamationTriangleIcon } from "@heroicons/react/20/solid";
import { domainKeys, getCompanyTenant, companyContent } from "@content/company";
import { getProgramPage, programSlugs, PROGRAM_DISCLAIMER } from "@content/programs";
import { buildPageMetadata } from "@seo/pageMetadata";
import { JsonLd } from "@seo/JsonLd";
import { breadcrumbSchema, faqPageSchema, programServiceSchema, webPageSchema } from "@seo/schema";
import { Breadcrumbs, ProgramCta, StickyProgramCta } from "@ui/company/ProgramCta";

export const dynamic = "error";
export const dynamicParams = false;

export function generateStaticParams() {
  return domainKeys.flatMap((domain) => programSlugs.map((program) => ({ domain, program })));
}

type Params = Promise<{ domain: string; program: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { domain, program } = await params;
  const tenant = getCompanyTenant(domain);
  const page = getProgramPage(program);
  if (!tenant || !page) return {};
  return buildPageMetadata({
    url: `https://${tenant.host}/mortgage-programs/${page.slug}/`,
    title: page.title,
    description: page.description,
    ogImage: `https://${tenant.host}${companyContent.ogImages.home}`,
  });
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <CheckCircleIcon aria-hidden="true" className="mt-1 size-5 flex-none text-[#2ca4f2]" />
      <span>{children}</span>
    </li>
  );
}

export default async function ProgramDetailPage({ params }: { params: Params }) {
  const { domain, program } = await params;
  const tenant = getCompanyTenant(domain);
  const page = getProgramPage(program);
  if (!tenant || !page) notFound();

  const site = `https://${tenant.host}`;
  const url = `${site}/mortgage-programs/${page.slug}/`;
  const related = page.related
    .map((slug) => getProgramPage(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    // The site's base reset leaves line-height tight; give body copy room to breathe.
    <div className="[&_li]:leading-relaxed [&_p]:leading-relaxed">
      <JsonLd
        data={webPageSchema({
          name: page.title,
          description: page.description,
          url,
          image: `${site}${companyContent.ogImages.home}`,
        })}
      />
      <JsonLd
        data={programServiceSchema({
          name: page.h1,
          description: page.description,
          url,
          serviceType: page.label,
        })}
      />
      <JsonLd data={faqPageSchema(page.faq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${site}/` },
          { name: "Mortgage Programs", url: `${site}/mortgage-programs/` },
          { name: page.label, url },
        ])}
      />

      {/* Hero */}
      <section className="bg-gray-50 px-6 py-16 md:py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Mortgage Programs", href: "/mortgage-programs/" },
              { name: page.label },
            ]}
          />
          <h1 className="mt-4 text-4xl font-bold text-[#004e82] md:text-5xl">{page.h1}</h1>
          {page.lede.map((p, i) => (
            <p key={i} className="mt-6 max-w-3xl text-lg text-gray-700">
              {p}
            </p>
          ))}
          {page.troyBullets.length > 0 && (
            <ul role="list" className="mt-6 grid max-w-4xl gap-3 text-lg text-gray-800 md:grid-cols-2">
              {page.troyBullets.map((b) => (
                <Bullet key={b}>{b}</Bullet>
              ))}
            </ul>
          )}
          {page.troyNote && <p className="mt-6 max-w-3xl text-gray-600">{page.troyNote}</p>}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={companyContent.applicationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-[#f5bb54] px-5 py-3 text-lg font-semibold text-white shadow-sm hover:bg-[#f5bb54]/85"
            >
              Get Prequalified
            </a>
            <a
              href="/contact/"
              className="inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-lg font-semibold text-[#004e82] ring-1 ring-[#004e82] hover:bg-gray-100"
            >
              Contact Us
            </a>
            {page.secondaryCta && (
              <a
                href={page.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center px-2 py-3 text-lg font-semibold text-[#004e82] hover:underline"
              >
                {page.secondaryCta.label} <span aria-hidden="true" className="ml-1">→</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Who it's for + how it works */}
      <section className="bg-white px-6 py-16 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Who it’s for</h2>
            <ul role="list" className="mt-4 space-y-3 text-gray-700">
              {page.whoItsFor.map((w) => (
                <Bullet key={w}>{w}</Bullet>
              ))}
            </ul>
          </div>
          <div className="space-y-10">
            {page.howItWorks.map((s) => (
              <div key={s.heading}>
                <h2 className="text-2xl font-semibold text-gray-900">{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-3 text-lg text-gray-700">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>

        {page.caution && (
          <div className="mx-auto mt-12 flex max-w-5xl gap-3 rounded-xl bg-amber-50 p-5 text-amber-900 ring-1 ring-amber-200">
            <ExclamationTriangleIcon aria-hidden="true" className="mt-0.5 size-5 flex-none" />
            <p>{page.caution}</p>
          </div>
        )}
      </section>

      {/* Documents */}
      <section className="bg-gray-50 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-semibold text-gray-900">What you’ll typically need</h2>
          <ul role="list" className="mt-4 grid gap-3 text-gray-700 md:grid-cols-2">
            {page.documents.map((d) => (
              <Bullet key={d}>{d}</Bullet>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gray-500">
            Your loan officer will give you an exact list for your loan.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold text-gray-900">Frequently asked questions</h2>
          <div className="mt-6 divide-y divide-gray-900/10">
            {page.faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-gray-900">{f.q}</h3>
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none text-[#2ca4f2] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-gray-700">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ProgramCta />

      {/* Related programs */}
      <section className="bg-white px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-semibold text-gray-900">Explore other mortgage programs</h2>
          <ul role="list" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug}>
                <a
                  href={`/mortgage-programs/${r.slug}/`}
                  className="block h-full rounded-xl bg-gray-50 p-5 font-semibold text-[#004e82] ring-1 ring-gray-900/5 hover:bg-gray-100"
                >
                  {r.label} <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="/mortgage-programs/"
                className="block h-full rounded-xl bg-[#004e82] p-5 font-semibold text-white hover:bg-[#2ca4f2]"
              >
                All mortgage programs <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>
          <p className="mt-10 text-sm text-gray-500">{PROGRAM_DISCLAIMER}</p>
        </div>
      </section>

      <StickyProgramCta />
    </div>
  );
}
