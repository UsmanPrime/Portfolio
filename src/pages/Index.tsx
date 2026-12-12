import DefenseScene from "@/components/DefenseScene";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import LiveTerminal from "@/components/LiveTerminal";
import Footer from "@/components/Footer";
import SectionMesh from "@/components/SectionMesh";
import { useMotionPreference } from "@/hooks/useMotionPreference";
import { useSectionEntrances } from "@/hooks/useSectionEntrances";
import { useAnchorNavigation } from "@/hooks/useAnchorNavigation";

const Index = () => {
  const reduced = useMotionPreference();
  const entranceRef = useSectionEntrances();
  useAnchorNavigation();
  return (
    <main ref={entranceRef} className="agency-page min-h-screen bg-background" data-mesh-motion={reduced ? "static" : "live"}>
      <SectionMesh reduced={reduced} />
      <a href="#projects" className="skip-link">Skip to portfolio content</a>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Certifications />
      <section id="lab" className="section-standard" aria-labelledby="lab-heading">
        <div className="layout-container">
          <div className="content-standard lab-layout">
            <header>
              <h2 id="lab-heading" className="section-title">Incident investigation lab</h2>
              <p className="section-subtitle">Follow a simulated alert from the first signal through evidence review and containment.</p>
            </header>
            <DefenseScene />
            <div className="lab-terminal"><LiveTerminal /></div>
          </div>
        </div>
      </section>
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
