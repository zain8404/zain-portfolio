"use client";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <a href="/#top" className={styles.logo}>{site.shortName}<span>.</span>dev</a>
      <ul className={`${styles.links} ${open ? styles.open : ""}`}>
        {navLinks.map((l) => (
          <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
        ))}
      </ul>
      <div className={styles.right}>
        <a href="/#contact" className="btn btn-primary" style={{ padding: "10px 20px", fontSize: 14 }}>Let&apos;s talk</a>
        <button className={styles.burger} aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </nav>
  );
}
