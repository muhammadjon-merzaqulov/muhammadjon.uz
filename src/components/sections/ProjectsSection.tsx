"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ARCHIVE_REPOS,
  FEATURED_PROJECTS,
  ML_LAB_MODULES,
} from "@/data/portfolio";
import type { ProjectCaseStudy, ProjectCategory } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ProjectPreviewArtwork } from "@/components/ProjectPreviewArtwork";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Code2,
  Cpu,
  ExternalLink,
  FileSpreadsheet,
  FolderGit2,
  Github,
  Search,
  Star,
} from "lucide-react";

type FilterTab = "all" | ProjectCategory;

const TOP_4_IDS = new Set([
  "muctr-portal",
  "attendai",
  "sentiment-domain-shift",
  "applied-models",
]);

interface ProjectsSectionProps {
  projectImages: Record<string, string>;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectsSection({
  projectImages,
  onSelectProject,
}: ProjectsSectionProps) {
  const { t, pick, locale } = useLanguage();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [showAllFlagship, setShowAllFlagship] = useState(false);
  const [mlLabsExpanded, setMlLabsExpanded] = useState(false);
  const [archiveExpanded, setArchiveExpanded] = useState(false);
  const [labQuery, setLabQuery] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: t.projects.tabs.all },
    { id: "production", label: t.projects.tabs.production },
    { id: "ai-ml", label: t.projects.tabs.aiMl },
    { id: "data-bi", label: t.projects.tabs.dataBi },
    { id: "ml-labs", label: t.projects.tabs.mlLabs },
  ];

  const handleSelectTab = (tabId: FilterTab) => {
    setActiveTab(tabId);
    if (tabId === "ml-labs") {
      setMlLabsExpanded(true);
    }
  };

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
    handleSelectTab(tabs[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  const filteredProjects = useMemo(() => {
    if (activeTab !== "all") {
      return FEATURED_PROJECTS.filter((p) => p.categories.includes(activeTab));
    }
    if (showAllFlagship) return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => TOP_4_IDS.has(p.id));
  }, [activeTab, showAllFlagship]);

  const filteredLabs = useMemo(() => {
    const q = labQuery.trim().toLowerCase();
    if (!q) return ML_LAB_MODULES;
    return ML_LAB_MODULES.filter(
      (lab) =>
        pick(lab.title).toLowerCase().includes(q) ||
        pick(lab.domain).toLowerCase().includes(q) ||
        lab.bestMetric.toLowerCase().includes(q) ||
        lab.algorithms.some((a) => a.toLowerCase().includes(q))
    );
  }, [labQuery, pick]);

  const showMlLabsSection =
    activeTab === "all" || activeTab === "ml-labs" || activeTab === "ai-ml";
  const showArchiveSection =
    activeTab === "all" ||
    activeTab === "production" ||
    activeTab === "data-bi";

  const showAllBtnLabel =
    locale === "uz"
      ? showAllFlagship
        ? "Faqat Top 4 loyihani ko'rsatish"
        : `Qolgan 5 ta loyihani ham ko'rish (Jami ${FEATURED_PROJECTS.length})`
      : locale === "ru"
        ? showAllFlagship
          ? "Показать только Топ-4 проекта"
          : `Показать все ${FEATURED_PROJECTS.length} ключевых проектов`
        : showAllFlagship
          ? "Show Top 4 Flagship Projects Only"
          : `Show All ${FEATURED_PROJECTS.length} Flagship Projects`;

  const mlToggleLabel =
    locale === "uz"
      ? mlLabsExpanded
        ? "Jadvalni yig'ish"
        : `11 ta ML Lab jadvalini ochish`
      : locale === "ru"
        ? mlLabsExpanded
          ? "Свернуть таблицу"
          : "Открыть 11 ML-лабораторий"
        : mlLabsExpanded
          ? "Collapse ML Benchmark Table"
          : "Explore 11 ML Benchmark Studies";

  const archiveToggleLabel =
    locale === "uz"
      ? archiveExpanded
        ? "Yig'ish"
        : `${ARCHIVE_REPOS.length} ta reponi ko'rish`
      : locale === "ru"
        ? archiveExpanded
          ? "Свернуть"
          : `Показать ${ARCHIVE_REPOS.length} репозиториев`
        : archiveExpanded
          ? "Collapse Archive"
          : `Browse ${ARCHIVE_REPOS.length} Archive Repos`;

  const searchLabsPlaceholder =
    locale === "uz"
      ? "Model, soha yoki algoritm bo'yicha qidirish..."
      : locale === "ru"
        ? "Фильтр по модели, домену или алгоритму..."
        : "Filter 11 labs by model, domain, or algorithm...";

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="space-y-2">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent-emerald">
            03 · {t.projects.eyebrow.replace(/^03 · /, "")}
          </p>
          <h2 className="max-w-3xl text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.projects.title}
          </h2>
          <p className="max-w-2xl text-sm text-[var(--text-muted)]">
            {t.projects.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Project Categories"
          className="flex flex-wrap gap-1 self-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 shadow-xs"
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
                onClick={() => handleSelectTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  selected
                    ? "bg-gradient-accent text-white shadow-xs"
                    : "text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="projects-tabpanel"
        role="tabpanel"
        aria-labelledby={`proj-tab-${activeTab}`}
        className="space-y-8"
      >
        {/* TIER 1: Balanced 2-Column Flagship Cards (Top 4 by default on All Work) */}
        {filteredProjects.length > 0 ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProjects.map((proj) => {
                const visibleTags = proj.techStack.slice(0, 3);
                const extraTagCount =
                  proj.techStack.length - visibleTags.length;

                return (
                  <SpotlightCard
                    key={proj.id}
                    as="article"
                    className="group flex flex-col justify-between p-6"
                  >
                    <div className="space-y-4">
                      <ProjectPreviewArtwork
                        projectId={proj.id}
                        title={pick(proj.title)}
                        imageUrl={projectImages[proj.id]}
                      />

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="badge-sapphire rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                            {pick(proj.badge)}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--text-muted)]">
                            {proj.period}
                          </span>
                        </div>

                        <h3 className="text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg">
                          {pick(proj.title)}
                        </h3>

                        <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                          {pick(proj.summary)}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5">
                        {proj.impactMetrics.slice(0, 3).map((metric) => (
                          <div
                            key={metric.value}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2"
                          >
                            <div className="truncate font-mono text-xs font-extrabold text-[var(--text-primary)]">
                              {metric.value}
                            </div>
                            <div className="truncate text-[10.5px] text-[var(--text-muted)]">
                              {pick(metric.label)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 space-y-3.5 border-t border-[var(--border-subtle)] pt-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {visibleTags.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                        {extraTagCount > 0 ? (
                          <span className="rounded-md px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]">
                            +{extraTagCount}
                          </span>
                        ) : null}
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
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-emerald)]"
                          >
                            <ExternalLink className="h-3.5 w-3.5 text-accent-emerald" />
                            {t.projects.liveSite}
                          </a>
                        ) : null}

                        {proj.links.github ? (
                          <a
                            href={proj.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent-sapphire)]"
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

            {activeTab === "all" ? (
              <div className="flex justify-center">
                <button
                  type="button"
                  aria-expanded={showAllFlagship}
                  onClick={() => setShowAllFlagship((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2.5 text-xs font-bold text-[var(--text-primary)] shadow-xs transition hover:border-[var(--accent-sapphire)]"
                >
                  <span>{showAllBtnLabel}</span>
                  {showAllFlagship ? (
                    <ChevronUp className="h-4 w-4 text-accent-sapphire" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-accent-sapphire" />
                  )}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* TIER 2: Collapsible Quantitative ML Benchmark Drawer */}
        {showMlLabsSection ? (
          <SpotlightCard className="overflow-hidden p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-extrabold text-[var(--text-primary)] sm:text-lg">
                    {t.projects.mlLabsHeader}
                  </h3>
                  <span className="badge-emerald rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold">
                    11 REPORT.md
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {t.projects.mlLabsSub}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://github.com/muhammadjon-merzaqulov/ml-data-analytics-projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="badge-sapphire inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs font-semibold transition hover:opacity-90"
                >
                  <Github className="h-3.5 w-3.5" />
                  Repo
                </a>
                <button
                  type="button"
                  aria-expanded={mlLabsExpanded}
                  onClick={() => setMlLabsExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--accent-emerald)]"
                >
                  <span>{mlToggleLabel}</span>
                  {mlLabsExpanded ? (
                    <ChevronUp className="h-4 w-4 text-accent-emerald" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-accent-emerald" />
                  )}
                </button>
              </div>
            </div>

            {mlLabsExpanded ? (
              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <div className="mb-4 flex justify-end">
                  <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="search"
                      value={labQuery}
                      onChange={(e) => setLabQuery(e.target.value)}
                      placeholder={searchLabsPlaceholder}
                      aria-label={searchLabsPlaceholder}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-1.5 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-sapphire)] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Desktop Table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        <th className="py-2.5 pr-4">Study &amp; Domain</th>
                        <th className="py-2.5 pr-4">Algorithms</th>
                        <th className="py-2.5 pr-4">Benchmark</th>
                        <th className="py-2.5 text-right">Artifacts</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {filteredLabs.map((lab) => (
                        <tr
                          key={lab.id}
                          className="transition hover:bg-[var(--bg-elevated)]/70"
                        >
                          <td className="py-3 pr-4 align-middle">
                            <div className="font-bold text-[var(--text-primary)]">
                              {pick(lab.title)}
                            </div>
                            <div className="mt-0.5 font-mono text-[11px] text-accent-sapphire">
                              {pick(lab.domain)}
                            </div>
                          </td>
                          <td className="py-3 pr-4 align-middle">
                            <div className="flex flex-wrap gap-1.5">
                              {lab.algorithms.slice(0, 2).map((alg) => (
                                <span
                                  key={alg}
                                  className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-secondary)]"
                                >
                                  {alg}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="py-3 pr-4 align-middle whitespace-nowrap">
                            <span className="badge-emerald inline-block rounded-md px-2 py-0.5 font-mono text-[11px] font-bold">
                              {lab.bestMetric}
                            </span>
                          </td>
                          <td className="py-3 text-right align-middle whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <a
                                href={lab.reportUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="badge-sapphire inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold transition hover:opacity-90"
                              >
                                <BookOpen className="h-3 w-3" />
                                REPORT.md
                              </a>
                              <a
                                href={lab.notebookUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                              >
                                <FileSpreadsheet className="h-3 w-3 text-accent-amber" />
                                .ipynb
                              </a>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards */}
                <div className="grid grid-cols-1 gap-3 md:hidden">
                  {filteredLabs.map((lab) => (
                    <div
                      key={lab.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-[var(--text-primary)]">
                            {pick(lab.title)}
                          </div>
                          <div className="font-mono text-[11px] text-accent-sapphire">
                            {pick(lab.domain)}
                          </div>
                        </div>
                        <span className="badge-emerald shrink-0 rounded px-2 py-0.5 font-mono text-[10.5px] font-bold">
                          {lab.bestMetric}
                        </span>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <a
                          href={lab.reportUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="badge-sapphire inline-flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 font-mono text-xs font-semibold"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          REPORT.md
                        </a>
                        <a
                          href={lab.notebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
                        >
                          <FileSpreadsheet className="h-3.5 w-3.5 text-accent-amber" />
                          .ipynb
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </SpotlightCard>
        ) : null}

        {/* TIER 3: Collapsible Open-Source Archive Drawer */}
        {showArchiveSection ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-xs">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {t.projects.archiveHeader}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {t.projects.archiveSub}
                </p>
              </div>

              <button
                type="button"
                aria-expanded={archiveExpanded}
                onClick={() => setArchiveExpanded((prev) => !prev)}
                className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)] transition hover:border-[var(--accent-sapphire)] sm:self-center"
              >
                <span>{archiveToggleLabel}</span>
                {archiveExpanded ? (
                  <ChevronUp className="h-4 w-4 text-accent-sapphire" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-accent-sapphire" />
                )}
              </button>
            </div>

            {archiveExpanded ? (
              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2 lg:grid-cols-3">
                {ARCHIVE_REPOS.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 transition hover:border-[var(--border-strong)]"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-accent-sapphire">
                          <FolderGit2 className="h-3.5 w-3.5" />
                          {repo.name}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                          <Star className="h-3 w-3 text-accent-amber" />
                          {repo.stars}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-[var(--text-primary)] group-hover:underline">
                        {pick(repo.title)}
                      </h4>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
                        {pick(repo.description)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[11px] text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <Code2 className="h-3 w-3 text-accent-emerald" />
                        {repo.language}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </div>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
