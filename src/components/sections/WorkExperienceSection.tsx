"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { TIMELINE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
} from "lucide-react";

export function WorkExperienceSection() {
  const { t, pick, locale } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const workEntries = TIMELINE.filter((item) => item.kind === "work");

  const sectionTitle =
    locale === "uz"
      ? "Kasbiy Ish Tajribasi va Muhandislik Mas'uliyati"
      : locale === "ru"
        ? "Профессиональный опыт работы"
        : "Professional Engineering & Analytics Experience";

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-[var(--border-subtle)] bg-[var(--bg-subtle)]/65 py-16"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-9 space-y-2">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent-sapphire">
            02 · {t.timeline.filterWork}
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {sectionTitle}
          </h2>
          <p className="max-w-2xl text-sm text-[var(--text-muted)]">
            {t.timeline.subtitle}
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-[var(--border-strong)] sm:before:left-6">
          {workEntries.map((entry, idx) => {
            const allBullets = entry.bullets[locale];
            const isExpanded = Boolean(expandedIds[entry.id]);
            const hasExtra = allBullets.length > 3;
            const visibleBullets = isExpanded
              ? allBullets
              : allBullets.slice(0, 3);
            const extraCount = allBullets.length - 3;

            const toggleLabel =
              locale === "uz"
                ? isExpanded
                  ? "Qisqartirish"
                  : `Yana ${extraCount} ta mas'uliyatni ko'rish`
                : locale === "ru"
                  ? isExpanded
                    ? "Свернуть"
                    : `Показать ещё ${extraCount}`
                  : isExpanded
                    ? "Show fewer details"
                    : `Show ${extraCount} more responsibilities`;

            return (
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

                <SpotlightCard className="p-6">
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

                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {visibleBullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-accent-emerald"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {entry.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {hasExtra ? (
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleExpand(entry.id)}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent-sapphire hover:underline"
                      >
                        <span>{toggleLabel}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    ) : null}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
