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

export default function Home() {
  return (
    <>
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
