import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircleIcon } from "@heroicons/react/20/solid";
import { getCompanyTenant, companyContent } from "@content/company";
import { overview, PROGRAM_DISCLAIMER, getProgramPage } from "@content/programs";
import { buildPageMetadata } from "@seo/pageMetadata";
import { JsonLd } from "@seo/JsonLd";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@seo/schema";
import { Breadcrumbs, ProgramCta, StickyProgramCta } from "@ui/company/ProgramCta";

export const dynamic = "error";

type Params = Promise<{ domain: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { domain } = await params;
  const tenant = getCompanyTenant(domain);
  if (!tenant) return {};
  return buildPageMetadata({
    url: `https://${tenant.host}/mortgage-programs/`,
    title: overview.title,
    description: overview.description,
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

export default async function MortgageProgramsPage({ params }: { params: Params }) {
  const { domain } = await params;
  const tenant = getCompanyTenant(domain);
  if (!tenant) notFound();
  const site = `https://${tenant.host}`;
  const url = `${site}/mortgage-programs/`;

  const linked = overview.categories
    .map((c) => (c.page ? getProgramPage(c.page) : undefined))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const jumbo = getProgramPage("jumbo-loans");
  const listItems = [...linked, ...(jumbo ? [jumbo] : [])].map((p) => ({
    name: p.label,
    url: `${url}${p.slug}/`,
  }));

  return (
    // The site's base reset leaves line-height tight; give body copy room to breathe.
    <div className="[&_li]:leading-relaxed [&_p]:leading-relaxed">
      <JsonLd
        data={webPageSchema({
          type: "CollectionPage",
          name: overview.title,
          description: overview.description,
          url,
          image: `${site}${companyContent.ogImages.home}`,
        })}
      />
      <JsonLd data={itemListSchema(listItems)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${site}/` },
          { name: "Mortgage Programs", url },
        ])}
      />

      <section className="bg-gray-50 px-6 py-16 md:py-24 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Mortgage Programs" }]} />
          <h1 className="mt-4 text-4xl font-bold text-[#004e82] md:text-5xl">{overview.h1}</h1>
          <p className="mt-3 text-xl font-semibold text-[#2ca4f2]">{overview.subhead}</p>
          <p className="mt-6 max-w-3xl text-lg text-gray-700">{overview.intro}</p>

          {/* jump links — handy on phones */}
          <nav aria-label="Program categories" className="mt-8 flex flex-wrap gap-2">
            {overview.categories.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#004e82] ring-1 ring-[#004e82]/20 hover:bg-[#004e82] hover:text-white"
              >
                {c.heading}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="bg-white px-6 py-12 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {overview.categories.map((c) => {
            const page = c.page ? getProgramPage(c.page) : undefined;
            return (
              <article
                key={c.id}
                id={c.id}
                className="scroll-mt-28 flex flex-col rounded-2xl bg-white p-8 shadow-[0_8px_16px_rgba(145,149,157,0.3)] ring-1 ring-gray-900/5"
              >
                <h2 className="text-2xl font-semibold text-gray-900">{c.heading}</h2>
                {c.intro && <p className="mt-3 text-gray-700">{c.intro}</p>}
                {c.bullets.length > 0 && (
                  <ul role="list" className="mt-4 space-y-2 text-gray-700">
                    {c.bullets.map((b) => {
                      const slug = c.bulletLinks?.[b];
                      return (
                        <Bullet key={b}>
                          {slug ? (
                            <a href={`/mortgage-programs/${slug}/`} className="text-[#004e82] underline">
                              {b}
                            </a>
                          ) : (
                            b
                          )}
                        </Bullet>
                      );
                    })}
                  </ul>
                )}
                {c.outro && <p className="mt-4 text-sm text-gray-600">{c.outro}</p>}
                {page && (
                  <div className="mt-auto pt-6">
                    <a
                      href={`/mortgage-programs/${page.slug}/`}
                      className="inline-flex items-center font-semibold text-[#004e82] hover:underline"
                    >
                      Learn more about {page.label} <span aria-hidden="true" className="ml-1">→</span>
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-gray-50 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-semibold text-gray-900">{overview.whyChoose.heading}</h2>
          <ul role="list" className="mt-6 grid gap-3 text-lg text-gray-700 md:grid-cols-2">
            {overview.whyChoose.bullets.map((b) => (
              <Bullet key={b}>{b}</Bullet>
            ))}
          </ul>
          <p className="mt-6 text-lg font-semibold text-[#004e82]">{overview.whyChoose.closing}</p>
        </div>
      </section>

      <ProgramCta text={`${overview.cta} ${overview.tagline}`} />

      <section className="bg-white px-6 py-8 lg:px-8">
        <p className="mx-auto max-w-5xl text-sm text-gray-500">{PROGRAM_DISCLAIMER}</p>
      </section>

      <StickyProgramCta />
    </div>
  );
}
