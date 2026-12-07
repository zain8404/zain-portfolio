import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Highlights from "@/components/Highlights";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import TechStack from "@/components/TechStack";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import RevealProvider from "@/components/RevealProvider";
import JsonLd from "@/components/JsonLd";
import { site, seo, faqs, projects } from "@/data/site";

const homeLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profilepage`,
      url: site.url,
      name: seo.title,
      description: seo.description,
      inLanguage: "en",
      isPartOf: { "@id": `${site.url}/#website` },
      mainEntity: { "@id": `${site.url}/#person` },
      primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}/zain-ul-aabideen.jpg`, width: 800, height: 800 },
    },
    {
      "@type": "ItemList",
      name: "Projects by Zain Ul Aabideen",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "CreativeWork", name: p.title, description: p.problem, keywords: p.stack.join(", "), creator: { "@id": `${site.url}/#person` } },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeLd} />
      <CustomCursor />
      <ScrollProgress />
      <RevealProvider />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Highlights />
        <Experience />
        <Testimonials />
        <Services />
        <Pricing />
        <TechStack />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
