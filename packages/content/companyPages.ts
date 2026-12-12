import { LICENSED_STATES, shared } from "@config/site";

export { LICENSED_STATES };

/**
 * Copy for the company site's About and FAQ pages.
 *
 * Every fact here is sourced: Troy Warner's own LinkedIn profile (Dec 2026),
 * his Dec 2026 contact-consistency email, or content already on these sites.
 * COMPLIANCE: no rates, payment amounts, down-payment percentages or loan
 * terms — those are Regulation Z advertising "trigger terms" that require
 * full APR disclosures. Keep answers general and point to a loan officer.
 */


const officeSentence = shared.company.offices
  .map((o) => `our ${o.label} at ${o.address.line1}, ${o.address.line2} (${o.phone})`)
  .join(" and ");

export const aboutContent = {
  title: "About First Class Home Mortgage | South Jordan, Utah Mortgage Company",
  description:
    "Founded in 2006 by Troy Warner, a mortgage professional since 1992, First Class Home Mortgage (NMLS #1843) helps families buy and refinance homes from two South Jordan, Utah offices.",
  intro: [
    "First Class Home Mortgage was founded in February 2006 by Troy Warner, who has worked in the mortgage business since 1992. He started the company to build a \"Clients for Life\" culture: honest advice, clear communication, and relationships that last well beyond the closing table.",
    `Today the company is headquartered in South Jordan, Utah, with two offices: ${officeSentence}. Our loan officers and processing staff help home buyers and homeowners across ${LICENSED_STATES.slice(0, -1).join(", ")} and ${LICENSED_STATES.at(-1)}.`,
    "Because we work with multiple wholesale lenders, we can compare loan options for you instead of offering a single lender's products, and our team handles the process from pre-approval through closing.",
  ],
  highlights: [
    { value: "2006", label: "Founded" },
    { value: "Since 1992", label: "Our founder's mortgage experience" },
    { value: "10,000+", label: "Families Troy has helped become homeowners" },
    { value: "7", label: "States licensed" },
  ],
  founder: {
    name: shared.company.principal.name,
    title: shared.company.principal.title,
    nmls: shared.company.principal.nmls,
    headshot: "/headshots/troy.jpg",
    linkedin: "https://www.linkedin.com/in/troy-warner-740705228/",
    bio: [
      "Troy Warner has been in the mortgage business since 1992 and has helped more than 10,000 families become homeowners. Before founding First Class Home Mortgage, he worked as a broker owner, branch manager and secondary marketer — experience that shapes how he runs the company today.",
      "Troy holds an Executive MBA from the University of Utah. Today he focuses on serving clients and on recruiting and mentoring loan officers who want to grow their business with an established company behind them.",
    ],
  },
};

export type FaqItem = { q: string; a: string; link?: { href: string; label: string } };

export const faqContent: { title: string; description: string; items: FaqItem[] } = {
  title: "Mortgage FAQ | First Class Home Mortgage, South Jordan, Utah",
  description:
    "Answers to common home loan questions: pre-approval, documents, down payment assistance, licensing and how to reach First Class Home Mortgage's two South Jordan, Utah offices.",
  items: [
    {
      q: "Where is First Class Home Mortgage located?",
      a: `We have two offices in South Jordan, Utah: ${officeSentence}. You can also reach us by email at ${shared.company.emails.join(" or ")}.`,
      link: { href: "/contact/", label: "Office locations and directions" },
    },
    {
      q: "Which states is First Class Home Mortgage licensed in?",
      a: `First Class Home Mortgage is licensed in ${LICENSED_STATES.slice(0, -1).join(", ")} and ${LICENSED_STATES.at(-1)}. Our company NMLS number is #${shared.company.corporateNmls}.`,
    },
    {
      q: "How can I verify your mortgage license?",
      a: `Every mortgage company and loan officer is listed in the Nationwide Multistate Licensing System (NMLS). Search NMLS Consumer Access for company NMLS #${shared.company.corporateNmls}, our South Jordan branch NMLS #${shared.company.offices[1]?.nmls}, or any loan officer's NMLS number, shown on their page.`,
      link: { href: shared.company.nmlsConsumerAccessUrl, label: "NMLS Consumer Access" },
    },
    {
      q: "How is working with First Class Home Mortgage different from going to a bank?",
      a: "A bank can only offer its own loan products. We work with multiple wholesale lenders, so your loan officer can compare options from several lenders and help you choose the one that fits your situation.",
    },
    {
      q: "What kinds of home loans can you help with?",
      a: "We offer conventional, FHA, VA, USDA, jumbo and construction loans; bank statement, 1099 and other Non-QM programs for self-employed borrowers; first-time homebuyer and down payment assistance programs; DSCR loans for real estate investors; rate-and-term and cash-out refinancing, HELOCs and fixed-rate second mortgages; and reverse mortgages. The best loan depends on your goals, credit and property, so a short conversation with a loan officer is the quickest way to find the right fit.",
      link: { href: "/mortgage-programs/", label: "See all mortgage programs" },
    },
    {
      q: "How do I get pre-approved for a mortgage?",
      a: "Start an application online or call one of our offices. A loan officer will review your income, assets and credit, then tell you what you can qualify for so you can shop for a home with confidence.",
      link: { href: "https://firstclasshomemortgage.my1003app.com/102983/register", label: "Start your application" },
    },
    {
      q: "What documents will I need to apply?",
      a: "Most borrowers are asked for a government-issued ID, recent pay stubs, W-2s or tax returns for the last two years, and recent bank or asset statements. Self-employed borrowers usually need business tax returns as well. Your loan officer will give you an exact list for your loan.",
    },
    {
      q: "Do you help first-time home buyers?",
      a: "Yes. We walk first-time buyers through every step, from pre-approval to closing, and can help you find down payment assistance programs you may qualify for. Freddie Mac's free CreditSmart Homebuyer U course is also a good place to start.",
      link: { href: shared.links.creditSmart, label: "CreditSmart Homebuyer U" },
    },
    {
      q: "Is down payment assistance available in Utah?",
      a: "Yes. Utah has several down payment assistance programs offered through state and local agencies, each with its own eligibility rules. We keep a guide to the programs we work with, and a loan officer can help you see which ones you qualify for.",
      link: { href: shared.links.dpa, label: "Down payment assistance programs" },
    },
    {
      q: "How long does it take to close on a home loan?",
      a: "Timelines depend on the loan program, the property, appraisal scheduling and how quickly documents come in. Your loan officer will give you a timeline when you apply and keep you updated through closing.",
    },
    {
      q: "How do I contact First Class Home Mortgage?",
      a: `Call our Main Office at ${shared.company.offices[0]?.phone} or our South Jordan Loan Origination Office at ${shared.company.offices[1]?.phone}, email ${shared.company.emails.join(" or ")}, or send a fax to ${shared.company.fax}.`,
      link: { href: "/contact/", label: "Contact us" },
    },
    {
      q: "Is First Class Home Mortgage hiring loan officers?",
      a: "Yes. We're growing and recruiting licensed loan officers. Visit our referral and recruiting site to learn more or to refer a loan officer.",
      link: { href: shared.links.referral, label: "Loan officer careers and referrals" },
    },
  ],
};
