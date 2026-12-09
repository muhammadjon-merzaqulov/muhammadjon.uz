import type {
  CertificationItem,
  SkillGroup,
  SpokenLanguage,
  TimelineEntry,
} from "@/types/portfolio";

export { UI_COPY, type UiDictionary } from "./ui-copy";
export {
  ARCHIVE_REPOS,
  FEATURED_PROJECTS,
  ML_LAB_MODULES,
} from "./projects";

export const PROFILE = {
  fullName: "Muhammadjon Merzaqulov",
  initials: "MM",
  title: {
    en: "Middle Software Engineer · Data Analyst & AI/ML Specialist",
    uz: "Middle Software Engineer · Data Analyst va AI/ML Mutaxassisi",
    ru: "Middle Software Engineer · Data Analyst и AI/ML-специалист",
  },
  location: {
    en: "Tashkent, Uzbekistan (UTC+5)",
    uz: "Toshkent, O'zbekiston (UTC+5)",
    ru: "Ташкент, Узбекистан (UTC+5)",
  },
  timezone: "Asia/Tashkent",
  siteUrl: "https://muhammadjon.uz",
  primaryEmail: "mail@muhammadjon.uz",
  secondaryEmail: "merzaqulov1@gmail.com",
  phone: "+998 77 047 77 18",
  phoneHref: "tel:+998770477718",
  telegramHandle: "@merzaqulov1",
  telegramUrl: "https://t.me/merzaqulov1",
  githubUsername: "muhammadjon-merzaqulov",
  githubUrl: "https://github.com/muhammadjon-merzaqulov",
  linkedinUrl: "https://www.linkedin.com/in/muhammadjon-merzaqulov/",
  powerBiUrl: "https://powerbi.muhammadjon.uz/",
  demoLabUrl: "https://demo.muhammadjon.uz/",
} as const;

export const SPOKEN_LANGUAGES: SpokenLanguage[] = [
  {
    code: "UZ",
    name: { en: "Uzbek", uz: "O'zbek tili", ru: "Узбекский" },
    level: { en: "Native", uz: "Ona tili (Native)", ru: "Родной (Native)" },
  },
  {
    code: "EN",
    name: { en: "English", uz: "Ingliz tili", ru: "Английский" },
    level: {
      en: "B2 (Upper-Intermediate)",
      uz: "B2 (Upper-Intermediate)",
      ru: "B2 (Выше среднего)",
    },
  },
  {
    code: "RU",
    name: { en: "Russian", uz: "Rus tili", ru: "Русский" },
    level: { en: "Basic", uz: "Boshlang'ich (Basic)", ru: "Базовый (Basic)" },
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: "muctr-swe",
    kind: "work",
    current: true,
    role: {
      en: "Middle Software Engineer",
      uz: "Middle Software Engineer",
      ru: "Middle Software Engineer",
    },
    organization: {
      en: "Mendeleyev University of Chemical Technology of Russia (Tashkent Branch)",
      uz: "D.I. Mendeleyev nomidagi Rossiya kimyo-texnologiya universiteti (Toshkent filiali)",
      ru: "РХТУ им. Д.И. Менделеева (Ташкентский филиал)",
    },
    location: {
      en: "Tashkent, Uzbekistan",
      uz: "Toshkent, O'zbekiston",
      ru: "Ташкент, Узбекистан",
    },
    period: {
      en: "15/10/2025 – Present",
      uz: "15/10/2025 – Hozirgacha",
      ru: "15/10/2025 – Настоящее время",
    },
    bullets: {
      en: [
        "Launched and maintained the 4-language official university web portal and custom administrative panel using Django, PostgreSQL, and Docker.",
        "Automated Python ETL and data-validation workflows synchronizing HEMIS, departmental Excel registries, and biometric FaceID terminals across student and staff databases.",
        "Engineered an automated Excel-to-web academic timetable ingestion and publishing pipeline.",
        "Deployed self-hosted corporate email (mail.muctr.uz) and consolidated official domains (muctr-tashkent.uz) with end-to-end SSL and DNS configuration.",
        "Hardened platform security via 2FA, brute-force protection, strict file-upload validation, real-time error monitoring, and automated PostgreSQL backups.",
      ],
      uz: [
        "Django, PostgreSQL va Docker asosida universitetning 4 tilli rasmiy web-portali va maxsus admin panelini ishga tushirdim hamda texnik qo'llab-quvvatlamoqdaman.",
        "Talabalar va xodimlar ma'lumotlari bo'yicha HEMIS, Excel reestrlari va FaceID turniketlari o'rtasida avtomatlashtirilgan Python ETL hamda validatsiya tizimini yaratdim.",
        "Excel formatidagi dars jadvallarini saytga avtomatik yuklovchi konveyerni ishlab chiqdim.",
        "To'liq SSL/DNS sozlamalari bilan korporativ pochta serveri (mail.muctr.uz) va yagona domen infratuzilmasini (muctr-tashkent.uz) yo'lga qo'ydim.",
        "2FA, brute-force hujumlardan himoya, fayl yuklash tekshiruvi, real-time xatolar monitoringi va PostgreSQL avto-backup orqali xavfsizlikni mustahkamladim.",
      ],
      ru: [
        "Запустил и поддерживаю официальный 4-язычный веб-портал и кастомную админ-панель филиала (Django, PostgreSQL, Docker).",
        "Автоматизировал Python ETL и валидацию данных между системой HEMIS, Excel-реестрами и терминалами FaceID по базам студентов и сотрудников.",
        "Разработал автоматизированный пайплайн публикации расписания занятий из Excel на веб-портал.",
        "Развернул корпоративный почтовый сервер (mail.muctr.uz) и объединил домены (muctr-tashkent.uz) с полной настройкой SSL и DNS.",
        "Усилил информационную безопасность: 2FA, защита от brute-force, валидация загружаемых файлов, мониторинг ошибок в реальном времени и авто-бэкапы PostgreSQL.",
      ],
    },
    tags: ["Django", "PostgreSQL", "Docker", "Python ETL", "Nginx / SSL / DNS", "2FA"],
  },
  {
    id: "pdp-bsc",
    kind: "education",
    current: true,
    role: {
      en: "B.Sc. in Technology (Data Analytics)",
      uz: "B.Sc. in Technology (Data Analytics bakalavriati)",
      ru: "Бакалавриат B.Sc. in Technology (Data Analytics)",
    },
    organization: {
      en: "PDP University",
      uz: "PDP University",
      ru: "PDP University",
    },
    location: {
      en: "Tashkent, Uzbekistan",
      uz: "Toshkent, O'zbekiston",
      ru: "Ташкент, Узбекистан",
    },
    period: {
      en: "09/2023 – Expected 06/2027",
      uz: "09/2023 – Kutilmoqda 06/2027",
      ru: "09/2023 – Ожидается 06/2027",
    },
    bullets: {
      en: [
        "Core degree specialization in Data Analytics, Data Warehousing (PostgreSQL Star Schema & SCD), Econometric & Statistical Modeling, Software Engineering, and Business Intelligence.",
      ],
      uz: [
        "Ma'lumotlar tahlili, Data Warehousing (PostgreSQL Star Schema, SCD), Statistik modellashtirish, Dasturiy injiniring va Business Intelligence yo'nalishida bakalavriat ta'limi.",
      ],
      ru: [
        "Профильный бакалавриат по аналитике данных, проектированию хранилищ (PostgreSQL Star Schema, SCD), статистическому моделированию и разработке ПО.",
      ],
    },
    tags: ["Data Analytics", "Data Engineering", "SQL & PostgreSQL", "Statistics"],
  },
  {
    id: "nazarbayev-exchange",
    kind: "education",
    role: {
      en: "B.Sc. in Technology (Computer Science — Exchange Program)",
      uz: "B.Sc. in Technology (Computer Science — Almashinuv dasturi)",
      ru: "B.Sc. Computer Science (Программа академического обмена)",
    },
    organization: {
      en: "Nazarbayev University",
      uz: "Nazarbayev University",
      ru: "Nazarbayev University",
    },
    location: {
      en: "Astana, Kazakhstan",
      uz: "Ostona, Qozog'iston",
      ru: "Астана, Казахстан",
    },
    period: {
      en: "12/2025 – 05/2026",
      uz: "12/2025 – 05/2026",
      ru: "12/2025 – 05/2026",
    },
    bullets: {
      en: [
        "Completed intensive upper-division coursework in Machine Learning Theory & Practice (RLDA, Logistic Regression, Multi-Layer Perceptrons, Nested Cross-Validation).",
        "Architected containerized cloud deployments in Cloud Computing (CSCI 496 / Docker & Azure VM workloads), alongside Algorithms and Generative AI.",
      ],
      uz: [
        "Machine Learning nazariyasi va amaliyoti (RLDA, Logistic Regression, MLP, Nested Cross-Validation) bo'yicha chuqurlashtirilgan kurslarni o'tadim.",
        "Cloud Computing (CSCI 496), Algoritmlar va Generative AI fanlaridan bulutli konteyner hamda AI tizimlarini loyihaladim.",
      ],
      ru: [
        "Углублённое изучение теории и практики машинного обучения (RLDA, логистическая регрессия, MLP, вложенная кросс-валидация Nested CV).",
        "Курсы по облачным вычислениям (CSCI 496), алгоритмам и генеративному ИИ с практикой контейнеризации и деплоя в облако.",
      ],
    },
    tags: ["ML Theory (RLDA, MLP)", "Nested CV", "Cloud Computing", "Algorithms", "GenAI"],
  },
  {
    id: "saivo-analyst",
    kind: "work",
    role: {
      en: "Data Analyst",
      uz: "Data Analyst (Ma'lumotlar tahlilchisi)",
      ru: "Data Analyst (Аналитик данных)",
    },
    organization: {
      en: "SAIVO",
      uz: "SAIVO",
      ru: "SAIVO",
    },
    location: {
      en: "Tashkent, Uzbekistan",
      uz: "Toshkent, O'zbekiston",
      ru: "Ташкент, Узбекистан",
    },
    period: {
      en: "01/05/2025 – 10/10/2025",
      uz: "01/05/2025 – 10/10/2025",
      ru: "01/05/2025 – 10/10/2025",
    },
    bullets: {
      en: [
        "Built a custom operational admin dashboard using Python Dash for real-time KPI monitoring.",
        "Automated recurring Excel data preparation, schema cleaning, and validation workflows in Python.",
        "Created interactive executive Power BI dashboards powered by structured Power Query models and custom DAX measures.",
      ],
      uz: [
        "Operatsion ko'rsatkichlarni kuzatish uchun Python Dash yordamida maxsus admin dashboard yaratdim.",
        "Takrorlanuvchi Excel ma'lumotlarini tayyorlash, tozalash va validatsiya qilish jarayonlarini avtomatlashtirdim.",
        "Power Query va DAX asosida rahbariyat uchun interaktiv Power BI dashboardlar ishlab chiqdim.",
      ],
      ru: [
        "Разработал кастомный операционный админ-дашборд на базе Python Dash.",
        "Автоматизировал регулярные процессы подготовки, очистки и валидации Excel-данных.",
        "Создал интерактивные аналитические дашборды в Power BI с использованием Power Query и мер DAX.",
      ],
    },
    tags: ["Python Dash", "Power BI", "DAX", "Power Query", "Excel Automation"],
  },
  {
    id: "qwasar-ds",
    kind: "education",
    role: {
      en: "Data Science | Data Analyst",
      uz: "Data Science | Data Analyst",
      ru: "Data Science | Аналитик данных",
    },
    organization: {
      en: "Qwasar Silicon Valley",
      uz: "Qwasar Silicon Valley",
      ru: "Qwasar Silicon Valley",
    },
    location: {
      en: "Silicon Valley, CA (Remote)",
      uz: "Silicon Valley, CA (Onlayn)",
      ru: "Кремниевая долина, США (Удалённо)",
    },
    period: {
      en: "01/2022 – 04/2022",
      uz: "01/2022 – 04/2022",
      ru: "01/2022 – 04/2022",
    },
    bullets: {
      en: [
        "Completed project-based Data Science & Data Analysis curriculum covering Python, Pandas, NumPy, Matplotlib exploratory visualization, SQL querying, and statistical modeling.",
      ],
      uz: [
        "Python, Pandas, NumPy, Matplotlib vizual tahlili, SQL so'rovlari va statistik modellashtirish bo'yicha loyihaga asoslangan Data Science va Data Analytics dasturini tamomladim.",
      ],
      ru: [
        "Завершил практическую программу по Data Science и аналитике данных: Python, Pandas, NumPy, визуализация в Matplotlib, SQL и статистическое моделирование.",
      ],
    },
    tags: [
      "Data Science",
      "Matplotlib",
      "Python",
      "Pandas",
      "NumPy",
      "SQL",
      "EDA",
      "Data Visualization",
      "Machine Learning",
      "Statistics",
      "Git",
    ],
  },
  {
    id: "mohirdev-ds",
    kind: "education",
    role: {
      en: "Data Science and AI Specialization",
      uz: "Data Science va Sun'iy Intellekt kursi",
      ru: "Программа Data Science и Искусственный интеллект",
    },
    organization: {
      en: "Mohirdev",
      uz: "Mohirdev",
      ru: "Mohirdev",
    },
    location: {
      en: "Tashkent, Uzbekistan",
      uz: "Toshkent, O'zbekiston",
      ru: "Ташкент, Узбекистан",
    },
    period: {
      en: "10/2024 – 2025",
      uz: "10/2024 – 2025",
      ru: "10/2024 – 2025",
    },
    bullets: {
      en: [
        "Practiced end-to-end Python data wrangling (NumPy, Pandas), exploratory visualization, Kaggle feature engineering, and supervised/unsupervised ML pipelines.",
      ],
      uz: [
        "NumPy, Pandas, vizual tahlil, Kaggle datasetlari bilan ishlash hamda amaliy Machine Learning konveyerlarini o'zlashtirdim.",
      ],
      ru: [
        "Практическая подготовка по анализу данных на Python (NumPy, Pandas), визуализации, работе с данными Kaggle и построению ML-пайплайнов.",
      ],
    },
    tags: ["Python", "Pandas / NumPy", "Scikit-learn", "Kaggle"],
  },
  {
    id: "profi-analyst",
    kind: "work",
    role: {
      en: "Data Analyst (Call Center Analyst)",
      uz: "Data Analyst (Call-markaz tahlilchisi)",
      ru: "Data Analyst (Аналитик колл-центра)",
    },
    organization: {
      en: "Profi University",
      uz: "Profi University",
      ru: "Profi University",
    },
    location: {
      en: "Tashkent, Uzbekistan",
      uz: "Toshkent, O'zbekiston",
      ru: "Ташкент, Узбекистан",
    },
    period: {
      en: "01/06/2024 – 30/10/2024",
      uz: "01/06/2024 – 30/10/2024",
      ru: "01/06/2024 – 30/10/2024",
    },
    bullets: {
      en: [
        "Analyzed admission call-center inquiry volumes, operator response KPIs, and applicant funnel conversion statistics.",
        "Built structured recurring Excel reporting packs driving staffing and outreach decisions for management.",
      ],
      uz: [
        "Qabul call-markaziga tushgan murojaatlar oqimi, operatorlarning KPI ko'rsatkichlari va abituriyentlar konversiya statistikasini tahlil qildim.",
        "Rahbariyat qarorlari uchun tizimli va muntazam yangilanuvchi Excel analitik hisobotlarini tuzdim.",
      ],
      ru: [
        "Анализировал динамику обращений колл-центра, выполнение KPI операторов и воронку конверсии абитуриентов.",
        "Формировал структурированную регулярную управленческую отчётность в Excel.",
      ],
    },
    tags: ["KPI Analytics", "Conversion Funnels", "Advanced Excel", "Reporting"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "hackerrank-sql-advanced",
    title: "HackerRank SQL (Advanced)",
    issuer: "HackerRank",
    date: {
      en: "Verified Credential",
      uz: "Tasdiqlangan Sertifikat",
      ru: "Подтверждённый сертификат",
    },
    credentialId: "85A81517A6DA",
    verifyUrl: "https://www.hackerrank.com/certificates/85a81517a6da",
    skills: ["Window Functions", "Recursive CTEs", "Query Optimization", "Complex Aggregations"],
  },
  {
    id: "hackerrank-sql-intermediate",
    title: "HackerRank SQL (Intermediate)",
    issuer: "HackerRank",
    date: {
      en: "Verified Credential",
      uz: "Tasdiqlangan Sertifikat",
      ru: "Подтверждённый сертификат",
    },
    credentialId: "C31ADB5E8C79",
    verifyUrl: "https://www.hackerrank.com/certificates/c31adb5e8c79",
    skills: ["Multi-Table Joins", "Subqueries", "Grouping & Filtering", "Relational Schema"],
  },
  {
    id: "pearson-btec-l3",
    title: "Pearson BTEC International Level 3 Foundation Diploma",
    issuer: "Pearson Education (UK)",
    date: {
      en: "Issued Nov 2024",
      uz: "Noyabr 2024",
      ru: "Ноябрь 2024",
    },
    credentialId: "SF65064",
    skills: ["Information Technology", "Data Systems", "Software Foundations", "Academic Distinction"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml-data",
    label: {
      en: "AI, ML & Data",
      uz: "AI, ML va Data",
      ru: "AI, ML и Данные",
    },
    description: {
      en: "Statistical learning, gradient boosting, transformer domain adaptation, computer vision, and executive BI.",
      uz: "Statistik modellashtirish, gradient boosting, NLP, kompyuter ko'rishi va boshqaruv analitikasi.",
      ru: "Статистическое обучение, градиентный бустинг, NLP-трансформеры, компьютерное зрение и BI.",
    },
    items: [
      {
        name: "Python (NumPy, Pandas, SciPy)",
        level: "Expert",
        detail: {
          en: "Multi-source ETL cleaning, regex parsing, vectorized pipelines up to 1M+ rows.",
          uz: "1M+ qatorli ma'lumotlarni tozalash, regex parsing va vektorlashtirilgan ETL konveyerlar.",
          ru: "Многоисточниковый ETL, регулярные выражения и векторизованная обработка 1M+ строк.",
        },
      },
      {
        name: "Scikit-learn · LightGBM · Statsmodels",
        level: "Advanced",
        detail: {
          en: "Logistic/OLS/Polynomial inference, RLDA, MLP, Nested CV, GridSearchCV, LightGBM.",
          uz: "Logit/OLS ekonometrika, RLDA, MLP, Nested CV, GridSearchCV va LightGBM modellari.",
          ru: "Эконометрика OLS/Logit, RLDA, MLP, Nested CV, подбор гиперпараметров и LightGBM.",
        },
      },
      {
        name: "PyTorch · RoBERTa · DeepFace (ArcFace)",
        level: "Applied",
        detail: {
          en: "Few-shot NLP domain shift adaptation and 512-D facial embedding verification.",
          uz: "K-shot RoBERTa domen moslashtirish va 512-D ArcFace biometrik yuz tekshiruvi.",
          ru: "Доменная адаптация RoBERTa (NLP) и биометрическая верификация лиц DeepFace 512-D.",
        },
      },
      {
        name: "SQL & Data Warehousing",
        level: "Advanced (Certified)",
        detail: {
          en: "PostgreSQL 16 Star Schema, SCD Types 1–2, window functions, CTEs & EXPLAIN ANALYZE.",
          uz: "PostgreSQL 16 Star Schema, SCD 1–2, window funksiyalar va EXPLAIN ANALYZE optimizatsiyasi.",
          ru: "PostgreSQL 16 Star Schema, SCD 1–2, оконные функции, CTE и оптимизация EXPLAIN ANALYZE.",
        },
      },
      {
        name: "Power BI · DAX · Power Query · Dash",
        level: "Advanced",
        detail: {
          en: "Interactive executive BI models (powerbi.muhammadjon.uz) and Python Dash admin apps.",
          uz: "Interaktiv Power BI hisobotlari (powerbi.muhammadjon.uz) va Python Dash admin panellar.",
          ru: "Управленческие отчёты Power BI (DAX, M) и операционные панели на Python Dash.",
        },
      },
    ],
  },
  {
    id: "backend-web",
    label: {
      en: "Backend & Web",
      uz: "Backend va Web",
      ru: "Backend и Веб",
    },
    description: {
      en: "Resilient multilingual web platforms, asynchronous workers, and modern full-stack TypeScript.",
      uz: "Ko'p tilli yuqori ishonchli web-platformalar, asinxron oqimlar va zamonaviy TypeScript.",
      ru: "Надёжные мультиязычные веб-порталы, асинхронные очереди задач и современный TypeScript.",
    },
    items: [
      {
        name: "Django 5 & Python Backend",
        level: "Production",
        detail: {
          en: "4-language institutional portals, custom RBAC admin suites, ORM optimization & security.",
          uz: "4 tilli korporativ portallar, RBAC admin panellar, ORM optimizatsiya va xavfsizlik.",
          ru: "4-язычные порталы, кастомные ролевые админ-панели, оптимизация ORM и защита.",
        },
      },
      {
        name: "PostgreSQL 15/16 & SQLite",
        level: "Production",
        detail: {
          en: "Transactional schema design, PL/pgSQL procedures, automated backups & indexing.",
          uz: "Relyatsion sxemalar, PL/pgSQL protseduralar, indekslar va avtomatik zaxira nusxalari.",
          ru: "Проектирование реляционных БД, процедуры PL/pgSQL, индексация и авто-бэкапы.",
        },
      },
      {
        name: "Celery & Redis",
        level: "Production",
        detail: {
          en: "Non-blocking background task queues for CV inference and scheduled ETL jobs.",
          uz: "Og'ir AI hisob-kitoblar va davriy ETL vazifalar uchun asinxron fon oqimlari.",
          ru: "Асинхронные очереди фоновых задач для ML-инференса и регулярных ETL-процессов.",
        },
      },
      {
        name: "Next.js · React 19 · TypeScript · Tailwind",
        level: "Modern Web",
        detail: {
          en: "App Router SSR/ISR, accessible native HTML5 dialogs, responsive Bento interfaces.",
          uz: "App Router SSR/ISR, zamonaviy Web API'lar va yuqori tezlikdagi interfeyslar.",
          ru: "App Router SSR/ISR, доступные нативные интерфейсы и строгая типизация TypeScript.",
        },
      },
    ],
  },
  {
    id: "devops-cloud",
    label: {
      en: "DevOps & Cloud",
      uz: "DevOps va Cloud",
      ru: "DevOps и Облако",
    },
    description: {
      en: "Container orchestration, Linux VM hardening, SSL/DNS consolidation, and self-hosted mail.",
      uz: "Konteynerlashtirish, Linux server xavfsizligi, SSL/DNS va korporativ pochta infratuzilmasi.",
      ru: "Контейнеризация, защита Linux-серверов, консолидация DNS/SSL и почтовая инфраструктура.",
    },
    items: [
      {
        name: "Docker & Docker Compose",
        level: "Production",
        detail: {
          en: "Multi-service stacks (Django, Celery, Redis, Postgres, Nginx) with persistent volumes.",
          uz: "Ko'p konteynerli tizimlar va ma'lumot yo'qotmaydigan persistent volume arxitekturasi.",
          ru: "Мультиконтейнерные сборки с изоляцией сетей и персистентными томами данных.",
        },
      },
      {
        name: "Nginx · TLS/SSL · DNS Architecture",
        level: "Production",
        detail: {
          en: "Reverse proxy hardening, multi-domain consolidation (muctr-tashkent.uz) & rate limiting.",
          uz: "Reverse proxy himoyasi, domenlarni birlashtirish va SSL sertifikatlar avtomatizatsiyasi.",
          ru: "Настройка обратного прокси, объединение доменов, TLS-шифрование и защита от флуда.",
        },
      },
      {
        name: "Corporate Mail & Security Hardening",
        level: "Production",
        detail: {
          en: "Self-hosted mail.muctr.uz (SPF/DKIM/DMARC), 2FA, upload sanitization & error monitoring.",
          uz: "Shaxsiy mail.muctr.uz serveri, 2FA, fayl tekshiruvi va xatolar monitoringi.",
          ru: "Почтовый сервер mail.muctr.uz (SPF/DKIM/DMARC), 2FA, защита загрузок и мониторинг.",
        },
      },
      {
        name: "Azure Linux VM · Vercel · GitHub Actions",
        level: "Cloud & CI/CD",
        detail: {
          en: "Resource-profiled cloud VMs, automated lint/typecheck/build CI pipelines & Edge routing.",
          uz: "Azure VM bulutli serverlar, GitHub Actions CI konveyerlari va Vercel Edge deploy.",
          ru: "Облачные ВМ Azure, автоматические проверки GitHub Actions CI и деплой на Vercel.",
        },
      },
    ],
  },
  {
    id: "tools",
    label: {
      en: "Tools & Workflow",
      uz: "Uskunalar",
      ru: "Инструменты",
    },
    description: {
      en: "Reproducible engineering notebooks, data interchange systems, and collaborative version control.",
      uz: "Qayta tiklanuvchi ilmiy-tahliliy muhit, korporativ integratsiyalar va versiya nazorati.",
      ru: "Среда воспроизводимых исследований, интеграция реестров и командная разработка.",
    },
    items: [
      {
        name: "Git & GitHub Workflows",
        level: "Daily",
        detail: {
          en: "PGP-verified commits, structured PR reviews, reproducible README & REPORT.md standards.",
          uz: "Tasdiqlangan commitlar, tartibli PR jarayoni va REPORT.md texnik hujjatlashtirish.",
          ru: "Подписанные коммиты, код-ревью и стандартизированная документация REPORT.md.",
        },
      },
      {
        name: "JupyterLab · Colab · Exploratory Suites",
        level: "Daily",
        detail: {
          en: "Deterministic seed=42 experimentation, Matplotlib/Seaborn statistical diagnostics.",
          uz: "Qat'iy seed=42 asosidagi tajribalar hamda Matplotlib/Seaborn statistik vizualizatsiya.",
          ru: "Воспроизводимые эксперименты (seed=42) и статистическая графика Matplotlib/Seaborn.",
        },
      },
      {
        name: "HEMIS · Biometric FaceID · Advanced Excel",
        level: "Enterprise",
        detail: {
          en: "Higher-education registry synchronization, OpenPyXL pipelines & management KPI packs.",
          uz: "HEMIS integratsiyasi, FaceID kontrollerlar va OpenPyXL Excel avtomatizatsiyasi.",
          ru: "Интеграция вузовской системы HEMIS, контроллеров FaceID и автоматизация Excel-отчётов.",
        },
      },
    ],
  },
];
