import { domainKeys, getCompanyTenant } from "@content/company";
import { companyLicenseLines, LICENSED_STATES, shared } from "@config/site";
import { overview, programPages } from "@content/programs";

/**
 * /llms.txt — a plain-text summary for AI assistants (llmstxt.org). Built from
 * the same shared contact data as the footers + Schema.org, so it can't drift.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return domainKeys.map((domain) => ({ domain }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ domain: string }> }) {
  const { domain } = await params;
  const host = getCompanyTenant(domain)?.host ?? "1stclasshomemortgage.com";
  const site = `https://${host}`;
  const c = shared.company;

  const offices = c.offices
    .map(
      (o) =>
        `- ${o.label}: ${o.address.line1}, ${o.address.line2} — ${o.phoneLabel} ${o.phone} — ${o.nmlsLabel} #${o.nmls}`,
    )
    .join("\n");

  const body = `# ${c.legalName}

> ${c.legalEntityName} is a Utah mortgage company headquartered in South Jordan, Utah (Company NMLS #${c.corporateNmls}). ${c.principal.name} (NMLS #${c.principal.nmls}) is ${c.principal.title}. Founded in February 2006 by Troy Warner, a mortgage professional since 1992 who has helped more than 10,000 families become homeowners. Licensed in ${LICENSED_STATES.join(", ")}. We help borrowers buy or refinance a home, including with down payment assistance programs.

## Offices
${offices}

## Contact
${c.emails.map((e) => `- Email: ${e}`).join("\n")}
- Fax: ${c.fax}

## Licensing
${companyLicenseLines()
  .map((l) => `- ${l}`)
  .join("\n")}
- Verify: ${c.nmlsConsumerAccessUrl}

## Mortgage programs
${overview.categories
  .map((c) => `- ${c.heading}${c.bullets.length ? `: ${c.bullets.join("; ")}` : ""}`)
  .join("\n")}

Program pages:
- [All mortgage programs](${site}/mortgage-programs/)
${programPages.map((p) => `- [${p.label}](${site}/mortgage-programs/${p.slug}/)`).join("\n")}

## Pages
- [About us](${site}/about/)
- [Mortgage FAQ](${site}/faq/)
- [Troy Warner on LinkedIn](https://www.linkedin.com/in/troy-warner-740705228/)
- [Contact & office locations](${site}/contact/)
- [Testimonials](${site}/testimonials/)
- [Mortgage calculator](${site}/mortgage-calculator/)
- [Down payment assistance](${shared.links.dpa})
- [Careers](${site}/careers/)
- [Loan officer referral program](${shared.links.referral})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
