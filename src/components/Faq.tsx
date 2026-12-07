import { faqs } from "@/data/site";
import styles from "./Sections.module.css";

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className="eyebrow reveal">FAQ</div>
      <h2 className="h2 reveal">Questions clients <em>usually ask</em></h2>
      <div className={styles.faq}>
        {faqs.map((f) => (
          <details key={f.q} className={`${styles.faqItem} reveal`}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
