import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import InfoModal from "./components/InfoModal";
import { NAV_LINKS, PERSONAL_INFO } from "./data/portfolioData";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [infoModal, setInfoModal] = useState(null);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenResume = useCallback(() => {
    if (PERSONAL_INFO.resumeAvailable) {
      const link = document.createElement("a");
      link.href = PERSONAL_INFO.resumePath;
      link.download = PERSONAL_INFO.resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    setInfoModal({
      kind: "resume",
      title: "Resume PDF Placeholder",
      description:
        "No resume PDF has been added yet. To enable instant downloads without using a generated placeholder:",
      steps: [
        "Export your final resume as a PDF named resume.pdf.",
        "Place it inside the public/ folder (public/resume.pdf).",
        "Set resumeAvailable: true in src/data/portfolioData.js.",
      ],
    });
  }, []);

  const handlePlaceholderLink = useCallback((title, description) => {
    setInfoModal({
      kind: "link",
      title: `${title} (Editable Placeholder)`,
      description,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#18181B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#18181B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        onOpenResume={handleOpenResume}
      />

      <main id="main-content" className="flex-1">
        <Hero
          onOpenResume={handleOpenResume}
          onPlaceholderLink={handlePlaceholderLink}
        />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Contact
          onOpenResume={handleOpenResume}
          onPlaceholderLink={handlePlaceholderLink}
        />
      </main>

      <Footer />
      <ScrollToTop />
      <InfoModal modal={infoModal} onClose={() => setInfoModal(null)} />
    </div>
  );
}
