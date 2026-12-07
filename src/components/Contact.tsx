import { site } from "@/data/site";
import ContactForm from "./ContactForm";
import SocialLinks from "./SocialLinks";
import styles from "./Sections.module.css";

export default function Contact() {
  return (
    <section id="contact" className={`${styles.contact} reveal`}>
      <div className="eyebrow" style={{ color: "var(--peach)" }}>Got a project?</div>
      <h2 className="h2" style={{ margin: "0 auto 24px" }}>Let&apos;s build something <span style={{ color: "var(--coral)" }}>great</span> together.</h2>
      <p>Tell me what you need. I usually reply within 24 hours.</p>
      <ContactForm />
      <div className={styles.contactCta} style={{ marginTop: 36 }}>
        <a className={`btn ${styles.btnLight}`} href={`mailto:${site.email}`}>{site.email}</a>
        {site.bookCallUrl && <a className="btn btn-primary" href={site.bookCallUrl} target="_blank" rel="noopener noreferrer">Book a call</a>}
      </div>
      <SocialLinks className={styles.socials} />
    </section>
  );
}
