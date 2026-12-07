import { testimonials, site } from "@/data/site";
import styles from "./Sections.module.css";

export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section id="reviews" className="section">
      <div className="eyebrow reveal">Client reviews</div>
      <h2 className="h2 reveal">What clients <em>say</em></h2>
      <p className="reveal" style={{ color: "var(--muted)", margin: "-10px 0 28px", fontWeight: 600 }}>
        ★ 5.0 on Fiverr from a repeat US client ·{" "}
        {site.fiverr && <a href={site.fiverr} target="_blank" rel="noopener noreferrer" style={{ color: "var(--coral)" }}>See reviews ↗</a>}
      </p>
      <div className={styles.highlights}>
        {testimonials.map((t) => (
          <figure key={t.name + t.project} className={`${styles.hl} reveal`}>
            <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption><b>{t.name}</b> · {t.project}{t.source ? ` · ${t.source}` : ""}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
