"use client";

import React from "react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { ExternalLink, Github, Linkedin, Mail, Send } from "lucide-react";

export function Footer() {
  const { t, pick } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="no-print mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-accent font-mono text-xs font-bold text-white">
              MM
            </span>
            <span className="text-sm font-bold text-[var(--text-primary)]">
              {PROFILE.fullName}
            </span>
          </div>
          <p className="max-w-md text-xs text-[var(--text-muted)]">
            {t.footer.tagline}
          </p>
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            © {year} {PROFILE.fullName} · {pick(PROFILE.location)} ·{" "}
            {t.footer.rights}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
          <a
            href={`mailto:${PROFILE.primaryEmail}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 transition hover:border-indigo-400"
          >
            <Mail className="h-3.5 w-3.5 text-indigo-400" />
            {PROFILE.primaryEmail}
          </a>
          <a
            href={PROFILE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 transition hover:border-cyan-400"
          >
            <Send className="h-3.5 w-3.5 text-cyan-400" />
            {PROFILE.telegramHandle}
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 transition hover:border-[var(--border-strong)]"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 transition hover:border-[var(--border-strong)]"
          >
            <Linkedin className="h-3.5 w-3.5 text-indigo-400" />
            LinkedIn
          </a>
          <a
            href={PROFILE.powerBiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 transition hover:border-amber-400"
          >
            Power BI
            <ExternalLink className="h-3 w-3 text-amber-400" />
          </a>
          <Link
            href="/lab"
            className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-cyan-400 transition hover:bg-cyan-500/20"
          >
            demo.muhammadjon.uz
          </Link>
        </div>
      </div>
    </footer>
  );
}
