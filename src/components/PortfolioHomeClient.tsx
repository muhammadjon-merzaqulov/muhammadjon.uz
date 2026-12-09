"use client";

import React, { useCallback, useState } from "react";
import type { GitHubLiveSnapshot, ProjectCaseStudy } from "@/types/portfolio";
import type { PublicAssetsStatus } from "@/lib/assets";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { HeroIdentitySection } from "@/components/sections/HeroIdentitySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WorkExperienceSection } from "@/components/sections/WorkExperienceSection";
import { EducationCertsSection } from "@/components/sections/EducationCertsSection";
import { StackGitHubSection } from "@/components/sections/StackGitHubSection";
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
        {/* 01 · Split Executive Hero & Identity Console */}
        <HeroIdentitySection avatarUrl={assets.avatarUrl} />

        {/* 02 · Dedicated Professional Work Experience */}
        <WorkExperienceSection />

        {/* 03 · Visual Flagship Systems, ML Benchmark Leaderboard & Archive */}
        <ProjectsSection
          projectImages={assets.projectImages}
          onSelectProject={setSelectedProject}
        />

        {/* 04 · Academic Formation & Verified Certifications */}
        <EducationCertsSection />

        {/* 05 · Technical Architecture Stack & Live GitHub Telemetry */}
        <StackGitHubSection snapshot={githubSnapshot} />

        {/* 06 · Direct Contact Console */}
        <ContactSection />
      </main>
      <Footer />
      <CommandPalette onOpenProject={setSelectedProject} />
      <CaseStudyModal project={selectedProject} onClose={handleCloseModal} />
    </div>
  );
}
