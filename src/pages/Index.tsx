import React from "react";
import { Preloader } from "@/components/chrome/Preloader";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { ViewportFrame } from "@/components/chrome/ViewportFrame";
import { CommandPalette } from "@/components/chrome/CommandPalette";
import { SystemPanel } from "@/components/SystemPanel/SystemPanel";
import { NavDock } from "@/components/Navigation/NavDock";
import { HeroSection } from "@/components/Hero/HeroSection";
import { AboutSection } from "@/components/About/AboutSection";
import { ExperienceSection } from "@/components/Experience/ExperienceSection";
import { ResearchSection } from "@/components/Research/ResearchSection";
import { ProjectsSection } from "@/components/Projects/ProjectsSection";
import { OpenSourceSection } from "@/components/OpenSource/OpenSourceSection";
import { SkillsSection } from "@/components/Skills/SkillsSection";
import { AchievementsSection } from "@/components/Achievements/AchievementsSection";
import { ContactSection } from "@/components/Contact/ContactSection";
import { FooterSection } from "@/components/Footer/FooterSection";

const Index: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-void text-accent">
      {/* Atmospheric background layers */}
      <div className="home-dots" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
      <div className="scanline-overlay" aria-hidden="true" />

      {/* Entry gate, cursor, and fixed HUD chrome */}
      <Preloader />
      <CustomCursor />
      <ViewportFrame />
      <CommandPalette />
      <SystemPanel />
      <NavDock />

      {/* Main content */}
      <main id="main" className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ResearchSection />
        <ProjectsSection />
        <OpenSourceSection />
        <SkillsSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      <FooterSection />
    </div>
  );
};

export default Index;
