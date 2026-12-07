import { about, education } from "@/data/site";
import StatCard from "./StatCard";
import styles from "./Sections.module.css";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="eyebrow reveal">About me</div>
      <h2 className="h2 reveal">I turn messy business ideas into <em>clean, working software.</em></h2>
      <div className={styles.about}>
        <div className="reveal">
          <div className={styles.photoRow}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/zain-ul-aabideen.jpg" alt="Zain Ul Aabideen, Full-Stack MERN developer" className={styles.photo} width={140} height={140} />
            <div>
              <b className={styles.photoName}>Zain Ul Aabideen</b>
              <span className={styles.photoSub}>{education.degree} · {education.school} ({education.year})</span>
            </div>
          </div>
          {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className={`${styles.stats} reveal`}>
          {about.stats.map((s) => <StatCard key={s.label} {...s} />)}
        </div>
      </div>
    </section>
  );
}
