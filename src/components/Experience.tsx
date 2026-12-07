import { experience, education } from "@/data/site";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className={`section ${styles.wrap}`}>
      <div className="eyebrow reveal">Experience</div>
      <h2 className="h2 reveal">Where I&apos;ve <em>worked</em></h2>
      <ol className={styles.timeline}>
        {experience.map((e) => (
          <li key={e.company} className={`${styles.item} reveal`}>
            <div className={styles.when}>{e.dates}</div>
            <div>
              <h3>{e.company} <span>· {e.place}</span></h3>
              <div className={styles.role}>{e.role}</div>
              <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </li>
        ))}
        <li className={`${styles.item} reveal`}>
          <div className={styles.when}>{education.year}</div>
          <div>
            <h3>{education.degree}</h3>
            <div className={styles.role}>{education.school}</div>
          </div>
        </li>
      </ol>
      <div className="reveal" style={{ marginTop: 36 }}>
        <a href="/resume" className="btn btn-outline">View / download CV</a>
      </div>
    </section>
  );
}
