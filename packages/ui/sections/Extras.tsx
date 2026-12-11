import type { Officer } from "@content/schema";

/** Lightweight optional sections. Port richer markup/CSS from the source repos
 *  (calebAdams = testimonials, ericPoulson = introVideo/socialVerse,
 *  troyReferralSite = faq/howItWorks) in a later pass. */

export function IntroVideo({ officer }: { officer: Officer }) {
  if (!officer.introVideo) return null;
  return (
    <section style={{ margin: "64px 8%", textAlign: "center" }}>
      <video
        controls
        preload="none"
        poster={officer.introVideo.poster}
        style={{ width: "100%", maxWidth: 720, borderRadius: "var(--radius-md)" }}
      >
        <source src={officer.introVideo.src} />
      </video>
    </section>
  );
}

export function Testimonials({ officer }: { officer: Officer }) {
  if (!officer.testimonials?.length) return null;
  return (
    <section style={{ margin: "64px 8%" }}>
      <h2 style={{ textAlign: "center", fontSize: 36 }}>What clients say</h2>
      <div
        style={{
          display: "grid",
          gap: 24,
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          marginTop: 32,
        }}
      >
        {officer.testimonials.map((t, i) => (
          <blockquote
            key={i}
            style={{
              background: "#fff",
              borderRadius: "var(--radius-md)",
              padding: 24,
              boxShadow: "0 8px 16px rgba(145,149,157,0.3)",
            }}
          >
            <p style={{ marginTop: 0 }}>“{t.quote}”</p>
            <footer style={{ marginTop: 16, fontWeight: 900 }}>
              — {t.author}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export function Faq({ officer }: { officer: Officer }) {
  if (!officer.faq?.length) return null;
  return (
    <section style={{ margin: "64px 8%" }}>
      <h2 style={{ textAlign: "center", fontSize: 36 }}>
        Frequently asked questions
      </h2>
      <div style={{ marginTop: 32 }}>
        {officer.faq.map((item, i) => (
          <details key={i} style={{ marginBottom: 16 }}>
            <summary style={{ fontWeight: 900, cursor: "pointer" }}>
              {item.q}
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** "About" section: the officer's full bio, verified highlight tiles and
 *  education. Plain server-rendered HTML so search and AI crawlers read it. */
export function About({ officer }: { officer: Officer }) {
  const paragraphs = Array.isArray(officer.bio) ? officer.bio : [officer.bio];
  return (
    <section id="about" style={{ margin: "64px auto", maxWidth: 1024, padding: "0 8%" }}>
      <h2 style={{ textAlign: "center", fontSize: 36 }}>About {officer.firstName}</h2>

      {officer.highlights?.length ? (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "32px 0",
            display: "grid",
            gap: 16,
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          }}
        >
          {officer.highlights.map((h) => (
            <li
              key={h.label}
              style={{
                background: "#fff",
                borderRadius: "var(--radius-md)",
                padding: "20px 16px",
                textAlign: "center",
                boxShadow: "0 8px 16px rgba(145,149,157,0.3)",
              }}
            >
              <span style={{ display: "block", fontSize: 30, fontWeight: 900, color: "var(--color-primary-dark)" }}>
                {h.value}
              </span>
              <span style={{ display: "block", marginTop: 4, fontSize: 14 }}>{h.label}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {paragraphs.map((p, i) => (
        <p key={i} style={{ lineHeight: 1.6 }}>
          {p}
        </p>
      ))}

      {officer.education?.length || officer.licensedStates?.length ? (
        <dl style={{ marginTop: 24, lineHeight: 1.6 }}>
          {officer.education?.length ? (
            <>
              <dt style={{ fontWeight: 900 }}>Education</dt>
              {officer.education.map((e) => (
                <dd key={e.school + e.credential} style={{ margin: 0 }}>
                  {e.credential}, {e.school}
                </dd>
              ))}
            </>
          ) : null}
          {officer.licensedStates?.length ? (
            <>
              <dt style={{ fontWeight: 900, marginTop: 12 }}>Licensed in</dt>
              <dd style={{ margin: 0 }}>{officer.licensedStates.join(", ")}</dd>
            </>
          ) : null}
          <dt style={{ fontWeight: 900, marginTop: 12 }}>NMLS</dt>
          <dd style={{ margin: 0 }}>#{officer.nmls}</dd>
        </dl>
      ) : null}
    </section>
  );
}
