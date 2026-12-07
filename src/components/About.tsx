import { about } from "@/data/site";
import StatCard from "./StatCard";
import styles from "./Sections.module.css";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="eyebrow reveal">About me</div>
      <h2 className="h2 reveal">I turn messy business ideas into <em>clean, working software.</em></h2>
      <div className={styles.about}>
        <div className="reveal">
          {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className={`${styles.stats} reveal`}>
          {about.stats.map((s) => <StatCard key={s.label} {...s} />)}
        </div>
      </div>
    </section>
  );
}
