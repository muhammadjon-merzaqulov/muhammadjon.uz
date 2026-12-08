"use client";

import React, { useEffect, useId, useRef } from "react";
import type { ProjectCaseStudy } from "@/types/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Github,
  PlayCircle,
  X,
} from "lucide-react";

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { pick, locale, t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Modern Web Guidance Safari fallback where HTMLDialogElement.prototype.closedBy is absent
    const supportsClosedBy =
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutsideRef.current = e.target === dialog && isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && e.target === dialog && isOutside(e)) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    if (!supportsClosedBy) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={titleId}
      className="portfolio-dialog w-[min(94vw,860px)] overflow-y-auto"
    >
      {project ? (
        <div className="flex flex-col gap-6 p-5 sm:p-7">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-xs text-indigo-400">
                  {pick(project.badge)}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {project.period}
                </span>
              </div>
              <h1
                id={titleId}
                className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
              >
                {pick(project.title)}
              </h1>
              <p className="text-sm text-[var(--text-muted)]">
                {pick(project.subtitle)}
              </p>
            </div>

            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label={t.projects.modalClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Impact Metrics Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.impactMetrics.map((m) => (
              <div
                key={m.value}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
              >
                <div className="font-mono text-base font-bold text-gradient-accent sm:text-lg">
                  {m.value}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {pick(m.label)}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive SVG Architecture */}
          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.projects.modalArchitecture}
            </h2>
            <ArchitectureDiagram spec={project.architecture} />
          </div>

          {/* Problem & Solution */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <h2 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
                {t.projects.modalProblem}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {pick(project.problem)}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
              <h2 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                {t.projects.modalSolution}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {pick(project.solution)}
              </p>
            </div>
          </div>

          {/* Verified Highlights */}
          <div className="space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.projects.modalHighlights}
            </h2>
            <ul className="space-y-2">
              {project.highlights[locale].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack + External Links Footer */}
          <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.links.live ? (
                <a
                  href={project.links.live}
                  target={project.links.live.startsWith("http") ? "_blank" : undefined}
                  rel={
                    project.links.live.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-accent px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.projects.liveSite}
                </a>
              ) : null}

              {project.links.github ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-indigo-400"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.projects.sourceCode}
                </a>
              ) : null}

              {project.links.secondaryGithub ? (
                <a
                  href={project.links.secondaryGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.links.secondaryGithubLabel ?? "SQL EDA"}
                </a>
              ) : null}

              {project.links.report ? (
                <a
                  href={project.links.report}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  PDF Report
                </a>
              ) : null}

              {project.links.videoDemo ? (
                <a
                  href={project.links.videoDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400"
                >
                  <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Video Demo
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
