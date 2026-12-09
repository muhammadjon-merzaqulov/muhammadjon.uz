import type { Locale } from "@/types/portfolio";

export interface UiDictionary {
  nav: {
    about: string;
    timeline: string;
    projects: string;
    github: string;
    skills: string;
    contact: string;
    cv: string;
    lab: string;
    searchHint: string;
    themeToggle: string;
  };
  hero: {
    availability: string;
    greeting: string;
    headlinePrefix: string;
    headlineAccent: string;
    description: string;
    exploreProjects: string;
    interactiveCv: string;
    copyEmail: string;
    emailCopied: string;
    openLab: string;
    stats: {
      value: string;
      label: string;
      sub: string;
    }[];
  };
  about: {
    eyebrow: string;
    title: string;
    bioParagraph1: string;
    bioParagraph2: string;
    bioParagraph3: string;
    localTimeLabel: string;
    locationValue: string;
    languagesLabel: string;
    focusTitle: string;
    focusAreas: {
      title: string;
      desc: string;
    }[];
  };
  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterWork: string;
    filterEducation: string;
    workBadge: string;
    eduBadge: string;
    currentBadge: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      production: string;
      aiMl: string;
      dataBi: string;
      mlLabs: string;
    };
    viewArchitecture: string;
    liveSite: string;
    sourceCode: string;
    mlLabsHeader: string;
    mlLabsSub: string;
    openReport: string;
    openNotebook: string;
    archiveHeader: string;
    archiveSub: string;
    modalProblem: string;
    modalSolution: string;
    modalArchitecture: string;
    modalArchHint: string;
    modalHighlights: string;
    modalClose: string;
  };
  github: {
    eyebrow: string;
    title: string;
    subtitle: string;
    reposLabel: string;
    starsLabel: string;
    followersLabel: string;
    languagesTitle: string;
    commitsTitle: string;
    activityTitle: string;
    viewProfile: string;
    liveSynced: string;
    cachedSnapshot: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    certsTitle: string;
    certsSubtitle: string;
    credentialIdLabel: string;
    verifyCert: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    copyAction: string;
    copiedAction: string;
    primaryEmailLabel: string;
    secondaryEmailLabel: string;
    telegramLabel: string;
    phoneLabel: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    emailLabel: string;
    emailHint: string;
    emailPlaceholder: string;
    emailError: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    subjectError: string;
    messageLabel: string;
    messagePlaceholder: string;
    messageError: string;
    submitButton: string;
    submitting: string;
    successDelivered: string;
    successFallback: string;
    openTelegramDirect: string;
    errorGeneric: string;
  };
  commandPalette: {
    placeholder: string;
    empty: string;
    groupNavigate: string;
    groupProjects: string;
    groupActions: string;
    copyPrimaryEmail: string;
    copyPhone: string;
    openCv: string;
    openMlLab: string;
    switchTheme: string;
    switchLangEn: string;
    switchLangUz: string;
    switchLangRu: string;
    escHint: string;
  };
  cv: {
    backToPortfolio: string;
    printPdf: string;
    downloadPdf: string;
    summaryTitle: string;
    summaryText: string;
    experienceTitle: string;
    educationTitle: string;
    projectsTitle: string;
    skillsTitle: string;
    certificationsTitle: string;
    languagesTitle: string;
  };
  lab: {
    badge: string;
    title: string;
    subtitle: string;
    backHome: string;
    viewRepo: string;
    openReport: string;
    openNotebook: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const UI_COPY: Record<Locale, UiDictionary> = {
  en: {
    nav: {
      about: "About",
      timeline: "Timeline",
      projects: "Projects",
      github: "GitHub",
      skills: "Stack",
      contact: "Contact",
      cv: "CV",
      lab: "AI Lab",
      searchHint: "Command Palette",
      themeToggle: "Toggle color theme",
    },
    hero: {
      availability: "Available for Software Engineering, Data & AI/ML Roles · Tashkent (UTC+5)",
      greeting: "Muhammadjon Merzaqulov",
      headlinePrefix: "Engineering production systems, ",
      headlineAccent: "data pipelines & applied ML.",
      description:
        "Middle Software Engineer at MUCTR Tashkent and Data Analytics & Computer Science scholar (PDP University · Nazarbayev University Exchange). I build hardened Django/PostgreSQL platforms, automated ETL workflows, and reproducible machine learning models.",
      exploreProjects: "Explore Projects",
      interactiveCv: "Interactive CV",
      copyEmail: "Copy mail@muhammadjon.uz",
      emailCopied: "Copied mail@muhammadjon.uz",
      openLab: "Live AI/ML Lab",
      stats: [
        {
          value: "4-Lang",
          label: "University Web & Mail Infra",
          sub: "Django · PostgreSQL · Docker · 2FA",
        },
        {
          value: "1M+ Rows",
          label: "Analytical & ML Pipelines",
          sub: "LightGBM · RoBERTa · DeepFace 512-D",
        },
        {
          value: "50K+ Rows",
          label: "Star Schema DW & ETL",
          sub: "PostgreSQL 16 · SCD 1–2 · HEMIS-FaceID",
        },
        {
          value: "20 Repos",
          label: "Open-Source & 11 ML Reports",
          sub: "Reproducible notebooks & CI/CD",
        },
      ],
    },
    about: {
      eyebrow: "About Me · Engineering & Data",
      title: "Bridging institutional backend systems with quantitative data science",
      bioParagraph1:
        "I am Muhammadjon Merzaqulov, a Middle Software Engineer at the Tashkent Branch of Mendeleyev University of Chemical Technology of Russia (MUCTR) and a Data Analytics & Computer Science scholar at PDP University. I own the end-to-end software lifecycle: from our 4-language official university portal and custom admin suite to automated Python ETL pipelines reconciling HEMIS registries, Excel timetables, and biometric FaceID turnstiles.",
      bioParagraph2:
        "Beyond web platforms, I deployed our self-hosted corporate email server (mail.muctr.uz) with full SSL/DNS consolidation, 2FA, brute-force protection, real-time exception monitoring, and automated PostgreSQL backups. Previously, as a Data Analyst at SAIVO and Profi University, I built Python Dash operational consoles, automated recurring Excel validation, and designed executive Power BI dashboards with DAX.",
      bioParagraph3:
        "My technical foundation combines project-based Data Science training at Qwasar Silicon Valley and Mohirdev with an international Computer Science exchange semester at Nazarbayev University in Astana (ML Theory: RLDA, MLP, Nested CV; Cloud Computing; Algorithms; Generative AI). I enjoy the complete journey—understanding a real operational question, preparing clean data, and shipping resilient software people rely on.",
      localTimeLabel: "Tashkent Local Time (UTC+5)",
      locationValue: "Tashkent, Uzbekistan",
      languagesLabel: "Spoken Languages",
      focusTitle: "Core Engineering Pillars",
      focusAreas: [
        {
          title: "Backend & Infrastructure",
          desc: "Django 5, PostgreSQL 16, Celery/Redis async workers, Docker Compose, Nginx SSL, self-hosted mail & 2FA hardening.",
        },
        {
          title: "ETL & Data Warehousing",
          desc: "Automated Python synchronization across HEMIS/FaceID/Excel, Star Schema modeling, SCD Types 1–2 & EXPLAIN ANALYZE tuning.",
        },
        {
          title: "Applied Machine Learning",
          desc: "LightGBM, Scikit-learn, PyTorch/RoBERTa domain adaptation, and DeepFace 512-D ArcFace biometric verification.",
        },
        {
          title: "BI & Executive Analytics",
          desc: "Interactive Power BI reports (DAX, Power Query) and Python Dash operational admin consoles.",
        },
      ],
    },
    timeline: {
      eyebrow: "02 · Trajectory",
      title: "Work Experience & Academic Formation",
      subtitle: "Verified engineering ownership across higher education, analytics teams, and international computer science training.",
      filterAll: "All Milestones",
      filterWork: "Work Experience",
      filterEducation: "Education",
      workBadge: "Experience",
      eduBadge: "Education",
      currentBadge: "Current",
    },
    projects: {
      eyebrow: "03 · Systems & Research",
      title: "Production Platforms, Case Studies & Reproducible ML Labs",
      subtitle: "Inspect interactive SVG system architectures for flagship deployments or dive directly into 11 peer-documented Jupyter & REPORT.md laboratories.",
      tabs: {
        all: "All Work",
        production: "Production & Cloud",
        aiMl: "AI / ML & NLP",
        dataBi: "Data & BI",
        mlLabs: "ML Labs (11)",
      },
      viewArchitecture: "Architecture & Case Study",
      liveSite: "Live Platform",
      sourceCode: "GitHub Repo",
      mlLabsHeader: "Reproducible ML & Data Cleaning Lab Modules (ml-data-analytics-projects)",
      mlLabsSub: "11 executed Python notebooks paired with standalone analytical REPORT.md benchmarks.",
      openReport: "Read REPORT.md",
      openNotebook: "Notebook (.ipynb)",
      archiveHeader: "Additional Open-Source Repositories",
      archiveSub: "Verified Python, Django, SQL, and Pandas engineering repositories on GitHub.",
      modalProblem: "Engineering Challenge",
      modalSolution: "Architecture & Solution",
      modalArchitecture: "Interactive System Architecture",
      modalArchHint: "Click or focus any node in the diagram to inspect its runtime role and benchmark metrics.",
      modalHighlights: "Verified Implementation Highlights",
      modalClose: "Close",
    },
    github: {
      eyebrow: "04 · Live Telemetry",
      title: "GitHub Activity & Recent Commits",
      subtitle: "Server-cached (1h ISR) telemetry directly from github.com/muhammadjon-merzaqulov.",
      reposLabel: "Public Repositories",
      starsLabel: "Total Stars",
      followersLabel: "Followers",
      languagesTitle: "Repository Language Distribution",
      commitsTitle: "Latest Verified Public Commits",
      activityTitle: "Contribution Velocity Matrix",
      viewProfile: "Open GitHub Profile",
      liveSynced: "Live GitHub API Sync",
      cachedSnapshot: "Verified Snapshot",
    },
    skills: {
      eyebrow: "05 · Capabilities & Credentials",
      title: "Categorized Tech Stack & Verified Certifications",
      subtitle: "Use Left/Right arrow keys to navigate stack domains; every credential carries an official verification ID.",
      certsTitle: "Verified Certifications",
      certsSubtitle: "Audited SQL & international academic foundation credentials.",
      credentialIdLabel: "Credential ID",
      verifyCert: "Verify Credential",
    },
    contact: {
      eyebrow: "06 · Direct Channel",
      title: "Let's build reliable software & data systems together",
      subtitle: "Reach out directly via corporate email, Telegram, or phone — or dispatch a message straight from this console.",
      copyAction: "Click to copy",
      copiedAction: "Copied!",
      primaryEmailLabel: "Primary Corporate Email",
      secondaryEmailLabel: "Secondary Gmail",
      telegramLabel: "Telegram Direct",
      phoneLabel: "Direct Phone (UZ)",
      formTitle: "Send a Direct Message",
      formSubtitle: "Dispatches simultaneously to Telegram & Email (with instant mail client handoff if offline).",
      nameLabel: "Your Name",
      namePlaceholder: "e.g. Azizbek Karimov",
      nameError: "Please enter your name (at least 2 characters).",
      emailLabel: "Your Email",
      emailHint: "Format: name@company.com",
      emailPlaceholder: "you@company.com",
      emailError: "Enter a valid email address in the format you@company.com.",
      subjectLabel: "Subject",
      subjectPlaceholder: "Engineering role / Data project / Collaboration",
      subjectError: "Please add a concise subject (at least 3 characters).",
      messageLabel: "Message",
      messagePlaceholder: "Share context, timeline, or technical goals...",
      messageError: "Please write a message of at least 10 characters.",
      submitButton: "Send Message",
      submitting: "Dispatching...",
      successDelivered: "Message delivered directly to Muhammadjon's inbox & Telegram!",
      successFallback: "Prepared your message for instant delivery via your email client (or message @merzaqulov1 on Telegram).",
      openTelegramDirect: "Chat on Telegram (@merzaqulov1)",
      errorGeneric: "Unable to send right now. Please email mail@muhammadjon.uz or message @merzaqulov1.",
    },
    commandPalette: {
      placeholder: "Jump to section, inspect project, switch language or theme...",
      empty: "No matching command or project found.",
      groupNavigate: "Navigation",
      groupProjects: "Case Studies & Architecture",
      groupActions: "Quick Actions & Preferences",
      copyPrimaryEmail: "Copy Primary Email (mail@muhammadjon.uz)",
      copyPhone: "Copy Phone (+998 77 047 77 18)",
      openCv: "Open Printable A4 Resume (/cv)",
      openMlLab: "Launch Interactive AI/ML Sandbox (/lab)",
      switchTheme: "Toggle Dark / Light Theme",
      switchLangEn: "Switch Language to English (EN)",
      switchLangUz: "Switch Language to O'zbekcha (UZ)",
      switchLangRu: "Switch Language to Русский (RU)",
      escHint: "ESC to close",
    },
    cv: {
      backToPortfolio: "Back to Portfolio",
      printPdf: "Print / Save A4 PDF",
      downloadPdf: "Download CV PDF",
      summaryTitle: "Professional Summary",
      summaryText:
        "Middle Software Engineer and Data Analyst & AI/ML Specialist based in Tashkent. Proven track record architecting 4-language institutional Django/PostgreSQL platforms, automated HEMIS–FaceID biometric ETL pipelines, self-hosted mail & SSL/2FA security at MUCTR Tashkent, operational Python Dash & Power BI analytics at SAIVO, and domain-adapted ML/NLP pipelines trained during Computer Science exchange studies at Nazarbayev University.",
      experienceTitle: "Work Experience",
      educationTitle: "Education & Training",
      projectsTitle: "Selected Engineering & AI/ML Projects",
      skillsTitle: "Technical Skills",
      certificationsTitle: "Certifications",
      languagesTitle: "Languages",
    },
    lab: {
      badge: "demo.muhammadjon.uz · Real-Coefficient Interactive ML Sandbox",
      title: "Interactive AI, Econometrics & ML Laboratory",
      subtitle:
        "Test real statistical parameters, standardized logistic weights, and domain-shift benchmarks derived directly from Muhammadjon's executed Jupyter notebooks and REPORT.md studies.",
      backHome: "Main Portfolio (muhammadjon.uz)",
      viewRepo: "ml-data-analytics-projects Repo",
      openReport: "Analytical REPORT.md",
      openNotebook: "Source Notebook",
    },
    footer: {
      tagline: "From raw institutional data to resilient production software & actionable intelligence.",
      rights: "All rights reserved.",
    },
  },
  uz: {
    nav: {
      about: "Men haqimda",
      timeline: "Tajriba",
      projects: "Loyihalar",
      github: "GitHub",
      skills: "Texnologiyalar",
      contact: "Aloqa",
      cv: "CV",
      lab: "AI Lab",
      searchHint: "Buyruqlar paneli",
      themeToggle: "Mavzuni almashtirish",
    },
    hero: {
      availability: "Software Engineering, Data va AI/ML takliflari uchun ochiq · Toshkent (UTC+5)",
      greeting: "Muhammadjon Merzaqulov",
      headlinePrefix: "Yuqori ishonchli web-tizimlar, ",
      headlineAccent: "ETL konveyerlar va amaliy AI/ML.",
      description:
        "RKTU (Mendeleyev universiteti) Toshkent filialida Middle Software Engineer hamda PDP University va Nazarbayev University (almashinuv dasturi) talabasi. Himoyalangan Django/PostgreSQL platformalar, avtomatlashtirilgan ma'lumotlar oqimi va natijasi tasdiqlangan ML modellar quraman.",
      exploreProjects: "Loyihalarni ko'rish",
      interactiveCv: "Interaktiv CV",
      copyEmail: "mail@muhammadjon.uz ni nusxalash",
      emailCopied: "Nusxalandi: mail@muhammadjon.uz",
      openLab: "Jonli AI/ML Lab",
      stats: [
        {
          value: "4 Tilli",
          label: "Universitet Portali va Mail",
          sub: "Django · PostgreSQL · Docker · 2FA",
        },
        {
          value: "1M+ Qator",
          label: "Analitik va ML Konveyerlar",
          sub: "LightGBM · RoBERTa · DeepFace 512-D",
        },
        {
          value: "50K+ Qator",
          label: "Star Schema DWH va ETL",
          sub: "PostgreSQL 16 · SCD 1–2 · HEMIS-FaceID",
        },
        {
          value: "20 Repo",
          label: "Open-Source va 11 ML Hisobot",
          sub: "Qayta tiklanuvchi notebooklar va CI/CD",
        },
      ],
    },
    about: {
      eyebrow: "Men haqimda · Muhandislik va Data",
      title: "Korporativ backend arxitekturasini aniq ma'lumotlar tahlili bilan birlashtirib",
      bioParagraph1:
        "Men Muhammadjon Merzaqulov — D.I. Mendeleyev nomidagi Rossiya kimyo-texnologiya universiteti (RKTU) Toshkent filialida Middle Software Engineer hamda PDP University Data Analytics yo'nalishi talabasiman. Universitetning 4 tilli rasmiy portali va maxsus admin panelidan tortib, HEMIS bazasi, Excel dars jadvallari va FaceID turniketlarini sinxronlovchi Python ETL tizimlarigacha to'liq ishlab chiqish va qo'llab-quvvatlashga javobgarman.",
      bioParagraph2:
        "Shuningdek, korporativ pochta serveri (mail.muctr.uz) va yagona domen infratuzilmasini (muctr-tashkent.uz) SSL/DNS, 2FA, brute-force himoyasi, real-time monitoring hamda avtomatik PostgreSQL zaxiralash bilan yo'lga qo'ydim. Bungacha SAIVO va Profi University jamoalarida Data Analyst sifatida Python Dash operatsion panellari, Excel avtomatizatsiyasi va DAX asosidagi Power BI dashboardlar yaratdim.",
      bioParagraph3:
        "Nazariy va amaliy tayyorgarligim Qwasar Silicon Valley hamda Mohirdev Data Science dasturlarini, shuningdek Ostonadagi Nazarbayev University Computer Science almashinuv semestrini (ML nazariyasi: RLDA, MLP, Nested CV; Cloud Computing; Algoritmlar; Generative AI) qamrab oladi. Menga xom ma'lumotdan tortib odamlar kundalik ishonib foydalanadigan barqaror dasturiy yechimgacha bo'lgan to'liq muhandislik yo'li yoqadi.",
      localTimeLabel: "Toshkent vaqti (UTC+5)",
      locationValue: "Toshkent, O'zbekiston",
      languagesLabel: "Muloqot tillari",
      focusTitle: "Asosiy Muhandislik Yo'nalishlari",
      focusAreas: [
        {
          title: "Backend va Infratuzilma",
          desc: "Django 5, PostgreSQL 16, Celery/Redis asinxron oqimlar, Docker Compose, Nginx SSL, korporativ mail va 2FA himoya.",
        },
        {
          title: "ETL va Ma'lumotlar Ombori",
          desc: "HEMIS/FaceID/Excel Python sinxronizatsiyasi, Star Schema arxitekturasi, SCD 1–2 va EXPLAIN ANALYZE optimizatsiyasi.",
        },
        {
          title: "Amaliy Machine Learning",
          desc: "LightGBM, Scikit-learn, PyTorch/RoBERTa domen moslashtirish va DeepFace 512-D ArcFace yuzni tasdiqlash.",
        },
        {
          title: "BI va Boshqaruv Analitikasi",
          desc: "Interaktiv Power BI dashboardlar (DAX, Power Query) hamda Python Dash operatsion admin panellari.",
        },
      ],
    },
    timeline: {
      eyebrow: "02 · Kasbiy Yo'l",
      title: "Ish Tajribasi va Ta'lim Xronologiyasi",
      subtitle: "Oliy ta'lim infratuzilmasi, analitika jamoalari va xalqaro Computer Science ta'limidagi tasdiqlangan natijalar.",
      filterAll: "Barchasi",
      filterWork: "Ish tajribasi",
      filterEducation: "Ta'lim",
      workBadge: "Tajriba",
      eduBadge: "Ta'lim",
      currentBadge: "Hozirda",
    },
    projects: {
      eyebrow: "03 · Tizimlar va Tadqiqotlar",
      title: "Amaldagi Platformalar, Case Study va ML Laboratoriyalar",
      subtitle: "Flagman loyihalarning interaktiv SVG tizim arxitekturasini ko'ring yoki 11 ta hujjatlashtirilgan REPORT.md ML tadqiqotlari bilan tanishing.",
      tabs: {
        all: "Barchasi",
        production: "Production va Cloud",
        aiMl: "AI / ML va NLP",
        dataBi: "Data va BI",
        mlLabs: "ML Labs (11)",
      },
      viewArchitecture: "Arxitektura va Tahlil",
      liveSite: "Jonli Sayt",
      sourceCode: "GitHub Kod",
      mlLabsHeader: "ML va Ma'lumotlarni Tozalash Modullari (ml-data-analytics-projects)",
      mlLabsSub: "Har bir loyiha bajarilgan Jupyter notebook va aniq metrikali REPORT.md tahliliy hisobotiga ega.",
      openReport: "REPORT.md o'qish",
      openNotebook: "Notebook (.ipynb)",
      archiveHeader: "Qo'shimcha Open-Source Repozitoriylar",
      archiveSub: "GitHub'dagi Python, Django, SQL va Pandas amaliy loyihalari arxivi.",
      modalProblem: "Muhandislik Muammosi",
      modalSolution: "Arxitektura va Yechim",
      modalArchitecture: "Interaktiv Tizim Arxitekturasi",
      modalArchHint: "Har bir tugun (node) ustiga bosib, uning texnik vazifasi va ishlash ko'rsatkichlarini ko'ring.",
      modalHighlights: "Asosiy Texnik Natijalar",
      modalClose: "Yopish",
    },
    github: {
      eyebrow: "04 · Jonli Statistika",
      title: "GitHub Faolligi va So'nggi Commitlar",
      subtitle: "github.com/muhammadjon-merzaqulov profilidan har soatda yangilanuvchi (ISR) haqiqiy ko'rsatkichlar.",
      reposLabel: "Ochiq Repolar",
      starsLabel: "Yulduzchalar",
      followersLabel: "Kuzatuvchilar",
      languagesTitle: "Repozitoriylar Dasturlash Tillari",
      commitsTitle: "Oxirgi Tasdiqlangan Commitlar",
      activityTitle: "Faollik Dinamikasi",
      viewProfile: "GitHub Profilni Ochish",
      liveSynced: "Jonli GitHub API",
      cachedSnapshot: "Tasdiqlangan Kesh",
    },
    skills: {
      eyebrow: "05 · Ko'nikmalar va Sertifikatlar",
      title: "Texnologik Stek va Tasdiqlangan Sertifikatlar",
      subtitle: "Bo'limlar orasida o'tish uchun Chap/O'ng tugmalardan ham foydalanish mumkin; barcha sertifikatlar rasmiy ID ga ega.",
      certsTitle: "Rasmiy Sertifikatlar",
      certsSubtitle: "Tasdiqlangan SQL va xalqaro akademik diplom ko'rsatkichlari.",
      credentialIdLabel: "Sertifikat ID",
      verifyCert: "Sertifikatni tekshirish",
    },
    contact: {
      eyebrow: "06 · Bog'lanish",
      title: "Ishonchli dasturiy tizimlar va data loyihalarni birga quramiz",
      subtitle: "Korporativ pochta, Telegram yoki telefon orqali bog'laning — yoxud quyidagi forma orqali to'g'ridan-to'g'ri xabar yuboring.",
      copyAction: "Nusxalash",
      copiedAction: "Nusxalandi!",
      primaryEmailLabel: "Asosiy Korporativ Email",
      secondaryEmailLabel: "Qo'shimcha Gmail",
      telegramLabel: "Telegram",
      phoneLabel: "Telefon (UZ)",
      formTitle: "To'g'ridan-to'g'ri Xabar Yuborish",
      formSubtitle: "Xabarlar bir vaqtda Telegram va Emailga yetkaziladi (yoki pochta dasturingiz orqali yuboriladi).",
      nameLabel: "Ismingiz",
      namePlaceholder: "Masalan: Azizbek Karimov",
      nameError: "Iltimos, ismingizni kiriting (kamida 2 ta belgi).",
      emailLabel: "Email manzilingiz",
      emailHint: "Format: ism@kompaniya.uz",
      emailPlaceholder: "siz@kompaniya.uz",
      emailError: "To'g'ri email manzil kiriting (masalan: siz@kompaniya.uz).",
      subjectLabel: "Mavzu",
      subjectPlaceholder: "Ish taklifi / Loyiha / Hamkorlik",
      subjectError: "Iltimos, qisqa mavzu yozing (kamida 3 ta belgi).",
      messageLabel: "Xabar matni",
      messagePlaceholder: "Loyiha maqsadi, muddatlar yoki texnik talablar haqida yozing...",
      messageError: "Xabar matni kamida 10 ta belgidan iborat bo'lishi kerak.",
      submitButton: "Xabarni Yuborish",
      submitting: "Yuborilmoqda...",
      successDelivered: "Xabaringiz Muhammadjonning Email va Telegram manziliga muvaffaqiyatli yetkazildi!",
      successFallback: "Xabaringiz tayyorlandi — pochta ilovangiz ochildi (yoki Telegramda @merzaqulov1 ga yozing).",
      openTelegramDirect: "Telegram orqali yozish (@merzaqulov1)",
      errorGeneric: "Xatolik yuz berdi. Iltimos, mail@muhammadjon.uz yoki @merzaqulov1 orqali bog'laning.",
    },
    commandPalette: {
      placeholder: "Bo'limga o'tish, loyiha tahlili, til yoki mavzuni almashtirish...",
      empty: "Mos buyruq yoki loyiha topilmadi.",
      groupNavigate: "Sahifa bo'limlari",
      groupProjects: "Case Study va Arxitektura",
      groupActions: "Tezkor amallar va Sozlamalar",
      copyPrimaryEmail: "Asosiy emailni nusxalash (mail@muhammadjon.uz)",
      copyPhone: "Telefon raqamni nusxalash (+998 77 047 77 18)",
      openCv: "A4 Rezyume sahifasini ochish (/cv)",
      openMlLab: "Jonli AI/ML Laboratoriyani ochish (/lab)",
      switchTheme: "Dark / Light rejimni almashtirish",
      switchLangEn: "Tilni English (EN) ga o'tkazish",
      switchLangUz: "Tilni O'zbekcha (UZ) ga o'tkazish",
      switchLangRu: "Tilni Русский (RU) ga o'tkazish",
      escHint: "Yopish uchun ESC",
    },
    cv: {
      backToPortfolio: "Portfolioga qaytish",
      printPdf: "Chop etish / A4 PDF saqlash",
      downloadPdf: "CV PDF yuklab olish",
      summaryTitle: "Kasbiy Qisqacha Ma'lumot",
      summaryText:
        "Toshkentda faoliyat yurituvchi Middle Software Engineer hamda Data Analyst & AI/ML mutaxassisi. RKTU Toshkent filialida 4 tilli Django/PostgreSQL web-portali, HEMIS–FaceID biometrik Python ETL tizimi, korporativ mail va 2FA xavfsizligini yo'lga qo'ygan; SAIVO kompaniyasida Python Dash va Power BI analitik tizimlarini yaratgan; Nazarbayev University Computer Science almashinuv dasturida amaliy ML va NLP modellarini tadqiq etgan.",
      experienceTitle: "Ish Tajribasi",
      educationTitle: "Ta'lim va Malaka",
      projectsTitle: "Tanlangan Muhandislik va AI/ML Loyihalari",
      skillsTitle: "Texnik Ko'nikmalar",
      certificationsTitle: "Sertifikatlar",
      languagesTitle: "Tillar",
    },
    lab: {
      badge: "demo.muhammadjon.uz · Real koeffitsiyentli Interaktiv ML Sandbox",
      title: "Interaktiv AI, Ekonometrika va ML Laboratoriyasi",
      subtitle:
        "Muhammadjonning GitHub'dagi bajarilgan Jupyter notebook va REPORT.md tadqiqotlaridan olingan haqiqiy statistik koeffitsiyentlar hamda modellarni jonli sinab ko'ring.",
      backHome: "Asosiy Portfolio (muhammadjon.uz)",
      viewRepo: "ml-data-analytics-projects Repo",
      openReport: "REPORT.md tahlili",
      openNotebook: "Asl Notebook",
    },
    footer: {
      tagline: "Xom ma'lumotlardan — barqaror dasturiy tizimlar va aniq qarorlargacha.",
      rights: "Barcha huquqlar himoyalangan.",
    },
  },
  ru: {
    nav: {
      about: "Обо мне",
      timeline: "Опыт",
      projects: "Проекты",
      github: "GitHub",
      skills: "Стек",
      contact: "Контакты",
      cv: "Резюме",
      lab: "AI Лаб",
      searchHint: "Палитра команд",
      themeToggle: "Переключить тему",
    },
    hero: {
      availability: "Открыт к предложениям Software Engineering, Data и AI/ML · Ташкент (UTC+5)",
      greeting: "Мухаммаджон Мерзакулов",
      headlinePrefix: "Проектирую продакшн-системы, ",
      headlineAccent: "ETL-конвейеры и прикладной ML.",
      description:
        "Middle Software Engineer в Ташкентском филиале РХТУ им. Д.И. Менделеева и студент направления Data Analytics & Computer Science (PDP University · обмен в Nazarbayev University). Создаю защищённые Django/PostgreSQL платформы, автоматизированные потоки данных и воспроизводимые ML-модели.",
      exploreProjects: "Смотреть проекты",
      interactiveCv: "Интерактивное CV",
      copyEmail: "Скопировать mail@muhammadjon.uz",
      emailCopied: "Скопировано: mail@muhammadjon.uz",
      openLab: "AI/ML Лаборатория",
      stats: [
        {
          value: "4 Языка",
          label: "Веб-портал и Почта ВУЗа",
          sub: "Django · PostgreSQL · Docker · 2FA",
        },
        {
          value: "1M+ Строк",
          label: "Аналитика и ML-пайплайны",
          sub: "LightGBM · RoBERTa · DeepFace 512-D",
        },
        {
          value: "50K+ Строк",
          label: "Star Schema DWH и ETL",
          sub: "PostgreSQL 16 · SCD 1–2 · HEMIS-FaceID",
        },
        {
          value: "20 Репо",
          label: "Open-Source и 11 ML-отчётов",
          sub: "Воспроизводимые ноутбуки и CI/CD",
        },
      ],
    },
    about: {
      eyebrow: "Обо мне · Инженерия и Данные",
      title: "На стыке надёжного бэкенда и количественной аналитики данных",
      bioParagraph1:
        "Я Мухаммаджон Мерзакулов — Middle Software Engineer в Ташкентском филиале РХТУ им. Д.И. Менделеева и студент направления Data Analytics в PDP University. Отвечаю за полный цикл разработки и поддержки систем: от 4-язычного портала и кастомной админ-панели до Python ETL-конвейеров, синхронизирующих базы HEMIS, расписания Excel и биометрические турникеты FaceID.",
      bioParagraph2:
        "Развернул корпоративный почтовый сервер mail.muctr.uz и единый доменный контур с полной настройкой SSL/DNS, 2FA, защитой от brute-force, мониторингом ошибок и авто-бэкапами PostgreSQL. Ранее в SAIVO и Profi University работал аналитиком данных — создавал дашборды на Python Dash, автоматизацию Excel и отчёты Power BI на DAX.",
      bioParagraph3:
        "Моя подготовка объединяет проектное обучение Data Science в Qwasar Silicon Valley и Mohirdev, а также семестр по обмену в Nazarbayev University (Астана): теория ML (RLDA, MLP, Nested CV), облачные вычисления, алгоритмы и Generative AI. Мне близок полный инженерный цикл — от сырых данных к надёжным системам и ясным решениям.",
      localTimeLabel: "Время в Ташкенте (UTC+5)",
      locationValue: "Ташкент, Узбекистан",
      languagesLabel: "Языки",
      focusTitle: "Ключевые направления",
      focusAreas: [
        {
          title: "Backend и Инфраструктура",
          desc: "Django 5, PostgreSQL 16, Celery/Redis очереди, Docker Compose, Nginx SSL, корпоративная почта и 2FA-защита.",
        },
        {
          title: "ETL и Хранилища Данных",
          desc: "Python-синхронизация HEMIS/FaceID/Excel, проектирование Star Schema, SCD 1–2 и оптимизация через EXPLAIN ANALYZE.",
        },
        {
          title: "Прикладной Machine Learning",
          desc: "LightGBM, Scikit-learn, доменная адаптация PyTorch/RoBERTa и биометрия DeepFace 512-D ArcFace.",
        },
        {
          title: "BI и Управленческая Аналитика",
          desc: "Интерактивные отчёты Power BI (DAX, Power Query) и административные панели на Python Dash.",
        },
      ],
    },
    timeline: {
      eyebrow: "02 · Траектория",
      title: "Опыт работы и Образование",
      subtitle: "Подтверждённый инженерный опыт в высшем образовании, продуктовой аналитике и международных академических программах.",
      filterAll: "Все этапы",
      filterWork: "Опыт работы",
      filterEducation: "Образование",
      workBadge: "Опыт",
      eduBadge: "Образование",
      currentBadge: "Сейчас",
    },
    projects: {
      eyebrow: "03 · Системы и Исследования",
      title: "Продакшн-платформы, Кейсы и ML-лаборатории",
      subtitle: "Изучите интерактивные SVG-схемы архитектуры ключевых систем или откройте 11 документированных исследований с REPORT.md.",
      tabs: {
        all: "Все работы",
        production: "Продакшн и Облако",
        aiMl: "AI / ML и NLP",
        dataBi: "Данные и BI",
        mlLabs: "ML Лаборатории (11)",
      },
      viewArchitecture: "Архитектура и Кейс",
      liveSite: "Открыть сайт",
      sourceCode: "GitHub Код",
      mlLabsHeader: "Воспроизводимые модули ML и очистки данных (ml-data-analytics-projects)",
      mlLabsSub: "11 выполненных Jupyter-ноутбуков с подробными аналитическими отчётами REPORT.md.",
      openReport: "Читать REPORT.md",
      openNotebook: "Ноутбук (.ipynb)",
      archiveHeader: "Дополнительные Open-Source Репозитории",
      archiveSub: "Подборка инженерных репозиториев на Python, Django, SQL и Pandas.",
      modalProblem: "Инженерная задача",
      modalSolution: "Архитектура и решение",
      modalArchitecture: "Интерактивная схема архитектуры",
      modalArchHint: "Нажмите на любой узел схемы, чтобы увидеть его техническую роль и метрики производительности.",
      modalHighlights: "Ключевые результаты внедрения",
      modalClose: "Закрыть",
    },
    github: {
      eyebrow: "04 · Телеметрия GitHub",
      title: "Активность GitHub и Последние Коммиты",
      subtitle: "Серверная синхронизация (ISR 1 час) напрямую с github.com/muhammadjon-merzaqulov.",
      reposLabel: "Публичные репо",
      starsLabel: "Всего звёзд",
      followersLabel: "Подписчики",
      languagesTitle: "Распределение языков в репозиториях",
      commitsTitle: "Последние публичные коммиты",
      activityTitle: "Матрица активности",
      viewProfile: "Профиль на GitHub",
      liveSynced: "Live GitHub API",
      cachedSnapshot: "Проверенный снимок",
    },
    skills: {
      eyebrow: "05 · Компетенции и Сертификаты",
      title: "Технологический стек и Подтверждённые сертификаты",
      subtitle: "Используйте клавиши Влево/Вправо для переключения категорий; каждый сертификат содержит официальный ID проверки.",
      certsTitle: "Сертификаты",
      certsSubtitle: "Подтверждённые компетенции SQL и международный диплом BTEC.",
      credentialIdLabel: "ID сертификата",
      verifyCert: "Проверить сертификат",
    },
    contact: {
      eyebrow: "06 · Связь",
      title: "Обсудим разработку систем, аналитику или AI/ML-проект",
      subtitle: "Свяжитесь напрямую по корпоративной почте, в Telegram или по телефону — либо отправьте сообщение через форму ниже.",
      copyAction: "Скопировать",
      copiedAction: "Скопировано!",
      primaryEmailLabel: "Основная почта",
      secondaryEmailLabel: "Дополнительный Gmail",
      telegramLabel: "Telegram",
      phoneLabel: "Телефон (UZ)",
      formTitle: "Отправить сообщение",
      formSubtitle: "Параллельная доставка в Telegram и на Email (с мгновенным переходом в почтовый клиент в офлайн-режиме).",
      nameLabel: "Ваше имя",
      namePlaceholder: "Например: Азизбек Каримов",
      nameError: "Пожалуйста, укажите имя (минимум 2 символа).",
      emailLabel: "Ваш Email",
      emailHint: "Формат: name@company.com",
      emailPlaceholder: "you@company.com",
      emailError: "Введите корректный адрес электронной почты (you@company.com).",
      subjectLabel: "Тема",
      subjectPlaceholder: "Вакансия / Проект / Сотрудничество",
      subjectError: "Укажите тему сообщения (минимум 3 символа).",
      messageLabel: "Сообщение",
      messagePlaceholder: "Опишите задачу, стек или сроки...",
      messageError: "Сообщение должно содержать не менее 10 символов.",
      submitButton: "Отправить сообщение",
      submitting: "Отправка...",
      successDelivered: "Сообщение успешно доставлено Мухаммаджону в Telegram и на почту!",
      successFallback: "Черновик письма открыт в вашем почтовом клиенте (также можно написать @merzaqulov1 в Telegram).",
      openTelegramDirect: "Написать в Telegram (@merzaqulov1)",
      errorGeneric: "Не удалось отправить сообщение. Напишите на mail@muhammadjon.uz или @merzaqulov1.",
    },
    commandPalette: {
      placeholder: "Перейти к разделу, открыть кейс, сменить язык или тему...",
      empty: "Команда или проект не найдены.",
      groupNavigate: "Навигация",
      groupProjects: "Кейсы и Архитектура",
      groupActions: "Быстрые действия и Настройки",
      copyPrimaryEmail: "Скопировать Email (mail@muhammadjon.uz)",
      copyPhone: "Скопировать телефон (+998 77 047 77 18)",
      openCv: "Открыть A4 Резюме для печати (/cv)",
      openMlLab: "Открыть интерактивную AI/ML Лабораторию (/lab)",
      switchTheme: "Переключить тему (Тёмная / Светлая)",
      switchLangEn: "Переключить язык на English (EN)",
      switchLangUz: "Переключить язык на O'zbekcha (UZ)",
      switchLangRu: "Переключить язык на Русский (RU)",
      escHint: "ESC — закрыть",
    },
    cv: {
      backToPortfolio: "Назад в портфолио",
      printPdf: "Печать / Сохранить A4 PDF",
      downloadPdf: "Скачать CV PDF",
      summaryTitle: "Профессиональный профиль",
      summaryText:
        "Middle Software Engineer и специалист по Data Analytics & AI/ML (Ташкент). Разработал и запустил 4-язычный веб-портал и админ-панель Ташкентского филиала РХТУ (Django, PostgreSQL, Docker), автоматизированный Python ETL между HEMIS, Excel и турникетами FaceID, корпоративную почту и защиту 2FA. Имеет опыт построения дашбордов на Python Dash и Power BI в SAIVO, а также обучения моделей ML/NLP в рамках программы обмена в Nazarbayev University.",
      experienceTitle: "Опыт работы",
      educationTitle: "Образование",
      projectsTitle: "Ключевые инженерные и AI/ML проекты",
      skillsTitle: "Технические навыки",
      certificationsTitle: "Сертификаты",
      languagesTitle: "Языки",
    },
    lab: {
      badge: "demo.muhammadjon.uz · Интерактивный ML-стенд на реальных коэффициентах",
      title: "Интерактивная лаборатория AI, Эконометрики и ML",
      subtitle:
        "Проверяйте реальные статистические параметры, стандартизированные веса логистической регрессии и модели доменной адаптации из ноутбуков и REPORT.md Мухаммаджона.",
      backHome: "Главное портфолио (muhammadjon.uz)",
      viewRepo: "Репозиторий ml-data-analytics-projects",
      openReport: "Отчёт REPORT.md",
      openNotebook: "Исходный ноутбук",
    },
    footer: {
      tagline: "От сырых данных — к надёжным продакшн-системам и точным решениям.",
      rights: "Все права защищены.",
    },
  },
};
