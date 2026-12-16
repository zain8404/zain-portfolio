import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { site, seo, services } from "@/data/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-space", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: seo.title, template: `%s | ${site.name}` },
  description: seo.description,
  keywords: seo.keywords,
  verification: { google: "bMpJSA8kuc0gjhuMTSUBY9M62l3Bf2QHQBeeYrriwcg" },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  applicationName: `${site.name} Portfolio`,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${site.name} Portfolio`,
    title: seo.title,
    description: seo.description,
    locale: "en_US",
    firstName: "Zain Ul",
    lastName: "Aabideen",
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  category: "technology",
};

export const viewport: Viewport = { themeColor: "#e8553a", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      alternateName: ["Zain Ul Abideen", "Zain-Ul-Aabideen", "Zain Ul Abdeen", "Zain Rana", "zain_dev_pro"],
      url: site.url,
      email: `mailto:${site.email}`,
      jobTitle: site.role,
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of Agriculture Faisalabad" },
      image: `${site.url}/zain-ul-aabideen.jpg`,
      description: seo.description,
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
      knowsAbout: ["React", "Node.js", "Express", "MongoDB", "TypeScript", "React Native", "PostgreSQL", "Redis", "Socket.io", "Stripe", "OpenAI API", "Shopify", "WordPress"],
      sameAs: [site.facebook, site.github, site.linkedin, site.fiverr, site.peopleperhour].filter(Boolean),
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name} – Web Development`,
      url: site.url,
      email: site.email,
      founder: { "@id": `${site.url}/#person` },
      areaServed: "Worldwide",
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: [
          {
            "@type": "Offer",
            name: "AI Chatbot Setup",
            description: "Chatbot trained on your business, added to your website. Live in 3 days, with a 2-minute demo on your own site before you pay.",
            price: 150,
            priceCurrency: "USD",
            url: `${site.url}/services/ai-chatbot-development`,
            itemOffered: { "@type": "Service", name: "AI Chatbot Setup", url: `${site.url}/services/ai-chatbot-development` },
          },
          {
            "@type": "Offer",
            name: "AI MVP / Prototype",
            description: "Your idea turned into a working product with sign-up, dashboard and core features. Typical timeline 1-2 weeks.",
            price: 199,
            priceCurrency: "USD",
            url: `${site.url}/services/saas-mvp-development`,
            itemOffered: { "@type": "Service", name: "AI MVP / Prototype", url: `${site.url}/services/saas-mvp-development` },
          },
          {
            "@type": "Offer",
            name: "Web App / SaaS",
            description: "Full product with accounts, roles, Stripe payments and an admin panel. Typical timeline 2-4 weeks.",
            price: 499,
            priceCurrency: "USD",
            url: `${site.url}/services/custom-web-application-development`,
            itemOffered: { "@type": "Service", name: "Web App / SaaS", url: `${site.url}/services/custom-web-application-development` },
          },
          ...services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } })),
        ],
      },
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: `${site.name} Portfolio`, inLanguage: "en", publisher: { "@id": `${site.url}/#person` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
