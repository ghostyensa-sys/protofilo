import type { Locale } from "./config";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    about: string;
    work: string;
    services: string;
    tools: string;
    contact: string;
    menu: string;
    close: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    wordmark: string;
    subline: [string, string];
    lead: string;
    ctaServices: string;
    ctaWork: string;
    scroll: string;
    meta: {
      roleLabel: string;
      roleValue: string;
      focusLabel: string;
      focusValue: string;
      availabilityLabel: string;
      availabilityValue: string;
    };
    visual: {
      panelEyebrow: string;
      panelTitle: string;
      live: string;
      intake: string;
      route: string;
      resolve: string;
      followUp: string;
      throughput: string;
      metric: string;
      metricValue: string;
    };
  };
  marquee: {
    items: string[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    point1: string;
    point2: string;
    point3: string;
  };
  aiTools: {
    eyebrow: string;
    title: string;
    lead: string;
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    cta: string;
    modelEyebrow: string;
    modelTitle: string;
    modelLead: string;
    problem: string;
    outcome: string;
    seeSystem: string;
    examples: string;
    packageLabel: string;
    processLabel: string;
    platformsLabel: string;
    dashboardMock: string;
    sheetsHint: string;
    afterSalesLabel: string;
  };
  process: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: {
      title: string;
      detail: string;
    }[];
  };
  work: {
    eyebrow: string;
    title: string;
    lead: string;
    openStory: string;
    loc: string;
    badgePro: string;
    badgePersonal: string;
  };
  stages: {
    issue: string;
    idea: string;
    plan: string;
    build: string;
    impact: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    whatsapp: string;
    email: string;
    linkedin: string;
    github: string;
    copy: string;
    copied: string;
    copyright: string;
  };
  caseStudy: {
    allWork: string;
    proLevel: string;
    personalLevel: string;
    screenshots: string;
    privacyNote: string;
    theStory: string;
    previous: string;
    next: string;
    platform: string;
    linesOfCode: string;
    functions: string;
    modules: string;
    issuesSolved: string;
    integration: string;
    screenshotPlaceholder: string;
    dropImageAt: string;
    startSimilar: string;
  };
  theme: {
    light: string;
    dark: string;
    toggle: string;
  };
  notFound: {
    title: string;
    body: string;
    home: string;
  };
  error: {
    title: string;
    body: string;
    retry: string;
  };
  skip: string;
  lang: {
    ar: string;
    en: string;
  };
};

const ar: Dictionary = {
  meta: {
    title: "علي العيدروس",
    description:
      "علي العيدروس يبني أنظمة عملية للشركات الناشئة: لوحات تشغيل، أتمتة الجداول، الحضور، الرواتب، والموارد البشرية، حول طريقة العمل الحالية.",
  },
  nav: {
    brand: "علي",
    about: "نبذة",
    work: "الأنظمة",
    services: "الخدمات",
    tools: "الأدوات",
    contact: "تواصل",
    menu: "القائمة",
    close: "إغلاق",
    cta: "ابدأ حوارًا",
  },
  hero: {
    eyebrow: "شريك مستقل لبناء أنظمة الشركات الناشئة",
    name: "علي العيدروس",
    wordmark: "علي",
    subline: ["أنظمة تُبنى", "لتعمل بصمت."],
    lead: "أساعد الشركات الناشئة على النمو عبر أنظمة عملية تزيل اختناقات التشغيل والعمل المتكرر.",
    ctaServices: "استعرض الخدمات",
    ctaWork: "شاهد الأنظمة",
    scroll: "مرّر",
    meta: {
      roleLabel: "الدور",
      roleValue: "شريك أنظمة",
      focusLabel: "التركيز",
      focusValue: "تشغيل وأتمتة",
      availabilityLabel: "التوفر",
      availabilityValue: "اليمن · عن بُعد",
    },
    visual: {
      panelEyebrow: "تشغيل حي",
      panelTitle: "مسار العمليات",
      live: "مباشر",
      intake: "استقبال",
      route: "توجيه",
      resolve: "حل",
      followUp: "متابعة",
      throughput: "حجم المعالجة",
      metric: "مستوى الخدمة",
      metricValue: "96%",
    },
  },
  marquee: {
    items: [
      "لوحات تشغيل",
      "أتمتة الجداول",
      "تجربة العملاء",
      "الحضور والرواتب",
      "سير عمل بالذكاء الاصطناعي",
      "Next.js",
      "TypeScript",
      "Motion",
      "Tailwind CSS",
      "تصميم الأنظمة",
    ],
  },
  about: {
    eyebrow: "نبذة",
    title: "شريك للعمل الذي يُشغّل الشركة أصلًا.",
    lead: "أنا علي العيدروس، شريك مستقل للشركات الناشئة. أبني الأنظمة التي يحتاجها الفريق الصغير لتشغيل اليوم: لوحات، وأتمتة الجداول، والحضور، والرواتب، وموارد بشرية خفيفة.",
    point1: "أبدأ من الجدول، أو البريد، أو المحادثة التي يجري فيها العمل أصلًا.",
    point2: "لا يُحدَّد النظام إلا بعد ما يتضح سير العمل.",
    point3: "ما يُبنى هو شيء يشغّله الفريق كل يوم، لا تقرير يصف المشكلة.",
  },
  aiTools: {
    eyebrow: "أدوات الذكاء الاصطناعي",
    title: "أصمّم وأبني بمساعدة أدوات الذكاء الاصطناعي.",
    lead: "Claude وCodex وCursor وGrok وGemini جزء من طريقة عملي اليومية لتسريع التصميم والتنفيذ.",
  },
  services: {
    eyebrow: "الخدمات",
    title: "خدمات تجربة العملاء والأنظمة العملية.",
    lead: "من تصميم سير العمل إلى الأتمتة واللوحات والأنظمة فوق جداولكم الحالية — نبدأ من طريقة عملكم، لا من أدوات جديدة بلا حاجة.",
    cta: "خلّنا نتكلم عن سير عملك",
    modelEyebrow: "طريقة التعاون",
    modelTitle: "تنفيذ مرة واحدة، وتشغيل شهري.",
    modelLead:
      "النظام يُبنى لشركتك، ويبقى تحت التشغيل والصيانة مقابل اشتراك شهري. لا أسعار منشورة هنا؛ كل عمل يُسعّر بعد فهم سير العمل.",
    problem: "المشكلة",
    outcome: "النتيجة",
    seeSystem: "شاهد النظام",
    examples: "أمثلة",
    packageLabel: "حزمة متكاملة",
    processLabel: "مراحل الحزمة من الألف إلى الياء",
    platformsLabel: "المنصات",
    dashboardMock: "معاينة اللوحة",
    sheetsHint: "فوق الجداول التي تستخدمونها الآن",
    afterSalesLabel: "ما بعد البيع",
  },
  process: {
    eyebrow: "المنهج",
    title: "من الاختناق إلى نظام يعمل كل يوم.",
    lead: "مسار واضح من فهم سير العمل الحالي إلى بناء وتشغيل ما يعتمد عليه الفريق.",
    steps: [
      {
        title: "استكشاف",
        detail: "نبدأ من الجدول أو المحادثة أو البريد حيث يجري العمل فعلًا.",
      },
      {
        title: "تصميم",
        detail: "نرسم المسار، والأدوار، ونقاط التسليم قبل كتابة أي سطر.",
      },
      {
        title: "بناء",
        detail: "ننفّذ نظامًا عمليًا فوق أدواتكم الحالية — لا استبدال بلا داعٍ.",
      },
      {
        title: "تشغيل",
        detail: "نثبّت الإيقاع اليومي، والمتابعة، والتحسين المستمر مع الفريق.",
      },
    ],
  },
  work: {
    eyebrow: "الأنظمة",
    title: "لمحة عن أنظمة مختارة.",
    lead: "ثلاثة أنظمة حقيقية صُممت حول التشغيل القائم. افتح أي قصة لترى المشكلة، وما بُني، والنتيجة.",
    openStory: "افتح القصة",
    loc: "سطر",
    badgePro: "احترافي",
    badgePersonal: "شخصي",
  },
  stages: {
    issue: "المشكلة",
    idea: "الفكرة",
    plan: "الخطة",
    build: "البناء",
    impact: "الأثر والنتيجة",
  },
  contact: {
    eyebrow: "تواصل",
    title: "قل لي ما الذي يستهلك وقت فريقك.",
    lead: "أرسل الجدول، أو المهمة المتكررة، أو سير العمل المتعثر، ونحوّله إلى نظام عملي.",
    whatsapp: "واتساب",
    email: "البريد",
    linkedin: "لينكدإن",
    github: "غيت هب",
    copy: "نسخ البريد",
    copied: "تم النسخ",
    copyright: "المصدر يبقى خاصًا.",
  },
  caseStudy: {
    allWork: "كل الأعمال",
    proLevel: "مستوى احترافي",
    personalLevel: "مستوى شخصي",
    screenshots: "لقطات الشاشة",
    privacyNote: "لا مستودع عام — المصدر يبقى خاصًا.",
    theStory: "القصة",
    previous: "السابق",
    next: "التالي",
    platform: "المنصة",
    linesOfCode: "أسطر الشيفرة",
    functions: "الدوال",
    modules: "الوحدات",
    issuesSolved: "مشاكل حُلّت",
    integration: "التكامل",
    screenshotPlaceholder: "مكان اللقطة",
    dropImageAt: "ضع صورتك في",
    startSimilar: "خلّنا نتكلم عن نظام كهذا",
  },
  theme: {
    light: "فاتح",
    dark: "داكن",
    toggle: "تبديل المظهر",
  },
  notFound: {
    title: "هذه الصفحة غير موجودة.",
    body: "قد يكون الرابط قديمًا، أو أن الصفحة نُقلت.",
    home: "العودة إلى الرئيسية",
  },
  error: {
    title: "حدث خطأ",
    body: "تعذّر عرض هذه الصفحة. حاول مرة أخرى.",
    retry: "حاول مرة أخرى",
  },
  skip: "تخطي إلى المحتوى",
  lang: {
    ar: "عربي",
    en: "EN",
  },
};

const en: Dictionary = {
  meta: {
    title: "Ali Al Aidarous",
    description:
      "Ali Al Aidarous builds practical systems for startups: dashboards, spreadsheet automation, attendance, payroll, and HR workflows around the tools you already use.",
  },
  nav: {
    brand: "GHOST",
    about: "About",
    work: "Systems",
    services: "Services",
    tools: "Tools",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    cta: "Start a talk",
  },
  hero: {
    eyebrow: "Independent systems partner for startups",
    name: "Ali Al Aidarous",
    wordmark: "GHOST",
    subline: ["Systems built", "to outlast noise."],
    lead: "I help startups scale with practical systems that remove operational bottlenecks and repetitive work.",
    ctaServices: "View services",
    ctaWork: "See the systems",
    scroll: "Scroll",
    meta: {
      roleLabel: "Role",
      roleValue: "Systems partner",
      focusLabel: "Focus",
      focusValue: "Ops & automation",
      availabilityLabel: "Availability",
      availabilityValue: "Yemen · Remote",
    },
    visual: {
      panelEyebrow: "Live ops",
      panelTitle: "Workflow lane",
      live: "Live",
      intake: "Intake",
      route: "Route",
      resolve: "Resolve",
      followUp: "Follow-up",
      throughput: "Throughput",
      metric: "Service level",
      metricValue: "96%",
    },
  },
  marquee: {
    items: [
      "Ops dashboards",
      "Spreadsheet automation",
      "Customer experience",
      "Attendance & payroll",
      "AI workflows",
      "Next.js",
      "TypeScript",
      "Motion",
      "Tailwind CSS",
      "Systems design",
    ],
  },
  about: {
    eyebrow: "About",
    title: "A partner for the work that already runs the company.",
    lead: "I'm Ali Al Aidarous, an independent partner for startups. I build the systems a small team needs to run the day: dashboards, spreadsheet automation, attendance, payroll, and lightweight HR.",
    point1:
      "I start from the spreadsheet, the inbox, or the chat where the work already happens.",
    point2: "The system is scoped only after that workflow is clear.",
    point3:
      "What gets built is a system the team runs every day, not a report about the problem.",
  },
  aiTools: {
    eyebrow: "AI tools",
    title: "I design and ship with AI tools in the loop.",
    lead: "Claude, Codex, Cursor, Grok, and Gemini are part of how I move faster from idea to working system.",
  },
  services: {
    eyebrow: "Services",
    title: "Customer experience and practical systems.",
    lead: "From CX process design to automation, platform dashboards, and mini-systems on your existing sheets — we start from how your team already works.",
    cta: "Talk about your workflow",
    modelEyebrow: "How engagement works",
    modelTitle: "One-time build. Monthly operation.",
    modelLead:
      "The system is built for your company and stays running under a monthly subscription. No public prices — each engagement is scoped after the workflow is understood.",
    problem: "The problem",
    outcome: "The result",
    seeSystem: "See the system",
    examples: "Examples",
    packageLabel: "Full package",
    processLabel: "A-to-Z package stages",
    platformsLabel: "Platforms",
    dashboardMock: "Dashboard preview",
    sheetsHint: "On the sheets you already use",
    afterSalesLabel: "After-sales",
  },
  process: {
    eyebrow: "Method",
    title: "From bottleneck to a system the team runs daily.",
    lead: "A clear path from understanding the current workflow to building and operating what the team depends on.",
    steps: [
      {
        title: "Discover",
        detail:
          "Start from the spreadsheet, chat, or inbox where the work already lives.",
      },
      {
        title: "Design",
        detail: "Map the lane, roles, and handoffs before writing a line.",
      },
      {
        title: "Build",
        detail:
          "Ship a practical system on the tools you already use — no unnecessary replacement.",
      },
      {
        title: "Operate",
        detail:
          "Lock the daily rhythm, follow-ups, and continuous improvement with the team.",
      },
    ],
  },
  work: {
    eyebrow: "Systems",
    title: "A quick look at selected systems.",
    lead: "Three real systems designed around existing operations. Open a story for the problem, the build, and the result.",
    openStory: "Open story",
    loc: "LOC",
    badgePro: "Pro",
    badgePersonal: "Personal",
  },
  stages: {
    issue: "Issue",
    idea: "Idea",
    plan: "Plan",
    build: "Build",
    impact: "Impact & result",
  },
  contact: {
    eyebrow: "Contact",
    title: "Tell me what is slowing your team down.",
    lead: "Send the spreadsheet, the repeated task, or the workflow that keeps breaking. We turn it into a practical system.",
    whatsapp: "WhatsApp",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    copy: "Copy email",
    copied: "Copied",
    copyright: "Source stays private.",
  },
  caseStudy: {
    allWork: "All work",
    proLevel: "Pro level",
    personalLevel: "Personal level",
    screenshots: "Screenshots",
    privacyNote: "No public repository — the source stays private.",
    theStory: "The story",
    previous: "Previous",
    next: "Next",
    platform: "Platform",
    linesOfCode: "Lines of code",
    functions: "Functions",
    modules: "Modules",
    issuesSolved: "Issues solved",
    integration: "Integration",
    screenshotPlaceholder: "Screenshot placeholder",
    dropImageAt: "Drop your image at",
    startSimilar: "Talk about a system like this",
  },
  theme: {
    light: "Light",
    dark: "Dark",
    toggle: "Switch color theme",
  },
  notFound: {
    title: "This page is not here.",
    body: "The link may be old, or the page may have moved.",
    home: "Back home",
  },
  error: {
    title: "Something went wrong",
    body: "This page could not be shown. Try again.",
    retry: "Try again",
  },
  skip: "Skip to content",
  lang: {
    ar: "عربي",
    en: "EN",
  },
};

const dictionaries: Record<Locale, Dictionary> = { ar, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
