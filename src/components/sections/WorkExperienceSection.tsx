"use client";

import React from "react";
import { motion } from "framer-motion";
import { TIMELINE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Briefcase, CheckCircle2, MapPin } from "lucide-react";

export function WorkExperienceSection() {
  const { t, pick, locale } = useLanguage();
  const workEntries = TIMELINE.filter((item) => item.kind === "work");

  const sectionTitle =
    locale === "uz"
      ? "Kasbiy Ish Tajribasi va Muhandislik Mas'uliyati"
      : locale === "ru"
        ? "Профессиональный опыт работы"
        : "Professional Engineering & Analytics Experience";

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]/65 py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-9 space-y-2">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent-sapphire">
            03 · {t.timeline.filterWork}
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {sectionTitle}
          </h2>
          <p className="max-w-2xl text-sm text-[var(--text-muted)]">
            {t.timeline.subtitle}
          </p>
        </div>

        <div className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-[var(--border-strong)] sm:before:left-6">
          {workEntries.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="relative pl-12 sm:pl-16"
            >
              <div className="badge-sapphire absolute top-6 left-0.5 flex h-7 w-7 items-center justify-center rounded-full sm:left-2.5">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <SpotlightCard className="p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-start">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="badge-sapphire rounded-md px-2 py-0.5 font-mono text-[11px] font-bold">
                        {t.timeline.workBadge}
                      </span>
                      {entry.current ? (
                        <span className="badge-emerald rounded-md px-2 py-0.5 font-mono text-[11px] font-bold">
                          ● {t.timeline.currentBadge}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="pt-1 text-lg font-extrabold text-[var(--text-primary)] sm:text-xl">
                      {pick(entry.role)}
                    </h3>
                    <p className="text-sm font-semibold text-accent-sapphire">
                      {pick(entry.organization)}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 font-mono text-xs text-[var(--text-muted)] sm:items-end">
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-semibold text-[var(--text-primary)]">
                      {pick(entry.period)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {pick(entry.location)}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {entry.bullets[locale].map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald"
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
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
