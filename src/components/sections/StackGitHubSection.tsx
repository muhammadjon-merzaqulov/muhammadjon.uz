"use client";

import React, { useMemo, useRef, useState } from "react";
import { SKILL_GROUPS } from "@/data/portfolio";
import type {
  GitHubContributionDay,
  GitHubLiveSnapshot,
} from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  CalendarDays,
  CheckCircle,
  ExternalLink,
  Flame,
  FolderGit2,
  GitCommitHorizontal,
  GitFork,
  Github,
  Star,
} from "lucide-react";

type TelemetryTab = "commits" | "repos" | "velocity";

const HEAT_CELL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-[var(--bg-elevated)] border-[var(--border-subtle)]",
  1: "bg-[var(--accent-emerald-soft)] border-[var(--accent-emerald-border)]",
  2: "bg-[var(--accent-emerald)]/45 border-[var(--accent-emerald)]/60",
  3: "bg-[var(--accent-emerald)]/75 border-[var(--accent-emerald)]/85",
  4: "bg-[var(--accent-emerald)] border-[var(--accent-emerald)]",
};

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

function formatMonthAbbr(isoMonth: string): string {
  try {
    const [y, m] = isoMonth.split("-").map(Number);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(y, (m || 1) - 1, 1)));
  } catch {
    return isoMonth;
  }
}

export function StackGitHubSection({
  snapshot,
}: {
  snapshot: GitHubLiveSnapshot;
}) {
  const { t, pick, locale } = useLanguage();
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const [telemetryTab, setTelemetryTab] = useState<TelemetryTab>("commits");
  const [hoveredDay, setHoveredDay] = useState<GitHubContributionDay | null>(
    null
  );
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

  const monthLabels = useMemo(() => {
    const labels: { col: number; label: string }[] = [];
    let lastMonth = "";
    snapshot.calendar.weeks.forEach((week, colIdx) => {
      const firstDay = week[0];
      if (!firstDay) return;
      const ym = firstDay.date.slice(0, 7);
      if (ym !== lastMonth) {
        if (
          labels.length === 0 ||
          colIdx - labels[labels.length - 1].col >= 3
        ) {
          labels.push({ col: colIdx, label: formatMonthAbbr(ym) });
        }
        lastMonth = ym;
      }
    });
    return labels;
  }, [snapshot.calendar.weeks]);

  const maxMonthlyCount = useMemo(
    () => Math.max(1, ...snapshot.stats.monthly.map((m) => m.count)),
    [snapshot.stats.monthly]
  );

  const calTitle =
    locale === "uz"
      ? `${snapshot.calendar.total.toLocaleString("en-US")} ta hissa (${formatShortDate(snapshot.calendar.from)} – ${formatShortDate(snapshot.calendar.to)})`
      : locale === "ru"
        ? `${snapshot.calendar.total.toLocaleString("en-US")} вкладов (${formatShortDate(snapshot.calendar.from)} – ${formatShortDate(snapshot.calendar.to)})`
        : `${snapshot.calendar.total.toLocaleString("en-US")} contributions (${formatShortDate(snapshot.calendar.from)} – ${formatShortDate(snapshot.calendar.to)})`;

  const telemetryTabs: { id: TelemetryTab; label: string }[] = [
    {
      id: "commits",
      label:
        locale === "uz"
          ? "So'nggi Commitlar"
          : locale === "ru"
            ? "Последние коммиты"
            : "Latest Commits",
    },
    {
      id: "repos",
      label:
        locale === "uz"
          ? "Top Repozitoriylar"
          : locale === "ru"
            ? "Топ репозиториев"
            : "Top Repositories",
    },
    {
      id: "velocity",
      label:
        locale === "uz"
          ? "Oylik Dinamika va Tillar"
          : locale === "ru"
            ? "Динамика и Языки"
            : "Monthly Velocity & Languages",
    },
  ];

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
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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

        {/* PART B: Streamlined GitHub Telemetry (4 Key Cards + 53-Week Calendar + 3-Tab Switcher) */}
        <div id="github" className="scroll-mt-24 space-y-5">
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

          {/* 4 Balanced GitHub Stat Cards */}
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            <SpotlightCard className="p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  Yearly Contributions
                </span>
                <CalendarDays className="h-4 w-4 text-accent-emerald" />
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
                {snapshot.calendar.total.toLocaleString("en-US")}
              </div>
              <div className="mt-1 font-mono text-[11px] text-accent-emerald">
                {snapshot.stats.activeDays} active days
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  Longest Streak
                </span>
                <Flame className="h-4 w-4 text-accent-amber" />
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
                {snapshot.stats.longestStreak.length} days
              </div>
              <div className="mt-1 truncate font-mono text-[11px] text-[var(--text-muted)]">
                Peak day: {snapshot.stats.busiestDay?.count ?? 0} (
                {snapshot.stats.busiestDay?.date ?? "—"})
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  {t.github.reposLabel}
                </span>
                <Github className="h-4 w-4 text-accent-sapphire" />
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
                {snapshot.stats.publicRepos}
              </div>
              <div className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                Since {formatShortDate(snapshot.stats.memberSince)}
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  {t.github.starsLabel} &amp; {t.github.followersLabel}
                </span>
                <Star className="h-4 w-4 text-accent-amber" />
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
                {snapshot.stats.totalStars} ★ · {snapshot.stats.followers}
              </div>
              <div className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                {snapshot.stats.totalForks} forks · {snapshot.stats.following}{" "}
                following
              </div>
            </SpotlightCard>
          </div>

          {/* 53-Week Real Calendar + Clean 3-Tab Switcher */}
          <SpotlightCard className="p-5 sm:p-6">
            <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h4 className="text-sm font-bold text-[var(--text-primary)]">
                  {calTitle}
                </h4>
                <div className="mt-1 min-h-[24px]">
                  {hoveredDay ? (
                    <span className="badge-emerald inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-bold shadow-xs">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)]" />
                      {hoveredDay.date}: {hoveredDay.count} contribution
                      {hoveredDay.count === 1 ? "" : "s"}
                    </span>
                  ) : (
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      {snapshot.stats.breakdown
                        ? `Commits: ${snapshot.stats.breakdown.commits} · PRs: ${snapshot.stats.breakdown.pullRequests} · Issues: ${snapshot.stats.breakdown.issues} · Reviews: ${snapshot.stats.breakdown.reviews}`
                        : "Hover any day square for exact UTC date & count"}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    className={`h-3 w-3 rounded-[3px] border ${HEAT_CELL_CLASSES[lvl]}`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="inline-block min-w-[720px]">
                <div className="relative mb-1.5 ml-8 h-4 font-mono text-[10px] text-[var(--text-muted)]">
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.col}-${m.label}`}
                      style={{ left: `${m.col * 14}px` }}
                      className="absolute top-0"
                    >
                      {m.label}
                    </span>
                  ))}
                </div>

                <div className="flex items-start gap-2">
                  <div className="grid grid-rows-7 gap-[3px] pt-[1px] font-mono text-[10px] text-[var(--text-muted)]">
                    <span className="h-[11px] leading-[11px]" />
                    <span className="h-[11px] leading-[11px]">Mon</span>
                    <span className="h-[11px] leading-[11px]" />
                    <span className="h-[11px] leading-[11px]">Wed</span>
                    <span className="h-[11px] leading-[11px]" />
                    <span className="h-[11px] leading-[11px]">Fri</span>
                    <span className="h-[11px] leading-[11px]" />
                  </div>

                  <div
                    role="img"
                    aria-label={calTitle}
                    className="grid grid-flow-col grid-rows-7 gap-[3px]"
                  >
                    {snapshot.calendar.weeks.map((week) =>
                      week.map((day) => (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => setHoveredDay(day)}
                          onFocus={() => setHoveredDay(day)}
                          title={`${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}
                          aria-label={`${day.date}: ${day.count} contributions`}
                          className={`h-[11px] w-[11px] rounded-[2.5px] border transition-transform hover:scale-125 ${
                            HEAT_CELL_CLASSES[day.level]
                          }`}
                        />
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* 3-Tab Switcher below Calendar */}
            <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
              <div
                role="tablist"
                aria-label="GitHub Details"
                className="mb-4 flex flex-wrap gap-1.5"
              >
                {telemetryTabs.map((tab) => {
                  const active = telemetryTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setTelemetryTab(tab.id)}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "badge-sapphire"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {telemetryTab === "commits" ? (
                <ul className="divide-y divide-[var(--border-subtle)]">
                  {snapshot.recentCommits.slice(0, 4).map((commit) => (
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
              ) : null}

              {telemetryTab === "repos" ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {snapshot.topRepos.slice(0, 6).map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 transition hover:border-[var(--border-strong)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 truncate font-mono text-xs font-bold text-accent-sapphire">
                          <FolderGit2 className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{repo.name}</span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                          <span className="inline-flex items-center gap-0.5">
                            <Star className="h-3 w-3 text-accent-amber" />
                            {repo.stars}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <GitFork className="h-3 w-3" />
                            {repo.forks}
                          </span>
                        </span>
                      </div>
                      <div className="mt-2 font-mono text-[10.5px] text-[var(--text-muted)]">
                        {repo.language ?? "Mixed"} ·{" "}
                        {formatShortDate(repo.pushedAt)}
                      </div>
                    </a>
                  ))}
                </div>
              ) : null}

              {telemetryTab === "velocity" ? (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      <span>12-Month Velocity</span>
                      <span>
                        Current Streak: {snapshot.stats.currentStreak.length}d
                      </span>
                    </div>
                    <div className="flex h-20 items-end gap-1.5">
                      {snapshot.stats.monthly.map((bucket) => {
                        const heightPct = Math.max(
                          8,
                          Math.round((bucket.count / maxMonthlyCount) * 100)
                        );
                        return (
                          <div
                            key={bucket.month}
                            className="flex flex-1 flex-col items-center gap-1"
                            title={`${bucket.month}: ${bucket.count} contributions${bucket.partial ? " (in progress)" : ""}`}
                          >
                            <div className="flex h-14 w-full items-end">
                              <div
                                style={{ height: `${heightPct}%` }}
                                className={`w-full rounded-t ${
                                  bucket.partial
                                    ? "bg-[var(--accent-sapphire)]"
                                    : "bg-[var(--accent-emerald)]/80"
                                }`}
                              />
                            </div>
                            <span className="font-mono text-[9.5px] text-[var(--text-muted)]">
                              {formatMonthAbbr(bucket.month)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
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
                        <div
                          key={lang.name}
                          className="flex items-center gap-1.5"
                        >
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
                  </div>
                </div>
              ) : null}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
