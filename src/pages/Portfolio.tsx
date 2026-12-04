import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import GlassOrbs from '@/components/GlassOrbs';
import CursorGlow from '@/components/CursorGlow';
import LotusVideoBackground from '@/components/LotusVideoBackground';
import ScrollToTop from '@/components/ScrollToTop';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import InteractiveLabSection from '@/components/sections/InteractiveLabSection';
import ResearchSection from '@/components/sections/ResearchSection';
import ContactSection from '@/components/sections/ContactSection';

const Portfolio: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [hash]);

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden transition-colors duration-500">
      <LotusVideoBackground />
      <CursorGlow />
      <GlassOrbs />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <ProjectsSection />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <ExperienceSection />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <SkillsSection />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <ResearchSection />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <InteractiveLabSection />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Portfolio;
