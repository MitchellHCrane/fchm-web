/**
 * Mortgage Programs content (company site: /mortgage-programs/ and one page
 * per priority category).
 *
 * SOURCES
 * - `overview` + every `troyCopy` field: Troy Warner's Dec 2026 email,
 *   pasted verbatim (he asked for it to be used as-is).
 * - Everything else on the dedicated pages (howItWorks, whoItsFor,
 *   documents, faq): general, educational explanations written for the site.
 *
 * COMPLIANCE — must be reviewed by Cassie before publishing (Troy's request).
 * Written to avoid Regulation Z advertising "trigger terms": no rates, APRs,
 * payment amounts, loan terms, fees or down-payment amounts/percentages.
 * Phrases from Troy's copy flagged for her review are listed in the PR.
 */

export type ProgramFaq = { q: string; a: string };

export interface ProgramPage {
  slug: string;
  /** short label for cards, nav and breadcrumbs */
  label: string;
  /** <title> */
  title: string;
  /** meta description */
  description: string;
  h1: string;
  /** opening paragraph(s) */
  lede: string[];
  /** Troy's bullets for this category, verbatim */
  troyBullets: string[];
  /** Troy's closing note for this category, verbatim (if any) */
  troyNote?: string;
  whoItsFor: string[];
  howItWorks: { heading: string; body: string[] }[];
  documents: string[];
  /** consumer caution shown in a callout (e.g. home is collateral) */
  caution?: string;
  faq: ProgramFaq[];
  /** extra CTA, e.g. the HELOC quick-quote link */
  secondaryCta?: { label: string; href: string };
  related: string[]; // other program slugs
}

/* -------------------------------------------------------------------------- */
/*  Overview page — Troy's copy, verbatim                                      */
/* -------------------------------------------------------------------------- */

export const overview = {
  title: "Mortgage Programs | First Class Home Mortgage, South Jordan, Utah",
  description:
    "Conventional, FHA, VA, USDA, jumbo, construction, bank statement, 1099, DSCR, HELOC, second mortgage and reverse mortgage programs from First Class Home Mortgage (NMLS #1843).",
  h1: "Your Home. Your Goals. Your Mortgage Solution.",
  subhead: "More loan options. Personalized solutions. Mortgage experience since 1992.",
  intro:
    "At First Class Home Mortgage, we understand that every borrower is different. As an independent mortgage brokerage, we have access to multiple wholesale lenders and a wide variety of financing options. Whether you’re buying your first home, moving up, self-employed, investing in real estate or planning for retirement, we can help you explore financing that fits your needs.",
  categories: [
    {
      id: "purchase",
      heading: "Traditional Home Purchase Loans",
      bullets: [
        "Conventional loans",
        "FHA loans with flexible credit and down payment requirements",
        "VA loans for eligible veterans, military members and qualifying spouses",
        "USDA loans with zero down payment options for eligible borrowers and properties",
        "Jumbo and luxury home financing",
        "Construction loans",
      ],
      // the jumbo bullet links to its dedicated page
      bulletLinks: { "Jumbo and luxury home financing": "jumbo-loans" } as Record<string, string>,
      page: undefined as string | undefined,
    },
    {
      id: "self-employed",
      heading: "Self-Employed and Non-QM Mortgage Programs",
      intro:
        "You don’t have to fit the traditional mortgage box to become a homeowner. We offer alternative income documentation solutions for business owners, entrepreneurs, independent contractors and self-employed borrowers.",
      bullets: [
        "12-month bank statement mortgage programs",
        "Personal and business bank statement loans",
        "1099 income mortgage programs",
        "Select mortgage programs that do not require traditional tax returns or W-2s",
        "Alternative income documentation programs",
      ],
      outro:
        "These Non-Qualified Mortgage (Non-QM) programs provide qualified borrowers with alternative ways to document income and demonstrate their ability to repay.",
      page: "self-employed-bank-statement-loans",
    },
    {
      id: "first-time",
      heading: "First-Time Homebuyer Programs",
      intro: "Buying your first home may be more achievable than you think. We can help you explore:",
      bullets: [
        "FHA and low down payment conventional loans",
        "First-time homebuyer grants, when available",
        "Down payment and closing cost assistance programs",
        "Zero down payment options for eligible borrowers",
        "Soft credit pull prequalification without an initial hard credit inquiry, when available",
      ],
      page: "first-time-homebuyer-down-payment-assistance",
    },
    {
      id: "investor",
      heading: "Real Estate Investor Financing",
      bullets: [
        "DSCR (Debt Service Coverage Ratio) loans",
        "Rental and investment property financing",
        "Investment property purchase and cash-out refinancing",
        "Select programs that qualify borrowers primarily using property rental income rather than traditional personal employment income",
      ],
      page: "dscr-investor-loans",
    },
    {
      id: "equity",
      heading: "Refinancing and Home Equity Solutions",
      intro: "Your home equity may provide financial flexibility. We offer:",
      bullets: [
        "Rate-and-term refinancing",
        "Cash-out refinancing",
        "Home Equity Lines of Credit (HELOCs)",
        "Fixed-rate second mortgages",
        "Financing for home improvements and debt consolidation",
        "Options to access home equity while potentially preserving your existing first mortgage",
      ],
      page: "heloc-second-mortgages",
    },
    {
      id: "reverse",
      heading: "Reverse Mortgages and Retirement Planning",
      intro:
        "For eligible homeowners, reverse mortgages may provide additional financial flexibility during retirement. We can help you explore ways to access home equity, improve cash flow and support retirement goals. We welcome the opportunity to coordinate with your financial advisor, CPA and estate planning attorney when evaluating mortgage strategies.",
      bullets: [] as string[],
      page: "reverse-mortgages",
    },
  ] as {
    id: string;
    heading: string;
    intro?: string;
    bullets: string[];
    outro?: string;
    bulletLinks?: Record<string, string>;
    page?: string;
  }[],
  whyChoose: {
    heading: "Why Choose First Class Home Mortgage?",
    bullets: [
      "Mortgage industry experience dating back to 1992",
      "Independent mortgage brokerage with access to multiple wholesale lenders",
      "Traditional and alternative mortgage solutions",
      "Personalized guidance for every stage of homeownership",
      "Licensed in Utah, Idaho, Colorado, California, Texas, Florida and New Mexico",
    ],
    closing: "Not every borrower fits the same lending guidelines. That’s why having more mortgage options matters.",
  },
  cta: "Contact First Class Home Mortgage today for a personalized mortgage consultation.",
  tagline: "First Class Home Mortgage — Experience Makes the Difference.",
};

/** Troy's disclaimer, verbatim — shown on every program page. */
export const PROGRAM_DISCLAIMER =
  "All programs are subject to availability, borrower eligibility, credit approval, lender guidelines and applicable state licensing requirements. Terms and conditions may vary.";

/* -------------------------------------------------------------------------- */
/*  Dedicated pages (Troy's priority list)                                     */
/* -------------------------------------------------------------------------- */

const STANDARD_DOCS = [
  "Government-issued photo ID",
  "Recent bank and asset statements",
];

export const programPages: ProgramPage[] = [
  {
    slug: "self-employed-bank-statement-loans",
    label: "Self-Employed & Bank Statement Loans",
    title: "Self-Employed & Bank Statement Mortgage Loans in Utah | First Class Home Mortgage",
    description:
      "Mortgage options for business owners, 1099 contractors and self-employed borrowers: bank statement loans, 1099 programs and alternative income documentation. South Jordan, Utah. NMLS #1843.",
    h1: "Self-Employed & Bank Statement Mortgage Loans",
    lede: [
      "You don’t have to fit the traditional mortgage box to become a homeowner. We offer alternative income documentation solutions for business owners, entrepreneurs, independent contractors and self-employed borrowers.",
    ],
    troyBullets: [
      "12-month bank statement mortgage programs",
      "Personal and business bank statement loans",
      "1099 income mortgage programs",
      "Select mortgage programs that do not require traditional tax returns or W-2s",
      "Alternative income documentation programs",
    ],
    troyNote:
      "These Non-Qualified Mortgage (Non-QM) programs provide qualified borrowers with alternative ways to document income and demonstrate their ability to repay.",
    whoItsFor: [
      "Business owners and entrepreneurs",
      "Independent contractors and 1099 earners",
      "Freelancers, consultants and gig workers",
      "Commission-based professionals, such as real estate agents",
      "Borrowers whose tax returns show lower income because of business write-offs",
    ],
    howItWorks: [
      {
        heading: "Why self-employed borrowers get stuck",
        body: [
          "Traditional mortgages usually verify income with tax returns and W-2s. If you own a business, the deductions that lower your tax bill also lower the income a lender can count — even when your business is healthy and your deposits tell a different story.",
        ],
      },
      {
        heading: "How bank statement and 1099 programs work",
        body: [
          "Instead of relying on tax returns, a bank statement program reviews the deposits into your personal or business bank accounts over a set number of months to determine your qualifying income. A 1099 program uses the 1099 forms you receive from the companies you work with.",
          "Each lender calculates income a little differently, which is why working with an independent brokerage matters: your loan officer can compare Non-QM options across multiple wholesale lenders and find the program that best fits how you earn.",
        ],
      },
    ],
    documents: [
      ...STANDARD_DOCS,
      "Personal and/or business bank statements",
      "1099 forms, if you’re paid as a contractor",
      "Proof that you own the business (for example, a business license or a letter from your CPA)",
    ],
    faq: [
      {
        q: "Can I get a mortgage if I’m self-employed?",
        a: "Yes. Many self-employed borrowers qualify for traditional loans using tax returns. If your tax returns don’t reflect what you really earn, bank statement, 1099 and other alternative documentation programs can be another path to qualifying.",
      },
      {
        q: "Do bank statement loans require tax returns?",
        a: "Select programs do not require traditional tax returns or W-2s. Instead they use bank statements or other documentation to verify income. Requirements vary by lender and program.",
      },
      {
        q: "What is a Non-QM loan?",
        a: "A Non-Qualified Mortgage (Non-QM) is a home loan that uses alternative ways to document income or qualify, outside the standard guidelines for agency loans. Lenders still verify that you have the ability to repay the loan.",
      },
      {
        q: "Should I use personal or business bank statements?",
        a: "It depends on how your business is set up and where your income is deposited. Your loan officer can review both and recommend the approach that represents your income most accurately.",
      },
    ],
    related: ["dscr-investor-loans", "jumbo-loans", "heloc-second-mortgages"],
  },

  {
    slug: "first-time-homebuyer-down-payment-assistance",
    label: "First-Time Homebuyers & Down Payment Assistance",
    title: "First-Time Homebuyer Programs & Down Payment Assistance in Utah | First Class Home Mortgage",
    description:
      "First-time homebuyer programs in Utah: FHA and conventional loans, homebuyer grants, down payment and closing cost assistance, and soft-pull prequalification. NMLS #1843.",
    h1: "First-Time Homebuyer Programs & Down Payment Assistance",
    lede: [
      "Buying your first home may be more achievable than you think. We can help you explore:",
    ],
    troyBullets: [
      "FHA and low down payment conventional loans",
      "First-time homebuyer grants, when available",
      "Down payment and closing cost assistance programs",
      "Zero down payment options for eligible borrowers",
      "Soft credit pull prequalification without an initial hard credit inquiry, when available",
    ],
    whoItsFor: [
      "Buyers purchasing their first home",
      "Buyers who haven’t owned a home recently — many programs count you as a first-time buyer if you haven’t owned a home in the past three years",
      "Renters who have steady income but limited savings for a down payment and closing costs",
      "Veterans and service members exploring VA loan benefits",
    ],
    howItWorks: [
      {
        heading: "How down payment assistance works",
        body: [
          "Down payment and closing cost assistance is offered through state housing agencies, cities, counties and some lenders. Depending on the program, help may come as a grant, a forgivable loan or a second loan that’s repaid later or when you sell or refinance.",
          "Most programs have eligibility rules, such as income limits, purchase price limits, a minimum credit score or completing a homebuyer education course. Funding is limited and programs change, so we check what’s currently available when you apply.",
        ],
      },
      {
        heading: "Pairing assistance with the right loan",
        body: [
          "Assistance is usually combined with a first mortgage, such as an FHA, conventional, VA or USDA loan. Your loan officer will compare which combination of loan and assistance fits your budget and goals.",
          "When available, we can start with a soft credit pull prequalification, so you can see where you stand without an initial hard credit inquiry.",
        ],
      },
    ],
    documents: [
      ...STANDARD_DOCS,
      "Recent pay stubs",
      "W-2s or tax returns for the last two years",
      "A homebuyer education certificate, if your assistance program requires one",
    ],
    faq: [
      {
        q: "Who counts as a first-time homebuyer?",
        a: "Many programs define a first-time homebuyer as someone who hasn’t owned a home in the past three years, so you may qualify even if you’ve owned before. Each program sets its own definition.",
      },
      {
        q: "Do I have to repay down payment assistance?",
        a: "It depends on the program. Some assistance is a grant that doesn’t need to be repaid, some is forgiven over time, and some is a second loan that’s repaid later. We’ll explain the terms of any program before you choose it.",
      },
      {
        q: "Does prequalifying hurt my credit?",
        a: "When available, we offer soft credit pull prequalification, which does not affect your credit score. A hard credit inquiry is needed later in the process when you formally apply.",
      },
      {
        q: "Where can I learn about Utah assistance programs?",
        a: "Our down payment assistance site lists programs we work with in Utah, and Freddie Mac’s free CreditSmart Homebuyer U course is a good place to start learning about the home buying process.",
      },
    ],
    secondaryCta: {
      label: "See Utah down payment assistance programs",
      href: "https://dpa.1stclasshomemortgage.com/",
    },
    related: ["self-employed-bank-statement-loans", "heloc-second-mortgages", "jumbo-loans"],
  },

  {
    slug: "jumbo-loans",
    label: "Jumbo & Luxury Home Loans",
    title: "Jumbo & Luxury Home Loans in Utah | First Class Home Mortgage",
    description:
      "Jumbo and luxury home financing for loan amounts above the conforming loan limit, including options for self-employed borrowers. South Jordan, Utah. NMLS #1843.",
    h1: "Jumbo & Luxury Home Loans",
    lede: [
      "Higher-priced homes often need a loan amount above the conforming loan limit. Jumbo and luxury home financing covers those larger loan amounts, and because we work with multiple wholesale lenders, we can compare jumbo options instead of offering just one.",
    ],
    troyBullets: ["Jumbo and luxury home financing", "Construction loans"],
    whoItsFor: [
      "Buyers purchasing higher-priced or luxury homes",
      "Homeowners refinancing a loan balance above the conforming limit",
      "Self-employed borrowers buying a high-value home, through select alternative documentation programs",
      "Buyers building a custom home who need construction financing",
    ],
    howItWorks: [
      {
        heading: "What makes a loan “jumbo”",
        body: [
          "Each year the Federal Housing Finance Agency (FHFA) sets the conforming loan limit — the largest loan Fannie Mae and Freddie Mac will buy. The limit varies by county. A loan above that limit is a jumbo loan, and each lender sets its own guidelines for it.",
        ],
      },
      {
        heading: "What lenders look for",
        body: [
          "Because the loan amounts are larger, jumbo lenders typically look more closely at credit history, income documentation and the cash reserves you’ll have after closing. Guidelines differ from lender to lender, so comparing several can make a real difference.",
        ],
      },
    ],
    documents: [
      ...STANDARD_DOCS,
      "Income documentation (pay stubs, W-2s and tax returns, or alternative documentation for self-employed borrowers)",
      "Statements for retirement and investment accounts, if you plan to use them as reserves",
    ],
    faq: [
      {
        q: "What is a jumbo loan?",
        a: "A jumbo loan is a mortgage for more than the conforming loan limit set by the FHFA for your county. Because Fannie Mae and Freddie Mac don’t buy these loans, each lender sets its own guidelines.",
      },
      {
        q: "What is the conforming loan limit in Utah?",
        a: "The FHFA updates conforming loan limits every year, and they vary by county. Your loan officer will confirm the current limit for the county where you’re buying.",
      },
      {
        q: "Can I get a jumbo loan if I’m self-employed?",
        a: "Yes. Select programs allow self-employed borrowers to qualify for larger loan amounts using alternative income documentation, such as bank statements.",
      },
    ],
    related: ["self-employed-bank-statement-loans", "heloc-second-mortgages", "dscr-investor-loans"],
  },

  {
    slug: "heloc-second-mortgages",
    label: "HELOCs & Second Mortgages",
    title: "HELOCs, Second Mortgages & Cash-Out Refinancing in Utah | First Class Home Mortgage",
    description:
      "Access your home equity with a HELOC, fixed-rate second mortgage or cash-out refinance — including options that keep your existing first mortgage. South Jordan, Utah. NMLS #1843.",
    h1: "HELOCs, Second Mortgages & Home Equity Solutions",
    lede: ["Your home equity may provide financial flexibility. We offer:"],
    troyBullets: [
      "Rate-and-term refinancing",
      "Cash-out refinancing",
      "Home Equity Lines of Credit (HELOCs)",
      "Fixed-rate second mortgages",
      "Financing for home improvements and debt consolidation",
      "Options to access home equity while potentially preserving your existing first mortgage",
    ],
    whoItsFor: [
      "Homeowners planning a remodel or home improvement project",
      "Homeowners looking to consolidate other debts",
      "Homeowners who want to access equity without replacing their current first mortgage",
      "Homeowners who want to change their loan’s rate or term with a refinance",
    ],
    howItWorks: [
      {
        heading: "Keep your first mortgage, or replace it",
        body: [
          "A HELOC or a fixed-rate second mortgage is a separate loan that sits behind your existing first mortgage, so you can access equity while keeping your current first mortgage in place. A cash-out refinance replaces your first mortgage with a new, larger loan and gives you the difference in cash.",
        ],
      },
      {
        heading: "HELOC or fixed-rate second mortgage?",
        body: [
          "A HELOC is a revolving line of credit: you draw what you need, when you need it, during the draw period, and HELOC rates are typically variable. A fixed-rate second mortgage (sometimes called a home equity loan) gives you a lump sum up front with a fixed rate.",
          "The right choice depends on how you plan to use the money, how long you plan to stay in the home and how your current first mortgage compares to today’s options. Your loan officer will walk through the trade-offs with you.",
        ],
      },
    ],
    documents: [
      ...STANDARD_DOCS,
      "Your most recent mortgage statement",
      "Proof of homeowners insurance",
      "Income documentation (pay stubs, W-2s or tax returns)",
    ],
    caution:
      "HELOCs, second mortgages and cash-out refinances are secured by your home. Borrow only what you can comfortably repay.",
    faq: [
      {
        q: "What’s the difference between a HELOC and a home equity loan?",
        a: "A HELOC is a revolving line of credit you can draw from as needed, typically with a variable rate. A home equity loan, or fixed-rate second mortgage, provides a one-time lump sum with a fixed rate.",
      },
      {
        q: "Should I choose a HELOC or a cash-out refinance?",
        a: "A HELOC or second mortgage leaves your current first mortgage in place, while a cash-out refinance replaces it. If you’re happy with your current first mortgage, a second lien may make more sense; if you also want to change your first mortgage, a cash-out refinance may be the better fit.",
      },
      {
        q: "Can I use home equity for home improvements or debt consolidation?",
        a: "Yes. Home improvements and debt consolidation are two of the most common reasons homeowners access their equity.",
      },
      {
        q: "How much equity can I access?",
        a: "It depends on your home’s value, your current loan balance, your credit and the lender’s guidelines. Your loan officer can estimate your options after a quick review.",
      },
    ],
    secondaryCta: {
      label: "Get a fast HELOC quote",
      href: "https://flow.avenfoundry.com?i=3ed1d582-10ee-423c-923a-4d98a59722e9",
    },
    related: ["reverse-mortgages", "jumbo-loans", "self-employed-bank-statement-loans"],
  },

  {
    slug: "dscr-investor-loans",
    label: "DSCR & Investor Loans",
    title: "DSCR Loans & Real Estate Investor Financing in Utah | First Class Home Mortgage",
    description:
      "DSCR (Debt Service Coverage Ratio) loans and rental property financing that qualify investors primarily on a property’s rental income. Purchase and cash-out refinance. NMLS #1843.",
    h1: "DSCR Loans & Real Estate Investor Financing",
    lede: [
      "Grow your rental portfolio with financing built for investors. Select programs qualify borrowers primarily using a property’s rental income rather than traditional personal employment income.",
    ],
    troyBullets: [
      "DSCR (Debt Service Coverage Ratio) loans",
      "Rental and investment property financing",
      "Investment property purchase and cash-out refinancing",
      "Select programs that qualify borrowers primarily using property rental income rather than traditional personal employment income",
    ],
    whoItsFor: [
      "Real estate investors buying rental properties",
      "Investors with multiple properties whose tax returns don’t reflect their cash flow",
      "Investors pulling equity out of a rental with a cash-out refinance",
      "Self-employed investors who prefer not to document personal income",
    ],
    howItWorks: [
      {
        heading: "What DSCR means",
        body: [
          "The Debt Service Coverage Ratio compares a property’s rental income to its monthly housing costs — principal, interest, property taxes, insurance and any HOA dues. When the rent comfortably covers those costs, the property can help you qualify on its own cash flow.",
        ],
      },
      {
        heading: "How DSCR loans work",
        body: [
          "Because qualification focuses on the property, many DSCR programs don’t require personal tax returns, W-2s or pay stubs. Rental income is typically documented with a current lease or an appraiser’s rent estimate.",
          "DSCR loans are for investment properties only — not for a home you plan to live in. Guidelines vary by lender, so we compare options across multiple wholesale lenders for each property.",
        ],
      },
    ],
    documents: [
      ...STANDARD_DOCS,
      "Current lease agreements for the property, if it’s already rented",
      "Property details (address, property type, taxes, insurance and HOA dues)",
      "LLC or entity documents, if you plan to close in a business name and the program allows it",
    ],
    faq: [
      {
        q: "What is a DSCR loan?",
        a: "A DSCR (Debt Service Coverage Ratio) loan is investment property financing that qualifies you primarily on the property’s rental income compared to its monthly housing costs, rather than on your personal employment income.",
      },
      {
        q: "Do DSCR loans require tax returns?",
        a: "Many DSCR programs do not require personal tax returns, W-2s or pay stubs, because qualification focuses on the property’s rental income. Requirements vary by lender.",
      },
      {
        q: "Can I use a DSCR loan for my primary residence?",
        a: "No. DSCR loans are designed for investment and rental properties only.",
      },
      {
        q: "Can I close in an LLC?",
        a: "Some DSCR programs allow investors to close in the name of an LLC or other business entity. Your loan officer can tell you which programs allow it.",
      },
    ],
    related: ["self-employed-bank-statement-loans", "heloc-second-mortgages", "jumbo-loans"],
  },

  {
    slug: "reverse-mortgages",
    label: "Reverse Mortgages",
    title: "Reverse Mortgages & Retirement Planning in Utah | First Class Home Mortgage",
    description:
      "Reverse mortgages for eligible homeowners: how they work, eligibility, counseling and your ongoing responsibilities. We coordinate with your financial advisor, CPA and estate attorney. NMLS #1843.",
    h1: "Reverse Mortgages & Retirement Planning",
    lede: [
      "For eligible homeowners, reverse mortgages may provide additional financial flexibility during retirement. We can help you explore ways to access home equity, improve cash flow and support retirement goals. We welcome the opportunity to coordinate with your financial advisor, CPA and estate planning attorney when evaluating mortgage strategies.",
    ],
    troyBullets: [],
    whoItsFor: [
      "Homeowners age 62 or older, for the FHA-insured Home Equity Conversion Mortgage (HECM)",
      "Retirees who want to supplement cash flow or create a financial cushion",
      "Homeowners who plan to stay in their home long term",
      "Buyers age 62 or older purchasing a new home with a HECM for Purchase",
    ],
    howItWorks: [
      {
        heading: "How a reverse mortgage works",
        body: [
          "A reverse mortgage lets eligible homeowners convert part of their home equity into funds without a required monthly mortgage payment. You keep the title to your home. Interest and fees are added to the loan balance over time, so the balance grows rather than shrinks.",
          "The loan generally becomes due when the last borrower sells the home, permanently moves out or passes away. At that point the home can be sold, or heirs can pay off the loan and keep it.",
        ],
      },
      {
        heading: "Your responsibilities",
        body: [
          "You must continue to live in the home as your primary residence, pay property taxes, homeowners insurance and any HOA dues, and keep the home in good repair. Not meeting these obligations can cause the loan to become due.",
        ],
      },
      {
        heading: "Counseling and planning",
        body: [
          "Before applying for a HECM, borrowers must complete a counseling session with a HUD-approved counselor, who explains how the loan works and the alternatives. We encourage you to involve your family, financial advisor, CPA and estate planning attorney — and we’re glad to coordinate with them.",
        ],
      },
    ],
    documents: [
      "Government-issued photo ID",
      "Your most recent mortgage statement, if you have a mortgage",
      "Property tax and homeowners insurance information",
      "A HUD-approved counseling certificate (completed before applying for a HECM)",
    ],
    caution:
      "A reverse mortgage is a loan secured by your home. You must keep paying property taxes, homeowners insurance and HOA dues and maintain the home, and the loan balance grows over time. Talk with your family and advisors before deciding.",
    faq: [
      {
        q: "Will I still own my home?",
        a: "Yes. You keep the title to your home. You must continue to live there as your primary residence, pay property taxes, homeowners insurance and HOA dues, and maintain the property.",
      },
      {
        q: "What happens to my home when I pass away?",
        a: "The loan becomes due. Your heirs can sell the home and keep any remaining equity after the loan is repaid, or they can pay off the loan and keep the home. With an FHA-insured HECM, the amount owed generally won’t exceed the home’s value when it’s sold.",
      },
      {
        q: "Is counseling required?",
        a: "Yes. HECM borrowers must complete a session with a HUD-approved housing counselor before applying.",
      },
      {
        q: "Can I use a reverse mortgage to buy a home?",
        a: "Yes. A HECM for Purchase lets eligible buyers age 62 or older buy a new primary residence using a reverse mortgage.",
      },
    ],
    related: ["heloc-second-mortgages", "jumbo-loans", "first-time-homebuyer-down-payment-assistance"],
  },
];

export const programSlugs = programPages.map((p) => p.slug);

export function getProgramPage(slug: string): ProgramPage | undefined {
  return programPages.find((p) => p.slug === slug);
}
