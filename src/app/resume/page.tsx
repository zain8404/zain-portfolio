import type { Metadata } from "next";
import { site } from "@/data/site";
import JsonLd from "@/components/JsonLd";
import PrintButton from "@/components/PrintButton";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "CV / Resume",
  description: `CV of ${site.name}, Full Stack MERN Developer: experience, projects, skills and education.`,
  alternates: { canonical: "/resume" },
};

// Shows the original CV PDF exactly as it is (pages rendered from Zain_Resume.pdf).
const crumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "CV / Resume", item: `${site.url}/resume` },
  ],
};

export default function Resume() {
  return (
    <main className={styles.page}>
      <JsonLd data={crumbLd} />
      <div className={styles.bar}>
        <a href="/">← Back to portfolio</a>
        <PrintButton />
      </div>
      <div className={styles.pages}>
        {[1, 2].map((n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={n} src={`/cv/page-${n}.svg`} alt={`Zain-Ul-Aabideen CV, page ${n} of 2`} className={styles.sheet} loading={n === 1 ? "eager" : "lazy"} width={1241} height={1754} />
        ))}
      </div>
    </main>
  );
}
