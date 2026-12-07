import { marquee } from "@/data/site";
import styles from "./Sections.module.css";

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className={styles.marquee} aria-hidden>
      <div className={styles.track}>
        {items.map((m, i) => (
          <span key={i}>{m}<b>✦</b></span>
        ))}
      </div>
    </div>
  );
}
