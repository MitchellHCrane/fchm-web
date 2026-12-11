import type { Officer } from "@content/schema";
import { companyLicenseLines, shared, telHref } from "@config/site";
import styles from "./Footer.module.css";

/** Ported from troywarner/src/Components/Footer.js — now data-driven. */
export function Footer({ officer }: { officer: Officer }) {
  // Both company offices, unless the officer record overrides the address
  // (e.g. an officer working out of another state's branch).
  const offices = officer.address
    ? [{ id: "officer", label: shared.company.legalName, address: officer.address }]
    : shared.company.offices;
  const fax = officer.fax ?? shared.company.fax;

  return (
    <footer className={styles.footer}>
      <div className={styles.footerDiv}>
        <div className={styles.footerGridItem}>
          <h3 className={styles.footerH3}>Contact</h3>
          <p className={styles.footerP}>
            Phone: <a href={telHref(officer.phone)}>{officer.phone}</a>
          </p>
          {fax && <p className={styles.footerP}>Fax: {fax}</p>}
          <p className={styles.footerP}>
            Email: <a href={`mailto:${officer.email}`}>{officer.email}</a>
          </p>
          {officer.social && (
            <p className={styles.footerP}>
              {(
                [
                  ["Facebook", officer.social.facebook],
                  ["Instagram", officer.social.instagram],
                  ["LinkedIn", officer.social.linkedin],
                ] as const
              )
                .filter(([, href]) => href)
                .map(([label, href], i) => (
                  <span key={label}>
                    {i > 0 ? " · " : ""}
                    <a href={href} target="_blank" rel="noreferrer">
                      {label}
                    </a>
                  </span>
                ))}
            </p>
          )}
        </div>

        <div className={styles.footerGridItem}>
          <h3 className={styles.footerH3}>License Info</h3>
          <p className={styles.footerP}>
            {officer.name} (NMLS #{officer.nmls})
          </p>
          {companyLicenseLines({ includePrincipal: false }).map((line) => (
            <p key={line} className={styles.footerP}>
              {line}
            </p>
          ))}
          <p className={styles.footerP}>
            <a href={shared.company.nmlsConsumerAccessUrl} target="_blank" rel="noreferrer">
              NMLS Consumer Access
            </a>
          </p>
        </div>

        <div className={styles.footerGridItem}>
          <h3 className={styles.footerH3}>Offices</h3>
          {offices.map((office) => (
            <address key={office.id} className={styles.footerAddress}>
              <p className={styles.footerP}>
                <strong>{office.label}</strong>
              </p>
              <p className={styles.footerP}>
                <a href={office.address.mapsUrl} target="_blank" rel="noreferrer">
                  {office.address.line1}
                  <br />
                  {office.address.line2}
                </a>
              </p>
              {"phone" in office && (
                <p className={styles.footerP}>
                  {office.phoneLabel}: <a href={telHref(office.phone)}>{office.phone}</a>
                </p>
              )}
            </address>
          ))}
        </div>
      </div>
    </footer>
  );
}
