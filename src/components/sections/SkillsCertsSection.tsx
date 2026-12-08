"use client";

import React, { useRef, useState } from "react";
import { CERTIFICATIONS, SKILL_GROUPS } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Award, CheckCircle, ExternalLink, ShieldCheck } from "lucide-react";

export function SkillsCertsSection() {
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
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14">
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          {t.skills.eyebrow}
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {t.skills.title}
        </h2>
        <p className="max-w-2xl text-sm text-[var(--text-muted)]">
          {t.skills.subtitle}
        </p>
      </div>

      {/* Keyboard-Accessible role="tablist" for Tech Stack */}
      <div
        role="tablist"
        aria-label="Technical Skill Categories"
        className="mb-6 flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5"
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
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                selected
                  ? "bg-gradient-accent text-white shadow-sm"
                  : "text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              }`}
            >
              {pick(group.label)}
            </button>
          );
        })}
      </div>

      {/* Active Tabpanel */}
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
                  <CheckCircle className="h-4 w-4 shrink-0 text-cyan-400" />
                  <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                    {skill.name}
                  </h3>
                </div>
                <span className="shrink-0 rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-400">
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

      {/* Verified Certifications Grid */}
      <div className="mt-14 space-y-5">
        <div>
          <h3 className="text-xl font-bold text-[var(--text-primary)]">
            {t.skills.certsTitle}
          </h3>
          <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">
            {t.skills.certsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <SpotlightCard
              key={cert.id}
              as="article"
              className="flex flex-col justify-between p-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {pick(cert.date)}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-cyan-400">
                    {cert.issuer}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>
                    {t.skills.credentialIdLabel}:{" "}
                    <strong className="text-[var(--text-primary)]">
                      {cert.credentialId}
                    </strong>
                  </span>
                </div>

                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-indigo-400 hover:underline"
                  >
                    {t.skills.verifyCert}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : null}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
