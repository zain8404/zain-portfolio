import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site, projects, testimonials, process } from "@/data/site";
import { servicePages } from "@/data/servicePages";
import JsonLd from "@/components/JsonLd";
import styles from "./service.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = servicePages.find((s) => s.slug === slug);
  if (!p) return {};
  const url = `/services/${p.slug}`;
  return {
    title: { absolute: `${p.title} | ${site.name}` },
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.title, description: p.description, url, type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}, Full-Stack MERN Developer` }] },
    twitter: { card: "summary_large_image", title: p.title, description: p.description },
  };
}

export default async function ServicePageView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = servicePages.find((s) => s.slug === slug);
  if (!p) notFound();
  const related = p.projects.map((s) => projects.find((x) => x.slug === s)).filter(Boolean) as typeof projects;
  const review = testimonials[0];
  const pageUrl = `${site.url}/services/${p.slug}`;

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: p.keyword,
        serviceType: p.keyword,
        description: p.description,
        url: pageUrl,
        areaServed: "Worldwide",
        provider: { "@id": `${site.url}/#person` },
        ...(p.offer
          ? { offers: { "@type": "Offer", name: p.offer.name, description: p.offer.text, price: p.offer.price, priceCurrency: "USD", url: pageUrl, availability: "https://schema.org/InStock" } }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#services` },
          { "@type": "ListItem", position: 3, name: p.keyword, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main className={styles.page}>
      <JsonLd data={ld} />
      <nav className={styles.crumbs} aria-label="Breadcrumb">
        <a href="/">Home</a> <span>/</span> <a href="/#services">Services</a> <span>/</span> <b>{p.keyword}</b>
      </nav>

      <header className={styles.hero}>
        <p className="eyebrow">{site.name} · {site.location}</p>
        <h1 className={styles.h1}>{p.h1}</h1>
        {p.intro.map((t) => <p key={t} className={styles.lead}>{t}</p>)}
        <div className={styles.ctas}>
          <a className="btn btn-primary" href="/#contact">Start a project</a>
          {site.fiverr && <a className="btn btn-outline" href={site.fiverr} target="_blank" rel="noopener">Hire me on Fiverr</a>}
        </div>
      </header>

      <section className={styles.block}>
        <h2 className={styles.h2}>What I build</h2>
        <div className={styles.grid}>
          {p.build.map((b) => (
            <article key={b.title} className={styles.card}>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </article>
          ))}
        </div>
      </section>

      {p.offer && (
        <section className={styles.block}>
          <h2 className={styles.h2}>Price and timeline</h2>
          <article className={styles.card}>
            <h3>{p.offer.name} — from ${p.offer.price}</h3>
            <p>{p.offer.text}</p>
            <p>{p.offer.timeline}. Final price depends on scope and is agreed before work starts. I reply within 24 hours and work 100% remotely.</p>
            <a href="/hire" className={styles.more}>See all services and starting prices →</a>
          </article>
        </section>
      )}

      <section className={styles.block}>
        <h2 className={styles.h2}>How it works</h2>
        <div className={styles.grid}>
          {process.map((step, i) => (
            <article key={step.title} className={styles.card}>
              <h3>{i + 1}. {step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.h2}>Related projects</h2>
        <div className={styles.grid}>
          {related.map((r) => (
            <article key={r.slug} className={styles.card}>
              <small className={styles.type}>{r.type}</small>
              <h3>{r.title}</h3>
              <p>{r.result}</p>
              <a href="/#projects" className={styles.more}>Read the case study →</a>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.h2}>Tech I use</h2>
        <ul className={styles.chips}>
          {p.stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      {review && (
        <section className={styles.block}>
          <h2 className={styles.h2}>What a client said</h2>
          <blockquote className={styles.quote}>
            <p>&ldquo;{review.quote}&rdquo;</p>
            <footer>{review.name} · {review.source}</footer>
          </blockquote>
        </section>
      )}

      <section className={styles.block}>
        <h2 className={styles.h2}>Questions</h2>
        <div className={styles.faq}>
          {p.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <h2>Let&apos;s build it together</h2>
        <p>Tell me what you need and I&apos;ll reply within 24 hours with a clear plan. See <a href="/hire">services and starting prices</a> first if you like.</p>
        <a className="btn btn-primary" href="/#contact">Get in touch</a>
      </section>

      <nav className={styles.others} aria-label="Other services">
        <b>Other services:</b>
        {servicePages.filter((s) => s.slug !== p.slug).map((s) => (
          <a key={s.slug} href={`/services/${s.slug}`}>{s.keyword}</a>
        ))}
      </nav>
    </main>
  );
}
