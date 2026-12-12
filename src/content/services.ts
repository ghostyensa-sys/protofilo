import type { Locale } from "@/i18n/config";

export type LocalizedString = Record<Locale, string>;

/**
 * Landing-page services. Fill `description` and `examples` with client-approved
 * copy later — keep placeholders short and avoid invented metrics or client names.
 */
export type Service = {
  id:
    | "cx-workflow"
    | "ai-automation"
    | "cx-dashboards"
    | "sheet-systems"
    | "cx-consultation";
  title: LocalizedString;
  /** Short credible summary; replace with the full brief when ready. */
  description: LocalizedString;
  /**
   * Concrete example bullets or sample deliverables.
   * Leave empty arrays until real examples are supplied.
   */
  examples: LocalizedString[];
  relatedSlug?: string;
};

export type EngagementStep = {
  title: LocalizedString;
  detail: LocalizedString;
};

export const services: Service[] = [
  {
    id: "cx-workflow",
    title: {
      en: "Customer Experience Workflow and Process (Package A to Z)",
      ar: "سير عمل وتجربة العملاء من الألف إلى الياء",
    },
    description: {
      en: "End-to-end CX process design: map the journey, define handoffs, and package the operating rhythm your team can run every day.",
      ar: "تصميم كامل لتجربة العملاء: رسم الرحلة، وتحديد نقاط التسليم، وبناء إيقاع تشغيلي يستطيع الفريق الالتزام به يوميًا.",
    },
    examples: [
      {
        en: "Journey and process map (discover → resolve → follow-up)",
        ar: "خريطة الرحلة والعملية (اكتشاف ← حل ← متابعة)",
      },
      {
        en: "Roles, SLAs, and escalation paths",
        ar: "الأدوار واتفاقيات الخدمة ومسارات التصعيد",
      },
      {
        en: "Playbooks and request intake rules",
        ar: "أدلة العمل وقواعد استقبال الطلبات",
      },
    ],
  },
  {
    id: "ai-automation",
    title: {
      en: "AI Workflow & Automation",
      ar: "أتمتة وسير عمل بالذكاء الاصطناعي",
    },
    description: {
      en: "Practical AI workflows that draft, route, summarize, and follow up — so agents spend time on judgment, not busywork.",
      ar: "سير عمل بالذكاء الاصطناعي يصيغ، ويوجّه، ويلخّص، ويتابع — حتى يركز الفريق على القرار لا على العمل المتكرر.",
    },
    examples: [
      {
        en: "Ticket triage and draft replies",
        ar: "فرز التذاكر وصياغة الردود",
      },
      {
        en: "Handoff summaries between teams",
        ar: "ملخصات التسليم بين الفرق",
      },
      {
        en: "Follow-up reminders from open loops",
        ar: "تذكيرات المتابعة من المهام المفتوحة",
      },
    ],
  },
  {
    id: "cx-dashboards",
    title: {
      en: "Zendesk, HubSpot, Intercom Dashboards for Customer Experience",
      ar: "لوحات تجربة العملاء على Zendesk وHubSpot وIntercom",
    },
    description: {
      en: "CX dashboards on the platforms you already use — queues, SLAs, and trends leadership can run the day from.",
      ar: "لوحات تجربة عملاء على المنصات التي تستخدمونها أصلًا — طوابير واتفاقيات خدمة واتجاهات تُدار منها اليوم.",
    },
    examples: [
      {
        en: "Queue health and SLA views",
        ar: "عرض صحة الطابور واتفاقيات الخدمة",
      },
      {
        en: "CSAT / volume trend boards",
        ar: "لوحات رضا العملاء وحجم العمل",
      },
      {
        en: "Team workload snapshots",
        ar: "لقطات لحجم عمل الفريق",
      },
    ],
    relatedSlug: "support-dashboard",
  },
  {
    id: "sheet-systems",
    title: {
      en: "Mini Systems Built on your Current Excel Sheet or Google Sheets",
      ar: "أنظمة مصغرة فوق جداول Excel أو Google Sheets الحالية",
    },
    description: {
      en: "Turn the spreadsheet that already runs the work into a controlled mini-system: validation, portals, automation, and reporting — without a forced migration.",
      ar: "حوّل الجدول الذي يشغّل العمل أصلًا إلى نظام مصغر مضبوط: تحقق من البيانات، وبوابات، وأتمتة، وتقارير — دون ترحيل قسري.",
    },
    examples: [
      {
        en: "Validated intake forms into Sheets",
        ar: "نماذج إدخال محكومة إلى الجداول",
      },
      {
        en: "Status portals for requesters",
        ar: "بوابات حالة لمقدّمي الطلبات",
      },
      {
        en: "Automated reminders and rollups",
        ar: "تذكيرات وتجميعات آلية",
      },
    ],
    relatedSlug: "jisr-payslips",
  },
  {
    id: "cx-consultation",
    title: {
      en: "Customer Experience Consultation",
      ar: "استشارات تجربة العملاء",
    },
    description: {
      en: "After-sales CX advisory across Activation, CSM, Support, and Adoption — clarify ownership, rituals, and what “good” looks like for each stage.",
      ar: "استشارات ما بعد البيع لتجربة العملاء عبر التفعيل وإدارة نجاح العملاء والدعم والتبنّي — لتوضيح الملكية والإيقاع ومعنى الأداء الجيد في كل مرحلة.",
    },
    examples: [
      {
        en: "Activation: first-value path and checkpoints",
        ar: "التفعيل: مسار القيمة الأولى ونقاط المتابعة",
      },
      {
        en: "CSM: account rhythms and health signals",
        ar: "نجاح العملاء: إيقاع الحسابات وإشارات الصحة",
      },
      {
        en: "Support: intake, ownership, and escalation",
        ar: "الدعم: الاستقبال والملكية والتصعيد",
      },
      {
        en: "Adoption: usage loops and enablement",
        ar: "التبنّي: حلقات الاستخدام والتمكين",
      },
    ],
  },
];

export const engagementSteps: EngagementStep[] = [
  {
    title: { en: "One-time setup", ar: "تنفيذ لمرة واحدة" },
    detail: {
      en: "Implementation is a one-time fee, scoped after the workflow is clear.",
      ar: "التنفيذ برسوم لمرة واحدة، بعد ما يتضح سير العمل.",
    },
  },
  {
    title: { en: "Monthly operation", ar: "تشغيل شهري" },
    detail: {
      en: "A small subscription covers hosting, maintenance, and keeping the system running.",
      ar: "اشتراك شهري بسيط يغطي الاستضافة والصيانة واستمرار تشغيل النظام.",
    },
  },
  {
    title: { en: "Your data stays yours", ar: "بياناتكم تبقى لكم" },
    detail: {
      en: "You can export your data at any time.",
      ar: "يمكنكم تصدير بياناتكم في أي وقت.",
    },
  },
  {
    title: { en: "A clean exit", ar: "خروج واضح" },
    detail: {
      en: "On cancellation, you receive the data handoff and the managed system is disabled after the service period ends.",
      ar: "عند الإلغاء، تستلمون بياناتكم، ويُوقف النظام المُدار بعد انتهاء فترة الخدمة.",
    },
  },
];

export function localizeText(value: LocalizedString, locale: Locale): string {
  return value[locale];
}
