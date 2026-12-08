"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CERTIFICATIONS,
  FEATURED_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
  TIMELINE,
} from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ArrowLeft, Download, Printer } from "lucide-react";

export function CvDocument({
  hasCvPdf,
  avatarUrl,
}: {
  hasCvPdf: boolean;
  avatarUrl: string | null;
}) {
  const { t, pick, locale } = useLanguage();

  const workItems = TIMELINE.filter((entry) => entry.kind === "work");
  const eduItems = TIMELINE.filter((entry) => entry.kind === "education");
  const cvProjects = FEATURED_PROJECTS.slice(0, 5);

  return (
    <div className="ambient-grid min-h-dvh pb-16 print:bg-white print:pb-0">
      <Navbar isSubpage />

      <div className="no-print mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.cv.backToPortfolio}
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          {hasCvPdf ? (
            <a
              href="/cv.pdf"
              download="Muhammadjon_Merzaqulov_CV.pdf"
              className="badge-emerald inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition hover:opacity-90"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {t.cv.downloadPdf}
            </a>
          ) : null}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-accent px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            {t.cv.printPdf}
          </button>
        </div>
      </div>

      <main className="mx-auto mt-5 max-w-4xl px-4 print:mt-0 print:px-0">
        <article className="cv-print-sheet bento-card rounded-2xl p-6 sm:p-9">
          <header className="border-b border-[var(--border-strong)] pb-3.5 print:border-zinc-300">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3.5">
                {avatarUrl ? (
                  <div className="no-print relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[var(--border-strong)]">
                    <Image
                      src={avatarUrl}
                      alt={PROFILE.fullName}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <BrandLogo className="no-print" />
                )}
                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] print:text-xl print:text-black">
                    {PROFILE.fullName}
                  </h1>
                  <p className="text-sm font-bold text-accent-sapphire print:text-xs print:text-zinc-800">
                    {pick(PROFILE.title)}
                  </p>
                </div>
              </div>
              <div className="font-mono text-xs text-[var(--text-muted)] print:text-[9pt] print:text-zinc-700">
                {pick(PROFILE.location)}
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11.5px] text-[var(--text-secondary)] print:text-[8.5pt] print:text-zinc-800">
              <a
                href={`mailto:${PROFILE.primaryEmail}`}
                className="hover:underline"
              >
                {PROFILE.primaryEmail}
              </a>
              <span>·</span>
              <a href={PROFILE.phoneHref} className="hover:underline">
                {PROFILE.phone}
              </a>
              <span>·</span>
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                t.me/merzaqulov1
              </a>
              <span>·</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                github.com/muhammadjon-merzaqulov
              </a>
              <span>·</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                linkedin.com/in/muhammadjon-merzaqulov
              </a>
              <span>·</span>
              <a href={PROFILE.siteUrl} className="hover:underline">
                muhammadjon.uz
              </a>
            </div>
          </header>

          <section className="cv-avoid-break mt-3.5">
            <h2 className="border-b border-[var(--border-subtle)] pb-1 text-xs font-extrabold uppercase tracking-wider text-accent-emerald print:border-zinc-300 print:text-[9.5pt] print:text-black">
              {t.cv.summaryTitle}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] print:text-[8.8pt] print:leading-[1.3] print:text-zinc-800">
              {t.cv.summaryText}
            </p>
          </section>

          <section className="mt-3.5">
            <h2 className="border-b border-[var(--border-subtle)] pb-1 text-xs font-extrabold uppercase tracking-wider text-accent-emerald print:border-zinc-300 print:text-[9.5pt] print:text-black">
              {t.cv.experienceTitle}
            </h2>
            <div className="mt-2 space-y-2.5 print:space-y-1.5">
              {workItems.map((job) => (
                <div key={job.id} className="cv-avoid-break">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold text-[var(--text-primary)] sm:text-sm print:text-[9.2pt] print:text-black">
                      {pick(job.role)} —{" "}
                      <span className="font-semibold text-[var(--text-secondary)] print:text-zinc-800">
                        {pick(job.organization)}
                      </span>
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] print:text-[8.4pt] print:text-zinc-700">
                      {pick(job.period)}
                    </span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-[var(--text-secondary)] print:text-[8.5pt] print:leading-[1.26] print:text-zinc-800">
                    {job.bullets[locale].map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-3.5">
            <h2 className="border-b border-[var(--border-subtle)] pb-1 text-xs font-extrabold uppercase tracking-wider text-accent-emerald print:border-zinc-300 print:text-[9.5pt] print:text-black">
              {t.cv.projectsTitle}
            </h2>
            <div className="mt-2 space-y-1.5 print:space-y-1">
              {cvProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="cv-avoid-break text-xs print:text-[8.5pt]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-bold text-[var(--text-primary)] print:text-black">
                      {pick(proj.title)}
                    </span>
                    <span className="font-mono text-[10.5px] text-[var(--text-muted)] print:text-[8pt] print:text-zinc-700">
                      {proj.techStack.slice(0, 5).join(" · ")}
                    </span>
                  </div>
                  <p className="text-[var(--text-secondary)] print:leading-[1.25] print:text-zinc-800">
                    {pick(proj.summary)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-3.5">
            <h2 className="border-b border-[var(--border-subtle)] pb-1 text-xs font-extrabold uppercase tracking-wider text-accent-emerald print:border-zinc-300 print:text-[9.5pt] print:text-black">
              {t.cv.educationTitle}
            </h2>
            <div className="mt-1.5 space-y-1.5 print:space-y-1">
              {eduItems.map((edu) => (
                <div key={edu.id} className="cv-avoid-break">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xs font-bold text-[var(--text-primary)] print:text-[9pt] print:text-black">
                      {pick(edu.role)} — {pick(edu.organization)} (
                      {pick(edu.location)})
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] print:text-[8.3pt] print:text-zinc-700">
                      {pick(edu.period)}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] print:text-[8.3pt] print:text-zinc-800">
                    {edu.bullets[locale][0]}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="cv-avoid-break mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-12 print:grid-cols-12 print:gap-3">
            <section className="sm:col-span-7 print:col-span-7">
              <h2 className="border-b border-[var(--border-subtle)] pb-1 text-xs font-extrabold uppercase tracking-wider text-accent-emerald print:border-zinc-300 print:text-[9.5pt] print:text-black">
                {t.cv.skillsTitle}
              </h2>
              <ul className="mt-1.5 space-y-1 text-xs text-[var(--text-secondary)] print:text-[8.3pt] print:text-zinc-800">
                {SKILL_GROUPS.map((grp) => (
                  <li key={grp.id}>
                    <strong className="text-[var(--text-primary)] print:text-black">
                      {pick(grp.label)}:
                    </strong>{" "}
                    {grp.items.map((i) => i.name).join(", ")}
                  </li>
                ))}
              </ul>
            </section>

            <div className="space-y-2.5 sm:col-span-5 print:col-span-5 print:space-y-1.5">
              <section>
                <h2 className="border-b border-[var(--border-subtle)] pb-1 text-xs font-extrabold uppercase tracking-wider text-accent-emerald print:border-zinc-300 print:text-[9.5pt] print:text-black">
                  {t.cv.certificationsTitle}
                </h2>
                <ul className="mt-1.5 space-y-0.5 text-xs text-[var(--text-secondary)] print:text-[8.3pt] print:text-zinc-800">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.id}>
                      <strong className="text-[var(--text-primary)] print:text-black">
                        {c.title}
                      </strong>{" "}
                      <span className="font-mono text-[10.5px] print:text-[8pt]">
                        (ID: {c.credentialId})
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="border-b border-[var(--border-subtle)] pb-1 text-xs font-extrabold uppercase tracking-wider text-accent-emerald print:border-zinc-300 print:text-[9.5pt] print:text-black">
                  {t.cv.languagesTitle}
                </h2>
                <p className="mt-1 text-xs text-[var(--text-secondary)] print:text-[8.3pt] print:text-zinc-800">
                  {SPOKEN_LANGUAGES.map(
                    (l) => `${pick(l.name)}: ${pick(l.level)}`
                  ).join(" · ")}
                </p>
              </section>
            </div>
          </div>
        </article>
      </main>

      <CommandPalette />
    </div>
  );
}
