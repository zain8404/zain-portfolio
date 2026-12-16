import { navLinks, site } from "@/data/site";
import SocialLinks from "./SocialLinks";
import { servicePages } from "@/data/servicePages";
import styles from "./Sections.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footCol}>
        <b className={styles.footLogo}>zain<span>.</span></b>
        <span>{site.role} · {site.location}</span>
        <span>{site.available ? "● Available for freelance projects" : "Currently fully booked"}</span>
      </div>
      <nav className={styles.footNav} aria-label="Footer">
        {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        <a href="/hire">Hire me</a>
        <a href="/resume">CV</a>
        <a href="/#contact">Contact</a>
        <a href="/privacy">Privacy</a>
      </nav>
      <nav className={styles.footNav} aria-label="Services">
        {servicePages.map((p) => <a key={p.slug} href={`/services/${p.slug}`}>{p.keyword}</a>)}
      </nav>
      <SocialLinks className={styles.footNav} />
      <span className={styles.copy}>© {new Date().getFullYear()} {site.name}</span>
    </footer>
  );
}
