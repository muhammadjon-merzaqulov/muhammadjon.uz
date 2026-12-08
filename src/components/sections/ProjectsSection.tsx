"use client";

import React, { useRef, useState } from "react";
import {
  ARCHIVE_REPOS,
  FEATURED_PROJECTS,
  ML_LAB_MODULES,
} from "@/data/portfolio";
import type { ProjectCaseStudy, ProjectCategory } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  BookOpen,
  Code2,
  Cpu,
  ExternalLink,
  FileSpreadsheet,
  FolderGit2,
  Github,
  Star,
} from "lucide-react";

type FilterTab = "all" | ProjectCategory;

export function ProjectsSection({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectCaseStudy) => void;
}) {
  const { t, pick } = useLanguage();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: t.projects.tabs.all },
    { id: "production", label: t.projects.tabs.production },
    { id: "ai-ml", label: t.projects.tabs.aiMl },
    { id: "data-bi", label: t.projects.tabs.dataBi },
    { id: "ml-labs", label: t.projects.tabs.mlLabs },
  ];

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") {
      nextIdx = (idx + 1) % tabs.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = tabs.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveTab(tabs[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  const filteredProjects = FEATURED_PROJECTS.filter((project) =>
    activeTab === "all" ? true : project.categories.includes(activeTab)
  );

  const showMlLabsGrid =
    activeTab === "all" || activeTab === "ml-labs" || activeTab === "ai-ml";
  const showArchive = activeTab === "all" || activeTab === "production" || activeTab === "data-bi";

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14"
    >
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          {t.projects.eyebrow}
        </p>
        <h2 className="max-w-3xl text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {t.projects.title}
        </h2>
        <p className="max-w-3xl text-sm text-[var(--text-muted)]">
          {t.projects.subtitle}
        </p>
      </div>

      {/* Accessible role="tablist" Filter Bar */}
      <div
        role="tablist"
        aria-label="Project Categories"
        className="mb-8 flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5"
      >
        {tabs.map((tab, idx) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              role="tab"
              type="button"
              id={`proj-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls="projects-tabpanel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                selected
                  ? "bg-gradient-accent text-white shadow-sm"
                  : "text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id="projects-tabpanel"
        role="tabpanel"
        aria-labelledby={`proj-tab-${activeTab}`}
        className="space-y-14"
      >
        {/* TIER 1: Flagship Bento Grid with Native <dialog> Case Studies */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
            {filteredProjects.map((proj) => {
              const colSpan =
                proj.featuredSpan === "wide"
                  ? "md:col-span-2 lg:col-span-3"
                  : "md:col-span-1 lg:col-span-3";

              return (
                <SpotlightCard
                  key={proj.id}
                  as="article"
                  className={`flex flex-col justify-between p-6 ${colSpan}`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-400">
                        {pick(proj.badge)}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {proj.period}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
                      {pick(proj.title)}
                    </h3>

                    <p className="text-xs font-medium text-cyan-400">
                      {pick(proj.subtitle)}
                    </p>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {pick(proj.summary)}
                    </p>

                    {/* Mini Metrics Strip */}
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      {proj.impactMetrics.slice(0, 3).map((metric) => (
                        <div
                          key={metric.value}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2"
                        >
                          <div className="truncate font-mono text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                            {metric.value}
                          </div>
                          <div className="truncate text-[11px] text-[var(--text-muted)]">
                            {pick(metric.label)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack & Action Buttons */}
                  <div className="mt-5 space-y-4 border-t border-[var(--border-subtle)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techStack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectProject(proj)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-accent px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
                      >
                        <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.projects.viewArchitecture}
                      </button>

                      {proj.links.live ? (
                        <a
                          href={proj.links.live}
                          target={
                            proj.links.live.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            proj.links.live.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-cyan-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
                          {t.projects.liveSite}
                        </a>
                      ) : null}

                      {proj.links.github ? (
                        <a
                          href={proj.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-indigo-400"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      ) : null}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        ) : null}

        {/* TIER 2: 11 Reproducible ML & Data Cleaning Lab Modules */}
        {showMlLabsGrid ? (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {t.projects.mlLabsHeader}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">
                  {t.projects.mlLabsSub}
                </p>
              </div>
              <a
                href="https://github.com/muhammadjon-merzaqulov/ml-data-analytics-projects"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-400 transition hover:bg-cyan-500/20"
              >
                <Github className="h-3.5 w-3.5" />
                ml-data-analytics-projects
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {ML_LAB_MODULES.map((lab) => (
                <SpotlightCard
                  key={lab.id}
                  as="article"
                  className="flex flex-col justify-between p-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-cyan-400">
                        {pick(lab.domain)}
                      </span>
                      <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-400">
                        {lab.bestMetric}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-[var(--text-primary)]">
                      {pick(lab.title)}
                    </h4>

                    <p className="font-mono text-[11px] text-indigo-400">
                      {lab.secondaryMetric}
                    </p>

                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                      {pick(lab.summary)}
                    </p>
                  </div>

                  <div className="mt-4 space-y-3 border-t border-[var(--border-subtle)] pt-3">
                    <div className="flex flex-wrap gap-1">
                      {lab.algorithms.map((alg) => (
                        <span
                          key={alg}
                          className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-secondary)]"
                        >
                          {alg}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={lab.reportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-indigo-500/35 bg-indigo-500/10 px-2.5 py-1.5 font-mono text-xs font-semibold text-indigo-400 transition hover:bg-indigo-500/20"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        {t.projects.openReport}
                      </a>
                      <a
                        href={lab.notebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition hover:border-cyan-400"
                      >
                        <FileSpreadsheet className="h-3.5 w-3.5 text-amber-400" />
                        .ipynb
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        ) : null}

        {/* TIER 3: Curated Open-Source Repository Archive */}
        {showArchive ? (
          <div className="space-y-4">
            <div className="border-b border-[var(--border-subtle)] pb-3">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                {t.projects.archiveHeader}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {t.projects.archiveSub}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ARCHIVE_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-card group flex flex-col justify-between p-4 transition hover:-translate-y-0.5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-400">
                        <FolderGit2 className="h-3.5 w-3.5" />
                        {repo.name}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                        <Star className="h-3 w-3 text-amber-400" />
                        {repo.stars}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-cyan-400">
                      {pick(repo.title)}
                    </h4>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                      {pick(repo.description)}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Code2 className="h-3 w-3 text-cyan-400" />
                      {repo.language}
                    </span>
                    <ExternalLink className="h-3 w-3 opacity-70 group-hover:opacity-100" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
