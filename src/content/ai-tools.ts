export type ToolId =
  | "grok-bot"
  | "google-apps-script"
  | "ai-tools"
  | "github"
  | "claude"
  | "gemini"
  | "chatgpt"
  | "codex"
  | "claude-code"
  | "muse"
  | "hermis-agent"
  | "telegram"
  | "whatsapp"
  | "api-webhooks"
  | "obsidian"
  | "slack"
  | "zendesk"
  | "hubspot"
  | "microsoft-teams"
  | "discord"
  | "vercel"
  | "railway"
  | "supabase"
  | "cloudflare";

export type AiTool = {
  id: ToolId;
  name: string;
  featured?: boolean;
};

/**
 * Interactive Tools wall — Grok Bot is intentionally featured.
 */
export const aiTools: AiTool[] = [
  { id: "grok-bot", name: "Grok Bot", featured: true },
  { id: "google-apps-script", name: "Google Apps Script" },
  { id: "ai-tools", name: "AI Tools" },
  { id: "github", name: "GitHub" },
  { id: "claude", name: "Claude" },
  { id: "gemini", name: "Gemini" },
  { id: "chatgpt", name: "ChatGPT" },
  { id: "codex", name: "Codex" },
  { id: "claude-code", name: "Claude Code" },
  { id: "muse", name: "Muse" },
  { id: "hermis-agent", name: "Hermis Agent" },
  { id: "telegram", name: "Telegram" },
  { id: "whatsapp", name: "WhatsApp" },
  { id: "api-webhooks", name: "API / Webhooks" },
  { id: "obsidian", name: "Obsidian" },
  { id: "slack", name: "Slack" },
  { id: "zendesk", name: "Zendesk" },
  { id: "hubspot", name: "HubSpot" },
  { id: "microsoft-teams", name: "Microsoft Teams" },
  { id: "discord", name: "Discord" },
  { id: "vercel", name: "Vercel" },
  { id: "railway", name: "Railway" },
  { id: "supabase", name: "Supabase" },
  { id: "cloudflare", name: "Cloudflare" },
];
