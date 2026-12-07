import { highlights } from "@/data/site";
import styles from "./Sections.module.css";

export default function Highlights() {
  return (
    <section className="section" aria-labelledby="why-me">
      <div className="eyebrow reveal">Why work with me</div>
      <h2 id="why-me" className="h2 reveal">What I bring <em>to your project</em></h2>
      <div className={styles.highlights}>
        {highlights.map((h) => (
          <div key={h.title} className={`${styles.hl} reveal`}>
            <h3>{h.title}</h3>
            <p>{h.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
