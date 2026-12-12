import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import AboutTimeline from './components/AboutTimeline';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import ResumeDocument from './components/ResumeDocument';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [isDark]);

  return (
    <>
      {/* Interactive Portfolio Shell (hidden when printing/saving PDF) */}
      <div className="min-h-screen studio-grid-bg text-[#1F1C18] dark:text-[#F5EFE6] transition-colors duration-300 print:hidden">
        {/* Subtle Top Scroll Progress Indicator */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-[#C85A32] dark:bg-[#E07348] origin-left z-50"
        />

        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <TechMarquee />
          <AboutTimeline />
          <Skills />
          <Projects onSelectProject={setSelectedProject} />
          <Contact />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>

      {/* Dedicated 1-Page Printable Resume Layer (only visible when printing/saving PDF) */}
      <div className="hidden print:block bg-white text-[#111111]">
        <ResumeDocument />
      </div>
    </>
  );
}
