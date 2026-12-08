"use client";

import React, { useRef, useState } from "react";
import { SKILL_GROUPS } from "@/data/portfolio";
import type { GitHubLiveSnapshot } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  CheckCircle,
  ExternalLink,
  GitCommitHorizontal,
  Github,
  Star,
  Users,
} from "lucide-react";

const HEAT_CELL_CLASSES = [
  "bg-[var(--bg-elevated)] border-[var(--border-subtle)]",
  "bg-[var(--accent-sapphire-soft)] border-[var(--accent-sapphire-border)]",
  "bg-[var(--accent-emerald-soft)] border-[var(--accent-emerald-border)]",
  "bg-[var(--accent-sapphire)]/65 border-[var(--accent-sapphire)]",
  "bg-[var(--accent-emerald)] border-[var(--accent-emerald)]",
];

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function StackGitHubSection({
  snapshot,
}: {
  snapshot: GitHubLiveSnapshot;
}) {
  const { t, pick } = useLanguage();
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let next = idx;
    if (e.key === "ArrowRight") {
      next = (idx + 1) % SKILL_GROUPS.length;
    } else if (e.key === "ArrowLeft") {
      next = (idx - 1 + SKILL_GROUPS.length) % SKILL_GROUPS.length;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = SKILL_GROUPS.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActiveGroupIdx(next);
    tabRefs.current[next]?.focus();
  };

  const currentGroup = SKILL_GROUPS[activeGroupIdx];

  return (
    <section
      id="stack"
      className="scroll-mt-24 border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]/65 py-16"
    >
      <div className="mx-auto max-w-6xl space-y-14 px-4">
        {/* PART A: Categorized Tech Stack */}
        <div>
          <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent-sapphire">
                05 · {t.nav.skills} &amp; {t.nav.github}
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {t.skills.title}
              </h2>
              <p className="max-w-2xl text-sm text-[var(--text-muted)]">
                {t.skills.subtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Technical Skill Categories"
              className="flex flex-wrap gap-1 self-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 shadow-xs"
            >
              {SKILL_GROUPS.map((group, idx) => {
                const selected = idx === activeGroupIdx;
                return (
                  <button
                    key={group.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    type="button"
                    id={`skill-tab-${group.id}`}
                    aria-selected={selected}
                    aria-controls={`skill-panel-${group.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveGroupIdx(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? "bg-gradient-accent text-white shadow-xs"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {pick(group.label)}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id={`skill-panel-${currentGroup.id}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${currentGroup.id}`}
            className="space-y-4"
          >
            <p className="text-sm text-[var(--text-secondary)]">
              {pick(currentGroup.description)}
            </p>
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {currentGroup.items.map((skill) => (
                <SpotlightCard key={skill.name} className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 shrink-0 text-accent-emerald" />
                      <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                        {skill.name}
                      </h3>
                    </div>
                    <span className="badge-sapphire shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold">
                      {skill.level}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                    {pick(skill.detail)}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>

        {/* PART B: Live GitHub Telemetry & Recent Commits */}
        <div id="github" className="scroll-mt-24 space-y-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                {t.github.title}
              </h3>
              <span className="badge-emerald rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold">
                {snapshot.isFallback
                  ? t.github.cachedSnapshot
                  : t.github.liveSynced}
              </span>
            </div>

            <a
              href={snapshot.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-sapphire)]"
            >
              <Github className="h-4 w-4" />
              @{snapshot.username}
              <ExternalLink className="h-3.5 w-3.5 text-accent-sapphire" />
            </a>
          </div>

          {/* Stats + Language Bar */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="grid grid-cols-3 gap-3 lg:col-span-5">
              <SpotlightCard className="p-4">
                <Github className="h-4 w-4 text-accent-sapphire" />
                <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
                  {snapshot.publicRepos}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {t.github.reposLabel}
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-4">
                <Star className="h-4 w-4 text-accent-amber" />
                <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
                  {snapshot.totalStars}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {t.github.starsLabel}
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-4">
                <Users className="h-4 w-4 text-accent-emerald" />
                <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
                  {snapshot.followers}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {t.github.followersLabel}
                </div>
              </SpotlightCard>
            </div>

            <SpotlightCard className="flex flex-col justify-between p-5 lg:col-span-7">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {t.github.languagesTitle}
              </div>

              <div className="my-3 flex h-3 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                {snapshot.topLanguages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{
                      width: `${lang.percentage}%`,
                      backgroundColor: lang.color,
                    }}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                {snapshot.topLanguages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="font-semibold text-[var(--text-secondary)]">
                      {lang.name}
                    </span>
                    <span className="font-mono text-[var(--text-muted)]">
                      {lang.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>

          {/* Commits + 24-Week Matrix */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <SpotlightCard className="p-5 lg:col-span-7">
              <div className="mb-3.5 flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {t.github.commitsTitle}
                </h4>
                <span className="font-mono text-[11px] text-accent-emerald">
                  ISR · 1h
                </span>
              </div>

              <ul className="divide-y divide-[var(--border-subtle)]">
                {snapshot.recentCommits.map((commit) => (
                  <li
                    key={`${commit.repoName}-${commit.shortSha}`}
                    className="py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0 text-accent-emerald" />
                          <a
                            href={commit.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs font-bold text-accent-sapphire hover:underline"
                          >
                            {commit.repoName}
                          </a>
                          <a
                            href={commit.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          >
                            {commit.shortSha}
                          </a>
                        </div>
                        <p className="truncate text-xs text-[var(--text-secondary)] sm:text-sm">
                          {commit.message}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                        {formatShortDate(commit.date)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard className="flex flex-col justify-between p-5 lg:col-span-5">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {t.github.activityTitle}
                </h4>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Python · Django · PostgreSQL · ML Notebooks
                </p>
              </div>

              <div className="my-4 overflow-x-auto py-1">
                <div
                  role="img"
                  aria-label="GitHub contribution activity grid"
                  className="inline-grid grid-flow-col grid-rows-7 gap-1.5"
                >
                  {snapshot.activityWeeks.map((week, wIdx) =>
                    week.map((level, dIdx) => (
                      <span
                        key={`${wIdx}-${dIdx}`}
                        className={`h-3 w-3 rounded-[3px] border ${
                          HEAT_CELL_CLASSES[level] ?? HEAT_CELL_CLASSES[0]
                        }`}
                      />
                    ))
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
                <span>24-Week Cadence</span>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  {HEAT_CELL_CLASSES.map((cls, idx) => (
                    <span
                      key={idx}
                      className={`h-2.5 w-2.5 rounded-[2px] border ${cls}`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
