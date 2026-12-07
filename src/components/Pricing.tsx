import { pricing } from "@/data/site";
import styles from "./Sections.module.css";

export default function Pricing() {
  if (!pricing.length) return null;
  return (
    <section id="pricing" className="section">
      <div className="eyebrow reveal">Pricing</div>
      <h2 className="h2 reveal">Clear <em>starting prices</em></h2>
      <div className={styles.highlights}>
        {pricing.map((p) => (
          <div key={p.title} className={`${styles.hl} reveal`}>
            <h3>{p.title}</h3>
            <b className={styles.price}>{p.price}</b>
            <p>{p.timeline}</p>
            <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
