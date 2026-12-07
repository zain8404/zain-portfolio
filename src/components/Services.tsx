import { services } from "@/data/site";
import styles from "./Sections.module.css";

export default function Services() {
  return (
    <section id="services" className={`section ${styles.tinted}`}>
      <div className="eyebrow reveal">Services</div>
      <h2 className="h2 reveal">What I can <em>build for you</em></h2>
      <div className={styles.services}>
        {services.map((s, i) => (
          <div key={s.title} className={`${styles.svc} reveal`} data-hover style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
            <div className={styles.num}>0{i + 1}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className={styles.arrow}>↗</span>
          </div>
        ))}
      </div>
    </section>
  );
}
