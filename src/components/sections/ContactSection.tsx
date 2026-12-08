"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";

export function ContactSection() {
  const { t } = useLanguage();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "delivered" | "fallback" | "error"
  >("idle");

  const formRef = useRef<HTMLFormElement | null>(null);
  const announcerRef = useRef<HTMLDivElement | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  // Modern Web Guidance: Synchronize aria-invalid & dynamic aria-describedby with :user-invalid
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const existing = (el.getAttribute("aria-describedby") ?? "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) existing.push(errorId);
      if (existing.length > 0) {
        el.setAttribute("aria-describedby", existing.join(" "));
      } else {
        el.removeAttribute("aria-describedby");
      }
    };

    const syncAria = (target: EventTarget | null, shouldAnnounce = false) => {
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }

      let isInvalid = false;
      try {
        isInvalid = target.matches(":user-invalid");
      } catch {
        isInvalid = target.classList.contains("user-invalid-fallback");
      }

      if (isInvalid) {
        target.setAttribute("aria-invalid", "true");
        linkError(target, true);
        if (shouldAnnounce && announcerRef.current && target.dataset.error) {
          const errNode = document.getElementById(target.dataset.error);
          if (errNode) {
            announcerRef.current.textContent = errNode.textContent ?? "";
          }
        }
      } else {
        target.setAttribute("aria-invalid", "false");
        linkError(target, false);
      }
    };

    form
      .querySelectorAll<HTMLElement>("input, textarea")
      .forEach((el) => el.setAttribute("aria-invalid", "false"));

    const onBlur = (e: Event) => syncAria(e.target, true);
    const onInput = (e: Event) => syncAria(e.target, false);
    const onInvalid = (e: Event) => syncAria(e.target, false);

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      company_website: String(formData.get("company_website") ?? "").trim(),
    };

    setSubmitting(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        delivery?: "live" | "mailto-fallback" | "honeypot";
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        return;
      }

      if (data.delivery === "mailto-fallback") {
        setStatus("fallback");
        const mailtoSubject = encodeURIComponent(
          `[muhammadjon.uz] ${payload.subject}`
        );
        const mailtoBody = encodeURIComponent(
          `From: ${payload.name} (${payload.email})\n\n${payload.message}`
        );
        window.location.href = `mailto:${PROFILE.primaryEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
        form.reset();
      } else {
        setStatus("delivered");
        form.reset();
      }
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  const contactCards = [
    {
      key: "primary-email",
      label: t.contact.primaryEmailLabel,
      value: PROFILE.primaryEmail,
      href: `mailto:${PROFILE.primaryEmail}`,
      icon: Mail,
      accent: "text-indigo-400",
    },
    {
      key: "telegram",
      label: t.contact.telegramLabel,
      value: PROFILE.telegramHandle,
      href: PROFILE.telegramUrl,
      icon: Send,
      accent: "text-cyan-400",
    },
    {
      key: "phone",
      label: t.contact.phoneLabel,
      value: PROFILE.phone,
      href: PROFILE.phoneHref,
      icon: Phone,
      accent: "text-emerald-400",
    },
    {
      key: "secondary-email",
      label: t.contact.secondaryEmailLabel,
      value: PROFILE.secondaryEmail,
      href: `mailto:${PROFILE.secondaryEmail}`,
      icon: Mail,
      accent: "text-amber-400",
    },
  ];

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14"
    >
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
          {t.contact.eyebrow}
        </p>
        <h2 className="max-w-3xl text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {t.contact.title}
        </h2>
        <p className="max-w-2xl text-sm text-[var(--text-muted)]">
          {t.contact.subtitle}
        </p>
      </div>

      {/* Polite live announcer for form accessibility */}
      <div
        ref={announcerRef}
        aria-live="polite"
        className="visually-hidden"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: One-Click Copy Cards & Verified Profiles */}
        <div className="space-y-4 lg:col-span-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {contactCards.map((card) => {
              const Icon = card.icon;
              const isCopied = copiedKey === card.key;
              return (
                <SpotlightCard key={card.key} className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs text-[var(--text-muted)]">
                        {card.label}
                      </div>
                      <a
                        href={card.href}
                        target={
                          card.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          card.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="mt-0.5 flex items-center gap-2 truncate font-mono text-sm font-bold text-[var(--text-primary)] hover:text-cyan-400"
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${card.accent}`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{card.value}</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(card.key, card.value)}
                      aria-label={`${t.contact.copyAction} ${card.value}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition hover:border-cyan-400"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-400">
                            {t.contact.copiedAction}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.contact.copyAction}</span>
                        </>
                      )}
                    </button>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Direct Platform Links */}
          <SpotlightCard className="p-4">
            <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-[var(--text-primary)] transition hover:border-indigo-400"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  GitHub
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-[var(--text-primary)] transition hover:border-indigo-400"
              >
                <span className="inline-flex items-center gap-2">
                  <Linkedin className="h-4 w-4 text-indigo-400" />
                  LinkedIn
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              </a>

              <a
                href={PROFILE.powerBiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-[var(--text-primary)] transition hover:border-amber-400"
              >
                <span>Power BI Hub</span>
                <ExternalLink className="h-3.5 w-3.5 text-amber-400" />
              </a>

              <a
                href={PROFILE.demoLabUrl}
                className="flex items-center justify-between rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2.5 text-cyan-400 transition hover:bg-cyan-500/20"
              >
                <span>AI/ML Lab</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>
        </div>

        {/* Right: Validated Contact Form (:user-invalid + Honeypot + Rate-Limit) */}
        <SpotlightCard className="p-6 sm:p-7 lg:col-span-7">
          <h3 className="text-lg font-bold text-[var(--text-primary)]">
            {t.contact.formTitle}
          </h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {t.contact.formSubtitle}
          </p>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-5 space-y-4"
          >
            {/* Anti-spam Honeypot */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="company_website">Company Website</label>
              <input
                type="text"
                id="company_website"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {t.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  placeholder={t.contact.namePlaceholder}
                  data-error="contact-name-error"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-cyan-400 focus:outline-none"
                />
                <div
                  id="contact-name-error"
                  className="form-field-error mt-1.5 items-center gap-1.5 text-xs text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.contact.nameError}</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-0.5 block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {t.contact.emailLabel}
                </label>
                {/* Hint placed above input per Modern Web Guidance */}
                <span
                  id="contact-email-hint"
                  className="mb-1 block font-mono text-[10.5px] text-[var(--text-muted)]"
                >
                  {t.contact.emailHint}
                </span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  autoComplete="email"
                  aria-describedby="contact-email-hint"
                  placeholder={t.contact.emailPlaceholder}
                  data-error="contact-email-error"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-cyan-400 focus:outline-none"
                />
                <div
                  id="contact-email-error"
                  className="form-field-error mt-1.5 items-center gap-1.5 text-xs text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.contact.emailError}</span>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                {t.contact.subjectLabel}
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={3}
                maxLength={160}
                placeholder={t.contact.subjectPlaceholder}
                data-error="contact-subject-error"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-cyan-400 focus:outline-none"
              />
              <div
                id="contact-subject-error"
                className="form-field-error mt-1.5 items-center gap-1.5 text-xs text-red-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{t.contact.subjectError}</span>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                maxLength={3000}
                placeholder={t.contact.messagePlaceholder}
                data-error="contact-message-error"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-cyan-400 focus:outline-none"
              />
              <div
                id="contact-message-error"
                className="form-field-error mt-1.5 items-center gap-1.5 text-xs text-red-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{t.contact.messageError}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? t.contact.submitting : t.contact.submitButton}
              </button>

              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium text-cyan-400 hover:underline"
              >
                {t.contact.openTelegramDirect}
              </a>
            </div>

            {status === "delivered" ? (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-400"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{t.contact.successDelivered}</span>
              </div>
            ) : null}

            {status === "fallback" ? (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 text-xs text-cyan-400"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{t.contact.successFallback}</span>
              </div>
            ) : null}

            {status === "error" ? (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{t.contact.errorGeneric}</span>
              </div>
            ) : null}
          </form>
        </SpotlightCard>
      </div>
    </section>
  );
}
