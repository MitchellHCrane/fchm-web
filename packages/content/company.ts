import { shared } from "@config/site";

/**
 * The company marketing site (`app/company/[domain]/`), served on
 * 1stclasshomemortgage.com. Ported from `1stclassnextjs`. The old
 * firstclasshomemortgage.com domain now 301-redirects here (see
 * scripts/gen-redirects.mjs). The `[domain]` route segment is kept so another
 * apex domain could be added later.
 */
export type DomainKey = "1stclasshomemortgage";

export interface CompanyTenant {
  domainKey: DomainKey;
  host: string;
  phone: string; // digits only — the main "Call" number in navbar/hero/CTAs
}

export const companyTenants: Record<DomainKey, CompanyTenant> = {
  "1stclasshomemortgage": {
    domainKey: "1stclasshomemortgage",
    host: "1stclasshomemortgage.com",
    phone: "3859991871",
  },
};

/** Offices + phone numbers shown on the company site. Derived from the one
 *  shared source (packages/config/site.ts) so every tier stays identical. */
export const companyContact = {
  offices: shared.company.offices,
  emails: shared.company.emails,
  fax: shared.company.fax,
};

export const domainKeys = Object.keys(companyTenants) as DomainKey[];

export function getCompanyTenant(domainKey: string): CompanyTenant | undefined {
  return companyTenants[domainKey as DomainKey];
}

export function formatPhone(phone: string): string {
  return phone.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
}

/** Static per-tenant content that doesn't vary by domain today. */
export const companyContent = {
  legalName: "First Class Home Mortgage",
  email: shared.company.emails[0],
  applicationUrl: "https://firstclasshomemortgage.my1003app.com/102983/register",
  dpaUrl: "https://dpa.1stclasshomemortgage.com/",
  referralUrl: "https://referral.1stclasshomemortgage.com/",
  helocUrl: "https://flow.avenfoundry.com?i=3ed1d582-10ee-423c-923a-4d98a59722e9",
  fax: shared.company.fax,
  social: {
    facebook: "https://www.facebook.com/1stClassHomeMortgage",
    instagram: "https://www.instagram.com/firstclasshomemortgage/",
    linkedin: "https://www.linkedin.com/company/first-class-home-mortgage/",
    youtube: "https://www.youtube.com/@firstclasshomemortgagetroy3144",
  },
  ogImages: {
    home: "/company/images/seo/fchm-generic.jpg",
    testimonials: "/company/images/seo/fchm-testimonials.jpg",
    careers: "/company/images/seo/fchm-careers.jpg",
    mortgageCalculator: "/company/images/seo/fchm-mortgage-calc.jpg",
  },
};
