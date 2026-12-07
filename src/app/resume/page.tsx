import type { Metadata } from "next";
import { site } from "@/data/site";
import PrintButton from "@/components/PrintButton";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "CV / Resume",
  description: `CV of ${site.name}, Full Stack MERN Developer: experience, projects, skills and education.`,
  alternates: { canonical: "/resume" },
};

// Shows the original CV PDF exactly as it is (pages rendered from Zain_Resume.pdf).
export default function Resume() {
  return (
    <main className={styles.page}>
      <div className={styles.bar}>
        <a href="/">← Back to portfolio</a>
        <PrintButton />
      </div>
      <div className={styles.pages}>
        {[1, 2].map((n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={n} src={`/cv/page-${n}.svg`} alt={`Zain-Ul-Aabideen CV, page ${n} of 2`} className={styles.sheet} width={1241} height={1754} />
        ))}
      </div>
    </main>
  );
}
