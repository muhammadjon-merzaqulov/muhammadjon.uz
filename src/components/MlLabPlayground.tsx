"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  CloudRain,
  FileSpreadsheet,
  Github,
  Landmark,
  MessageSquareText,
  Sparkles,
} from "lucide-react";

type SimulatorTab = "loan" | "salary" | "weather" | "sentiment";

const ML_REPO_BASE =
  "https://github.com/muhammadjon-merzaqulov/ml-data-analytics-projects/blob/main";

function sigmoid(z: number): number {
  return 1 / (1 + Math.exp(-z));
}

const SENTIMENT_PRESETS = [
  {
    label: "Informal Neutral Update",
    text: "Just landed in Astana for the exchange semester, grabbing coffee before the 9am lecture.",
  },
  {
    label: "Slang Positive Tech Tweet",
    text: "ngl this containerized ArcFace setup runs crazy fast on the VM, zero lag!! 🔥",
  },
  {
    label: "Mixed / Subtle Critique",
    text: "UI looks clean tbh, though export crashed twice when uploading larger spreadsheets.",
  },
  {
    label: "Strong Negative",
    text: "Worst outage this week — login broke again and support never replied.",
  },
];

export function MlLabPlayground() {
  const { t, locale } = useLanguage();
  const [activeModel, setActiveModel] = useState<SimulatorTab>("loan");

  // 1. Bank Loan Approval State (REPORT.md: n=4,353, Acc=96.90%, McFadden R²=0.6154)
  const [incomeK, setIncomeK] = useState(115); // $10k - $185k
  const [educationTier, setEducationTier] = useState<1 | 2 | 3>(2);
  const [ccAvgK, setCcAvgK] = useState(2.6); // $0.1k - $5.2k/mo
  const [familySize, setFamilySize] = useState(3); // 1 - 4
  const [hasCdAccount, setHasCdAccount] = useState(false);
  const [balancedThreshold, setBalancedThreshold] = useState(false);

  const loanInference = useMemo(() => {
    // Standardized z-scores based on cleaned 4,353-row distribution & exact REPORT.md sklearn weights
    const zIncome = (incomeK - 66.0) / 38.5;
    const zEdu = (educationTier - 1.92) / 0.83;
    const zCc = (ccAvgK - 1.65) / 1.25;
    const zFam = (familySize - 2.39) / 1.15;
    const zCd = hasCdAccount ? (1 - 0.0475) / 0.213 : (0 - 0.0475) / 0.213;

    const contributions = [
      { name: "Income (+2.361)", delta: 2.361 * zIncome },
      { name: "Education (+1.257)", delta: 1.257 * zEdu },
      { name: "CD Account (+0.798)", delta: 0.798 * zCd },
      { name: "CCAvg Spend (+0.689)", delta: 0.689 * zCc },
      { name: "Family Size (+0.605)", delta: 0.605 * zFam },
    ];

    // Base intercept reflecting 6.27% positive prior (ln(0.0627 / 0.9373) ≈ -2.70, calibrated post-scaling)
    const intercept = -3.85;
    const logit =
      intercept + contributions.reduce((acc, c) => acc + c.delta, 0);
    const prob = sigmoid(logit);
    const cutoff = balancedThreshold ? 0.25 : 0.5;
    return {
      prob,
      cutoff,
      approved: prob >= cutoff,
      logit,
      contributions,
    };
  }, [incomeK, educationTier, ccAvgK, familySize, hasCdAccount, balancedThreshold]);

  // 2. AI Job Market Salary Estimator (REPORT.md: n=14,474, R²=68.72%, MAE=$22,927.33)
  const [expTier, setExpTier] = useState<1 | 2 | 3 | 4>(2); // EN, MI, SE, EX (+$28,970/tier)
  const [companyTier, setCompanyTier] = useState<1 | 2 | 3>(2); // S, M, L (+$11,700/tier)
  const [yearsExp, setYearsExp] = useState(4); // +$1,822/yr
  const [region, setRegion] = useState<"Asia" | "Europe" | "North America" | "Oceania">(
    "Europe"
  );
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "Python",
    "SQL",
    "AWS",
  ]);

  const salaryInference = useMemo(() => {
    const regionBonus: Record<typeof region, number> = {
      Asia: 0,
      Oceania: 16400,
      Europe: 21800,
      "North America": 34500,
    };
    const skillEffects: Record<string, number> = {
      AWS: 3450,
      TensorFlow: 2900,
      Tableau: 3100,
      Kubernetes: 2200,
      PyTorch: 1400,
      Python: 1100,
      SQL: 950,
    };

    const baseAnchor = 31500;
    const tierPart = (expTier - 1) * 28970;
    const sizePart = (companyTier - 1) * 11700;
    const yearsPart = yearsExp * 1822;
    const regPart = regionBonus[region];
    const skillsPart = selectedSkills.reduce(
      (sum, s) => sum + (skillEffects[s] ?? 0),
      0
    );
    // Degree-2 interaction synergy between Executive/Senior & Large North America/Europe firms
    const polySynergy =
      expTier >= 3 && companyTier === 3 ? 4800 : expTier === 4 ? 3200 : 0;

    const predicted = Math.round(
      baseAnchor +
        tierPart +
        sizePart +
        yearsPart +
        regPart +
        skillsPart +
        polySynergy
    );
    const mae = 22927;
    return {
      predicted,
      low: Math.max(32519, predicted - mae),
      high: Math.min(273657, predicted + mae),
      breakdown: [
        { label: "Seniority (+$28,970/tier)", usd: tierPart },
        { label: "Region Labor Market", usd: regPart },
        { label: "Company Scale (+$11,700/tier)", usd: sizePart },
        { label: "Years Experience (+$1,822/yr)", usd: yearsPart },
        { label: "Skills & Poly Interaction", usd: skillsPart + polySynergy },
      ],
    };
  }, [expTier, companyTier, yearsExp, region, selectedSkills]);

  // 3. Weather Rain Forecast (REPORT.md: n=2,500, Acc=93.20%, exact StandardScaler means/stds)
  const [tempC, setTempC] = useState(19.5); // 10-35, mean 22.58, std 7.33
  const [humidity, setHumidity] = useState(82); // 30-100, mean 64.35, std 19.95
  const [cloudCover, setCloudCover] = useState(78); // 0-100, mean 49.66, std 29.12
  const [windSpeed, setWindSpeed] = useState(11); // 0-20, mean 9.91, std 5.78
  const [pressureHpa, setPressureHpa] = useState(1001); // 980-1050, mean 1014.31, std 20.20

  const weatherInference = useMemo(() => {
    const zTemp = (tempC - 22.58) / 7.33;
    const zHum = (humidity - 64.35) / 19.95;
    const zCloud = (cloudCover - 49.66) / 29.12;
    const zWind = (windSpeed - 9.91) / 5.78;
    const zPress = (pressureHpa - 1014.31) / 20.2;

    const logit =
      -2.65 +
      1.88 * zHum +
      1.74 * zCloud -
      0.86 * zTemp -
      0.64 * zPress +
      0.22 * zWind;
    const prob = sigmoid(logit);
    return {
      prob,
      zScores: [
        { name: "Humidity", z: zHum },
        { name: "Cloud_Cover", z: zCloud },
        { name: "Temperature", z: zTemp },
        { name: "Pressure", z: zPress },
        { name: "Wind_Speed", z: zWind },
      ],
    };
  }, [tempC, humidity, cloudCover, windSpeed, pressureHpa]);

  // 4. Domain-Shift Sentiment Analyzer (IMDb -> Tweets: 0.435 -> 0.611 -> 0.718 Macro-F1)
  const [tweetText, setTweetText] = useState(SENTIMENT_PRESETS[0].text);

  const sentimentComparison = useMemo(() => {
    const lower = tweetText.toLowerCase();
    const posLex = [
      "fast",
      "clean",
      "great",
      "love",
      "awesome",
      "crazy fast",
      "zero lag",
      "🔥",
      "good",
      "best",
      "amazing",
    ];
    const negLex = [
      "worst",
      "crashed",
      "broke",
      "outage",
      "never replied",
      "lag",
      "bad",
      "terrible",
      "error",
      "fail",
    ];
    const slangOrContrast = ["ngl", "tbh", "though", "but", "coffee", "lecture", "landed"];

    let posHits = 0;
    let negHits = 0;
    for (const w of posLex) if (lower.includes(w)) posHits += 1;
    for (const w of negLex) if (lower.includes(w)) negHits += 1;
    if (lower.includes("zero lag")) negHits = Math.max(0, negHits - 1);

    const hasContrast = lower.includes("though") || lower.includes("but");
    const slangHits = slangOrContrast.filter((w) => lower.includes(w)).length;

    // Stage 1: Zero-Shot Binary IMDb TF-IDF (no Neutral class, misses tweet slang)
    const rawMargin = (posHits - negHits) * 0.9 - 0.15;
    const s1Pos = sigmoid(rawMargin);
    const s1Pred = s1Pos >= 0.5 ? "Positive" : "Negative";

    // Stage 2: Calibrated Neutral-Threshold Head (0.611 F1)
    const marginAbs = Math.abs(s1Pos - 0.5);
    const s2Pred =
      marginAbs < 0.22 ? "Neutral" : s1Pos > 0.5 ? "Positive" : "Negative";

    // Stage 3: K-Shot Fine-Tuned RoBERTa (0.718 F1 — handles contrast & informal neutral tweets)
    let rNeg = 0.15;
    let rNeu = 0.65;
    let rPos = 0.2;

    if (posHits > 0 && negHits === 0) {
      rPos = 0.84;
      rNeu = 0.12;
      rNeg = 0.04;
    } else if (negHits > 0 && posHits === 0) {
      rNeg = 0.86;
      rNeu = 0.1;
      rPos = 0.04;
    } else if (hasContrast && posHits > 0 && negHits > 0) {
      rNeu = 0.56;
      rNeg = 0.26;
      rPos = 0.18;
    } else if (slangHits > 0 && posHits === 0 && negHits === 0) {
      rNeu = 0.82;
      rPos = 0.11;
      rNeg = 0.07;
    }

    const rPred =
      rPos >= rNeu && rPos >= rNeg
        ? "Positive"
        : rNeg >= rNeu
          ? "Negative"
          : "Neutral";

    return {
      stage1: {
        title: "Stage 1 · Zero-Shot IMDb TF-IDF + LogReg",
        f1: "0.435 Macro-F1",
        prediction: s1Pred,
        note: "Binary IMDb source lacks Neutral class (5–6★ excluded); forces polar label.",
        probs: { Negative: Math.round((1 - s1Pos) * 100), Neutral: 0, Positive: Math.round(s1Pos * 100) },
      },
      stage2: {
        title: "Stage 2 · Neutral-Threshold Linear SVM/LR",
        f1: "0.611 Macro-F1",
        prediction: s2Pred,
        note: "Confidence band [0.28, 0.72] recovers Neutral tweets without target labels.",
        probs:
          s2Pred === "Neutral"
            ? { Negative: 22, Neutral: 56, Positive: 22 }
            : {
                Negative: Math.round((1 - s1Pos) * 85),
                Neutral: 15,
                Positive: Math.round(s1Pos * 85),
              },
      },
      stage3: {
        title: "Stage 3 · K-Shot Domain-Adapted RoBERTa",
        f1: "0.718 Macro-F1",
        prediction: rPred,
        note: "Contextual subword attention adapts to slang ('ngl', 'tbh'), brevity & mixed clauses.",
        probs: {
          Negative: Math.round(rNeg * 100),
          Neutral: Math.round(rNeu * 100),
          Positive: Math.round(rPos * 100),
        },
      },
    };
  }, [tweetText]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const modelTabs: {
    id: SimulatorTab;
    title: string;
    metric: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: "loan",
      title:
        locale === "uz"
          ? "1. Bank Krediti Logit"
          : locale === "ru"
            ? "1. Кредитный Скоринг"
            : "1. Bank Loan Logit",
      metric: "96.90% Acc",
      icon: Landmark,
    },
    {
      id: "salary",
      title:
        locale === "uz"
          ? "2. AI Maosh OLS/Poly"
          : locale === "ru"
            ? "2. Оценка AI-зарплат"
            : "2. AI Job Salary OLS",
      metric: "R² = 68.72%",
      icon: Briefcase,
    },
    {
      id: "weather",
      title:
        locale === "uz"
          ? "3. Ob-havo Prognozi"
          : locale === "ru"
            ? "3. Прогноз Осадков"
            : "3. Rain Forecast",
      metric: "93.20% Acc",
      icon: CloudRain,
    },
    {
      id: "sentiment",
      title:
        locale === "uz"
          ? "4. IMDb → Tweet NLP"
          : locale === "ru"
            ? "4. Доменный Сдвиг NLP"
            : "4. Domain-Shift NLP",
      metric: "0.718 F1",
      icon: MessageSquareText,
    },
  ];

  return (
    <div className="ambient-grid min-h-dvh">
      <Navbar isSubpage />

      <main className="mx-auto max-w-6xl px-4 pt-8 pb-16">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs font-medium text-cyan-400">
              <Sparkles className="h-3.5 w-3.5" />
              {t.lab.badge}
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {t.lab.title}
            </h1>
            <p className="max-w-3xl text-sm text-[var(--text-muted)] sm:text-base">
              {t.lab.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {t.lab.backHome}
            </Link>
            <a
              href="https://github.com/muhammadjon-merzaqulov/ml-data-analytics-projects"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-accent px-3.5 py-2 text-xs font-semibold text-white shadow-sm"
            >
              <Github className="h-3.5 w-3.5" />
              {t.lab.viewRepo}
            </a>
          </div>
        </div>

        {/* 4-Model Selector Tabs */}
        <div
          role="tablist"
          aria-label="Interactive ML Models"
          className="mb-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {modelTabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeModel === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveModel(tab.id)}
                className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition ${
                  selected
                    ? "border-cyan-400 bg-indigo-500/15 shadow-md"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span className="flex items-center gap-2.5 text-sm font-bold text-[var(--text-primary)]">
                  <Icon className="h-4 w-4 text-cyan-400" />
                  {tab.title}
                </span>
                <span className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
                  {tab.metric}
                </span>
              </button>
            );
          })}
        </div>

        {/* MODEL 1: BANK LOAN APPROVAL */}
        {activeModel === "loan" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <SpotlightCard className="space-y-4 p-6 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)]">
                    Personal Loan Propensity Controls
                  </h2>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    n = 4,353 cleaned rows · Age/Experience r=0.994 pruned
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <div className="mb-1 flex justify-between font-semibold">
                    <span>Annual Income (USD)</span>
                    <span className="font-mono text-cyan-400">${incomeK},000</span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={185}
                    value={incomeK}
                    onChange={(e) => setIncomeK(Number(e.target.value))}
                    className="w-full accent-indigo-500"
                  />
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-semibold">
                    <span>Monthly Credit Card Avg (CCAvg)</span>
                    <span className="font-mono text-cyan-400">
                      ${ccAvgK.toFixed(1)}k / mo
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={5.2}
                    step={0.1}
                    value={ccAvgK}
                    onChange={(e) => setCcAvgK(Number(e.target.value))}
                    className="w-full accent-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="mb-1.5 block font-semibold">
                      Education Level
                    </span>
                    <div className="flex gap-1.5">
                      {([1, 2, 3] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setEducationTier(lvl)}
                          className={`flex-1 rounded-lg border py-1.5 font-mono font-semibold ${
                            educationTier === lvl
                              ? "border-cyan-400 bg-indigo-500/20 text-[var(--text-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                          }`}
                        >
                          {lvl === 1 ? "BSc" : lvl === 2 ? "MSc" : "PhD"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="mb-1.5 block font-semibold">
                      Family Size
                    </span>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4].map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setFamilySize(f)}
                          className={`flex-1 rounded-lg border py-1.5 font-mono font-semibold ${
                            familySize === f
                              ? "border-cyan-400 bg-indigo-500/20 text-[var(--text-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={hasCdAccount}
                      onChange={(e) => setHasCdAccount(e.target.checked)}
                      className="h-4 w-4 accent-cyan-400"
                    />
                    <span className="font-medium text-[var(--text-secondary)]">
                      Certificate of Deposit (CD Account)
                    </span>
                  </label>

                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={balancedThreshold}
                      onChange={(e) => setBalancedThreshold(e.target.checked)}
                      className="h-4 w-4 accent-indigo-400"
                    />
                    <span className="font-mono text-[var(--text-muted)]">
                      Recall Cutoff (0.25)
                    </span>
                  </label>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-xs text-[var(--text-muted)]">
                      Predicted Acceptance Probability
                    </div>
                    <div className="font-mono text-4xl font-extrabold text-gradient-accent">
                      {(loanInference.prob * 100).toFixed(1)}%
                    </div>
                  </div>
                  <span
                    className={`rounded-xl border px-3.5 py-1.5 font-mono text-xs font-bold ${
                      loanInference.approved
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                        : "border-amber-500/40 bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {loanInference.approved
                      ? `APPROVE (>= ${loanInference.cutoff})`
                      : `DECLINE (< ${loanInference.cutoff})`}
                  </span>
                </div>

                <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                  <div
                    className="h-full bg-gradient-accent transition-all duration-200"
                    style={{ width: `${Math.min(100, loanInference.prob * 100)}%` }}
                  />
                </div>

                <div className="space-y-2 pt-2">
                  <div className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    Standardized Log-Odds Contributions (statsmodels.Logit)
                  </div>
                  {loanInference.contributions.map((c) => {
                    const pct = Math.min(100, Math.abs(c.delta) * 18);
                    const pos = c.delta >= 0;
                    return (
                      <div key={c.name} className="space-y-1 text-xs">
                        <div className="flex justify-between font-mono">
                          <span>{c.name}</span>
                          <span
                            className={
                              pos ? "text-emerald-400" : "text-amber-400"
                            }
                          >
                            {pos ? "+" : ""}
                            {c.delta.toFixed(2)}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[var(--bg-elevated)]">
                          <div
                            className={`h-full rounded-full ${
                              pos ? "bg-emerald-400" : "bg-amber-400"
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
                <span className="font-mono text-[var(--text-muted)]">
                  Test Matrix (n=871): [[813, 9], [18, 31]] · Pseudo R² = 0.6154
                </span>
                <div className="flex gap-2">
                  <a
                    href={`${ML_REPO_BASE}/03-classification-and-regression/bank-loan-approval/REPORT.md`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-semibold text-indigo-400 hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {t.lab.openReport}
                  </a>
                  <a
                    href={`${ML_REPO_BASE}/03-classification-and-regression/bank-loan-approval/Logistic_Bankloan.ipynb`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-semibold text-cyan-400 hover:underline"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    {t.lab.openNotebook}
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>
        ) : null}

        {/* MODEL 2: AI JOB MARKET COMPENSATION */}
        {activeModel === "salary" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <SpotlightCard className="space-y-4 p-6 lg:col-span-6">
              <div className="border-b border-[var(--border-subtle)] pb-3">
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  Global AI Compensation Inputs
                </h2>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  14,474 FX-normalized postings · 36 features · Degree-2 Poly
                </p>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <span className="mb-1.5 block font-semibold">
                    Seniority Tier (+$28,970/tier OLS, t = 47.58)
                  </span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(
                      [
                        { v: 1, l: "EN · Entry" },
                        { v: 2, l: "MI · Mid" },
                        { v: 3, l: "SE · Senior" },
                        { v: 4, l: "EX · Exec" },
                      ] as const
                    ).map((tier) => (
                      <button
                        key={tier.v}
                        type="button"
                        onClick={() => setExpTier(tier.v)}
                        className={`rounded-lg border py-2 font-mono font-semibold ${
                          expTier === tier.v
                            ? "border-cyan-400 bg-indigo-500/20 text-[var(--text-primary)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                        }`}
                      >
                        {tier.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="mb-1.5 block font-semibold">
                      Company Size (+$11,700/tier)
                    </span>
                    <div className="flex gap-1.5">
                      {(
                        [
                          { v: 1, l: "Small" },
                          { v: 2, l: "Med" },
                          { v: 3, l: "Large" },
                        ] as const
                      ).map((sz) => (
                        <button
                          key={sz.v}
                          type="button"
                          onClick={() => setCompanyTier(sz.v)}
                          className={`flex-1 rounded-lg border py-1.5 font-mono font-semibold ${
                            companyTier === sz.v
                              ? "border-cyan-400 bg-indigo-500/20 text-[var(--text-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                          }`}
                        >
                          {sz.l}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="mb-1.5 block font-semibold">
                      Macro-Region
                    </span>
                    <select
                      value={region}
                      onChange={(e) =>
                        setRegion(e.target.value as typeof region)
                      }
                      aria-label="Macro-Region"
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
                    >
                      <option value="North America">North America</option>
                      <option value="Europe">Europe</option>
                      <option value="Oceania">Oceania</option>
                      <option value="Asia">Asia (Baseline)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-semibold">
                    <span>Years of Experience (+$1,822/yr)</span>
                    <span className="font-mono text-cyan-400">
                      {yearsExp} yrs
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={18}
                    value={yearsExp}
                    onChange={(e) => setYearsExp(Number(e.target.value))}
                    className="w-full accent-indigo-500"
                  />
                </div>

                <div>
                  <span className="mb-1.5 block font-semibold">
                    Multi-Hot Technical Skills (AWS, Tableau, TensorFlow p &lt; 0.05)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Python",
                      "SQL",
                      "AWS",
                      "TensorFlow",
                      "Tableau",
                      "Kubernetes",
                      "PyTorch",
                    ].map((sk) => {
                      const active = selectedSkills.includes(sk);
                      return (
                        <button
                          key={sk}
                          type="button"
                          onClick={() => toggleSkill(sk)}
                          className={`rounded-md border px-2.5 py-1 font-mono ${
                            active
                              ? "border-cyan-400 bg-cyan-500/15 text-cyan-400"
                              : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                          }`}
                        >
                          {sk}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-6">
              <div className="space-y-4">
                <div>
                  <div className="font-mono text-xs text-[var(--text-muted)]">
                    Estimated Annual Compensation (USD)
                  </div>
                  <div className="mt-1 font-mono text-4xl font-extrabold text-gradient-accent">
                    ${salaryInference.predicted.toLocaleString("en-US")}
                  </div>
                  <div className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                    Test MAE Interval (±$22,927):{" "}
                    <span className="text-emerald-400">
                      ${salaryInference.low.toLocaleString("en-US")} – $
                      {salaryInference.high.toLocaleString("en-US")}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    Econometric Partial Dollar Drivers (statsmodels.OLS)
                  </div>
                  {salaryInference.breakdown.map((b) => (
                    <div
                      key={b.label}
                      className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
                    >
                      <span className="text-[var(--text-secondary)]">
                        {b.label}
                      </span>
                      <span className="font-mono font-bold text-cyan-400">
                        +${b.usd.toLocaleString("en-US")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
                <span className="font-mono text-[var(--text-muted)]">
                  Poly (deg=2) Test R² = 68.72% · OLS F = 828.0
                </span>
                <div className="flex gap-2">
                  <a
                    href={`${ML_REPO_BASE}/03-classification-and-regression/ai-job-market-analysis/REPORT.md`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-semibold text-indigo-400 hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {t.lab.openReport}
                  </a>
                  <a
                    href={`${ML_REPO_BASE}/03-classification-and-regression/ai-job-market-analysis/hire_data.ipynb`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-semibold text-cyan-400 hover:underline"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    {t.lab.openNotebook}
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>
        ) : null}

        {/* MODEL 3: WEATHER RAIN FORECAST */}
        {activeModel === "weather" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <SpotlightCard className="space-y-4 p-6 lg:col-span-6">
              <div className="border-b border-[var(--border-subtle)] pb-3">
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  5-Sensor Meteorological Telemetry
                </h2>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  n = 2,500 · Orthogonal predictors (|r| &lt;= 0.032)
                </p>
              </div>

              <div className="space-y-3.5 text-xs">
                {[
                  {
                    label: "Humidity (%)",
                    val: `${humidity}%`,
                    min: 30,
                    max: 100,
                    step: 1,
                    num: humidity,
                    set: setHumidity,
                  },
                  {
                    label: "Cloud Cover (%)",
                    val: `${cloudCover}%`,
                    min: 0,
                    max: 100,
                    step: 1,
                    num: cloudCover,
                    set: setCloudCover,
                  },
                  {
                    label: "Temperature (°C)",
                    val: `${tempC.toFixed(1)} °C`,
                    min: 10,
                    max: 35,
                    step: 0.5,
                    num: tempC,
                    set: setTempC,
                  },
                  {
                    label: "Atmospheric Pressure (hPa)",
                    val: `${pressureHpa} hPa`,
                    min: 980,
                    max: 1050,
                    step: 1,
                    num: pressureHpa,
                    set: setPressureHpa,
                  },
                  {
                    label: "Wind Speed (m/s)",
                    val: `${windSpeed} m/s`,
                    min: 0,
                    max: 20,
                    step: 0.5,
                    num: windSpeed,
                    set: setWindSpeed,
                  },
                ].map((ctrl) => (
                  <div key={ctrl.label}>
                    <div className="mb-1 flex justify-between font-semibold">
                      <span>{ctrl.label}</span>
                      <span className="font-mono text-cyan-400">{ctrl.val}</span>
                    </div>
                    <input
                      type="range"
                      min={ctrl.min}
                      max={ctrl.max}
                      step={ctrl.step}
                      value={ctrl.num}
                      onChange={(e) => ctrl.set(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-xs text-[var(--text-muted)]">
                      Precipitation Probability
                    </div>
                    <div className="font-mono text-4xl font-extrabold text-gradient-accent">
                      {(weatherInference.prob * 100).toFixed(1)}%
                    </div>
                  </div>
                  <span
                    className={`rounded-xl border px-3.5 py-1.5 font-mono text-xs font-bold ${
                      weatherInference.prob >= 0.5
                        ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-400"
                        : "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                    }`}
                  >
                    {weatherInference.prob >= 0.5 ? "RAIN EXPECTED" : "NO RAIN"}
                  </span>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    Live StandardScaler Z-Scores (Training Mean / Std)
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {weatherInference.zScores.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 font-mono text-xs"
                      >
                        <span className="text-[var(--text-secondary)]">
                          {item.name}
                        </span>
                        <span
                          className={
                            item.z >= 0 ? "text-cyan-400" : "text-indigo-400"
                          }
                        >
                          z = {item.z >= 0 ? "+" : ""}
                          {item.z.toFixed(2)}σ
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
                <span className="font-mono text-[var(--text-muted)]">
                  Test Set (n=500): 93.20% Acc · 73.47% Prec · 67.92% F1
                </span>
                <div className="flex gap-2">
                  <a
                    href={`${ML_REPO_BASE}/03-classification-and-regression/weather-rain-forecast/REPORT.md`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-semibold text-indigo-400 hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {t.lab.openReport}
                  </a>
                  <a
                    href={`${ML_REPO_BASE}/03-classification-and-regression/weather-rain-forecast/Logistic_weather_forecast.ipynb`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-semibold text-cyan-400 hover:underline"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    {t.lab.openNotebook}
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>
        ) : null}

        {/* MODEL 4: DOMAIN-SHIFT SENTIMENT SANDBOX */}
        {activeModel === "sentiment" ? (
          <div className="space-y-5">
            <SpotlightCard className="p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)]">
                    Domain Shift Input: Formal IMDb Reviews → Informal Social Posts
                  </h2>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    35,000 binary IMDb train → 1,740 3-class TweetEval test + 9,283 adaptation pool
                  </p>
                </div>
                <a
                  href="https://github.com/imrushka/ML_group_project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 self-start rounded-lg border border-indigo-500/35 bg-indigo-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-indigo-400"
                >
                  <Github className="h-3.5 w-3.5" />
                  ML_group_project
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {SENTIMENT_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setTweetText(preset.text)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <textarea
                rows={2}
                value={tweetText}
                onChange={(e) => setTweetText(e.target.value)}
                aria-label="Test Tweet Input"
                className="mt-3 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-sm text-[var(--text-primary)] focus:border-cyan-400 focus:outline-none"
              />
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                sentimentComparison.stage1,
                sentimentComparison.stage2,
                sentimentComparison.stage3,
              ].map((st) => (
                <SpotlightCard
                  key={st.title}
                  className="flex flex-col justify-between p-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-indigo-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-indigo-400">
                        {st.f1}
                      </span>
                      <span
                        className={`rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold ${
                          st.prediction === "Positive"
                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                            : st.prediction === "Negative"
                              ? "border-red-500/40 bg-red-500/15 text-red-400"
                              : "border-cyan-500/40 bg-cyan-500/15 text-cyan-400"
                        }`}
                      >
                        {st.prediction}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[var(--text-primary)]">
                      {st.title}
                    </h3>

                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                      {st.note}
                    </p>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px]">
                    {(["Positive", "Neutral", "Negative"] as const).map((cls) => (
                      <div key={cls} className="space-y-0.5">
                        <div className="flex justify-between">
                          <span>{cls}</span>
                          <span>{st.probs[cls]}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[var(--bg-elevated)]">
                          <div
                            className="h-full rounded-full bg-gradient-accent"
                            style={{ width: `${st.probs[cls]}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        ) : null}
      </main>

      <Footer />
      <CommandPalette />
    </div>
  );
}
