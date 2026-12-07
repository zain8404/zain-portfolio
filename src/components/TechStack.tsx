import { stack } from "@/data/site";
import styles from "./Sections.module.css";

export default function TechStack() {
  return (
    <section id="stack" className="section">
      <div className="eyebrow reveal">Tech stack</div>
      <h2 className="h2 reveal">Tools I work with <em>every day</em></h2>
      <div className={`${styles.stack} reveal`}>
        {stack.map((t) => <span key={t} className={styles.pill} data-hover>{t}</span>)}
      </div>
    </section>
  );
}
