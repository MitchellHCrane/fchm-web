import { companyLicenseLines, shared, telHref } from "@config/site";
import styles from "./Footer.module.css";

/** Ported from troyReferralSite/src/Components/Footer.js. Contact/office/
 *  license data comes from packages/config/site.ts (shared with every tier). */
export function Footer() {
  const { offices, emails, fax } = shared.company;
  return (
    <footer className={styles.footer}>
      <div className={styles.footerDiv}>
        <div className={styles.footerGridItem}>
          <h3 className={styles.footerH3}>Contact</h3>
          {offices.map((office) => (
            <p key={office.id} className={styles.footerP}>
              {office.phoneLabel}: <a href={telHref(office.phone)}>{office.phone}</a>
            </p>
          ))}
          {emails.map((email) => (
            <p key={email} className={styles.footerP}>
              Email: <a href={`mailto:${email}`}>{email}</a>
            </p>
          ))}
          <p className={styles.footerP}>Fax: {fax}</p>
        </div>
        <div className={styles.footerGridItem}>
          <h3 className={styles.footerH3}>License Info</h3>
          {companyLicenseLines().map((line) => (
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
          <p className={styles.footerP}>
            <a href={shared.links.companySite} target="_blank" rel="noreferrer">
              {shared.company.legalName}
            </a>
          </p>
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
            </address>
          ))}
        </div>
      </div>
    </footer>
  );
}
