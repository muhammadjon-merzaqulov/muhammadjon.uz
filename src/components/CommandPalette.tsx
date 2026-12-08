"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useLanguage } from "@/context/LanguageContext";
import { FEATURED_PROJECTS, PROFILE } from "@/data/portfolio";
import type { ProjectCaseStudy } from "@/types/portfolio";
import {
  ArrowRight,
  Copy,
  FileText,
  FlaskConical,
  Globe,
  Layers,
  Navigation,
  Search,
  SunMoon,
} from "lucide-react";

interface CommandItem {
  id: string;
  group: "navigate" | "projects" | "actions";
  label: string;
  keywords: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

interface CommandPaletteProps {
  onOpenProject?: (project: ProjectCaseStudy) => void;
}

export function CommandPalette({ onOpenProject }: CommandPaletteProps) {
  const { t, pick, setLocale } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const labelId = useId();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, []);

  const openDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setQuery("");
    setActiveIndex(0);
    if (!dialog.open) {
      dialog.showModal();
    }
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const dialog = dialogRef.current;
        if (dialog?.open) {
          closeDialog();
        } else {
          openDialog();
        }
      }
    };

    const onCustomOpen = () => openDialog();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [openDialog, closeDialog]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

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
      if (!supportsClosedBy) {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, []);

  const jumpToSection = useCallback(
    (hash: string) => {
      closeDialog();
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/#${hash}`);
      }
    },
    [closeDialog, router]
  );

  const copyWithToast = useCallback(
    async (value: string) => {
      try {
        await navigator.clipboard.writeText(value);
        setToast(value);
        setTimeout(() => {
          setToast(null);
          closeDialog();
        }, 650);
      } catch {
        closeDialog();
      }
    },
    [closeDialog]
  );

  const commands = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-overview",
        group: "navigate",
        label: t.nav.about,
        keywords: "overview about bio clock tashkent portrait",
        icon: <Navigation className="h-4 w-4 text-accent-emerald" />,
        onSelect: () => jumpToSection("overview"),
      },
      {
        id: "nav-projects",
        group: "navigate",
        label: t.nav.projects,
        keywords: "projects case studies ml labs power bi",
        icon: <Navigation className="h-4 w-4 text-accent-emerald" />,
        onSelect: () => jumpToSection("projects"),
      },
      {
        id: "nav-experience",
        group: "navigate",
        label: t.timeline.filterWork,
        keywords: "experience work muctr saivo profi",
        icon: <Navigation className="h-4 w-4 text-accent-emerald" />,
        onSelect: () => jumpToSection("experience"),
      },
      {
        id: "nav-education",
        group: "navigate",
        label: t.timeline.filterEducation,
        keywords: "education pdp nazarbayev mohirdev certifications hackerrank btec",
        icon: <Navigation className="h-4 w-4 text-accent-emerald" />,
        onSelect: () => jumpToSection("education"),
      },
      {
        id: "nav-stack",
        group: "navigate",
        label: `${t.nav.skills} & ${t.nav.github}`,
        keywords: "skills stack github commits stars repos",
        icon: <Navigation className="h-4 w-4 text-accent-emerald" />,
        onSelect: () => jumpToSection("stack"),
      },
      {
        id: "nav-contact",
        group: "navigate",
        label: t.nav.contact,
        keywords: "contact email telegram phone message",
        icon: <Navigation className="h-4 w-4 text-accent-emerald" />,
        onSelect: () => jumpToSection("contact"),
      },
    ];

    const projectItems: CommandItem[] = FEATURED_PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: "projects",
      label: pick(proj.title),
      keywords: `${proj.techStack.join(" ")} ${proj.slug}`,
      icon: <Layers className="h-4 w-4 text-accent-sapphire" />,
      onSelect: () => {
        closeDialog();
        if (onOpenProject) {
          onOpenProject(proj);
        } else {
          router.push(`/#projects`);
        }
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-cv",
        group: "actions",
        label: t.commandPalette.openCv,
        keywords: "cv resume pdf print a4",
        icon: <FileText className="h-4 w-4 text-accent-emerald" />,
        onSelect: () => {
          closeDialog();
          router.push("/cv");
        },
      },
      {
        id: "act-lab",
        group: "actions",
        label: t.commandPalette.openMlLab,
        keywords: "lab demo ai ml sandbox simulator",
        icon: <FlaskConical className="h-4 w-4 text-accent-sapphire" />,
        onSelect: () => {
          closeDialog();
          router.push("/lab");
        },
      },
      {
        id: "act-email",
        group: "actions",
        label: t.commandPalette.copyPrimaryEmail,
        keywords: "copy email mail@muhammadjon.uz",
        icon: <Copy className="h-4 w-4 text-accent-amber" />,
        onSelect: () => copyWithToast(PROFILE.primaryEmail),
      },
      {
        id: "act-phone",
        group: "actions",
        label: t.commandPalette.copyPhone,
        keywords: "copy phone +998 77 047 77 18",
        icon: <Copy className="h-4 w-4 text-accent-amber" />,
        onSelect: () => copyWithToast(PROFILE.phone),
      },
      {
        id: "act-theme",
        group: "actions",
        label: t.commandPalette.switchTheme,
        keywords: "theme dark light mode",
        icon: <SunMoon className="h-4 w-4 text-accent-sapphire" />,
        onSelect: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          closeDialog();
        },
      },
      {
        id: "act-lang-en",
        group: "actions",
        label: t.commandPalette.switchLangEn,
        keywords: "language english en",
        icon: <Globe className="h-4 w-4 text-accent-emerald" />,
        onSelect: () => {
          setLocale("en");
          closeDialog();
        },
      },
      {
        id: "act-lang-uz",
        group: "actions",
        label: t.commandPalette.switchLangUz,
        keywords: "language uzbek uzbekcha uz",
        icon: <Globe className="h-4 w-4 text-accent-emerald" />,
        onSelect: () => {
          setLocale("uz");
          closeDialog();
        },
      },
      {
        id: "act-lang-ru",
        group: "actions",
        label: t.commandPalette.switchLangRu,
        keywords: "language russian ru русский",
        icon: <Globe className="h-4 w-4 text-accent-emerald" />,
        onSelect: () => {
          setLocale("ru");
          closeDialog();
        },
      },
    ];

    return [...navItems, ...actionItems, ...projectItems];
  }, [
    t,
    pick,
    jumpToSection,
    closeDialog,
    onOpenProject,
    router,
    copyWithToast,
    resolvedTheme,
    setTheme,
    setLocale,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0
          ? (prev - 1 + filtered.length) % filtered.length
          : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
    }
  };

  const groups: { key: CommandItem["group"]; title: string }[] = [
    { key: "navigate", title: t.commandPalette.groupNavigate },
    { key: "actions", title: t.commandPalette.groupActions },
    { key: "projects", title: t.commandPalette.groupProjects },
  ];

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={labelId}
      className="portfolio-dialog w-[min(92vw,620px)] overflow-hidden"
    >
      <h1 id={labelId} className="visually-hidden">
        {t.nav.searchHint}
      </h1>

      <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
        <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleInputKeyDown}
          placeholder={t.commandPalette.placeholder}
          aria-label={t.commandPalette.placeholder}
          className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        <form method="dialog">
          <button
            type="submit"
            className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-muted)]"
          >
            ESC
          </button>
        </form>
      </div>

      {toast ? (
        <div className="badge-emerald px-4 py-2 font-mono text-xs font-semibold">
          {t.contact.copiedAction} {toast}
        </div>
      ) : null}

      <div className="max-h-[60dvh] overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
            {t.commandPalette.empty}
          </p>
        ) : (
          groups.map((grp) => {
            const items = filtered.filter((item) => item.group === grp.key);
            if (items.length === 0) return null;
            return (
              <div key={grp.key} className="mb-2">
                <div className="px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {grp.title}
                </div>
                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const globalIdx = filtered.indexOf(item);
                    const isActive = globalIdx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(globalIdx)}
                          onClick={item.onSelect}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                            isActive
                              ? "badge-sapphire font-semibold"
                              : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            {item.icon}
                            <span className="truncate">{item.label}</span>
                          </span>
                          <ArrowRight
                            className={`h-3.5 w-3.5 shrink-0 transition ${
                              isActive ? "translate-x-0.5 opacity-100" : "opacity-0"
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })
        )}
      </div>
    </dialog>
  );
}
