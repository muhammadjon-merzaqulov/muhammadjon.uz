"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CERTIFICATIONS, PROFILE, TIMELINE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import { BrandLogo } from "@/components/ui/BrandLogo";
import type { LocalizedText } from "@/types/portfolio";
import { ArrowLeft, Download, Printer } from "lucide-react";

const CV_COPY = {
  aboutTitle: {
    en: "ABOUT ME",
    uz: "MEN HAQIMDA",
    ru: "О СЕБЕ",
  },
  aboutBody: {
    en: "I am a Data Analyst and Software Engineer with practical experience preparing, validating, and analyzing data and automating reporting workflows using Python, SQL, PostgreSQL, and Power BI. My work includes automating data exchange between university systems, integrating multi-source datasets, and developing analytical dashboards. I am studying Data Analytics and have hands-on training in economic theory, regression, hypothesis testing, time series, forecasting, and machine learning—including supervised learning (Ridge & Logistic Regression, Linear SVM, Random Forest, LightGBM, RLDA, MLP, RoBERTa) and unsupervised / semi-supervised learning (K-Means, Agglomerative Clustering, Self-Training / Pseudo-Labeling).",
    uz: "Men Python, SQL, PostgreSQL va Power BI yordamida ma'lumotlarni tayyorlash, validatsiya qilish, tahlil qilish hamda hisobot jarayonlarini avtomatlashtirish bo'yicha amaliy tajribaga ega Data Analyst va Software Engineerman. Faoliyatim universitet tizimlari o'rtasida ma'lumot almashinuvini avtomatlashtirish, ko'p manbali datasetlarni birlashtirish va analitik dashboardlar yaratishni qamrab oladi. Data Analytics yo'nalishida tahsil olmoqdaman hamda iqtisodiy nazariya, regressiya, gipotezalarni tekshirish, vaqt qatorlari, prognozlash va Machine Learning — jumladan supervised (Ridge & Logistic Regression, Linear SVM, Random Forest, LightGBM, RLDA, MLP, RoBERTa) va unsupervised / semi-supervised (K-Means, Agglomerative Clustering, Self-Training) modellar bo'yicha amaliy tayyorgarlikka egaman.",
    ru: "Я Data Analyst и Software Engineer с практическим опытом подготовки, валидации и анализа данных, а также автоматизации отчётности на Python, SQL, PostgreSQL и Power BI. Занимаюсь автоматизацией обмена данными между университетскими системами, интеграцией разрозненных источников и разработкой аналитических дашбордов. Изучаю Data Analytics и имею практическую подготовку в экономической теории, регрессии, проверке гипотез, временных рядах и машинном обучении — включая supervised (Ridge, Logistic Regression, Linear SVM, Random Forest, LightGBM, RLDA, MLP, RoBERTa) и unsupervised / semi-supervised методы (K-Means, Agglomerative Clustering, Self-Training).",
  },
  workTitle: {
    en: "WORK EXPERIENCE",
    uz: "ISH TAJRIBASI",
    ru: "ОПЫТ РАБОТЫ",
  },
  eduTitle: {
    en: "EDUCATION & TRAINING",
    uz: "TA'LIM VA KURSLAR",
    ru: "ОБРАЗОВАНИЕ И КУРСЫ",
  },
  projectsTitle: {
    en: "PROJECTS & COURSEWORK",
    uz: "LOYIHALAR VA TADQIQOTLAR",
    ru: "ПРОЕКТЫ И ИССЛЕДОВАНИЯ",
  },
  skillsTitle: {
    en: "SKILLS",
    uz: "KO'NIKMALAR",
    ru: "НАВЫКИ",
  },
  hardSkillsLabel: {
    en: "Hard Skills",
    uz: "Texnik ko'nikmalar",
    ru: "Технические навыки",
  },
  softSkillsLabel: {
    en: "Business & Soft Skills",
    uz: "Biznes va yumshoq ko'nikmalar",
    ru: "Бизнес и Soft Skills",
  },
  certsLangTitle: {
    en: "CERTIFICATIONS & LANGUAGES",
    uz: "SERTIFIKATLAR VA TILLAR",
    ru: "СЕРТИФИКАТЫ И ЯЗЫКИ",
  },
  certsLabel: {
    en: "Certifications",
    uz: "Sertifikatlar",
    ru: "Сертификаты",
  },
  languagesLabel: {
    en: "Languages",
    uz: "Tillar",
    ru: "Языки",
  },
  nationalityLine: {
    en: "Nationality: Uzbek",
    uz: "Fuqarolik: O'zbekiston",
    ru: "Гражданство: Узбекистан",
  },
  languagesLine: {
    en: "Uzbek (Native) | English (B2) | Russian (Basic) | Driving Licence: Category B",
    uz: "O'zbek tili (Ona tili) | Ingliz tili (B2) | Rus tili (Boshlang'ich) | Haydovchilik guvohnomasi: B toifa",
    ru: "Узбекский (Родной) | Английский (B2) | Русский (Базовый) | Водительские права: категория B",
  },
} as const;

const CV_PROJECTS = [
  {
    id: "applied-models",
    title: {
      en: "Applied Analytical Models & Machine Learning",
      uz: "Amaliy Analitik Modellar va Machine Learning",
      ru: "Прикладные аналитические модели и Machine Learning",
    },
    bullets: {
      en: [
        "Engineered a 9-stage data preparation pipeline for a 1,000,000-row dataset (IQR outlier clipping, feature engineering, VIF multicollinearity filtering) and trained supervised (LightGBM, Random Forest, Ridge Regression) and unsupervised (K-Means, Agglomerative) models, achieving R² = 0.6666 with LightGBM.",
      ],
      uz: [
        "1 000 000 qatorli dataset uchun 9 bosqichli tayyorlash konveyeri (IQR outlier filtrlash, feature engineering, VIF tekshiruvi) va LightGBM (R² = 0.6666), Random Forest, K-Means modellarini yaratdim.",
      ],
      ru: [
        "Разработал 9-этапный пайплайн подготовки данных на 1 000 000 строк (IQR, feature engineering, VIF) и обучил модели LightGBM (R² = 0.6666), Random Forest и K-Means.",
      ],
    },
    linkLabel: "Link:",
    linkText: "github.com/muhammadjon-merzaqulov/applied_models",
    linkUrl: "https://github.com/muhammadjon-merzaqulov/applied_models",
  },
  {
    id: "sentiment-shift",
    title: {
      en: "Sentiment Classifier with Domain Shift: Reviews → Tweets | Nazarbayev University (ML Coursework)",
      uz: "Domen Siljishi Sharoitida Sentiment Klassifikatori: Reviews → Tweets | Nazarbayev University",
      ru: "Классификатор тональности при сдвиге домена: Reviews → Tweets | Nazarbayev University",
    },
    bullets: {
      en: [
        "Built and benchmarked cross-domain sentiment classification from IMDb reviews (35,000 train) to TweetEval posts (1,740 test + 9,283 unlabeled tweets) using TF-IDF + Logistic Regression, Linear SVM, and RoBERTa.",
        "Evaluated direct transfer, self-training (pseudo-labeling), and few-shot fine-tuning, improving target-domain Macro-F1 from 0.435 to 0.611 (self-training) and 0.718 (few-shot).",
      ],
      uz: [
        "35 000 ta IMDb taqrizidan 1 740 test + 9 283 belgilanmagan Twitter postlariga o'tishda TF-IDF + Logistic Regression, Linear SVM va RoBERTa modellarini sinovdan o'tkazdik.",
        "Direct transfer, self-training va few-shot fine-tuning orqali Macro-F1 ko'rsatkichini 0.435 dan 0.611 (self-training) va 0.718 (few-shot) gacha oshirdik.",
      ],
      ru: [
        "Провели бенчмарк кросс-доменной классификации тональности с 35 000 рецензий IMDb на твиты (1 740 тест + 9 283 неразмеченных) с помощью TF-IDF + LogReg, Linear SVM и RoBERTa.",
        "Сравнили direct transfer, self-training и few-shot fine-tuning, повысив Macro-F1 с 0.435 до 0.611 и 0.718.",
      ],
    },
    linkLabel: "Link:",
    linkText: "github.com/imrushka/ML_group_project",
    linkUrl: "https://github.com/imrushka/ML_group_project",
  },
  {
    id: "attendai",
    title: {
      en: "AttendAI — Cloud Face Recognition Attendance System | Nazarbayev University (CSCI 496)",
      uz: "AttendAI — Bulutli Yuzni Tanish Davomat Tizimi | Nazarbayev University (CSCI 496)",
      ru: "AttendAI — Облачная система посещаемости с распознаванием лиц | Nazarbayev University (CSCI 496)",
    },
    bullets: {
      en: [
        "Built a distributed, contactless attendance platform using Django, PostgreSQL, Celery, Redis, DeepFace (512-D embeddings, cosine distance threshold 0.40), Docker, and Microsoft Azure VM.",
        "Offloaded face verification asynchronously to Celery workers to keep the web layer non-blocking, achieving 3.55s warm-start verification with stable memory (~1.1 GiB free RAM) and lightweight Base64 payloads (~780 KiB peak traffic).",
      ],
      uz: [
        "Django, PostgreSQL, Celery, Redis, DeepFace (512-D embedding, kosinus chegarasi 0.40), Docker va Microsoft Azure VM da kontaktsiz davomat platformasini yaratdim.",
        "Yuzni tekshirishni Celery asinxron oqimlariga o'tkazib, 3.55 soniyada javob beruvchi va barqaror xotirada (~1.1 GiB bo'sh RAM, ~780 KiB pik trafik) ishlovchi tizimga erishdim.",
      ],
      ru: [
        "Создал распределённую платформу учёта посещаемости на Django, PostgreSQL, Celery, Redis, DeepFace (512-D эмбеддинги, порог 0.40), Docker и Azure VM.",
        "Вынес верификацию лиц в фоновые воркеры Celery, достигнув 3.55с отклика, стабильной памяти (~1.1 GiB свободно) и лёгкого трафика (~780 KiB).",
      ],
    },
    linkLabel: "Report:",
    linkText: "github.com/muhammadjon-merzaqulov/face-based-attendance-system",
    linkUrl:
      "https://github.com/muhammadjon-merzaqulov/face-based-attendance-system",
  },
  {
    id: "postgres-dwh",
    title: {
      en: "PostgreSQL Data Warehouse & SQL Exploratory Data Analysis",
      uz: "PostgreSQL Data Warehouse va SQL Eksplorator Tahlili",
      ru: "PostgreSQL Data Warehouse и исследовательский SQL-анализ (EDA)",
    },
    bullets: {
      en: [
        "Designed Star Schema and SCD Types 1–2 models in PostgreSQL 16 (benchmarking 50,000 records with EXPLAIN ANALYZE) and conducted multi-table SQL EDA using CTEs and window functions for YoY/MoM revenue and regional profitability.",
      ],
      uz: [
        "PostgreSQL 16 da Star Schema va SCD Type 1–2 modellarini loyihaladim (50 000 qator EXPLAIN ANALYZE bilan optimizatsiya) hamda CTE va window funksiyalar yordamida YoY/MoM daromad tahlilini o'tkazdim.",
      ],
      ru: [
        "Спроектировал Star Schema и SCD Types 1–2 в PostgreSQL 16 (оптимизация 50 000 записей через EXPLAIN ANALYZE) и провёл SQL EDA с CTE и оконными функциями.",
      ],
    },
    linkLabel: "Link:",
    linkText: "github.com/muhammadjon-merzaqulov/Truck_SQL_EDA_Project",
    linkUrl: "https://github.com/muhammadjon-merzaqulov/Truck_SQL_EDA_Project",
  },
  {
    id: "powerbi-cleaning",
    title: {
      en: "Power BI Sales Dashboard & Multi-Source Data Cleaning (Python & SQL)",
      uz: "Power BI Savdo Dashboardi va Ko'p Manbali Ma'lumotlarni Tozalash (Python & SQL)",
      ru: "Дашборд продаж Power BI и очистка разнородных данных (Python & SQL)",
    },
    bullets: {
      en: [
        "Built an interactive Power BI dashboard (custom DAX measures for revenue, product mix, and regional profitability) alongside reproducible Pandas, NumPy, and SQL pipelines for missing-value, duplicate, and format standardization.",
      ],
      uz: [
        "Daromad, mahsulot ulushi va hududiy rentabellik uchun maxsus DAX o'lchovlariga ega interaktiv Power BI dashboardi hamda Pandas, NumPy va SQL tozalash konveyerlarini yaratdim.",
      ],
      ru: [
        "Создал интерактивный дашборд Power BI (меры DAX для выручки и рентабельности) совместно с воспроизводимыми пайплайнами очистки на Pandas, NumPy и SQL.",
      ],
    },
    linkLabel: "Showcase:",
    linkText: "powerbi.muhammadjon.uz",
    linkUrl: "https://powerbi.muhammadjon.uz/",
  },
];

export function CvDocument({
  hasCvPdf,
  avatarUrl,
}: {
  hasCvPdf: boolean;
  avatarUrl: string | null;
}) {
  const { t, pick, locale } = useLanguage();
  const tr = (obj: LocalizedText) => obj[locale];

  const workItems = TIMELINE.filter((entry) => entry.kind === "work");
  const eduItems = TIMELINE.filter((entry) => entry.kind === "education");

  return (
    <div className="ambient-grid min-h-dvh pb-16 print:bg-white print:pb-0">
      <div className="no-print">
        <Navbar isSubpage />
      </div>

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

      <main className="mx-auto mt-5 max-w-[210mm] px-4 print:mt-0 print:max-w-none print:px-0">
        {/* Adaptive Light/Dark on Screen; Always Pure White A4 on Print */}
        <article className="cv-print-sheet bento-card rounded-2xl p-7 text-[var(--text-primary)] sm:p-10 print:rounded-none print:border-none print:bg-white print:p-0 print:text-[#111827] print:shadow-none">
          {/* Header with Large Square Portrait + Divider */}
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 print:flex-row print:items-center print:gap-5">
            {avatarUrl ? (
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-[var(--border-strong)] shadow-xs sm:h-32 sm:w-32 print:h-[29mm] print:w-[29mm] print:border-slate-200">
                <Image
                  src={avatarUrl}
                  alt="Muhammadjon Merzaqulov — Middle Software Engineer, Data Analyst & AI/ML Specialist"
                  fill
                  priority
                  sizes="128px"
                  className="object-cover object-[50%_20%]"
                />
              </div>
            ) : (
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] print:border-slate-200 print:bg-slate-50">
                <BrandLogo size={48} withFrame={false} />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <h1 className="cv-navy-heading text-2xl font-extrabold tracking-tight text-accent-sapphire sm:text-3xl print:text-[20pt]">
                {PROFILE.fullName}
              </h1>
              <div className="cv-navy-heading mt-1.5 border-b-[1.5px] border-[var(--accent-sapphire)]" />

              <div className="cv-body-ink mt-2 space-y-0.5 text-xs leading-relaxed text-[var(--text-secondary)] print:text-[8.8pt] print:leading-[1.35]">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-semibold text-[var(--text-primary)] print:text-[#111827]">
                  <span>Tashkent</span>
                  <span className="text-[var(--text-muted)] print:text-slate-400">|</span>
                  <a
                    href={`mailto:${PROFILE.primaryEmail}`}
                    className="hover:text-accent-sapphire hover:underline"
                  >
                    {PROFILE.primaryEmail}
                  </a>
                  <span className="text-[var(--text-muted)] print:text-slate-400">|</span>
                  <a
                    href={`mailto:${PROFILE.secondaryEmail}`}
                    className="hover:text-accent-sapphire hover:underline"
                  >
                    {PROFILE.secondaryEmail}
                  </a>
                </div>

                <div>
                  <span className="font-bold text-[var(--text-primary)] print:text-[#111827]">
                    LinkedIn:
                  </span>{" "}
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cv-link-ink text-accent-sapphire hover:underline"
                  >
                    linkedin.com/in/muhammadjon-merzaqulov
                  </a>
                </div>

                <div>
                  <span className="font-bold text-[var(--text-primary)] print:text-[#111827]">
                    GitHub:
                  </span>{" "}
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cv-link-ink text-accent-sapphire hover:underline"
                  >
                    github.com/muhammadjon-merzaqulov
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  <span className="font-bold text-[var(--text-primary)] print:text-[#111827]">
                    {tr(CV_COPY.nationalityLine)}
                  </span>
                  <span className="text-[var(--text-muted)] print:text-slate-400">|</span>
                  <span>
                    <strong className="font-bold text-[var(--text-primary)] print:text-[#111827]">
                      Telegram:
                    </strong>{" "}
                    <a
                      href={PROFILE.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cv-link-ink text-accent-sapphire hover:underline"
                    >
                      t.me/merzaqulov1
                    </a>
                  </span>
                  <span className="text-[var(--text-muted)] print:text-slate-400">|</span>
                  <span>
                    <strong className="font-bold text-[var(--text-primary)] print:text-[#111827]">
                      Web:
                    </strong>{" "}
                    <a
                      href={PROFILE.siteUrl}
                      className="cv-link-ink text-accent-sapphire hover:underline"
                    >
                      muhammadjon.uz
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </header>

          {/* ABOUT ME */}
          <section className="cv-avoid-break mt-5 print:mt-3.5">
            <h2 className="cv-navy-heading border-b-[1.5px] border-[var(--accent-sapphire)] pb-0.5 text-xs font-extrabold uppercase tracking-wide text-accent-sapphire print:text-[10pt]">
              {tr(CV_COPY.aboutTitle)}
            </h2>
            <p className="cv-body-ink mt-2 text-xs leading-relaxed text-[var(--text-secondary)] print:text-[8.8pt] print:leading-[1.35]">
              {tr(CV_COPY.aboutBody)}
            </p>
          </section>

          {/* WORK EXPERIENCE */}
          <section className="mt-5 print:mt-3.5">
            <h2 className="cv-navy-heading border-b-[1.5px] border-[var(--accent-sapphire)] pb-0.5 text-xs font-extrabold uppercase tracking-wide text-accent-sapphire print:text-[10pt]">
              {tr(CV_COPY.workTitle)}
            </h2>
            <div className="mt-2.5 space-y-3 print:space-y-2">
              {workItems.map((job) => (
                <div key={job.id} className="cv-avoid-break">
                  <div className="text-xs font-bold text-[var(--text-primary)] print:text-[9.2pt] print:text-[#111827]">
                    <span className="uppercase">{pick(job.role)}</span>{" "}
                    <span className="font-normal text-[var(--text-muted)] print:text-slate-400">
                      |
                    </span>{" "}
                    <span className="font-bold">{pick(job.organization)}</span>
                  </div>
                  <div className="cv-muted-ink text-[11.5px] italic text-[var(--text-muted)] print:text-[8.6pt]">
                    {pick(job.period)} | {pick(job.location)}
                  </div>
                  <ul className="cv-body-ink mt-1 list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)] print:text-[8.6pt] print:leading-[1.32]">
                    {job.bullets[locale].map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* EDUCATION & TRAINING */}
          <section className="mt-5 print:mt-3.5">
            <h2 className="cv-navy-heading border-b-[1.5px] border-[var(--accent-sapphire)] pb-0.5 text-xs font-extrabold uppercase tracking-wide text-accent-sapphire print:text-[10pt]">
              {tr(CV_COPY.eduTitle)}
            </h2>
            <div className="mt-2.5 space-y-2.5 print:space-y-1.5">
              {eduItems.map((edu) => (
                <div key={edu.id} className="cv-avoid-break">
                  <div className="text-xs font-bold text-[var(--text-primary)] print:text-[9.1pt] print:text-[#111827]">
                    {pick(edu.role)}{" "}
                    <span className="font-normal text-[var(--text-muted)] print:text-slate-400">
                      |
                    </span>{" "}
                    {pick(edu.organization)}
                  </div>
                  <div className="cv-muted-ink text-[11.5px] italic text-[var(--text-muted)] print:text-[8.5pt]">
                    {pick(edu.period)} | {pick(edu.location)}
                  </div>
                  <p className="cv-body-ink mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)] print:text-[8.5pt] print:leading-[1.3]">
                    {edu.bullets[locale].join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* PROJECTS & COURSEWORK */}
          <section className="mt-5 print:mt-3.5">
            <h2 className="cv-navy-heading border-b-[1.5px] border-[var(--accent-sapphire)] pb-0.5 text-xs font-extrabold uppercase tracking-wide text-accent-sapphire print:text-[10pt]">
              {tr(CV_COPY.projectsTitle)}
            </h2>
            <div className="mt-2.5 space-y-2.5 print:space-y-1.5">
              {CV_PROJECTS.map((proj) => (
                <div key={proj.id} className="cv-avoid-break">
                  <h3 className="text-xs font-bold text-[var(--text-primary)] print:text-[9pt] print:text-[#111827]">
                    {tr(proj.title)}
                  </h3>
                  <ul className="cv-body-ink mt-0.5 list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-[var(--text-secondary)] print:text-[8.5pt] print:leading-[1.3]">
                    {proj.bullets[locale].map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="mt-0.5 pl-4 text-[11.5px] print:text-[8.3pt]">
                    <span className="font-bold text-[var(--text-primary)] print:text-[#111827]">
                      {proj.linkLabel}
                    </span>{" "}
                    <a
                      href={proj.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cv-link-ink text-accent-sapphire underline"
                    >
                      {proj.linkText}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SKILLS */}
          <section className="cv-avoid-break mt-5 print:mt-3.5">
            <h2 className="cv-navy-heading border-b-[1.5px] border-[var(--accent-sapphire)] pb-0.5 text-xs font-extrabold uppercase tracking-wide text-accent-sapphire print:text-[10pt]">
              {tr(CV_COPY.skillsTitle)}
            </h2>
            <div className="cv-body-ink mt-2 space-y-1 text-xs leading-relaxed text-[var(--text-secondary)] print:text-[8.5pt] print:leading-[1.32]">
              <p>
                <strong className="font-bold text-[var(--text-primary)] print:text-[#111827]">
                  {tr(CV_COPY.hardSkillsLabel)}:
                </strong>{" "}
                SQL (PostgreSQL, MySQL, MSSQL, SQLite) | Python (Pandas, NumPy,
                Scikit-learn, Dash, DeepFace, RoBERTa) | Supervised &amp;
                Unsupervised ML (LightGBM, Random Forest, Ridge/Logistic
                Regression, SVM, RLDA, MLP, K-Means, Agglomerative) | Excel
                (Macros, Power Query, Power Pivot) | Power BI (DAX, ETL, Data
                Modeling) | Regression, Hypothesis Testing, Time Series &amp;
                Forecasting | Django, Celery, Redis, Docker, Azure, Git
              </p>
              <p>
                <strong className="font-bold text-[var(--text-primary)] print:text-[#111827]">
                  {tr(CV_COPY.softSkillsLabel)}:
                </strong>{" "}
                Economic Theory &amp; Applied Analysis | Basic Financial
                Statements &amp; Modeling | Statistics &amp; Study Reporting |
                Project Management | Analytical Problem Solving
              </p>
            </div>
          </section>

          {/* CERTIFICATIONS & LANGUAGES */}
          <section className="cv-avoid-break mt-5 print:mt-3.5">
            <h2 className="cv-navy-heading border-b-[1.5px] border-[var(--accent-sapphire)] pb-0.5 text-xs font-extrabold uppercase tracking-wide text-accent-sapphire print:text-[10pt]">
              {tr(CV_COPY.certsLangTitle)}
            </h2>
            <div className="cv-body-ink mt-2 space-y-1 text-xs leading-relaxed text-[var(--text-secondary)] print:text-[8.5pt] print:leading-[1.32]">
              <p>
                <strong className="font-bold text-[var(--text-primary)] print:text-[#111827]">
                  {tr(CV_COPY.certsLabel)}:
                </strong>{" "}
                {CERTIFICATIONS.map(
                  (c) => `${c.title} (${c.issuer}, ID: ${c.credentialId})`
                ).join(" | ")}
              </p>
              <p>
                <strong className="font-bold text-[var(--text-primary)] print:text-[#111827]">
                  {tr(CV_COPY.languagesLabel)}:
                </strong>{" "}
                {tr(CV_COPY.languagesLine)}
              </p>
            </div>
          </section>
        </article>
      </main>

      <div className="no-print">
        <CommandPalette />
      </div>
    </div>
  );
}
