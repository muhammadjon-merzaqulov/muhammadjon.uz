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
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Left 7 Columns: Executive Headline, Value Proposition & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col justify-between space-y-6 lg:col-span-7"
        >
          <div className="space-y-4">
            <div className="badge-emerald inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-emerald)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
              </span>
              <span>{t.hero.availability}</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent-sapphire">
                {t.hero.greeting} · {pick(PROFILE.title)}
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:leading-[1.1]">
                {t.hero.headlinePrefix}
                <span className="text-gradient-accent">
                  {t.hero.headlineAccent}
                </span>
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {t.hero.description}
              </p>
              <p className="max-w-2xl text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                {t.about.bioParagraph1}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Primary CTAs */}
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

            {/* Verified Channels Bar */}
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

        {/* Right 5 Columns: Real Portrait, MUCTR Role, Live Tashkent Clock & Languages */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-6">
            {/* Portrait & Identity Header */}
            <div className="flex items-center gap-4">
              {avatarUrl ? (
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--accent-emerald-border)] shadow-md sm:h-28 sm:w-28">
                  <Image
                    src={avatarUrl}
                    alt={PROFILE.fullName}
                    fill
                    priority
                    sizes="(max-width: 640px) 96px, 112px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <BrandLogo size={44} className="h-24 w-24 rounded-2xl" />
              )}

              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center gap-2">
                  <BrandLogo size={16} withFrame={false} />
                  <span className="truncate font-mono text-xs font-semibold text-accent-emerald">
                    muhammadjon.uz
                  </span>
                </div>
                <h2 className="truncate text-lg font-extrabold tracking-tight text-[var(--text-primary)] sm:text-xl">
                  {PROFILE.fullName}
                </h2>
                <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-accent-sapphire" />
                  <span className="truncate">{t.about.locationValue}</span>
                </div>
                <div className="badge-sapphire inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold">
                  <Building2 className="h-3 w-3 shrink-0" />
                  <span className="truncate">SWE @ MUCTR Tashkent</span>
                </div>
              </div>
            </div>

            {/* Live Tashkent Telemetry Clock */}
            <div className="my-4 flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
              <div>
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {t.about.localTimeLabel}
                </div>
                <div
                  suppressHydrationWarning
                  className="mt-0.5 font-mono text-2xl font-extrabold tracking-wider text-[var(--text-primary)]"
                >
                  {tashkentTime}
                </div>
              </div>
              <div className="text-right">
                <Clock
                  className="ml-auto h-4 w-4 text-accent-emerald"
                  aria-hidden="true"
                />
                <span className="mt-1 block font-mono text-[11px] font-semibold text-accent-emerald">
                  UTC+05:00
                </span>
              </div>
            </div>

            {/* Spoken Languages Compact Strip */}
            <div>
              <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <span>{t.about.languagesLabel}</span>
                <span className="font-mono">PDP · Nazarbayev Exchange</span>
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
      </div>

      {/* Bottom 4-Card Core Engineering Pillars + Quantified Proof */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.about.focusAreas.map((area, idx) => {
          const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
          const stat = t.hero.stats[idx];
          return (
            <SpotlightCard
              key={area.title}
              className="flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="badge-sapphire inline-flex h-8 w-8 items-center justify-center rounded-lg">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {stat ? (
                    <span className="font-mono text-base font-extrabold text-gradient-accent">
                      {stat.value}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                  {area.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {area.desc}
                </p>
              </div>
              {stat ? (
                <div className="mt-3 border-t border-[var(--border-subtle)] pt-2.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  {stat.sub}
                </div>
              ) : null}
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
