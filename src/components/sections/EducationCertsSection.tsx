"use client";

import React from "react";
import { CERTIFICATIONS, TIMELINE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  Award,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export function EducationCertsSection() {
  const { t, pick, locale } = useLanguage();
  const eduEntries = TIMELINE.filter((item) => item.kind === "education");

  const heading =
    locale === "uz"
      ? "Akademik Ta'lim, Xalqaro Almashinuv va Sertifikatlar"
      : locale === "ru"
        ? "Академическое образование и Сертификаты"
        : "Academic Formation, CS Exchange & Verified Credentials";

  return (
    <section
      id="education"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16"
    >
      <div className="mb-9 space-y-2">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent-emerald">
          04 · {t.timeline.filterEducation} &amp; {t.skills.certsTitle}
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 7 Columns: Education & Nazarbayev University Exchange */}
        <div className="space-y-4 lg:col-span-7">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {t.timeline.filterEducation}
          </h3>

          {eduEntries.map((edu) => (
            <SpotlightCard key={edu.id} className="p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="badge-emerald inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold">
                      <GraduationCap className="h-3 w-3" />
                      {edu.organization.en}
                    </span>
                    {edu.id === "nazarbayev-exchange" ? (
                      <span className="badge-sapphire rounded-md px-2 py-0.5 font-mono text-[11px] font-bold">
                        International CS Exchange
                      </span>
                    ) : null}
                  </div>
                  <h4 className="pt-1 text-base font-bold text-[var(--text-primary)] sm:text-lg">
                    {pick(edu.role)}
                  </h4>
                </div>

                <div className="flex flex-col items-start gap-0.5 font-mono text-xs text-[var(--text-muted)] sm:items-end">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {pick(edu.period)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {pick(edu.location)}
                  </span>
                </div>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {edu.bullets[locale].map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {edu.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Right 5 Columns: Verified Certifications Vault */}
        <div className="space-y-4 lg:col-span-5">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {t.skills.certsTitle}
          </h3>

          {CERTIFICATIONS.map((cert) => (
            <SpotlightCard
              key={cert.id}
              as="article"
              className="flex flex-col justify-between p-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="badge-amber inline-flex h-8 w-8 items-center justify-center rounded-lg">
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
                  <p className="mt-0.5 text-xs font-semibold text-accent-sapphire">
                    {cert.issuer}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {cert.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-secondary)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent-emerald" />
                  <span>
                    ID:{" "}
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
                    className="inline-flex items-center gap-1 font-mono text-xs font-bold text-accent-sapphire hover:underline"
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
