export type ToolId =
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

export type AiTool = {
  id: ToolId;
  name: string;
  /** Primary brand hex used for hover glow / proximity tint. */
  brand: string;
  featured?: boolean;
};

/**
 * Floating hero constellation — Grok Bot is the subtle centerpiece.
 * No explanatory copy; icons speak for themselves.
 */
export const aiTools: AiTool[] = [
  { id: "grok-bot", name: "Grok Bot", brand: "#F8FAFC", featured: true },
  { id: "google-apps-script", name: "Google Apps Script", brand: "#4285F4" },
  { id: "github", name: "GitHub", brand: "#FFFFFF" },
  { id: "claude", name: "Claude", brand: "#D97757" },
  { id: "claude-code", name: "Claude Code", brand: "#E8855E" },
  { id: "gemini", name: "Gemini", brand: "#8E75FF" },
  { id: "chatgpt", name: "ChatGPT", brand: "#10A37F" },
  { id: "codex", name: "Codex", brand: "#10A37F" },
  { id: "cursor", name: "Cursor", brand: "#38BDF8" },
  { id: "muse", name: "Muse", brand: "#A855F7" },
  { id: "hermis-agent", name: "Hermis Agent", brand: "#F59E0B" },
  { id: "telegram", name: "Telegram", brand: "#26A5E4" },
  { id: "whatsapp", name: "WhatsApp", brand: "#25D366" },
  { id: "api-webhooks", name: "API / Webhooks", brand: "#38BDF8" },
  { id: "obsidian", name: "Obsidian", brand: "#7C3AED" },
  { id: "notion", name: "Notion", brand: "#FFFFFF" },
  { id: "slack", name: "Slack", brand: "#E01E5A" },
  { id: "zendesk", name: "Zendesk", brand: "#00A656" },
  { id: "hubspot", name: "HubSpot", brand: "#FF7A59" },
  { id: "microsoft-teams", name: "Microsoft Teams", brand: "#6264A7" },
  { id: "discord", name: "Discord", brand: "#5865F2" },
  { id: "vercel", name: "Vercel", brand: "#FFFFFF" },
  { id: "railway", name: "Railway", brand: "#C084FC" },
  { id: "supabase", name: "Supabase", brand: "#3ECF8E" },
  { id: "cloudflare", name: "Cloudflare", brand: "#F38020" },
  { id: "nextjs", name: "Next.js", brand: "#FFFFFF" },
  { id: "figma", name: "Figma", brand: "#F24E1E" },
  { id: "canva", name: "Canva", brand: "#00C4CC" },
  { id: "prisma", name: "Prisma", brand: "#5A67D8" },
  { id: "docker", name: "Docker", brand: "#2496ED" },
];

/**
 * Desktop constellation anchors — % of the hero constellation stage.
 * Kept clear of the trailing-side visor face (roughly x>62 & y>28) and
 * the leading headline/CTA band (x<42 & y>48).
 */
export const constellationLayout: {
  id: ToolId;
  x: number;
  y: number;
  delay: number;
  duration: number;
}[] = [
  { id: "grok-bot", x: 50, y: 22, delay: 0, duration: 6.4 },
  { id: "claude", x: 36, y: 12, delay: 0.4, duration: 7.1 },
  { id: "cursor", x: 62, y: 10, delay: 0.8, duration: 5.8 },
  { id: "gemini", x: 26, y: 24, delay: 1.1, duration: 6.8 },
  { id: "chatgpt", x: 74, y: 18, delay: 0.3, duration: 7.4 },
  { id: "github", x: 44, y: 6, delay: 1.6, duration: 5.6 },
  { id: "supabase", x: 56, y: 36, delay: 0.9, duration: 6.2 },
  { id: "figma", x: 18, y: 14, delay: 1.3, duration: 7.8 },
  { id: "vercel", x: 80, y: 12, delay: 0.6, duration: 6.0 },
  { id: "nextjs", x: 32, y: 36, delay: 1.8, duration: 7.2 },
  { id: "notion", x: 14, y: 32, delay: 0.2, duration: 5.9 },
  { id: "obsidian", x: 86, y: 28, delay: 1.4, duration: 6.6 },
  { id: "telegram", x: 46, y: 40, delay: 2.0, duration: 7.0 },
  { id: "discord", x: 68, y: 32, delay: 0.7, duration: 5.5 },
  { id: "slack", x: 10, y: 44, delay: 1.5, duration: 6.9 },
  { id: "whatsapp", x: 90, y: 40, delay: 1.0, duration: 7.5 },
  { id: "claude-code", x: 28, y: 44, delay: 2.2, duration: 6.3 },
  { id: "codex", x: 70, y: 6, delay: 1.7, duration: 5.7 },
  { id: "muse", x: 20, y: 40, delay: 0.5, duration: 7.6 },
  { id: "hermis-agent", x: 82, y: 22, delay: 1.9, duration: 6.1 },
  { id: "google-apps-script", x: 8, y: 20, delay: 1.2, duration: 7.3 },
  { id: "api-webhooks", x: 92, y: 18, delay: 0.1, duration: 5.4 },
  { id: "hubspot", x: 40, y: 48, delay: 2.4, duration: 6.7 },
  { id: "zendesk", x: 58, y: 48, delay: 0.35, duration: 7.9 },
  { id: "microsoft-teams", x: 6, y: 36, delay: 2.1, duration: 6.5 },
  { id: "railway", x: 94, y: 34, delay: 1.55, duration: 5.8 },
  { id: "cloudflare", x: 24, y: 6, delay: 2.3, duration: 7.0 },
  { id: "canva", x: 76, y: 40, delay: 0.85, duration: 6.4 },
  { id: "prisma", x: 12, y: 8, delay: 1.65, duration: 5.9 },
  { id: "docker", x: 88, y: 8, delay: 2.05, duration: 7.2 },
];

/** Mobile cluster — compact, non-overlapping, above the portrait. */
export const constellationLayoutMobile: {
  id: ToolId;
  x: number;
  y: number;
  delay: number;
  duration: number;
}[] = [
  { id: "grok-bot", x: 50, y: 22, delay: 0, duration: 6.4 },
  { id: "claude", x: 28, y: 12, delay: 0.4, duration: 7.1 },
  { id: "cursor", x: 72, y: 12, delay: 0.8, duration: 5.8 },
  { id: "gemini", x: 18, y: 28, delay: 1.1, duration: 6.8 },
  { id: "chatgpt", x: 82, y: 28, delay: 0.3, duration: 7.4 },
  { id: "github", x: 42, y: 8, delay: 1.6, duration: 5.6 },
  { id: "supabase", x: 58, y: 34, delay: 0.9, duration: 6.2 },
  { id: "figma", x: 12, y: 16, delay: 1.3, duration: 7.8 },
  { id: "vercel", x: 88, y: 16, delay: 0.6, duration: 6.0 },
  { id: "nextjs", x: 34, y: 36, delay: 1.8, duration: 7.2 },
  { id: "notion", x: 66, y: 8, delay: 0.2, duration: 5.9 },
  { id: "obsidian", x: 22, y: 42, delay: 1.4, duration: 6.6 },
  { id: "telegram", x: 78, y: 42, delay: 2.0, duration: 7.0 },
  { id: "discord", x: 50, y: 40, delay: 0.7, duration: 5.5 },
  { id: "slack", x: 8, y: 36, delay: 1.5, duration: 6.9 },
  { id: "whatsapp", x: 92, y: 36, delay: 1.0, duration: 7.5 },
  { id: "claude-code", x: 38, y: 48, delay: 2.2, duration: 6.3 },
  { id: "codex", x: 62, y: 48, delay: 1.7, duration: 5.7 },
  { id: "muse", x: 14, y: 50, delay: 0.5, duration: 7.6 },
  { id: "hermis-agent", x: 86, y: 50, delay: 1.9, duration: 6.1 },
  { id: "google-apps-script", x: 6, y: 24, delay: 1.2, duration: 7.3 },
  { id: "api-webhooks", x: 94, y: 24, delay: 0.1, duration: 5.4 },
  { id: "hubspot", x: 30, y: 54, delay: 2.4, duration: 6.7 },
  { id: "zendesk", x: 70, y: 54, delay: 0.35, duration: 7.9 },
  { id: "microsoft-teams", x: 46, y: 56, delay: 2.1, duration: 6.5 },
  { id: "railway", x: 54, y: 14, delay: 1.55, duration: 5.8 },
  { id: "cloudflare", x: 24, y: 4, delay: 2.3, duration: 7.0 },
  { id: "canva", x: 76, y: 4, delay: 0.85, duration: 6.4 },
  { id: "prisma", x: 10, y: 8, delay: 1.65, duration: 5.9 },
  { id: "docker", x: 90, y: 8, delay: 2.05, duration: 7.2 },
];
