import type { PostalAddress, SharedConfig } from "@content/schema";

/* ---- offices --------------------------------------------------------------
 * Source of truth: Troy Warner's Dec 2026 contact-consistency request. Keep
 * the address/phone strings byte-identical everywhere (footers, contact page,
 * Schema.org) — search engines and AI assistants match on exact NAP
 * (name/address/phone) consistency, and should match the Google Business
 * Profiles for each office.
 * ------------------------------------------------------------------------- */
const corporateHq: PostalAddress = {
  line1: "10808 River Front Parkway, Suite 3035",
  line2: "South Jordan, UT 84095",
  city: "South Jordan",
  region: "UT",
  postalCode: "84095",
  country: "US",
  // Corporate Google Business Profile (same target as links.corporateMaps).
  mapsUrl: "https://goo.gl/maps/o97dcDxGxFcAcRheA",
};

const southJordanBranch: PostalAddress = {
  line1: "10416 S. 1055 W., Suite 102",
  line2: "South Jordan, UT 84095",
  city: "South Jordan",
  region: "UT",
  postalCode: "84095",
  country: "US",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=10416+S+1055+W+Suite+102+South+Jordan+UT+84095",
};

/**
 * The single source of truth for everything that is identical across every
 * loan-officer site (and, later, the microsites + company site).
 *
 * Change a value here once -> one build -> it ships to every subdomain.
 */
/** States First Class Home Mortgage is licensed in (Troy Warner's LinkedIn,
 *  Dec 2026; matches the referral site). Used on About/FAQ, llms.txt and in
 *  Schema.org areaServed. */
export const LICENSED_STATES = [
  "Utah",
  "Idaho",
  "Colorado",
  "New Mexico",
  "California",
  "Florida",
  "Texas",
];

export const shared: SharedConfig = {
  company: {
    legalName: "First Class Home Mortgage",
    legalEntityName: "First Class Home Mortgage LLC",
    corporateNmls: "1843",
    stateDisclosure:
      "Regulated by State of Utah Division of Real Estate NMLS #1843",
    // REVIEW (Troy): the live company footer previously read "Regulated by the
    // Colorado Division of Real Estate NMLS #2719095" — but #2719095 is the
    // South Jordan *branch* NMLS, not a Colorado license number. The branch
    // number now has its own line; keep this Colorado line only if the company
    // holds an active Colorado mortgage company license.
    additionalStateDisclosures: [
      "Regulated by the Colorado Division of Real Estate",
    ],
    fax: "801-303-7083",
    // Troy's request lists a second business email ("additional company email
    // address") that wasn't provided yet — add it here and it shows up in every
    // footer, the contact page and the structured data.
    emails: ["loans@troywarner.com"],
    principal: { name: "Troy Warner", title: "President & CEO", nmls: "102983" },
    nmlsConsumerAccessUrl:
      "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/1843",
    address: corporateHq,
    offices: [
      {
        id: "corporate-headquarters",
        label: "Corporate Headquarters",
        address: corporateHq,
        phoneLabel: "Main Office",
        phone: "385-999-1871",
        nmlsLabel: "Company NMLS",
        nmls: "1843",
      },
      {
        id: "south-jordan-loan-origination-office",
        label: "South Jordan Loan Origination Office",
        address: southJordanBranch,
        phoneLabel: "Direct Phone",
        phone: "801-597-8832",
        nmlsLabel: "Branch NMLS",
        nmls: "2719095",
      },
    ],
  },

  brand: {
    palette: {
      primary: "#2ca4f2",
      primaryDark: "#004e82",
      accentGreen: "#10b981",
      ink: "#000000",
      paper: "#ffffff",
    },
    fonts: {
      heading: "var(--font-heading)", // Source Sans 3
      body: "var(--font-body)", // Open Sans
      serif: "var(--font-serif)", // Bitter
    },
    logo: { src: "/brand/fc-logo.png", alt: "First Class Home Mortgage" },
    logoMark: { src: "/brand/fc-logo-mark.png", alt: "First Class Home Mortgage" },
    ogDefault: {
      src: "/brand/og-default.png",
      alt: "First Class Home Mortgage",
      width: 1200,
      height: 630,
    },
  },

  links: {
    creditSmart: "https://creditsmart.freddiemac.com/paths/homebuyer-u/",
    dpa: "https://dpa.1stclasshomemortgage.com/",
    referral: "https://referral.1stclasshomemortgage.com/",
    corporateReview: "https://g.page/r/CSU4NOyNMXXPEBE/review",
    corporateMaps: "https://goo.gl/maps/o97dcDxGxFcAcRheA",
    companySite: "https://1stclasshomemortgage.com",
  },

  analytics: {
    // TODO(phase-4): real GA4 id. troyReferralSite currently ships the
    // placeholder "G-XXXXXXXXXX".
    ga4MeasurementId: undefined,
  },

  officerDomain: "1stclasshomemortgage.com",
  officerBaseUrl: (slug: string) => `https://${slug}.1stclasshomemortgage.com`,
};

/* ---- derived helpers ---------------------------------------------------- */

/** "385-999-1871" / "(801)-303-7083" -> "tel:+13859991871" (E.164, so the
 *  link dials correctly from any phone, including outside the US). */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  const national = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  return `tel:+1${national}`;
}

/** "385-999-1871" -> "+1-385-999-1871" (Schema.org telephone format). */
export function e164Display(phone: string): string {
  const d = telHref(phone).slice("tel:+1".length);
  return `+1-${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
}

export function applicationHref(
  app:
    | { kind: "my1003"; nmls: string }
    | { kind: "blink"; slug: string }
    | { kind: "custom"; href: string },
): string {
  switch (app.kind) {
    case "my1003":
      return `https://firstclasshomemortgage.my1003app.com/${app.nmls}/register`;
    case "blink":
      return `https://blink.mortgage/app/signup/p/FirstClassHomeMortgage/${app.slug}`;
    case "custom":
      return app.href;
  }
}

/** Spanish-language variant of the my1003 registration link. my1003's own
 *  language toggle also appends a `time=` param, but that's just a
 *  client-side cache-buster from their site — not required for the link
 *  to load in Spanish. */
export function applicationHrefEs(app: { kind: "my1003"; nmls: string }): string {
  return `${applicationHref(app)}?POSAppLanguage=ES`;
}

export function filedropHref(email: string): string {
  return `https://documentguardian.com/filedrop/${email}`;
}

/** Licensing lines rendered in every footer. Officer footers pass
 *  includePrincipal: false and print their own officer NMLS line instead
 *  (Troy's own site includes it via his officer record). */
export function companyLicenseLines(
  opts: { includePrincipal?: boolean } = {},
): string[] {
  const { legalEntityName, offices, principal } = shared.company;
  const lines = offices.map((o, i) =>
    i === 0
      ? `${legalEntityName} — ${o.nmlsLabel} #${o.nmls}`
      : `${o.label} — ${o.nmlsLabel} #${o.nmls}`,
  );
  if (opts.includePrincipal ?? true) {
    lines.push(`${principal.name}, ${principal.title} — NMLS #${principal.nmls}`);
  }
  lines.push(shared.company.stateDisclosure, ...shared.company.additionalStateDisclosures);
  lines.push("Equal Housing Opportunity");
  return lines;
}
