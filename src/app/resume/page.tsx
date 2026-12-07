import type { Metadata } from "next";
import { site } from "@/data/site";
import { cv } from "@/data/cv";
import PrintButton from "@/components/PrintButton";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "CV / Resume",
  description: `CV of ${site.name}, ${cv.title}: experience, projects, skills and education.`,
  alternates: { canonical: "/resume" },
};

export default function Resume() {
  return (
    <main className={styles.page}>
      <div className={styles.bar}>
        <a href="/">← Back to portfolio</a>
        <PrintButton />
      </div>
      <article className={styles.cv}>
        <header>
          <h1>{cv.name}</h1>
          <p className={styles.role}>{cv.title}</p>
          <p className={styles.contact}>{site.email} · {site.location}</p>
          <p className={styles.contact}>
            <a href={site.linkedin}>linkedin.com/in/zain-ul-aabideen-dev</a> · <a href={site.github}>github.com/zain8404</a>
          </p>
        </header>

        <h2>Professional Summary</h2>
        <p>{cv.summary}</p>

        <h2>Education</h2>
        <div className={styles.head}><b>{cv.education.degree}</b><span>{cv.education.year}</span></div>
        <ul><li>Relevant Coursework: {cv.education.coursework}</li></ul>

        <h2>Technical Skills</h2>
        <dl className={styles.skills}>
          {cv.skills.map(([k, v]) => (<div key={k}><dt>{k}:</dt> <dd>{v}</dd></div>))}
        </dl>

        <h2>Work Experience</h2>
        {cv.experience.map((e) => (
          <section key={e.company} className={styles.block}>
            <div className={styles.head}><b>{e.company}</b><span>{e.dates}</span></div>
            <div className={styles.sub}>{e.role}</div>
            <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        ))}

        <h2>Projects</h2>
        {cv.projects.map((p) => (
          <section key={p.title} className={styles.block}>
            <b>{p.title}</b>
            <div className={styles.sub}>{p.stack}</div>
            <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        ))}
      </article>
    </main>
  );
}
