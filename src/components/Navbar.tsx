"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/types/portfolio";
import {
  Command,
  FileText,
  FlaskConical,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

const SECTION_IDS = [
  "about",
  "timeline",
  "projects",
  "github",
  "skills",
  "contact",
] as const;

const LOCALES: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "uz", label: "UZ" },
  { code: "ru", label: "RU" },
];

export function Navbar({ isSubpage = false }: { isSubpage?: boolean }) {
  const { locale, setLocale, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isSubpage) return;
    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -62% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isSubpage]);

  const navLinks = [
    { id: "about", label: t.nav.about },
    { id: "timeline", label: t.nav.timeline },
    { id: "projects", label: t.nav.projects },
    { id: "github", label: t.nav.github },
    { id: "skills", label: t.nav.skills },
    { id: "contact", label: t.nav.contact },
  ];

  const triggerCommandPalette = () => {
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <header className="no-print sticky top-3 z-40 mx-auto w-full max-w-6xl px-4">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-3.5 py-2.5 shadow-lg backdrop-blur-md"
      >
        {/* Brand Monogram */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-xl px-1.5 py-1 transition"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-accent font-mono text-xs font-bold tracking-tighter text-white shadow-sm">
            MM
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:inline">
            muhammadjon<span className="text-cyan-400">.uz</span>
          </span>
        </Link>

        {/* Desktop Scroll-Spy Links */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((item) => {
            const isActive = !isSubpage && activeSection === item.id;
            const href = isSubpage ? `/#${item.id}` : `#${item.id}`;
            return (
              <a
                key={item.id}
                href={href}
                aria-current={isActive ? "location" : undefined}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "bg-indigo-500/15 text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Controls: Lab, CV, Cmd+K, Language, Theme */}
        <div className="flex items-center gap-1.5">
          <Link
            href="/lab"
            className="hidden items-center gap-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1.5 font-mono text-xs font-medium text-cyan-400 transition hover:bg-cyan-500/20 md:inline-flex"
          >
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            {t.nav.lab}
          </Link>

          <Link
            href="/cv"
            className="hidden items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            {t.nav.cv}
          </Link>

          <button
            type="button"
            onClick={triggerCommandPalette}
            aria-label={t.nav.searchHint}
            title={`${t.nav.searchHint} (⌘K / Ctrl+K)`}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5 font-mono text-xs text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Command className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">K</span>
          </button>

          {/* Trilingual Segmented Switcher */}
          <div
            role="group"
            aria-label="Language Switcher"
            className="flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5"
          >
            {LOCALES.map((loc) => {
              const selected = locale === loc.code;
              return (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => setLocale(loc.code)}
                  aria-pressed={selected}
                  className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition ${
                    selected
                      ? "bg-gradient-accent text-white shadow-xs"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {loc.label}
                </button>
              );
            })}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label={t.nav.themeToggle}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {mounted && resolvedTheme === "light" ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle Menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Panel */}
      {mobileOpen ? (
        <div className="mt-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-3 shadow-xl lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((item) => {
              const href = isSubpage ? `/#${item.id}` : `#${item.id}`;
              return (
                <a
                  key={item.id}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                >
                  {item.label}
                </a>
              );
            })}
            <Link
              href="/cv"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-1.5 rounded-lg bg-[var(--bg-elevated)] px-3 py-2 font-mono text-xs font-semibold text-[var(--text-primary)]"
            >
              <FileText className="h-3.5 w-3.5 text-indigo-400" />
              {t.nav.cv}
            </Link>
            <Link
              href="/lab"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-1.5 rounded-lg bg-cyan-500/10 px-3 py-2 font-mono text-xs font-semibold text-cyan-400"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              {t.nav.lab}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
