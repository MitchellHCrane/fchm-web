import { shared, telHref } from "@config/site";
import { companyContent } from "@content/company";

const btnPrimary =
  "inline-flex items-center justify-center rounded-md bg-[#f5bb54] px-5 py-3 text-lg font-semibold text-white shadow-sm hover:bg-[#f5bb54]/85";
const btnSecondary =
  "inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-lg font-semibold text-[#004e82] ring-1 ring-white/60 hover:bg-gray-100";

/** Big "get prequalified / call / contact" block used on every program page. */
export function ProgramCta({ heading, text }: { heading?: string; text?: string }) {
  const [main, branch] = shared.company.offices;
  return (
    <section className="bg-[#004e82] px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          {heading ?? "Talk with a First Class Home Mortgage loan officer"}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
          {text ?? "Contact First Class Home Mortgage today for a personalized mortgage consultation."}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={companyContent.applicationUrl} target="_blank" rel="noreferrer" className={btnPrimary}>
            Get Prequalified
          </a>
          {main && (
            <a href={telHref(main.phone)} className={btnSecondary}>
              Call {main.phone}
            </a>
          )}
          <a href="/contact/" className={btnSecondary}>
            Contact Us
          </a>
        </div>
        {branch && (
          <p className="mt-6 text-white/80">
            {branch.label}:{" "}
            <a href={telHref(branch.phone)} className="font-semibold text-white underline">
              {branch.phone}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

/** Phone-only sticky bar so the two main actions are always one tap away.
 *  `sticky` (not `fixed`): render it as the LAST child of the page's content
 *  wrapper, so it rides along the bottom of the screen and then scrolls away
 *  above the footer instead of covering it. */
export function StickyProgramCta() {
  const [main] = shared.company.offices;
  return (
    <div className="sticky bottom-0 z-40 flex gap-2 border-t border-gray-200 bg-white/95 p-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
      {main && (
        <a
          href={telHref(main.phone)}
          className="flex-1 rounded-md bg-[#004e82] py-3 text-center font-semibold text-white"
        >
          Call
        </a>
      )}
      <a
        href={companyContent.applicationUrl}
        target="_blank"
        rel="noreferrer"
        className="flex-1 rounded-md bg-[#f5bb54] py-3 text-center font-semibold text-white"
      >
        Get Prequalified
      </a>
    </div>
  );
}

/** Visible breadcrumb trail (mirrors the BreadcrumbList schema). */
export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <a href={item.href} className="hover:text-[#004e82] hover:underline">
                {item.name}
              </a>
            ) : (
              <span aria-current="page" className="text-gray-700">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
