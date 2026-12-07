import { site } from "@/data/site";
import styles from "./Sections.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span>{site.location} · Working worldwide</span>
    </footer>
  );
}
