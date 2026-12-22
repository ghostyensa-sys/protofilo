/**
 * Typed registry for MIRAGE brand marks under `/public/assets/icons/`.
 * Keep assets full-color HD; rest/hover treatment is CSS-only.
 */

export type BrandIconId =
  | "grok-bot"
  | "google-apps-script"
  | "github"
  | "claude"
  | "claude-code"
  | "gemini"
  | "chatgpt"
  | "codex"
  | "cursor"
  | "muse"
  | "hermis-agent"
  | "telegram"
  | "whatsapp"
  | "api-webhooks"
  | "obsidian"
  | "notion"
  | "slack"
  | "zendesk"
  | "hubspot"
  | "microsoft-teams"
  | "discord"
  | "vercel"
  | "railway"
  | "supabase"
  | "cloudflare"
  | "nextjs"
  | "figma"
  | "canva"
  | "prisma"
  | "docker";

export type BrandIconCategory =
  | "ai"
  | "agent"
  | "devtools"
  | "comms"
  | "productivity"
  | "design"
  | "infra"
  | "data";

export type BrandIcon = {
  id: BrandIconId;
  label: string;
  /** Public path under `/assets/icons/`. */
  src: string;
  brandColor: string;
  category: BrandIconCategory;
  featured?: boolean;
};

export const brandIcons: BrandIcon[] = [
  {
    id: "grok-bot",
    label: "Grok Bot",
    src: "/assets/icons/grok-bot.png",
    brandColor: "#F8FAFC",
    category: "agent",
    featured: true,
  },
  {
    id: "google-apps-script",
    label: "Google Apps Script",
    src: "/assets/icons/google-apps-script.svg",
    brandColor: "#4285F4",
    category: "devtools",
  },
  {
    id: "github",
    label: "GitHub",
    src: "/assets/icons/github.svg",
    brandColor: "#FFFFFF",
    category: "devtools",
  },
  {
    id: "claude",
    label: "Claude",
    src: "/assets/icons/claude.svg",
    brandColor: "#D97757",
    category: "ai",
  },
  {
    id: "claude-code",
    label: "Claude Code",
    src: "/assets/icons/claude-code.svg",
    brandColor: "#E8855E",
    category: "ai",
  },
  {
    id: "gemini",
    label: "Gemini",
    src: "/assets/icons/gemini.svg",
    brandColor: "#8E75FF",
    category: "ai",
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    src: "/assets/icons/chatgpt.svg",
    brandColor: "#10A37F",
    category: "ai",
  },
  {
    id: "codex",
    label: "Codex",
    src: "/assets/icons/codex.svg",
    brandColor: "#10A37F",
    category: "ai",
  },
  {
    id: "cursor",
    label: "Cursor",
    src: "/assets/icons/cursor.svg",
    brandColor: "#38BDF8",
    category: "devtools",
  },
  {
    id: "muse",
    label: "Muse",
    src: "/assets/icons/muse.png",
    brandColor: "#A855F7",
    category: "agent",
  },
  {
    id: "hermis-agent",
    label: "Hermis Agent",
    src: "/assets/icons/hermis-agent.png",
    brandColor: "#F59E0B",
    category: "agent",
  },
  {
    id: "telegram",
    label: "Telegram",
    src: "/assets/icons/telegram.svg",
    brandColor: "#26A5E4",
    category: "comms",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    src: "/assets/icons/whatsapp.svg",
    brandColor: "#25D366",
    category: "comms",
  },
  {
    id: "api-webhooks",
    label: "API / Webhooks",
    src: "/assets/icons/api-webhooks.png",
    brandColor: "#38BDF8",
    category: "devtools",
  },
  {
    id: "obsidian",
    label: "Obsidian",
    src: "/assets/icons/obsidian.svg",
    brandColor: "#7C3AED",
    category: "productivity",
  },
  {
    id: "notion",
    label: "Notion",
    src: "/assets/icons/notion.svg",
    brandColor: "#FFFFFF",
    category: "productivity",
  },
  {
    id: "slack",
    label: "Slack",
    src: "/assets/icons/slack.svg",
    brandColor: "#E01E5A",
    category: "comms",
  },
  {
    id: "zendesk",
    label: "Zendesk",
    src: "/assets/icons/zendesk.svg",
    brandColor: "#00A656",
    category: "comms",
  },
  {
    id: "hubspot",
    label: "HubSpot",
    src: "/assets/icons/hubspot.svg",
    brandColor: "#FF7A59",
    category: "productivity",
  },
  {
    id: "microsoft-teams",
    label: "Microsoft Teams",
    src: "/assets/icons/microsoft-teams.png",
    brandColor: "#6264A7",
    category: "comms",
  },
  {
    id: "discord",
    label: "Discord",
    src: "/assets/icons/discord.svg",
    brandColor: "#5865F2",
    category: "comms",
  },
  {
    id: "vercel",
    label: "Vercel",
    src: "/assets/icons/vercel.svg",
    brandColor: "#FFFFFF",
    category: "infra",
  },
  {
    id: "railway",
    label: "Railway",
    src: "/assets/icons/railway.svg",
    brandColor: "#C084FC",
    category: "infra",
  },
  {
    id: "supabase",
    label: "Supabase",
    src: "/assets/icons/supabase.svg",
    brandColor: "#3ECF8E",
    category: "data",
  },
  {
    id: "cloudflare",
    label: "Cloudflare",
    src: "/assets/icons/cloudflare.svg",
    brandColor: "#F38020",
    category: "infra",
  },
  {
    id: "nextjs",
    label: "Next.js",
    src: "/assets/icons/nextjs.svg",
    brandColor: "#FFFFFF",
    category: "devtools",
  },
  {
    id: "figma",
    label: "Figma",
    src: "/assets/icons/figma.svg",
    brandColor: "#F24E1E",
    category: "design",
  },
  {
    id: "canva",
    label: "Canva",
    src: "/assets/icons/canva.svg",
    brandColor: "#00C4CC",
    category: "design",
  },
  {
    id: "prisma",
    label: "Prisma",
    src: "/assets/icons/prisma.svg",
    brandColor: "#5A67D8",
    category: "data",
  },
  {
    id: "docker",
    label: "Docker",
    src: "/assets/icons/docker.svg",
    brandColor: "#2496ED",
    category: "infra",
  },
];

export const brandIconsById = Object.fromEntries(
  brandIcons.map((icon) => [icon.id, icon]),
) as Record<BrandIconId, BrandIcon>;

/** @deprecated Prefer `BrandIconId` — kept for existing imports. */
export type ToolId = BrandIconId;
