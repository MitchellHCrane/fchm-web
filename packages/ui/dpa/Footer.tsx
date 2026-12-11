import { companyLicenseLines, shared, telHref } from "@config/site";

/** Ported from dpa-1stclass/src/app/components/Footer.tsx. Contact/office/
 *  license data comes from packages/config/site.ts (shared with every tier). */
export function Footer() {
  const { offices, emails, fax } = shared.company;
  const link = "text-[#2ca4f2] cursor-pointer";
  return (
    <footer className="pb-9 bg-[#004e82] w-full mt-40">
      <div className="grid max-w-[1024px] md:grid-cols-3 justify-center text-center px-0 md:px-0 md:py-16 gap-12 mx-auto">
        <div className="mt-8 md:mt-0 mx-8 md:mx-0 space-y-2">
          <h3 className="text-white text-lg mb-2">Contact</h3>
          {offices.map((office) => (
            <p key={office.id} className="text-white text-sm leading-4 m-0">
              {office.phoneLabel}: <a href={telHref(office.phone)} className={link}>{office.phone}</a>
            </p>
          ))}
          {emails.map((email) => (
            <p key={email} className="text-white text-sm leading-4 m-0">
              Email: <a className={link} href={`mailto:${email}`}>{email}</a>
            </p>
          ))}
          <p className="text-white text-sm leading-4 m-0">
            Fax: <span className="text-[#2ca4f2]">{fax}</span>
          </p>
        </div>
        <div className="mt-8 md:mt-0 mx-8 md:mx-0 space-y-2">
          <h3 className="text-white text-lg mb-2">License Info</h3>
          {companyLicenseLines().map((line) => (
            <p key={line} className="text-white text-sm leading-4 m-0">{line}</p>
          ))}
          <p className="text-sm leading-4 m-0">
            <a className={link} href={shared.company.nmlsConsumerAccessUrl} target="_blank" rel="noreferrer">
              NMLS Consumer Access
            </a>
          </p>
          <a className={`${link} text-sm`} href={`${shared.links.companySite}/privacy-policy`}>
            Privacy Policy
          </a>
        </div>
        <div className="mt-8 md:mt-0 mx-8 md:mx-0 space-y-3">
          <h3 className="text-white text-lg mb-2">Offices</h3>
          {offices.map((office) => (
            <address key={office.id} className="not-italic text-white text-sm leading-4 m-0">
              <span className="font-semibold">{office.label}</span>
              <br />
              <a href={office.address.mapsUrl} target="_blank" rel="noreferrer" className={link}>
                {office.address.line1},
                <br /> {office.address.line2}
              </a>
            </address>
          ))}
        </div>
      </div>
    </footer>
  );
}
