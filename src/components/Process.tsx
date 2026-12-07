import { process } from "@/data/site";
import styles from "./Sections.module.css";

export default function Process() {
  return (
    <section id="process" className={`section ${styles.tinted}`}>
      <div className="eyebrow reveal">How I work</div>
      <h2 className="h2 reveal">Simple process, <em>no surprises</em></h2>
      <div className={styles.process}>
        {process.map((s, i) => (
          <div key={s.title} className={`${styles.step} reveal`}>
            <span className={styles.stepNum}>0{i + 1}</span>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
