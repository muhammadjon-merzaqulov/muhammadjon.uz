"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  FlaskConical,
  Github,
  Linkedin,
  Send,
} from "lucide-react";

export function HeroSection() {
  const { t, pick } = useLanguage();
  const [copied, setCopied] = useState(false);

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
      id="top"
      className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:pt-16 sm:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="space-y-6"
      >
        {/* Pulsing Availability Badge */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>{t.hero.availability}</span>
        </div>

        {/* Name & Title Eyebrow */}
        <div className="space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400 sm:text-sm">
            {t.hero.greeting} · {pick(PROFILE.title)}
          </p>
          <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {t.hero.headlinePrefix}
            <span className="text-gradient-accent">{t.hero.headlineAccent}</span>
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {t.hero.description}
          </p>
        </div>

        {/* Action CTAs & Verified Social Pills */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-accent px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
          >
            {t.hero.exploreProjects}
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <Link
            href="/cv"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-indigo-400"
          >
            <FileText className="h-4 w-4 text-indigo-400" aria-hidden="true" />
            {t.hero.interactiveCv}
          </Link>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 font-mono text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400 sm:text-sm"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            )}
            <span>{copied ? t.hero.emailCopied : t.hero.copyEmail}</span>
          </button>

          <Link
            href="/lab"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-3 font-mono text-xs font-semibold text-cyan-400 transition hover:bg-cyan-500/20 sm:text-sm"
          >
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            {t.hero.openLab}
          </Link>
        </div>

        {/* Social Bar */}
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-[var(--text-muted)]">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
          >
            <Github className="h-4 w-4" />
            github.com/muhammadjon-merzaqulov
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
          >
            <Linkedin className="h-4 w-4 text-indigo-400" />
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={PROFILE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
          >
            <Send className="h-3.5 w-3.5 text-cyan-400" />
            {PROFILE.telegramHandle}
          </a>
        </div>
      </motion.div>

      {/* 4-Card Bento Metrics Strip */}
      <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {t.hero.stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 * (idx + 1) }}
          >
            <SpotlightCard className="h-full p-5">
              <div className="font-mono text-2xl font-extrabold tracking-tight text-gradient-accent">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                {stat.label}
              </div>
              <div className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                {stat.sub}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
