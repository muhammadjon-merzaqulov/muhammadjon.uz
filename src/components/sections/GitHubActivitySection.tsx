"use client";

import React from "react";
import type { GitHubLiveSnapshot } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  ExternalLink,
  GitCommitHorizontal,
  Github,
  Star,
  Users,
} from "lucide-react";

const HEAT_CELL_STYLES = [
  "bg-[var(--bg-elevated)] border-[var(--border-subtle)]",
  "bg-indigo-500/25 border-indigo-500/30",
  "bg-indigo-500/45 border-indigo-500/50",
  "bg-cyan-500/55 border-cyan-400/60",
  "bg-emerald-400/75 border-emerald-300/80",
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

export function GitHubActivitySection({
  snapshot,
}: {
  snapshot: GitHubLiveSnapshot;
}) {
  const { t } = useLanguage();

  return (
    <section id="github" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
              {t.github.eyebrow}
            </p>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10.5px] text-emerald-400">
              {snapshot.isFallback
                ? t.github.cachedSnapshot
                : t.github.liveSynced}
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.github.title}
          </h2>
          <p className="text-sm text-[var(--text-muted)]">
            {t.github.subtitle}
          </p>
        </div>

        <a
          href={snapshot.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-cyan-400"
        >
          <Github className="h-4 w-4" />
          {t.github.viewProfile}
          <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
        </a>
      </div>

      {/* Top Metrics + Language Breakdown */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="grid grid-cols-3 gap-3 lg:col-span-5">
          <SpotlightCard className="p-4">
            <Github className="h-4 w-4 text-indigo-400" />
            <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
              {snapshot.publicRepos}
            </div>
            <div className="mt-0.5 text-xs text-[var(--text-muted)]">
              {t.github.reposLabel}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-4">
            <Star className="h-4 w-4 text-amber-400" />
            <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
              {snapshot.totalStars}
            </div>
            <div className="mt-0.5 text-xs text-[var(--text-muted)]">
              {t.github.starsLabel}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-4">
            <Users className="h-4 w-4 text-cyan-400" />
            <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
              {snapshot.followers}
            </div>
            <div className="mt-0.5 text-xs text-[var(--text-muted)]">
              {t.github.followersLabel}
            </div>
          </SpotlightCard>
        </div>

        {/* Stacked Language Bar */}
        <SpotlightCard className="flex flex-col justify-between p-5 lg:col-span-7">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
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
                <span className="font-medium text-[var(--text-secondary)]">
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

      {/* Bottom Row: Recent Public Commits + Contribution Activity Grid */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Recent Commits List */}
        <SpotlightCard className="p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.github.commitsTitle}
            </h3>
            <span className="font-mono text-[11px] text-cyan-400">
              @{snapshot.username}
            </span>
          </div>

          <ul className="divide-y divide-[var(--border-subtle)]">
            {snapshot.recentCommits.map((commit) => (
              <li key={`${commit.repoName}-${commit.shortSha}`} className="py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
                      <a
                        href={commit.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs font-semibold text-cyan-400 hover:underline"
                      >
                        {commit.repoName}
                      </a>
                      <a
                        href={commit.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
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

        {/* Contribution Velocity Matrix */}
        <SpotlightCard className="flex flex-col justify-between p-5 lg:col-span-5">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.github.activityTitle}
            </h3>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Python · Django · SQL · Machine Learning Notebooks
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
                      HEAT_CELL_STYLES[level] ?? HEAT_CELL_STYLES[0]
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
              {HEAT_CELL_STYLES.map((cls, idx) => (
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
    </section>
  );
}
