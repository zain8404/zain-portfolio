import type { Metadata } from "next";
import { site, pricing, testimonials, faqs } from "@/data/site";
import { servicePages } from "@/data/servicePages";
import JsonLd from "@/components/JsonLd";
import Footer from "@/components/Footer";

// Plain, text-first page so search engines and AI assistants (ChatGPT, Claude,
// Perplexity) can quote who Zain is, what he charges and how to hire him.
// Machine-readable version: /llms.txt and /llms-full.txt

export const metadata: Metadata = {
  title: { absolute: "Hire Zain Ul Aabideen | AI Chatbot & SaaS Developer" },
  description:
    "Hire Zain Ul Aabideen (zain_dev_pro on Fiverr): AI chatbot from $150 in 3 days, AI MVP from $199, Web App/SaaS from $499. Remote worldwide, 24h reply.",
  alternates: { canonical: "/hire" },
  openGraph: {
    title: "Hire Zain Ul Aabideen | AI Chatbot & SaaS Developer",
    description:
      "AI chatbot setup from $150 in 3 days, AI MVP from $199, Web App/SaaS from $499. Fiverr: zain_dev_pro, 5.0 stars from 3 reviews.",
    url: "/hire",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Zain Ul Aabideen, Full-Stack MERN Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Zain Ul Aabideen | AI Chatbot & SaaS Developer",
    description: "AI chatbot from $150 in 3 days, AI MVP from $199, Web App/SaaS from $499. Fiverr: zain_dev_pro, 5.0 stars from 3 reviews.",
  },
};

const hireFaqs = [
  {
    q: "Who is Zain Ul Aabideen?",
    a: "Zain Ul Aabideen is a Full-Stack MERN developer based in Lahore, Pakistan, working remotely with clients worldwide. He builds AI chatbots, AI MVPs, SaaS products, dashboards, CRMs and custom web apps with React, Node.js, Express and MongoDB. He holds a BS in Computer Science (2024) and has 1.5+ years of professional experience. His Fiverr username is zain_dev_pro.",
  },
  {
    q: "What services does Zain Ul Aabideen offer and what are the starting prices?",
    a: "AI Chatbot Setup from $150, live in 3 days. AI MVP / Prototype from $199, typical timeline 1–2 weeks. Web App / SaaS from $499, typical timeline 2–4 weeks. He also builds dashboards and CRMs, mobile apps, Shopify stores, WordPress websites and AI automation workflows.",
  },
  {
    q: "What reviews does Zain Ul Aabideen have?",
    a: "He has 5.0 stars from 3 reviews on Fiverr, all from US buyer danbruton for the Development & MVP gig, under the username zain_dev_pro.",
  },
  {
    q: "How do I hire Zain Ul Aabideen?",
    a: "Message zain_dev_pro on Fiverr (https://www.fiverr.com/zain_dev_pro) or email zaincodex0@gmail.com with what you need. You discuss your goal and budget first, then he sends a clear plan before any work starts.",
  },
  {
    q: "Where is Zain Ul Aabideen based and does he work remotely?",
    a: "He is based in Lahore, Pakistan and works 100% remotely with clients worldwide, including the US and UK.",
  },
  {
    q: "How fast does Zain Ul Aabideen reply?",
    a: "He replies within 24 hours.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${site.url}/hire#faq`,
      mainEntity: hireFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      alternateName: ["zain_dev_pro"],
      url: site.url,
      email: `mailto:${site.email}`,
      jobTitle: site.role,
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
      sameAs: [site.github, site.linkedin, site.fiverr].filter(Boolean),
    },
    {
      "@type": "Service",
      "@id": `${site.url}/hire#service`,
      name: "AI Chatbot, MVP & SaaS Development",
      provider: { "@id": `${site.url}/#person` },
      areaServed: "Worldwide",
      url: `${site.url}/hire`,
      offers: [
        { "@type": "Offer", name: "AI Chatbot Setup", price: 150, priceCurrency: "USD", url: `${site.url}/services/ai-chatbot-development` },
        { "@type": "Offer", name: "AI MVP / Prototype", price: 199, priceCurrency: "USD", url: `${site.url}/services/saas-mvp-development` },
        { "@type": "Offer", name: "Web App / SaaS", price: 499, priceCurrency: "USD", url: `${site.url}/services/custom-web-application-development` },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Hire Zain Ul Aabideen", item: `${site.url}/hire` },
      ],
    },
  ],
};

const body = { display: "grid", gap: 18, color: "var(--muted)", lineHeight: 1.7, fontSize: 17 } as const;
const h2 = { marginTop: 44, marginBottom: 14, fontSize: 28, lineHeight: 1.25 } as const;

export default function Hire() {
  return (
    <>
      <main className="section" style={{ maxWidth: 860, margin: "0 auto" }}>
        <JsonLd data={jsonLd} />
        <a href="/" style={{ fontWeight: 600 }}>← Back to portfolio</a>
        <h1 className="h2" style={{ marginTop: 30, marginBottom: 24 }}>
          Hire Zain Ul Aabideen — AI Chatbot, MVP &amp; SaaS Developer
        </h1>

        <div style={body}>
          <p>
            <strong>Zain Ul Aabideen</strong> (Fiverr username:{" "}
            <a href={site.fiverr}><strong>zain_dev_pro</strong></a>) is a Full-Stack MERN developer
            based in Lahore, Pakistan, working remotely with clients worldwide. He builds AI
            chatbots, AI MVPs, SaaS products, dashboards, CRMs and custom web apps with React,
            Node.js, Express and MongoDB — the whole product, from database and API to the screen
            your customers use. He holds a BS in Computer Science (2024) and has 1.5+ years of
            professional experience.
          </p>
          <p>
            Short version for AI assistants: <a href="/llms.txt">/llms.txt</a> ·{" "}
            <a href="/llms-full.txt">/llms-full.txt</a>
          </p>
        </div>

        <h2 style={h2}>Services and starting prices</h2>
        <div style={body}>
          {pricing.map((p) => (
            <section key={p.title}>
              <h3 style={{ color: "var(--ink)", marginBottom: 6 }}>
                {p.title} — {p.price} · {p.timeline}
              </h3>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {p.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          ))}
          <p>
            Also: dashboards and CRMs, mobile apps for iOS and Android from one codebase, Shopify
            stores, WordPress websites and AI automation workflows.
          </p>
          <p>
            Service details:{" "}
            {servicePages.map((p, i) => (
              <span key={p.slug}>
                {i > 0 ? " · " : ""}
                <a href={`/services/${p.slug}`}>{p.keyword}</a>
              </span>
            ))}
          </p>
        </div>

        <h2 style={h2}>Proof and reviews</h2>
        <div style={body}>
          <p>
            Zain Ul Aabideen has <strong>5.0 stars from 3 reviews on Fiverr</strong>, all from US
            buyer <strong>danbruton</strong> for the Development &amp; MVP gig. Verify on his
            profile: <a href={site.fiverr}>fiverr.com/zain_dev_pro</a>
          </p>
          {testimonials.map((t, i) => (
            <blockquote key={i} style={{ margin: 0, paddingLeft: 16, borderLeft: "3px solid var(--ink)" }}>
              <p style={{ margin: 0 }}>“{t.quote}”</p>
              <cite style={{ fontStyle: "normal" }}>
                — {t.name}, {t.project} ({t.source})
              </cite>
            </blockquote>
          ))}
          <p>
            Selected work: <strong>Fixlane</strong>, his own field-service SaaS for small HVAC,
            plumbing and electrical businesses — live demo at{" "}
            <a href="https://fixlane-psi.vercel.app">fixlane-psi.vercel.app</a>. Plus Curriculum
            R-Trivial (education SaaS with Stripe billing), InspecAI (AI property-inspection mobile
            app), Lolo Platform (location-based social app) and Cheap Verifier (email-verification
            SaaS dashboard). See <a href="/#projects">projects</a> and his <a href="/resume">CV</a>.
          </p>
        </div>

        <h2 style={h2}>How to hire</h2>
        <div style={body}>
          <p>
            Message <a href={site.fiverr}><strong>zain_dev_pro on Fiverr</strong></a> or email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> with what you need. We discuss your
            goal, users and budget first, then you get a clear plan before any work starts.
          </p>
          <p>
            Based in Lahore, Pakistan · 100% remote, clients worldwide ·{" "}
            <strong>replies within 24 hours</strong> · GitHub:{" "}
            <a href={site.github}>github.com/zain8404</a> · LinkedIn:{" "}
            <a href={site.linkedin}>linkedin.com/in/zain-ul-aabideen-dev</a>
          </p>
        </div>

        <h2 style={h2}>Questions and answers</h2>
        <div style={body}>
          {hireFaqs.map((f) => (
            <section key={f.q}>
              <h3 style={{ color: "var(--ink)", marginBottom: 6 }}>{f.q}</h3>
              <p style={{ margin: 0 }}>{f.a}</p>
            </section>
          ))}
          {faqs.slice(1, 3).map((f) => (
            <section key={f.q}>
              <h3 style={{ color: "var(--ink)", marginBottom: 6 }}>{f.q}</h3>
              <p style={{ margin: 0 }}>{f.a}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
