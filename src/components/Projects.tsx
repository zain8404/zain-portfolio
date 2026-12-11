import { projects } from "@/data/site";
import styles from "./Projects.module.css";
import ProjectGallery from "./ProjectGallery";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="eyebrow reveal">Case studies</div>
      <h2 className="h2 reveal">Selected <em>projects</em></h2>
      <div className={styles.grid}>
        {projects.map((p, i) => (
          <article key={p.slug} className={`${styles.card} reveal`} data-hover>
            <div className={styles.top}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <span className={styles.type}>{p.type}</span>
            </div>
            {p.images && p.images.length > 0 ? (
              <ProjectGallery title={p.title} images={p.images} />
            ) : p.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image} alt={`${p.title} screenshot`} className={styles.shot} loading="lazy" />
            )}
            <h3>{p.title}</h3>
            <dl className={styles.meta}>
              <dt>Problem</dt><dd>{p.problem}</dd>
              <dt>My role</dt><dd>{p.role}</dd>
              <dt>Result</dt><dd>{p.result}</dd>
            </dl>
            <details className={styles.more}>
              <summary>What I built</summary>
              <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </details>
            <div className={styles.stack}>{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
            {(p.liveUrl || p.githubUrl) && (
              <div className={styles.links}>
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">Live site ↗</a>}
                {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
