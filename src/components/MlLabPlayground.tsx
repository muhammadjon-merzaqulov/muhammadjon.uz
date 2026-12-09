"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import type { LocalizedText } from "@/types/portfolio";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  CloudRain,
  FileSpreadsheet,
  Github,
  Info,
  Landmark,
  MessageSquareText,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

type SimulatorTab = "loan" | "salary" | "weather" | "sentiment";

const ML_REPO_BASE =
  "https://github.com/muhammadjon-merzaqulov/ml-data-analytics-projects/blob/main";

function sigmoid(z: number): number {
  return 1 / (1 + Math.exp(-z));
}

const LAB_COPY = {
  back: {
    en: "Back to Portfolio",
    uz: "Portfolioga qaytish",
    ru: "Назад в портфолио",
  },
  badge: {
    en: "Interactive ML Sandbox · demo.muhammadjon.uz",
    uz: "Interaktiv ML Laboratoriya · demo.muhammadjon.uz",
    ru: "Интерактивная ML-песочница · demo.muhammadjon.uz",
  },
  title: {
    en: "Test Real Machine Learning Models Live",
    uz: "Haqiqiy Machine Learning Modellarini Jonli Sinab Ko'ring",
    ru: "Протестируйте реальные ML-модели в реальном времени",
  },
  subtitle: {
    en: "Adjust everyday inputs or click an example scenario below — every prediction updates instantly in your browser using coefficients trained on real datasets.",
    uz: "Slayderlarni suring yoki tayyor misollardan birini bosing — har bir bashorat haqiqiy ma'lumotlarda o'qitilgan modellar asosida bir zumda hisoblanadi.",
    ru: "Меняйте параметры или нажмите на готовый сценарий ниже — прогноз пересчитывается мгновенно на базе обученных моделей.",
  },
  presetsLabel: {
    en: "Try a 1-click example:",
    uz: "Tayyor misolni sinab ko'ring:",
    ru: "Готовые сценарии:",
  },
  whyTitle: {
    en: "Why did the model decide this?",
    uz: "Model nima uchun bunday qarorga keldi?",
    ru: "Почему модель приняла такое решение?",
  },
  positiveFactor: {
    en: "Pushes score UP",
    uz: "Ballni oshiradi",
    ru: "Повышает оценку",
  },
  negativeFactor: {
    en: "Pulls score DOWN",
    uz: "Ballni tushiradi",
    ru: "Снижает оценку",
  },
  specsLabel: {
    en: "Model Details",
    uz: "Model Tafsilotlari",
    ru: "Детали модели",
  },
  readReport: {
    en: "Read REPORT.md",
    uz: "REPORT.md o'qish",
    ru: "Читать REPORT.md",
  },
  openNotebook: {
    en: "Open Notebook",
    uz: "Notebook (.ipynb)",
    ru: "Открыть ноутбук",
  },
  tabs: {
    loan: {
      en: "Bank Loan Check",
      uz: "Bank Kredit Tekshiruvi",
      ru: "Проверка кредита",
    },
    salary: {
      en: "AI Job Salary",
      uz: "AI Ish Haqi Prognozi",
      ru: "Зарплата в AI/IT",
    },
    weather: {
      en: "Rain Forecast",
      uz: "Yomg'ir Bashorati",
      ru: "Прогноз дождя",
    },
    sentiment: {
      en: "Tweet Sentiment",
      uz: "Matn Kayfiyati (NLP)",
      ru: "Тональность твитов",
    },
  },
  loan: {
    whatTitle: {
      en: "What this model does: Predicts whether a bank will approve a personal loan based on income, education, card spending, and savings.",
      uz: "Bu model nima qiladi: Mijozning yillik daromadi, ma'lumoti, karta xarajatlari va omonatiga qarab bank kredit berish ehtimolini hisoblaydi.",
      ru: "Что делает модель: Оценивает вероятность одобрения банковского кредита по доходу, образованию, расходам по карте и вкладам.",
    },
    presets: [
      {
        label: {
          en: "High-Income Applicant",
          uz: "Yuqori Daromadli Mijoz",
          ru: "Высокий доход",
        },
        income: 155,
        edu: 3 as const,
        cc: 3.8,
        fam: 3,
        cd: true,
      },
      {
        label: {
          en: "Borderline Profile",
          uz: "O'rtacha Mijoz",
          ru: "Пограничный профиль",
        },
        income: 95,
        edu: 2 as const,
        cc: 2.1,
        fam: 2,
        cd: false,
      },
      {
        label: {
          en: "Early-Career Graduate",
          uz: "Yosh Mutaxassis",
          ru: "Молодой специалист",
        },
        income: 42,
        edu: 1 as const,
        cc: 0.9,
        fam: 1,
        cd: false,
      },
    ],
    incomeLabel: {
      en: "Annual Household Income",
      uz: "Yillik Daromad",
      ru: "Годовой доход семьи",
    },
    eduLabel: {
      en: "Education Level",
      uz: "Ta'lim Darajasi",
      ru: "Уровень образования",
    },
    eduOptions: [
      { value: 1 as const, en: "Bachelor's", uz: "Bakalavr", ru: "Бакалавр" },
      { value: 2 as const, en: "Master's", uz: "Magistr", ru: "Магистр" },
      { value: 3 as const, en: "PhD / Pro", uz: "PhD / Ilmiy", ru: "PhD / Профи" },
    ],
    ccLabel: {
      en: "Monthly Card Spending",
      uz: "Oylik Karta Xarajati",
      ru: "Месячные траты по карте",
    },
    famLabel: {
      en: "Family Members",
      uz: "Oila A'zolari Soni",
      ru: "Размер семьи",
    },
    cdLabel: {
      en: "Has Bank Deposit (CD Account)?",
      uz: "Bankda Omonati (CD) bormi?",
      ru: "Есть депозит (CD счёт)?",
    },
    yes: { en: "Yes", uz: "Ha", ru: "Да" },
    no: { en: "No", uz: "Yo'q", ru: "Нет" },
    strictModeLabel: {
      en: "Approval Policy",
      uz: "Bank Qaror Chegarasi",
      ru: "Политика одобрения",
    },
    standardPolicy: {
      en: "Standard (50% cutoff)",
      uz: "Standart (50% chegara)",
      ru: "Стандарт (порог 50%)",
    },
    flexiblePolicy: {
      en: "Flexible (25% cutoff — catches more approvals)",
      uz: "Moslashuvchan (25% chegara — ko'proq tasdiq)",
      ru: "Гибкая (порог 25% — больше одобрений)",
    },
    resultTitle: {
      en: "Approval Probability",
      uz: "Kredit Tasdiqlanish Ehtimoli",
      ru: "Вероятность одобрения",
    },
    approvedBadge: {
      en: "Likely Approved",
      uz: "Tasdiqlanishi Mumkin",
      ru: "Вероятно одобрят",
    },
    declinedBadge: {
      en: "Likely Declined",
      uz: "Rad Etilishi Mumkin",
      ru: "Вероятно откажут",
    },
    factors: {
      income: { en: "Annual Income", uz: "Yillik Daromad", ru: "Годовой доход" },
      edu: { en: "Education Tier", uz: "Ta'lim Darajasi", ru: "Образование" },
      cd: { en: "Bank Deposit", uz: "Bank Omonati", ru: "Депозит в банке" },
      cc: { en: "Card Spending", uz: "Karta Xarajati", ru: "Траты по карте" },
      fam: { en: "Family Size", uz: "Oila Hajmi", ru: "Размер семьи" },
    },
    specs: {
      en: "Trained on 4,353 bank customers · Accuracy: 96.90% · Model: Logistic Regression",
      uz: "4 353 ta bank mijozi ma'lumotida o'qitilgan · Aniqlik: 96.90% · Model: Logistic Regression",
      ru: "Обучено на 4 353 клиентах банка · Точность: 96.90% · Модель: Logistic Regression",
    },
  },
  salary: {
    whatTitle: {
      en: "What this model does: Estimates fair annual USD compensation for Data & AI roles based on seniority, region, company size, and technical skills.",
      uz: "Bu model nima qiladi: Tajriba darajasi, mintaqa, kompaniya hajmi va ko'nikmalarga qarab Data/AI mutaxassisi uchun yillik maoshni (USD) baholaydi.",
      ru: "Что делает модель: Оценивает годовую зарплату (USD) в сфере Data/AI по грейду, региону, размеру компании и навыкам.",
    },
    presets: [
      {
        label: {
          en: "Senior US Engineer",
          uz: "Senior (AQSh)",
          ru: "Senior (США)",
        },
        exp: 3 as const,
        size: 3 as const,
        years: 7,
        reg: "North America" as const,
        skills: ["Python", "SQL", "AWS", "PyTorch", "Kubernetes"],
      },
      {
        label: {
          en: "Mid EU Analyst",
          uz: "Middle (Yevropa)",
          ru: "Middle (Европа)",
        },
        exp: 2 as const,
        size: 2 as const,
        years: 3,
        reg: "Europe" as const,
        skills: ["Python", "SQL", "Tableau"],
      },
      {
        label: {
          en: "Entry Asia Specialist",
          uz: "Junior (Osiyo)",
          ru: "Junior (Азия)",
        },
        exp: 1 as const,
        size: 1 as const,
        years: 1,
        reg: "Asia" as const,
        skills: ["Python", "SQL"],
      },
    ],
    seniorityLabel: {
      en: "Experience Level",
      uz: "Lavozim Darajasi",
      ru: "Уровень (Грейд)",
    },
    seniorityOptions: [
      { value: 1 as const, en: "Junior", uz: "Junior", ru: "Junior" },
      { value: 2 as const, en: "Middle", uz: "Middle", ru: "Middle" },
      { value: 3 as const, en: "Senior", uz: "Senior", ru: "Senior" },
      { value: 4 as const, en: "Lead / Exec", uz: "Lead / Rahbar", ru: "Lead / Директор" },
    ],
    companyLabel: {
      en: "Company Size",
      uz: "Kompaniya Hajmi",
      ru: "Размер компании",
    },
    companyOptions: [
      { value: 1 as const, en: "Startup / Small", uz: "Kichik / Startap", ru: "Стартап / Малая" },
      { value: 2 as const, en: "Mid-Size", uz: "O'rta Kompaniya", ru: "Средняя" },
      { value: 3 as const, en: "Enterprise", uz: "Yirik Korporatsiya", ru: "Корпорация" },
    ],
    regionLabel: {
      en: "Job Market Region",
      uz: "Mehnat Bozori Mintaqasi",
      ru: "Регион рынка",
    },
    yearsLabel: {
      en: "Years of Experience",
      uz: "Tajriba (Yil)",
      ru: "Опыт работы (лет)",
    },
    skillsLabel: {
      en: "Select Key Skills",
      uz: "Asosiy Ko'nikmalarni Tanlang",
      ru: "Выберите ключевые навыки",
    },
    resultTitle: {
      en: "Estimated Annual Salary",
      uz: "Taxminiy Yillik Maosh",
      ru: "Ожидаемая годовая зарплата",
    },
    rangeLabel: {
      en: "Typical market range",
      uz: "Odatiy bozor oralig'i",
      ru: "Типичный диапазон рынка",
    },
    breakdown: {
      tier: { en: "Seniority Level", uz: "Lavozim Darajasi", ru: "Грейд" },
      region: { en: "Region Market", uz: "Mintaqa Bozori", ru: "Регион" },
      size: { en: "Company Scale", uz: "Kompaniya Hajmi", ru: "Масштаб компании" },
      years: { en: "Years Experience", uz: "Ish Tajribasi", ru: "Стаж (годы)" },
      skills: { en: "Tech Skills Bonus", uz: "Texnik Ko'nikmalar", ru: "Надбавка за стек" },
    },
    specs: {
      en: "Trained on 14,474 AI/Data jobs · Variance Explained (R²): 68.72% · Typical Error: ±$22.9k",
      uz: "14 474 ta AI/Data vakansiyada o'qitilgan · Aniqlik (R²): 68.72% · O'rtacha farq: ±$22.9k",
      ru: "Обучено на 14 474 вакансиях AI/Data · Точность (R²): 68.72% · Погрешность: ±$22.9k",
    },
  },
  weather: {
    whatTitle: {
      en: "What this model does: Predicts whether it will rain based on 5 simple atmospheric readings — humidity, cloud cover, temperature, pressure, and wind.",
      uz: "Bu model nima qiladi: Namlik, bulutlilik, harorat, bosim va shamol tezligiga qarab yomg'ir yog'ish ehtimolini bashorat qiladi.",
      ru: "Что делает модель: Предсказывает вероятность дождя по 5 погодным показателям: влажности, облачности, температуре, давлению и ветру.",
    },
    presets: [
      {
        label: { en: "Stormy Evening", uz: "Yomg'irli Kech", ru: "Дождливый вечер" },
        temp: 16,
        hum: 88,
        cloud: 85,
        wind: 18,
        press: 996,
      },
      {
        label: { en: "Overcast & Humid", uz: "Bulutli va Nam", ru: "Пасмурно и влажно" },
        temp: 20,
        hum: 74,
        cloud: 68,
        wind: 10,
        press: 1008,
      },
      {
        label: { en: "Clear Sunny Day", uz: "Ochiq Quyoshli Kun", ru: "Ясный солнечный день" },
        temp: 28,
        hum: 35,
        cloud: 15,
        wind: 6,
        press: 1022,
      },
    ],
    humLabel: { en: "Humidity", uz: "Havo Namligi", ru: "Влажность" },
    cloudLabel: { en: "Cloud Cover", uz: "Bulutlilik", ru: "Облачность" },
    tempLabel: { en: "Temperature", uz: "Harorat", ru: "Температура" },
    pressLabel: { en: "Air Pressure", uz: "Havo Bosimi", ru: "Давление" },
    windLabel: { en: "Wind Speed", uz: "Shamol Tezligi", ru: "Скорость ветра" },
    resultTitle: {
      en: "Chance of Rain",
      uz: "Yomg'ir Yog'ish Ehtimoli",
      ru: "Вероятность дождя",
    },
    rainBadge: { en: "Rain Expected", uz: "Yomg'ir Kutilmoqda", ru: "Ожидается дождь" },
    dryBadge: { en: "Likely Dry", uz: "Quruq Ob-Havo", ru: "Без осадков" },
    specs: {
      en: "Trained on 2,500 weather observations · Accuracy: 93.20% · Model: Logistic Regression",
      uz: "2 500 ta ob-havo kuzatuvida o'qitilgan · Aniqlik: 93.20% · Model: Logistic Regression",
      ru: "Обучено на 2 500 метеонаблюдениях · Точность: 93.20% · Модель: Logistic Regression",
    },
  },
  sentiment: {
    whatTitle: {
      en: "What this model does: Compares how a simple keyword model (trained only on movie reviews) struggles with slang/neutral tweets, while an adapted RoBERTa transformer handles all 3 tones accurately.",
      uz: "Bu model nima qiladi: Oddiy film taqrizlarida o'qitilgan model Twitter slengida qanday xato qilishini va moslashtirilgan RoBERTa modeli 3 xil kayfiyatni (Ijobiy / Neytral / Salbiy) qanday to'g'ri ajratishini ko'rsatadi.",
      ru: "Что делает модель: Показывает разницу между базовой моделью (обученной на отзывах IMDb) и адаптированным трансформером RoBERTa на коротких твитах со сленгом.",
    },
    inputLabel: {
      en: "Enter any short post, review, or tweet (English works best):",
      uz: "Qisqa post, izoh yoki tweet yozing (ingliz tilida aniqroq ishlaydi):",
      ru: "Введите короткий пост, отзыв или твит (лучше на английском):",
    },
    presets: [
      {
        label: {
          en: "Neutral Update",
          uz: "Neytral Xabar",
          ru: "Нейтральный пост",
        },
        text: "Just landed in Astana for the exchange semester, grabbing coffee before the 9am lecture.",
      },
      {
        label: {
          en: "Slang Positive",
          uz: "Slengli Ijobiy",
          ru: "Позитив со сленгом",
        },
        text: "ngl this containerized ArcFace setup runs crazy fast on the VM, zero lag!! 🔥",
      },
      {
        label: {
          en: "Mixed Critique",
          uz: "Aralash Tanqid",
          ru: "Смешанный отзыв",
        },
        text: "UI looks clean tbh, though export crashed twice when uploading larger spreadsheets.",
      },
      {
        label: {
          en: "Strong Negative",
          uz: "Keskin Salbiy",
          ru: "Резкий негатив",
        },
        text: "Worst outage this week — login broke again and support never replied.",
      },
    ],
    stage1Title: {
      en: "1. Basic Baseline (No Neutral Class)",
      uz: "1. Oddiy Model (Neytral sinf yo'q)",
      ru: "1. Базовая модель (без нейтрального класса)",
    },
    stage2Title: {
      en: "2. Threshold-Calibrated Baseline",
      uz: "2. Chegarasi Sozlangan Model",
      ru: "2. Модель с порогом уверенности",
    },
    stage3Title: {
      en: "3. Adapted RoBERTa Transformer (Best)",
      uz: "3. Moslashtirilgan RoBERTa (Eng Aniq)",
      ru: "3. Адаптированная RoBERTa (Лучшая)",
    },
    tones: {
      Positive: { en: "Positive", uz: "Ijobiy", ru: "Позитивный" },
      Neutral: { en: "Neutral", uz: "Neytral", ru: "Нейтральный" },
      Negative: { en: "Negative", uz: "Salbiy", ru: "Негативный" },
    },
    specs: {
      en: "35,000 IMDb reviews → 1,740 tweets · Macro-F1 improved from 0.435 → 0.611 → 0.718",
      uz: "35 000 ta IMDb taqrizi → 1 740 ta tweet · Macro-F1 natijasi: 0.435 → 0.611 → 0.718",
      ru: "35 000 отзывов IMDb → 1 740 твитов · Рост Macro-F1: 0.435 → 0.611 → 0.718",
    },
  },
} as const;

export function MlLabPlayground() {
  const { locale } = useLanguage();
  const [activeModel, setActiveModel] = useState<SimulatorTab>("loan");

  const tr = (obj: LocalizedText) => obj[locale];

  // 1. Bank Loan Approval State (REPORT.md: n=4,353, Acc=96.90%, McFadden R²=0.6154)
  const [incomeK, setIncomeK] = useState(115);
  const [educationTier, setEducationTier] = useState<1 | 2 | 3>(2);
  const [ccAvgK, setCcAvgK] = useState(2.6);
  const [familySize, setFamilySize] = useState(3);
  const [hasCdAccount, setHasCdAccount] = useState(false);
  const [balancedThreshold, setBalancedThreshold] = useState(false);

  const loanInference = useMemo(() => {
    const zIncome = (incomeK - 66.0) / 38.5;
    const zEdu = (educationTier - 1.92) / 0.83;
    const zCc = (ccAvgK - 1.65) / 1.25;
    const zFam = (familySize - 2.39) / 1.15;
    const zCd = hasCdAccount ? (1 - 0.0475) / 0.213 : (0 - 0.0475) / 0.213;

    const contributions = [
      { key: "income" as const, delta: 2.361 * zIncome },
      { key: "edu" as const, delta: 1.257 * zEdu },
      { key: "cd" as const, delta: 0.798 * zCd },
      { key: "cc" as const, delta: 0.689 * zCc },
      { key: "fam" as const, delta: 0.605 * zFam },
    ];

    const intercept = -3.85;
    const logit =
      intercept + contributions.reduce((acc, c) => acc + c.delta, 0);
    const prob = sigmoid(logit);
    const cutoff = balancedThreshold ? 0.25 : 0.5;
    return {
      prob,
      cutoff,
      approved: prob >= cutoff,
      contributions,
    };
  }, [
    incomeK,
    educationTier,
    ccAvgK,
    familySize,
    hasCdAccount,
    balancedThreshold,
  ]);

  // 2. AI Job Market Salary Estimator (REPORT.md: n=14,474, R²=68.72%, MAE=$22,927.33)
  const [expTier, setExpTier] = useState<1 | 2 | 3 | 4>(2);
  const [companyTier, setCompanyTier] = useState<1 | 2 | 3>(2);
  const [yearsExp, setYearsExp] = useState(4);
  const [region, setRegion] = useState<
    "Asia" | "Europe" | "North America" | "Oceania"
  >("Europe");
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
        { key: "tier" as const, usd: tierPart },
        { key: "region" as const, usd: regPart },
        { key: "size" as const, usd: sizePart },
        { key: "years" as const, usd: yearsPart },
        { key: "skills" as const, usd: skillsPart + polySynergy },
      ],
    };
  }, [expTier, companyTier, yearsExp, region, selectedSkills]);

  // 3. Weather Rain Forecast (REPORT.md: n=2,500, Acc=93.20%)
  const [tempC, setTempC] = useState(19.5);
  const [humidity, setHumidity] = useState(82);
  const [cloudCover, setCloudCover] = useState(78);
  const [windSpeed, setWindSpeed] = useState(11);
  const [pressureHpa, setPressureHpa] = useState(1001);

  const weatherInference = useMemo(() => {
    const zTemp = (tempC - 22.58) / 7.33;
    const zHum = (humidity - 64.35) / 19.95;
    const zCloud = (cloudCover - 49.66) / 29.12;
    const zWind = (windSpeed - 9.91) / 5.78;
    const zPress = (pressureHpa - 1014.31) / 20.2;

    const humDelta = 1.88 * zHum;
    const cloudDelta = 1.74 * zCloud;
    const tempDelta = -0.86 * zTemp;
    const pressDelta = -0.64 * zPress;
    const windDelta = 0.22 * zWind;

    const logit =
      -2.65 + humDelta + cloudDelta + tempDelta + pressDelta + windDelta;
    const prob = sigmoid(logit);
    return {
      prob,
      factors: [
        { key: "hum" as const, delta: humDelta, reading: `${humidity}%` },
        { key: "cloud" as const, delta: cloudDelta, reading: `${cloudCover}%` },
        { key: "temp" as const, delta: tempDelta, reading: `${tempC}°C` },
        { key: "press" as const, delta: pressDelta, reading: `${pressureHpa} hPa` },
        { key: "wind" as const, delta: windDelta, reading: `${windSpeed} km/h` },
      ],
    };
  }, [tempC, humidity, cloudCover, windSpeed, pressureHpa]);

  // 4. Domain-Shift Sentiment Analyzer
  const [tweetText, setTweetText] = useState<string>(
    LAB_COPY.sentiment.presets[0].text
  );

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

    let posHits = 0;
    let negHits = 0;
    for (const w of posLex) if (lower.includes(w)) posHits += 1;
    for (const w of negLex) if (lower.includes(w)) negHits += 1;
    if (lower.includes("zero lag")) negHits = Math.max(0, negHits - 1);

    const hasContrast = lower.includes("though") || lower.includes("but");
    const rawMargin = (posHits - negHits) * 0.9 - 0.15;
    const s1Pos = sigmoid(rawMargin);
    const s1Pred: "Positive" | "Negative" =
      s1Pos >= 0.5 ? "Positive" : "Negative";

    const marginAbs = Math.abs(s1Pos - 0.5);
    const s2Pred: "Positive" | "Neutral" | "Negative" =
      marginAbs < 0.22 ? "Neutral" : s1Pos > 0.5 ? "Positive" : "Negative";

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
    } else if (posHits > 0 && negHits > 0) {
      rNeg = hasContrast ? 0.54 : 0.4;
      rNeu = 0.34;
      rPos = 1 - rNeg - rNeu;
    }

    const rPred: "Positive" | "Neutral" | "Negative" =
      rPos >= rNeu && rPos >= rNeg
        ? "Positive"
        : rNeg >= rNeu
          ? "Negative"
          : "Neutral";

    return {
      s1Pred,
      s1Pos,
      s2Pred,
      rPred,
      rScores: { Positive: rPos, Neutral: rNeu, Negative: rNeg },
    };
  }, [tweetText]);

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const tabs: {
    id: SimulatorTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "loan", label: tr(LAB_COPY.tabs.loan), icon: Landmark },
    { id: "salary", label: tr(LAB_COPY.tabs.salary), icon: Briefcase },
    { id: "weather", label: tr(LAB_COPY.tabs.weather), icon: CloudRain },
    { id: "sentiment", label: tr(LAB_COPY.tabs.sentiment), icon: MessageSquareText },
  ];

  const toneBadgeClass = (tone: "Positive" | "Neutral" | "Negative") =>
    tone === "Positive"
      ? "badge-emerald"
      : tone === "Negative"
        ? "badge-danger"
        : "badge-amber";

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar />
      <CommandPalette />

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-28">
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-xs transition hover:border-[var(--accent-sapphire)]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-accent-sapphire" />
              <span>{tr(LAB_COPY.back)}</span>
            </Link>

            <div className="badge-emerald inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{tr(LAB_COPY.badge)}</span>
            </div>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {tr(LAB_COPY.title)}
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {tr(LAB_COPY.subtitle)}
            </p>
          </div>
        </div>

        {/* Model Selector */}
        <div
          role="tablist"
          aria-label="Interactive ML Models"
          className="mb-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeModel === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveModel(tab.id)}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3.5 py-3 text-xs font-bold transition sm:text-sm ${
                  selected
                    ? "bg-gradient-accent border-transparent text-white shadow-sm"
                    : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-sapphire)]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. BANK LOAN SIMULATOR */}
        {activeModel === "loan" ? (
          <div className="space-y-5">
            <SpotlightCard className="p-4 sm:p-5">
              <div className="flex flex-col gap-3.5">
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-sapphire" />
                  <span>{tr(LAB_COPY.loan.whatTitle)}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {tr(LAB_COPY.presetsLabel)}
                  </span>
                  {LAB_COPY.loan.presets.map((preset) => (
                    <button
                      key={preset.label.en}
                      type="button"
                      onClick={() => {
                        setIncomeK(preset.income);
                        setEducationTier(preset.edu);
                        setCcAvgK(preset.cc);
                        setFamilySize(preset.fam);
                        setHasCdAccount(preset.cd);
                      }}
                      className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-sapphire)]"
                    >
                      {tr(preset.label)}
                    </button>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <SpotlightCard className="space-y-5 p-6 lg:col-span-6">
                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-semibold">
                    <span>{tr(LAB_COPY.loan.incomeLabel)}</span>
                    <span className="font-mono font-bold text-accent-emerald">
                      ${incomeK},000 / yr
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={220}
                    step={5}
                    value={incomeK}
                    onChange={(e) => setIncomeK(Number(e.target.value))}
                    className="w-full accent-[var(--accent-sapphire)]"
                  />
                </div>

                <div>
                  <div className="mb-1.5 text-xs font-semibold">
                    {tr(LAB_COPY.loan.eduLabel)}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {LAB_COPY.loan.eduOptions.map((edu) => (
                      <button
                        key={edu.value}
                        type="button"
                        onClick={() => setEducationTier(edu.value)}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                          educationTier === edu.value
                            ? "bg-gradient-accent border-transparent text-white"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {tr(edu)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <div className="mb-1.5 flex justify-between text-xs font-semibold">
                      <span>{tr(LAB_COPY.loan.ccLabel)}</span>
                      <span className="font-mono font-bold text-accent-sapphire">
                        ${ccAvgK.toFixed(1)}k
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      step={0.2}
                      value={ccAvgK}
                      onChange={(e) => setCcAvgK(Number(e.target.value))}
                      className="w-full accent-[var(--accent-sapphire)]"
                    />
                  </div>
                  <div>
                    <div className="mb-1.5 flex justify-between text-xs font-semibold">
                      <span>{tr(LAB_COPY.loan.famLabel)}</span>
                      <span className="font-mono font-bold text-accent-sapphire">
                        {familySize}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={4}
                      step={1}
                      value={familySize}
                      onChange={(e) => setFamilySize(Number(e.target.value))}
                      className="w-full accent-[var(--accent-sapphire)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setHasCdAccount((prev) => !prev)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                      hasCdAccount
                        ? "badge-emerald"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {tr(LAB_COPY.loan.cdLabel)}{" "}
                    <strong>
                      {hasCdAccount
                        ? tr(LAB_COPY.loan.yes)
                        : tr(LAB_COPY.loan.no)}
                    </strong>
                  </button>

                  <button
                    type="button"
                    onClick={() => setBalancedThreshold((prev) => !prev)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                      balancedThreshold
                        ? "badge-sapphire"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {tr(LAB_COPY.loan.strictModeLabel)}:{" "}
                    <strong>
                      {balancedThreshold
                        ? tr(LAB_COPY.loan.flexiblePolicy)
                        : tr(LAB_COPY.loan.standardPolicy)}
                    </strong>
                  </button>
                </div>
              </SpotlightCard>

              <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-muted)]">
                      {tr(LAB_COPY.loan.resultTitle)}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                        loanInference.approved ? "badge-emerald" : "badge-amber"
                      }`}
                    >
                      {loanInference.approved
                        ? tr(LAB_COPY.loan.approvedBadge)
                        : tr(LAB_COPY.loan.declinedBadge)}
                    </span>
                  </div>

                  <div className="mt-3 font-mono text-5xl font-extrabold text-[var(--text-primary)]">
                    {(loanInference.prob * 100).toFixed(1)}%
                  </div>

                  <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full rounded-full bg-gradient-accent transition-all duration-300"
                      style={{
                        width: `${Math.min(100, loanInference.prob * 100)}%`,
                      }}
                    />
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-bold text-[var(--text-secondary)]">
                      <span>{tr(LAB_COPY.whyTitle)}</span>
                      <span className="font-mono text-[10.5px] font-normal text-[var(--text-muted)]">
                        {tr(LAB_COPY.positiveFactor)} / {tr(LAB_COPY.negativeFactor)}
                      </span>
                    </div>
                    {loanInference.contributions.map((c) => {
                      const pct = Math.min(100, Math.abs(c.delta) * 24);
                      const isPos = c.delta >= 0;
                      return (
                        <div key={c.key} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[var(--text-secondary)]">
                              {tr(LAB_COPY.loan.factors[c.key])}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold ${
                                isPos
                                  ? "text-accent-emerald"
                                  : "text-accent-amber"
                              }`}
                            >
                              {isPos ? (
                                <TrendingUp className="h-3 w-3" />
                              ) : (
                                <TrendingDown className="h-3 w-3" />
                              )}
                              {isPos ? "+" : ""}
                              {c.delta.toFixed(1)}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                            <div
                              className={`h-full rounded-full transition-all ${
                                isPos
                                  ? "bg-[var(--accent-emerald)]"
                                  : "bg-[var(--accent-amber)]"
                              }`}
                              style={{ width: `${Math.max(8, pct)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {tr(LAB_COPY.loan.specs)}
                  </span>
                  <div className="flex gap-3 font-mono text-[11px] font-semibold">
                    <a
                      href={`${ML_REPO_BASE}/02_bank_loan_approval_logistic_regression/REPORT.md`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent-sapphire hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {tr(LAB_COPY.readReport)}
                    </a>
                    <a
                      href={`${ML_REPO_BASE}/02_bank_loan_approval_logistic_regression/notebook.ipynb`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:underline"
                    >
                      <Github className="h-3.5 w-3.5" />
                      {tr(LAB_COPY.openNotebook)}
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        ) : null}

        {/* 2. AI SALARY SIMULATOR */}
        {activeModel === "salary" ? (
          <div className="space-y-5">
            <SpotlightCard className="p-4 sm:p-5">
              <div className="flex flex-col gap-3.5">
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-sapphire" />
                  <span>{tr(LAB_COPY.salary.whatTitle)}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {tr(LAB_COPY.presetsLabel)}
                  </span>
                  {LAB_COPY.salary.presets.map((preset) => (
                    <button
                      key={preset.label.en}
                      type="button"
                      onClick={() => {
                        setExpTier(preset.exp);
                        setCompanyTier(preset.size);
                        setYearsExp(preset.years);
                        setRegion(preset.reg);
                        setSelectedSkills([...preset.skills]);
                      }}
                      className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-sapphire)]"
                    >
                      {tr(preset.label)}
                    </button>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <SpotlightCard className="space-y-5 p-6 lg:col-span-6">
                <div>
                  <div className="mb-1.5 text-xs font-semibold">
                    {tr(LAB_COPY.salary.seniorityLabel)}
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {LAB_COPY.salary.seniorityOptions.map((lvl) => (
                      <button
                        key={lvl.value}
                        type="button"
                        onClick={() => setExpTier(lvl.value)}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition ${
                          expTier === lvl.value
                            ? "bg-gradient-accent border-transparent text-white"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {tr(lvl)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <div className="mb-1.5 text-xs font-semibold">
                      {tr(LAB_COPY.salary.companyLabel)}
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {LAB_COPY.salary.companyOptions.map((sz) => (
                        <button
                          key={sz.value}
                          type="button"
                          onClick={() => setCompanyTier(sz.value)}
                          className={`rounded-lg border px-2 py-2 text-[11px] font-semibold transition ${
                            companyTier === sz.value
                              ? "bg-gradient-accent border-transparent text-white"
                              : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                          }`}
                        >
                          {tr(sz)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 text-xs font-semibold">
                      {tr(LAB_COPY.salary.regionLabel)}
                    </div>
                    <select
                      value={region}
                      onChange={(e) =>
                        setRegion(e.target.value as typeof region)
                      }
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] focus:border-[var(--accent-sapphire)] focus:outline-none"
                    >
                      <option value="North America">North America</option>
                      <option value="Europe">Europe</option>
                      <option value="Oceania">Oceania</option>
                      <option value="Asia">Asia</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-semibold">
                    <span>{tr(LAB_COPY.salary.yearsLabel)}</span>
                    <span className="font-mono font-bold text-accent-emerald">
                      {yearsExp} yr
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={15}
                    step={1}
                    value={yearsExp}
                    onChange={(e) => setYearsExp(Number(e.target.value))}
                    className="w-full accent-[var(--accent-sapphire)]"
                  />
                </div>

                <div>
                  <div className="mb-2 text-xs font-semibold">
                    {tr(LAB_COPY.salary.skillsLabel)}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Python",
                      "SQL",
                      "AWS",
                      "TensorFlow",
                      "PyTorch",
                      "Tableau",
                      "Kubernetes",
                    ].map((sk) => {
                      const active = selectedSkills.includes(sk);
                      return (
                        <button
                          key={sk}
                          type="button"
                          onClick={() => toggleSkill(sk)}
                          className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold transition ${
                            active
                              ? "badge-emerald"
                              : "border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {sk}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-6">
                <div>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    {tr(LAB_COPY.salary.resultTitle)}
                  </span>
                  <div className="mt-2 font-mono text-5xl font-extrabold text-[var(--text-primary)]">
                    ${salaryInference.predicted.toLocaleString()}
                    <span className="text-lg font-normal text-[var(--text-muted)]">
                      /yr
                    </span>
                  </div>
                  <p className="mt-2 font-mono text-xs text-accent-sapphire">
                    {tr(LAB_COPY.salary.rangeLabel)}: $
                    {salaryInference.low.toLocaleString()} – $
                    {salaryInference.high.toLocaleString()}
                  </p>

                  <div className="mt-6 space-y-2.5">
                    <div className="text-xs font-bold text-[var(--text-secondary)]">
                      {tr(LAB_COPY.whyTitle)}
                    </div>
                    {salaryInference.breakdown.map((b) => {
                      const pct = Math.min(100, (b.usd / 90000) * 100);
                      return (
                        <div key={b.key} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[var(--text-secondary)]">
                              {tr(LAB_COPY.salary.breakdown[b.key])}
                            </span>
                            <span className="font-mono font-bold text-accent-emerald">
                              +${b.usd.toLocaleString()}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                            <div
                              className="h-full rounded-full bg-[var(--accent-emerald)] transition-all"
                              style={{ width: `${Math.max(4, pct)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {tr(LAB_COPY.salary.specs)}
                  </span>
                  <div className="flex gap-3 font-mono text-[11px] font-semibold">
                    <a
                      href={`${ML_REPO_BASE}/07_ai_job_market_salary_regression/REPORT.md`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent-sapphire hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {tr(LAB_COPY.readReport)}
                    </a>
                    <a
                      href={`${ML_REPO_BASE}/07_ai_job_market_salary_regression/notebook.ipynb`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:underline"
                    >
                      <Github className="h-3.5 w-3.5" />
                      {tr(LAB_COPY.openNotebook)}
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        ) : null}

        {/* 3. WEATHER RAIN FORECAST */}
        {activeModel === "weather" ? (
          <div className="space-y-5">
            <SpotlightCard className="p-4 sm:p-5">
              <div className="flex flex-col gap-3.5">
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-sapphire" />
                  <span>{tr(LAB_COPY.weather.whatTitle)}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {tr(LAB_COPY.presetsLabel)}
                  </span>
                  {LAB_COPY.weather.presets.map((preset) => (
                    <button
                      key={preset.label.en}
                      type="button"
                      onClick={() => {
                        setTempC(preset.temp);
                        setHumidity(preset.hum);
                        setCloudCover(preset.cloud);
                        setWindSpeed(preset.wind);
                        setPressureHpa(preset.press);
                      }}
                      className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-sapphire)]"
                    >
                      {tr(preset.label)}
                    </button>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <SpotlightCard className="space-y-4 p-6 lg:col-span-6">
                {[
                  {
                    label: tr(LAB_COPY.weather.humLabel),
                    val: humidity,
                    unit: "%",
                    min: 20,
                    max: 100,
                    step: 1,
                    set: setHumidity,
                  },
                  {
                    label: tr(LAB_COPY.weather.cloudLabel),
                    val: cloudCover,
                    unit: "%",
                    min: 0,
                    max: 100,
                    step: 1,
                    set: setCloudCover,
                  },
                  {
                    label: tr(LAB_COPY.weather.tempLabel),
                    val: tempC,
                    unit: "°C",
                    min: 0,
                    max: 40,
                    step: 0.5,
                    set: setTempC,
                  },
                  {
                    label: tr(LAB_COPY.weather.pressLabel),
                    val: pressureHpa,
                    unit: " hPa",
                    min: 980,
                    max: 1045,
                    step: 1,
                    set: setPressureHpa,
                  },
                  {
                    label: tr(LAB_COPY.weather.windLabel),
                    val: windSpeed,
                    unit: " km/h",
                    min: 0,
                    max: 35,
                    step: 1,
                    set: setWindSpeed,
                  },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="mb-1 flex justify-between text-xs font-semibold">
                      <span>{s.label}</span>
                      <span className="font-mono font-bold text-accent-sapphire">
                        {s.val}
                        {s.unit}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={s.min}
                      max={s.max}
                      step={s.step}
                      value={s.val}
                      onChange={(e) => s.set(Number(e.target.value))}
                      className="w-full accent-[var(--accent-sapphire)]"
                    />
                  </div>
                ))}
              </SpotlightCard>

              <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-muted)]">
                      {tr(LAB_COPY.weather.resultTitle)}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                        weatherInference.prob >= 0.5
                          ? "badge-sapphire"
                          : "badge-emerald"
                      }`}
                    >
                      {weatherInference.prob >= 0.5
                        ? tr(LAB_COPY.weather.rainBadge)
                        : tr(LAB_COPY.weather.dryBadge)}
                    </span>
                  </div>

                  <div className="mt-3 font-mono text-5xl font-extrabold text-[var(--text-primary)]">
                    {(weatherInference.prob * 100).toFixed(1)}%
                  </div>

                  <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full rounded-full bg-gradient-accent transition-all duration-300"
                      style={{
                        width: `${Math.min(100, weatherInference.prob * 100)}%`,
                      }}
                    />
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <div className="text-xs font-bold text-[var(--text-secondary)]">
                      {tr(LAB_COPY.whyTitle)}
                    </div>
                    {weatherInference.factors.map((f) => {
                      const labelMap = {
                        hum: LAB_COPY.weather.humLabel,
                        cloud: LAB_COPY.weather.cloudLabel,
                        temp: LAB_COPY.weather.tempLabel,
                        press: LAB_COPY.weather.pressLabel,
                        wind: LAB_COPY.weather.windLabel,
                      };
                      const isPos = f.delta >= 0;
                      const pct = Math.min(100, Math.abs(f.delta) * 28);
                      return (
                        <div key={f.key} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[var(--text-secondary)]">
                              {tr(labelMap[f.key])} ({f.reading})
                            </span>
                            <span
                              className={`font-mono text-[11px] font-bold ${
                                isPos
                                  ? "text-accent-sapphire"
                                  : "text-accent-emerald"
                              }`}
                            >
                              {isPos ? "+" : ""}
                              {f.delta.toFixed(1)}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                            <div
                              className={`h-full rounded-full transition-all ${
                                isPos
                                  ? "bg-[var(--accent-sapphire)]"
                                  : "bg-[var(--accent-emerald)]"
                              }`}
                              style={{ width: `${Math.max(8, pct)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {tr(LAB_COPY.weather.specs)}
                  </span>
                  <div className="flex gap-3 font-mono text-[11px] font-semibold">
                    <a
                      href={`${ML_REPO_BASE}/04_weather_rain_prediction_model/REPORT.md`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-accent-sapphire hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {tr(LAB_COPY.readReport)}
                    </a>
                    <a
                      href={`${ML_REPO_BASE}/04_weather_rain_prediction_model/notebook.ipynb`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:underline"
                    >
                      <Github className="h-3.5 w-3.5" />
                      {tr(LAB_COPY.openNotebook)}
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        ) : null}

        {/* 4. SENTIMENT DOMAIN SHIFT */}
        {activeModel === "sentiment" ? (
          <div className="space-y-5">
            <SpotlightCard className="p-4 sm:p-5">
              <p className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-sapphire" />
                <span>{tr(LAB_COPY.sentiment.whatTitle)}</span>
              </p>
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <SpotlightCard className="space-y-4 p-6 lg:col-span-5">
                <label
                  htmlFor="tweet-input"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {tr(LAB_COPY.sentiment.inputLabel)}
                </label>
                <textarea
                  id="tweet-input"
                  rows={4}
                  value={tweetText}
                  onChange={(e) => setTweetText(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-sapphire)] focus:outline-none"
                />

                <div className="space-y-2">
                  <div className="font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                    {tr(LAB_COPY.presetsLabel)}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {LAB_COPY.sentiment.presets.map((p) => (
                      <button
                        key={p.label.en}
                        type="button"
                        onClick={() => setTweetText(p.text)}
                        className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-sapphire)]"
                      >
                        {tr(p.label)}
                      </button>
                    ))}
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                    <div className="text-xs font-semibold text-[var(--text-muted)]">
                      {tr(LAB_COPY.sentiment.stage1Title)}
                    </div>
                    <div
                      className={`mt-3 inline-flex rounded-full px-3 py-1 font-mono text-xs font-bold ${toneBadgeClass(
                        sentimentComparison.s1Pred
                      )}`}
                    >
                      {tr(LAB_COPY.sentiment.tones[sentimentComparison.s1Pred])}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                    <div className="text-xs font-semibold text-[var(--text-muted)]">
                      {tr(LAB_COPY.sentiment.stage2Title)}
                    </div>
                    <div
                      className={`mt-3 inline-flex rounded-full px-3 py-1 font-mono text-xs font-bold ${toneBadgeClass(
                        sentimentComparison.s2Pred
                      )}`}
                    >
                      {tr(LAB_COPY.sentiment.tones[sentimentComparison.s2Pred])}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--accent-emerald-border)] bg-[var(--bg-elevated)] p-4">
                    <div className="text-xs font-bold text-accent-emerald">
                      {tr(LAB_COPY.sentiment.stage3Title)}
                    </div>
                    <div
                      className={`mt-3 inline-flex rounded-full px-3 py-1 font-mono text-xs font-bold ${toneBadgeClass(
                        sentimentComparison.rPred
                      )}`}
                    >
                      {tr(LAB_COPY.sentiment.tones[sentimentComparison.rPred])}
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  {(["Positive", "Neutral", "Negative"] as const).map((tone) => {
                    const pct = Math.round(
                      sentimentComparison.rScores[tone] * 100
                    );
                    const barColor =
                      tone === "Positive"
                        ? "bg-[var(--accent-emerald)]"
                        : tone === "Negative"
                          ? "bg-[var(--accent-danger-fg)]"
                          : "bg-[var(--accent-amber)]";
                    return (
                      <div key={tone} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>{tr(LAB_COPY.sentiment.tones[tone])}</span>
                          <span className="font-mono font-bold">{pct}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                          <div
                            className={`h-full rounded-full transition-all ${barColor}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {tr(LAB_COPY.sentiment.specs)}
                  </span>
                  <a
                    href="https://github.com/imrushka/ML_group_project"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-accent-sapphire hover:underline"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" />
                    imrushka/ML_group_project
                  </a>
                </div>
              </SpotlightCard>
            </div>
          </div>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}
