"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { PROFILE, SPOKEN_LANGUAGES } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  BarChart3,
  BrainCircuit,
  Clock,
  Database,
  Globe2,
  MapPin,
  Server,
} from "lucide-react";

const FOCUS_ICONS = [Server, Database, BrainCircuit, BarChart3];

export function AboutBentoSection({ avatarUrl }: { avatarUrl: string | null }) {
  const { t, pick } = useLanguage();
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

  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14">
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
          {t.about.eyebrow}
        </p>
        <h2 className="max-w-3xl text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {t.about.title}
        </h2>
      </div>

      {/* Top Bento Row: Avatar/Monogram + Bio + Live Tashkent Clock & Languages */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Avatar / Geometric MM Monogram Slot (Zero 404 guarantee) */}
        <SpotlightCard className="flex flex-col items-center justify-center p-6 text-center lg:col-span-3">
          {avatarUrl ? (
            <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-[var(--border-strong)] shadow-lg">
              <Image
                src={avatarUrl}
                alt={PROFILE.fullName}
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>
          ) : (
            <div
              aria-label={`${PROFILE.fullName} monogram`}
              className="relative flex h-32 w-32 items-center justify-center rounded-2xl border border-indigo-500/35 bg-gradient-to-br from-indigo-500/20 via-cyan-500/10 to-transparent shadow-inner"
            >
              <svg
                viewBox="0 0 120 120"
                className="h-24 w-24"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="mm-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <rect
                  x="10"
                  y="10"
                  width="100"
                  height="100"
                  rx="22"
                  fill="none"
                  stroke="url(#mm-grad)"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <path
                  d="M26 82V38h10l12 22 12-22h10v44h-9V53L50 73h-4L35 53v29h-9zm44 0V38h9l11 20 11-20h9v44h-8V54l-10 18h-4L78 54v28h-8z"
                  fill="url(#mm-grad)"
                />
              </svg>
            </div>
          )}

          <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
            {PROFILE.fullName}
          </h3>
          <p className="mt-1 font-mono text-xs text-cyan-400">
            @muhammadjon-merzaqulov
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs text-[var(--text-muted)]">
            <MapPin className="h-3.5 w-3.5 text-indigo-400" />
            {t.about.locationValue}
          </div>
        </SpotlightCard>

        {/* Engineering Narrative */}
        <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-5">
          <div className="space-y-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
            <p>{t.about.bioParagraph1}</p>
            <p>{t.about.bioParagraph2}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs text-[var(--text-muted)]">
            <span className="rounded-md bg-[var(--bg-elevated)] px-2.5 py-1">
              MUCTR Tashkent
            </span>
            <span className="rounded-md bg-[var(--bg-elevated)] px-2.5 py-1">
              PDP University
            </span>
            <span className="rounded-md bg-[var(--bg-elevated)] px-2.5 py-1">
              Nazarbayev University
            </span>
          </div>
        </SpotlightCard>

        {/* Live Tashkent UTC+5 Clock & Spoken Languages */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          <SpotlightCard className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                {t.about.localTimeLabel}
              </span>
              <Clock className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            </div>
            <div
              suppressHydrationWarning
              className="mt-2 font-mono text-3xl font-extrabold tracking-wider text-[var(--text-primary)]"
            >
              {tashkentTime}
            </div>
            <div className="mt-1 font-mono text-xs text-emerald-400">
              Asia/Tashkent · UTC+05:00
            </div>
          </SpotlightCard>

          <SpotlightCard className="flex-1 p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t.about.languagesLabel}
              </span>
              <Globe2 className="h-4 w-4 text-indigo-400" aria-hidden="true" />
            </div>
            <ul className="space-y-2">
              {SPOKEN_LANGUAGES.map((lang) => (
                <li
                  key={lang.code}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs"
                >
                  <span className="font-semibold text-[var(--text-primary)]">
                    {pick(lang.name)}
                  </span>
                  <span className="font-mono text-[var(--text-muted)]">
                    {pick(lang.level)}
                  </span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>
      </div>

      {/* 4 Core Focus Areas Grid */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.about.focusAreas.map((area, idx) => {
          const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
          return (
            <SpotlightCard key={area.title} className="p-5">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-bold text-[var(--text-primary)]">
                {area.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                {area.desc}
              </p>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
