import CursorCharacter from "./CursorCharacter";
import TypingText from "./TypingText";
import { site } from "@/data/site";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="top" aria-label="Intro">
      <div className={styles.text}>
        <div className={styles.tag}><span className={styles.dot} />Available for freelance projects</div>
        <p className={styles.hey}>Hey there, I&apos;m</p>
        <h1 className={styles.h1}>Zain Ul<br /><span>Aabideen</span></h1>
        <p className={styles.role}><span className="sr-only">{site.role}: web apps, SaaS, dashboards, CRMs, AI automation, Shopify and WordPress. </span><span aria-hidden="true"><TypingText words={site.typing} /></span></p>
        <p className={styles.lead}>{site.role} from {site.location.split(",")[0]}. {site.intro}</p>
        <div className={styles.cta}>
          <a href="#contact" className="btn btn-primary">Start a project</a>
          <a href="#services" className="btn btn-outline">What I build</a>
        </div>
      </div>
      <CursorCharacter />
      <div className={styles.scroll}>SCROLL ↓</div>
    </section>
  );
}
