import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCompanyTenant, companyContent } from "@content/company";
import { faqContent } from "@content/companyPages";
import { buildPageMetadata } from "@seo/pageMetadata";
import { JsonLd } from "@seo/JsonLd";
import { faqPageSchema, webPageSchema } from "@seo/schema";
import { MainCTA } from "@ui/company/MainCTA";

export const dynamic = "error";

type Params = Promise<{ domain: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { domain } = await params;
  const tenant = getCompanyTenant(domain);
  if (!tenant) return {};
  return buildPageMetadata({
    url: `https://${tenant.host}/faq/`,
    title: faqContent.title,
    description: faqContent.description,
    ogImage: `https://${tenant.host}${companyContent.ogImages.home}`,
  });
}

export default async function FaqPage({ params }: { params: Params }) {
  const { domain } = await params;
  const tenant = getCompanyTenant(domain);
  if (!tenant) notFound();

  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: faqContent.title,
          description: faqContent.description,
          url: `https://${tenant.host}/faq/`,
        })}
      />
      <JsonLd data={faqPageSchema(faqContent.items)} />
      <section className="bg-white px-6 py-16 md:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-[#004e82]">Frequently asked questions</h1>
          <p className="mt-4 text-lg text-gray-700">
            Straight answers to the questions home buyers ask us most. Don&apos;t see yours? Give us a call.
          </p>
          <div className="mt-10 divide-y divide-gray-900/10">
            {faqContent.items.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-gray-900">
                  <h2 className="text-lg font-semibold">{item.q}</h2>
                  <span aria-hidden="true" className="text-[#2ca4f2] transition-transform group-open:rotate-45 text-2xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-gray-700">{item.a}</p>
                {item.link && (
                  <p className="mt-2">
                    <a
                      href={item.link.href}
                      className="font-semibold text-[#004e82] hover:underline"
                      {...(item.link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    >
                      {item.link.label} →
                    </a>
                  </p>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>
      <MainCTA phone={tenant.phone} />
    </>
  );
}
