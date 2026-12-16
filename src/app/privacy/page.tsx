import type { Metadata } from "next";
import { site } from "@/data/site";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Privacy note",
  description: "Privacy note for Zain Ul Aabideen's portfolio: how the contact form uses your details and how privacy-friendly analytics counts page views.",
  alternates: { canonical: "/privacy" },
};

const crumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Privacy note", item: `${site.url}/privacy` },
  ],
};

export default function Privacy() {
  return (
    <main className="section" style={{ maxWidth: 820, margin: "0 auto" }}>
      <JsonLd data={crumbLd} />
      <a href="/" style={{ fontWeight: 600 }}>← Back to portfolio</a>
      <h1 className="h2" style={{ marginTop: 30, marginBottom: 24 }}>Privacy note</h1>
      <div style={{ display: "grid", gap: 16, color: "var(--muted)", lineHeight: 1.7, fontSize: 17 }}>
        <p>When you send the contact form, your name, email, budget and message are delivered to my inbox ({site.email}) through the FormSubmit service. I use them only to reply to your enquiry.</p>
        <p>I don&apos;t sell or share your details, add you to mailing lists, or use them for anything else.</p>
        <p>This site uses privacy-friendly Vercel Web Analytics to count page views. It does not use cookies or track you across other websites.</p>
        <p>To have your message deleted, email {site.email}.</p>
      </div>
    </main>
  );
}
