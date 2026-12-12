import type { CompanyOffice, Officer } from "@content/schema";
import { shared, applicationHref, e164Display, LICENSED_STATES } from "@config/site";

/**
 * Structured data. Generalized from troyReferralSite/public/index.html, which
 * is the reference implementation (LocalBusiness/FinancialService + FAQPage +
 * JobPosting). Edit here once -> every site gets it.
 */

export function realEstateAgentSchema(officer: Officer): Record<string, unknown> {
  const url = shared.officerBaseUrl(officer.slug);
  const address = officer.address ?? shared.company.address;
  const bio = Array.isArray(officer.bio) ? officer.bio.join(" ") : officer.bio;

  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "FinancialService"],
    "@id": `${url}/#agent`,
    name: officer.name,
    description: bio,
    url,
    image: absolute(officer.headshot.src, url),
    telephone: officer.phone,
    email: officer.email,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "NMLS",
      value: officer.nmls,
    },
    employee: { "@id": `${url}/#person` },
    areaServed: officer.licensedStates?.length
      ? officer.licensedStates.map((name) => ({ "@type": "State", name }))
      : "US",
    parentOrganization: organizationRef(),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.line1,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    potentialAction: {
      "@type": "ApplyAction",
      target: applicationHref(officer.application),
      name: "Start your loan application",
    },
    sameAs: officer.social
      ? Object.values(officer.social).filter(Boolean)
      : undefined,
  };
}

/** The loan officer as a Person — credentials, education and specialties
 *  live here (they're Person properties, not business properties). */
export function personSchema(officer: Officer): Record<string, unknown> {
  const url = shared.officerBaseUrl(officer.slug);
  const bio = Array.isArray(officer.bio) ? officer.bio.join(" ") : officer.bio;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${url}/#person`,
    name: officer.name,
    givenName: officer.firstName,
    jobTitle: officer.jobTitle ?? officer.credentialTitle,
    description: bio,
    url,
    image: absolute(officer.headshot.src, url),
    telephone: officer.phone,
    email: officer.email,
    identifier: nmlsId(officer.nmls),
    worksFor: organizationRef(),
    alumniOf: officer.education?.map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.school,
    })),
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: `NMLS Mortgage Loan Originator #${officer.nmls}`,
        recognizedBy: {
          "@type": "Organization",
          name: "Nationwide Multistate Licensing System & Registry (NMLS)",
        },
      },
      ...(officer.education ?? []).map((e) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: e.credential,
        recognizedBy: { "@type": "CollegeOrUniversity", name: e.school },
      })),
    ],
    knowsAbout: officer.knowsAbout,
    sameAs: officer.social
      ? Object.values(officer.social).filter(Boolean)
      : undefined,
  };
}

export function faqPageSchema(
  faq: { q: string; a: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Referral microsite: ported verbatim from troyReferralSite's index.html. */
export function referralLocalBusinessSchema(): Record<string, unknown> {
  const url = "https://referral.1stclasshomemortgage.com/";
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "FinancialService"],
    name: "First Class Home Mortgage",
    alternateName: "First Class Home Mortgage - Troy Warner",
    description:
      "Mid-size mortgage company running a Partner/Recruiting Referral Program for licensed loan officers, serving California, Colorado, Idaho, New Mexico, Texas, Utah, and Florida.",
    url,
    logo: `${url}brand/icon-192.png`,
    image: `${url}og-image-2026.jpg`,
    telephone: "+18015978832",
    email: shared.company.emails[0],
    priceRange: "Free to join",
    address: {
      "@type": "PostalAddress",
      streetAddress: shared.company.address.line1,
      addressLocality: shared.company.address.city,
      addressRegion: shared.company.address.region,
      postalCode: shared.company.address.postalCode,
      addressCountry: shared.company.address.country,
    },
    areaServed: [
      "California",
      "Colorado",
      "Idaho",
      "New Mexico",
      "Texas",
      "Utah",
      "Florida",
    ],
    founder: {
      "@type": "Person",
      name: shared.company.principal.name,
      jobTitle: shared.company.principal.title,
      identifier: nmlsId(shared.company.principal.nmls),
    },
    parentOrganization: { "@id": ORG_ID },
    location: shared.company.offices.map((o) => ({ "@id": officeId(o) })),
    sameAs: [shared.links.companySite],
    identifier: nmlsId(shared.company.corporateNmls),
  };
}

export function jobPostingSchema(job: {
  title: string;
  description: string;
  datePosted: string;
  validThrough: string;
  employmentType: string;
  areasServed: string[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.datePosted,
    validThrough: job.validThrough,
    employmentType: job.employmentType,
    hiringOrganization: {
      "@type": "Organization",
      name: shared.company.legalName,
      "@id": ORG_ID,
      sameAs: shared.links.companySite,
      logo: "https://referral.1stclasshomemortgage.com/brand/icon-192.png",
      identifier: `NMLS #${shared.company.corporateNmls}`,
    },
    jobLocationType: "TELECOMMUTE",
    applicantLocationRequirements: job.areasServed.map((name) => ({
      "@type": "State",
      name,
    })),
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "USD",
      value: { "@type": "QuantitativeValue", unitText: "COMMISSION", value: 2 },
    },
  };
}

/** Generic WebPage schema for the company site's pages. `type` lets a page
 *  declare a more specific WebPage subtype (ContactPage, AboutPage, ...). */
export function webPageSchema(page: {
  name: string;
  description: string;
  url: string;
  image?: string;
  type?: string;
}): Record<string, unknown> {
  const site = shared.links.companySite;
  return {
    "@context": "https://schema.org",
    "@type": page.type ?? "WebPage",
    "@id": `${page.url}#webpage`,
    name: page.name,
    description: page.description,
    url: page.url,
    image: page.image,
    isPartOf: { "@id": `${site}/#website` },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

/* ---- Company organization graph ----------------------------------------- *
 * One Organization node + one LocalBusiness (FinancialService) node per
 * physical office, cross-linked by @id. Rendered on every page of the company
 * site (app/company/[domain]/layout.tsx) and referenced by @id from the
 * officer, referral and page schemas — so Google and AI search see one
 * consistent entity with two locations instead of several near-duplicates.
 * ------------------------------------------------------------------------ */

const ORG_ID = `${shared.links.companySite}/#organization`;

function officeId(office: CompanyOffice): string {
  return `${shared.links.companySite}/#${office.id}`;
}

function nmlsId(value: string): Record<string, unknown> {
  return { "@type": "PropertyValue", propertyID: "NMLS", value };
}

function postalAddress(a: CompanyOffice["address"]): Record<string, unknown> {
  return {
    "@type": "PostalAddress",
    streetAddress: a.line1,
    addressLocality: a.city,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: a.country,
  };
}

/** Lightweight pointer to the company Organization node, for other schemas. */
export function organizationRef(): Record<string, unknown> {
  return {
    "@type": "FinancialService",
    "@id": ORG_ID,
    name: shared.company.legalName,
    url: shared.links.companySite,
    identifier: nmlsId(shared.company.corporateNmls),
  };
}


export function officeSchema(office: CompanyOffice): Record<string, unknown> {
  const site = shared.links.companySite;
  const c = shared.company;
  return {
    "@type": ["FinancialService", "LocalBusiness"],
    "@id": officeId(office),
    name: `${c.legalName} — ${office.label}`,
    url: `${site}/contact/`,
    image: `${site}/brand/icon-192.png`,
    logo: `${site}/brand/icon-192.png`,
    telephone: e164Display(office.phone),
    faxNumber: e164Display(c.fax),
    email: c.emails[0],
    address: postalAddress(office.address),
    hasMap: office.address.mapsUrl,
    identifier: nmlsId(office.nmls),
    parentOrganization: { "@id": ORG_ID },
    areaServed: { "@type": "State", name: "Utah" },
  };
}

export function companyGraphSchema(): Record<string, unknown> {
  const site = shared.links.companySite;
  const c = shared.company;
  const [hq] = c.offices;
  const org = {
    "@type": ["Organization", "FinancialService"],
    "@id": ORG_ID,
    name: c.legalName,
    legalName: c.legalEntityName,
    alternateName: ["1st Class Home Mortgage", "First Class Home Mortgage LLC"],
    description:
      "First Class Home Mortgage LLC is a Utah mortgage company headquartered in South Jordan, UT (Company NMLS #1843), helping borrowers with home purchase and refinance loans.",
    url: site,
    logo: `${site}/brand/icon-192.png`,
    image: `${site}/brand/icon-192.png`,
    telephone: e164Display(hq.phone),
    faxNumber: e164Display(c.fax),
    email: c.emails[0],
    address: postalAddress(hq.address),
    identifier: nmlsId(c.corporateNmls),
    founder: {
      "@type": "Person",
      name: c.principal.name,
      jobTitle: c.principal.title,
      identifier: nmlsId(c.principal.nmls),
    },
    contactPoint: [
      ...c.offices.map((o) => ({
        "@type": "ContactPoint",
        name: `${o.label} — ${o.phoneLabel}`,
        telephone: e164Display(o.phone),
        contactType: "customer service",
        areaServed: "US",
        availableLanguage: ["English"],
      })),
      ...c.emails.map((email) => ({
        "@type": "ContactPoint",
        email,
        contactType: "customer service",
      })),
    ],
    department: c.offices.map((o) => ({ "@id": officeId(o) })),
    location: c.offices.map((o) => ({ "@id": officeId(o) })),
    areaServed: LICENSED_STATES.map((name) => ({ "@type": "State", name })),
    sameAs: [
      "https://www.facebook.com/1stClassHomeMortgage",
      "https://www.instagram.com/firstclasshomemortgage/",
      "https://www.linkedin.com/company/first-class-home-mortgage/",
      "https://www.youtube.com/@firstclasshomemortgagetroy3144",
      c.nmlsConsumerAccessUrl,
    ],
  };
  const website = {
    "@type": "WebSite",
    "@id": `${site}/#website`,
    url: `${site}/`,
    name: c.legalName,
    publisher: { "@id": ORG_ID },
  };
  return {
    "@context": "https://schema.org",
    "@graph": [org, ...c.offices.map(officeSchema), website],
  };
}

function absolute(src: string, base: string): string {
  if (src.startsWith("http")) return src;
  return `${base}${src.startsWith("/") ? "" : "/"}${src}`;
}

/** A mortgage program page as a Schema.org Service offered by the company. */
export function programServiceSchema(p: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${p.url}#service`,
    name: p.name,
    serviceType: p.serviceType,
    description: p.description,
    url: p.url,
    provider: { "@id": ORG_ID },
    areaServed: LICENSED_STATES.map((name) => ({ "@type": "State", name })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

/** The overview page's list of program pages. */
export function itemListSchema(items: { name: string; url: string }[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: it.url,
    })),
  };
}
