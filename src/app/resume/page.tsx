import type { Metadata } from "next";
import { site, experience, education, projects, stack } from "@/data/site";
import PrintButton from "@/components/PrintButton";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "CV / Resume",
  description: `CV of ${site.name}, ${site.role}: experience, projects, skills and education.`,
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
          <h1>{site.name}</h1>
          <p className={styles.role}>{site.role}</p>
          <p className={styles.contact}>{site.email} · {site.location} · {site.linkedin.replace("https://www.", "")} · {site.github.replace("https://", "")}</p>
        </header>
        <h2>Experience</h2>
        {experience.map((e) => (
          <section key={e.company} className={styles.block}>
            <div className={styles.head}><b>{e.company} · {e.place}</b><span>{e.dates}</span></div>
            <div className={styles.sub}>{e.role}</div>
            <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        ))}
        <h2>Projects</h2>
        {projects.map((p) => (
          <section key={p.slug} className={styles.block}>
            <div className={styles.head}><b>{p.title}</b><span>{p.type}</span></div>
            <div className={styles.sub}>{p.stack.join(" · ")}</div>
            <ul>{p.highlights.slice(0, 2).map((h) => <li key={h}>{h}</li>)}</ul>
          </section>
        ))}
        <h2>Skills</h2>
        <p>{stack.join(" · ")}</p>
        <h2>Education</h2>
        <div className={styles.head}><b>{education.degree} · {education.school}</b><span>{education.year}</span></div>
      </article>
    </main>
  );
}
