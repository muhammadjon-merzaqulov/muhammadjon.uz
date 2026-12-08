"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { TIMELINE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";

type TimelineFilter = "all" | "work" | "education";

export function TimelineSection() {
  const { t, pick, locale } = useLanguage();
  const [filter, setFilter] = useState<TimelineFilter>("all");

  const entries = TIMELINE.filter((item) =>
    filter === "all" ? true : item.kind === filter
  );

  return (
    <section
      id="timeline"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
            {t.timeline.eyebrow}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.timeline.title}
          </h2>
          <p className="max-w-2xl text-sm text-[var(--text-muted)]">
            {t.timeline.subtitle}
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="group"
          aria-label="Timeline Filter"
          className="flex items-center gap-1 self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1"
        >
          {(
            [
              { key: "all", label: t.timeline.filterAll },
              { key: "work", label: t.timeline.filterWork },
              { key: "education", label: t.timeline.filterEducation },
            ] as const
          ).map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                aria-pressed={active}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-gradient-accent text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vertical Timeline Rail */}
      <div className="relative space-y-5 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-[var(--border-strong)] sm:before:left-6">
        {entries.map((entry, idx) => {
          const isWork = entry.kind === "work";
          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="relative pl-12 sm:pl-16"
            >
              {/* Node Marker */}
              <div
                className={`absolute top-5 left-0.5 flex h-7 w-7 items-center justify-center rounded-full border sm:left-2.5 ${
                  isWork
                    ? "border-indigo-500/50 bg-indigo-500/15 text-indigo-400"
                    : "border-cyan-500/50 bg-cyan-500/15 text-cyan-400"
                }`}
              >
                {isWork ? (
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </div>

              <SpotlightCard className="p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                          isWork
                            ? "bg-indigo-500/15 text-indigo-400"
                            : "bg-cyan-500/15 text-cyan-400"
                        }`}
                      >
                        {isWork ? t.timeline.workBadge : t.timeline.eduBadge}
                      </span>
                      {entry.current ? (
                        <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
                          {t.timeline.currentBadge}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                      {pick(entry.role)}
                    </h3>
                    <p className="text-sm font-medium text-[var(--text-secondary)]">
                      {pick(entry.organization)}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 font-mono text-xs text-[var(--text-muted)] sm:items-end">
                    <span>{pick(entry.period)}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {pick(entry.location)}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entry.bullets[locale].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
