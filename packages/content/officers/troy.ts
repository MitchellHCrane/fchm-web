import { defineOfficer } from "@content/schema";

/**
 * Migrated from the `troywarner` repo (the original template).
 *
 * DOMAIN: UNDECIDED (2026-09-04). `troy.1stclasshomemortgage.com` is reserved
 * for a separate site (the referral microsite, `referral.` / `troy.` /
 * `start.troywarner.com` — confirmed distinct from this LO/portfolio site).
 * Pulled back to `status: "draft"` until a subdomain is picked for this
 * record; do not re-flip to `"live"` on `troy.` — see docs/MIGRATION-STATUS.md.
 */
export default defineOfficer({
  slug: "troy",
  name: "Troy Warner",
  firstName: "Troy",
  credentialTitle: "Mortgage Banker",
  nmls: "102983",

  phone: "(385)-999-1871",
  fax: "(801)-303-7083",
  email: "loans@troywarner.com",

  headshot: {
    src: "/headshots/troy.jpg",
    alt: "Troy Warner, Mortgage Banker",
    width: 400,
    height: 408,
  },
  jobTitle: "President & CEO",
  // Facts below come from Troy's own LinkedIn profile (Dec 2026). REVIEW with
  // Troy before this record goes live: education wording, specialties.
  bio: [
    "I've been in the mortgage business since 1992, and in that time I've helped more than 10,000 families become homeowners. In February 2006 I founded First Class Home Mortgage to build a \"Clients for Life\" culture: honest advice, clear communication, and relationships that last well beyond the closing table.",
    "Before founding the company, I worked as a broker owner, branch manager and secondary marketer, so I understand every side of a loan, from pricing to closing. Today I lead a team of 38 loan officers and processing staff serving Utah, Idaho, Colorado, New Mexico, California, Florida and Texas.",
    "I hold an Executive MBA from the University of Utah, and I've been a Utes season ticket holder in the north end zone for more than 25 years. Whether you're buying your first home, moving up or refinancing, I'd love to help.",
  ],
  highlights: [
    { value: "Since 1992", label: "in mortgage lending" },
    { value: "10,000+", label: "families helped" },
    { value: "2006", label: "founded First Class Home Mortgage" },
    { value: "7", label: "states licensed" },
  ],
  education: [{ school: "University of Utah", credential: "Executive MBA" }],
  licensedStates: ["Utah", "Idaho", "Colorado", "New Mexico", "California", "Florida", "Texas"],
  knowsAbout: ["Mortgage lending", "Home purchase loans", "Refinancing", "Down payment assistance", "Secondary marketing", "Mortgage team leadership"],
  social: { linkedin: "https://www.linkedin.com/in/troy-warner-740705228/" },
  seo: {
    title: "Troy Warner — Utah Mortgage Banker & CEO | First Class Home Mortgage",
    description:
      "Troy Warner (NMLS #102983) has helped 10,000+ families finance homes since 1992. Founder & CEO of First Class Home Mortgage in South Jordan, Utah. Executive MBA, University of Utah.",
  },

  application: { kind: "my1003", nmls: "102983" },
  filedropUrl: "https://documentguardian.com/filedrop/loans@troywarner.com",
  reviewUrl: "https://g.page/r/CSU4NOyNMXXPEBE/review",
  calendlyUrl: "https://calendly.com/troywarnerloans",

  sections: ["about", "whyChoose"],
  socialVerse: {
    venueId: "74e470a9-374a-489c-a39d-66abdad20a06",
    socialverseId: "a4b7e21d-36b5-4091-887e-560ebe606a4a",
  },

  status: "draft", // pilot content fully migrated & verified; subdomain TBD — see header comment
});
