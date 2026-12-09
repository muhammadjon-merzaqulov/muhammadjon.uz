"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PROFILE, SPOKEN_LANGUAGES } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  ArrowDownRight,
  BarChart3,
  BrainCircuit,
  Building2,
  Check,
  Clock,
  Copy,
  Database,
  ExternalLink,
  FileText,
  FlaskConical,
  Github,
  Linkedin,
  MapPin,
  Send,
  Server,
} from "lucide-react";

const PILLAR_ICONS = [Server, Database, BrainCircuit, BarChart3];

export function HeroIdentitySection({
  avatarUrl,
}: {
  avatarUrl: string | null;
}) {
  const { t, pick } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [tashkentTime, setTashkentTime] = useState<string>("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: PROFILE.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTashkentTime(formatted);
      } catch {
        setTashkentTime("UTC+05:00");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.primaryEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.primaryEmail}`;
    }
  };

  return (
    <section
      id="overview"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-8 pb-14 sm:pt-12 sm:pb-18"
    >
      {/* Split Hero: Portrait Card FIRST on Mobile (order-first), RIGHT on Desktop (lg:order-2) */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Large Portrait & Live Identity Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="order-first lg:order-2 lg:col-span-5"
        >
          <SpotlightCard className="flex h-full flex-col justify-between p-4 sm:p-5">
            {/* 1:1 Square Portrait Frame */}
            {avatarUrl ? (
              <div className="relative mx-auto aspect-square w-full max-w-[380px] overflow-hidden rounded-2xl border border-[var(--accent-emerald-border)] shadow-md lg:max-w-none">
                <Image
                  src={avatarUrl}
                  alt="Muhammadjon Merzaqulov — Middle Software Engineer, Data Analyst & AI/ML Specialist in Tashkent"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover object-[50%_20%]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-base font-extrabold tracking-tight text-white">
                        {PROFILE.fullName}
                      </p>
                      <p className="font-mono text-[11px] text-emerald-300">
                        Middle SWE · MUCTR Tashkent
                      </p>
                    </div>
                    <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white backdrop-blur-sm">
                      Tashkent, UZ
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] lg:max-w-none">
                <BrandLogo size={64} withFrame={false} />
              </div>
            )}

            {/* Live Tashkent Clock & Spoken Languages */}
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Clock
                    className="h-4 w-4 text-accent-emerald"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {t.about.localTimeLabel}
                  </span>
                </div>
                <span
                  suppressHydrationWarning
                  className="font-mono text-base font-extrabold tracking-wider text-[var(--text-primary)]"
                >
                  {tashkentTime}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {SPOKEN_LANGUAGES.map((lang) => (
                  <div
                    key={lang.code}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-center"
                  >
                    <div className="text-xs font-bold text-[var(--text-primary)]">
                      {pick(lang.name)}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[10.5px] text-[var(--text-muted)]">
                      {pick(lang.level)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Headline, Value Proposition & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="order-2 flex flex-col justify-between space-y-6 lg:order-1 lg:col-span-7"
        >
          <div className="space-y-5">
            <div className="badge-emerald inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-emerald)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
              </span>
              <span>{t.hero.availability}</span>
            </div>

            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-accent-sapphire">
                  {t.hero.greeting}
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5 text-accent-emerald" />
                  {t.about.locationValue}
                </span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:leading-[1.1]">
                {t.hero.headlinePrefix}
                <span className="text-gradient-accent">
                  {t.hero.headlineAccent}
                </span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {t.hero.description}
              </p>
            </div>

            {/* Quick Institutional Highlights */}
            <div className="flex flex-wrap gap-2">
              <span className="badge-sapphire inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-xs font-semibold">
                <Building2 className="h-3.5 w-3.5" />
                MUCTR Tashkent
              </span>
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]">
                Nazarbayev University Exchange
              </span>
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]">
                PDP University
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                {t.hero.exploreProjects}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-sapphire)]"
              >
                <FileText
                  className="h-4 w-4 text-accent-sapphire"
                  aria-hidden="true"
                />
                {t.hero.interactiveCv}
              </Link>

              <Link
                href="/lab"
                className="badge-emerald inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-semibold transition hover:opacity-90 sm:text-sm"
              >
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
                {t.hero.openLab}
              </Link>

              <a
                href={PROFILE.powerBiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-amber)] sm:text-sm"
              >
                <BarChart3
                  className="h-4 w-4 text-accent-amber"
                  aria-hidden="true"
                />
                <span>Power BI</span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)]"
              >
                {copied ? (
                  <Check
                    className="h-3.5 w-3.5 text-accent-emerald"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy
                    className="h-3.5 w-3.5 text-accent-sapphire"
                    aria-hidden="true"
                  />
                )}
                <span>{copied ? t.hero.emailCopied : PROFILE.primaryEmail}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border-subtle)] pt-3.5 text-xs font-medium text-[var(--text-muted)]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
              >
                <Github className="h-3.5 w-3.5 text-[var(--text-primary)]" />
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-3.5 w-3.5 text-accent-sapphire" />
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
              >
                <Send className="h-3.5 w-3.5 text-accent-emerald" />
                {PROFILE.telegramHandle}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.powerBiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-[var(--text-primary)]"
              >
                powerbi.muhammadjon.uz
                <ExternalLink className="h-3 w-3 text-accent-amber" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Dedicated, Spacious About Me Block */}
      <SpotlightCard className="mt-10 p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent-emerald">
                {t.about.eyebrow}
              </p>
              <h2 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {t.about.title}
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-7 text-[var(--text-secondary)] sm:text-[15px]">
              <p>{t.about.bioParagraph1}</p>
              <p>{t.about.bioParagraph2}</p>
              <p>{t.about.bioParagraph3}</p>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {t.about.focusTitle}
            </h3>

            {t.about.focusAreas.map((area, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              const stat = t.hero.stats[idx];
              return (
                <div
                  key={area.title}
                  className="flex items-start gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5"
                >
                  <span className="badge-sapphire mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-[var(--text-primary)]">
                        {area.title}
                      </h4>
                      {stat ? (
                        <span className="shrink-0 font-mono text-xs font-extrabold text-accent-emerald">
                          {stat.value}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {area.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
