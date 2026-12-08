"use client";

import React, { useCallback, useState } from "react";
import type { GitHubLiveSnapshot, ProjectCaseStudy } from "@/types/portfolio";
import type { PublicAssetsStatus } from "@/lib/assets";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutBentoSection } from "@/components/sections/AboutBentoSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { GitHubActivitySection } from "@/components/sections/GitHubActivitySection";
import { SkillsCertsSection } from "@/components/sections/SkillsCertsSection";
import { ContactSection } from "@/components/sections/ContactSection";

interface PortfolioHomeClientProps {
  assets: PublicAssetsStatus;
  githubSnapshot: GitHubLiveSnapshot;
}

export function PortfolioHomeClient({
  assets,
  githubSnapshot,
}: PortfolioHomeClientProps) {
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <div className="ambient-grid min-h-dvh">
      <Navbar />
      <main>
        <HeroSection />
        <AboutBentoSection avatarUrl={assets.avatarUrl} />
        <TimelineSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <GitHubActivitySection snapshot={githubSnapshot} />
        <SkillsCertsSection />
        <ContactSection />
      </main>
      <Footer />
      <CommandPalette onOpenProject={setSelectedProject} />
      <CaseStudyModal project={selectedProject} onClose={handleCloseModal} />
    </div>
  );
}
