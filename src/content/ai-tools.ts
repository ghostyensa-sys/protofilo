import {
  brandIcons,
  type BrandIcon,
  type BrandIconId,
} from "@/data/brand-icons";

export type ToolId = BrandIconId;

export type AiTool = {
  id: ToolId;
  name: string;
  /** Primary brand hex used for hover glow / proximity tint. */
  brand: string;
  featured?: boolean;
  src: string;
};

/** Floating hero constellation — Grok Bot is the subtle centerpiece. */
export const aiTools: AiTool[] = brandIcons.map((icon: BrandIcon) => ({
  id: icon.id,
  name: icon.label,
  brand: icon.brandColor,
  featured: icon.featured,
  src: icon.src,
}));

export const aiToolsById = Object.fromEntries(
  aiTools.map((tool) => [tool.id, tool]),
) as Record<ToolId, AiTool>;

export type ConstellationSlot = {
  id: ToolId;
  x: number;
  y: number;
  delay: number;
  duration: number;
};

/**
 * Desktop constellation — organic free-floating anchors across the open
 * middle gap (between leading copy and trailing portrait). Varied offsets /
 * depths; Grok Bot slightly featured near center. Not a rigid grid.
 * Coordinates are % within the middle-gap stage; keep centers well spaced.
 */
export const constellationLayout: ConstellationSlot[] = [
  // Featured centerpiece — slightly larger near the middle of the gap
  { id: "grok-bot", x: 52, y: 46, delay: 0, duration: 6.4 },

  // Drifted upper scatter
  { id: "prisma", x: 10, y: 8, delay: 1.65, duration: 5.9 },
  { id: "cloudflare", x: 24, y: 14, delay: 2.3, duration: 7.0 },
  { id: "github", x: 40, y: 6, delay: 1.6, duration: 5.6 },
  { id: "codex", x: 61, y: 11, delay: 1.7, duration: 5.7 },
  { id: "docker", x: 76, y: 5, delay: 2.05, duration: 7.2 },
  { id: "vercel", x: 90, y: 13, delay: 0.6, duration: 6.0 },

  // Upper-mid — irregular, not aligned under crown
  { id: "google-apps-script", x: 12, y: 27, delay: 1.2, duration: 7.3 },
  { id: "figma", x: 28, y: 34, delay: 1.3, duration: 7.8 },
  { id: "claude", x: 42, y: 24, delay: 0.4, duration: 7.1 },
  { id: "cursor", x: 68, y: 29, delay: 0.8, duration: 5.8 },
  { id: "chatgpt", x: 82, y: 22, delay: 0.3, duration: 7.4 },
  { id: "api-webhooks", x: 92, y: 32, delay: 0.1, duration: 5.4 },

  // Mid band — leave clear air around Grok Bot
  { id: "notion", x: 9, y: 46, delay: 0.2, duration: 5.9 },
  { id: "gemini", x: 22, y: 54, delay: 1.1, duration: 6.8 },
  { id: "nextjs", x: 35, y: 41, delay: 1.8, duration: 7.2 },
  { id: "hermis-agent", x: 71, y: 43, delay: 1.9, duration: 6.1 },
  { id: "obsidian", x: 83, y: 54, delay: 1.4, duration: 6.6 },
  { id: "railway", x: 91, y: 46, delay: 1.55, duration: 5.8 },

  // Lower-mid — staggered product & comms
  { id: "microsoft-teams", x: 10, y: 66, delay: 2.1, duration: 6.5 },
  { id: "slack", x: 24, y: 73, delay: 1.5, duration: 6.9 },
  { id: "muse", x: 38, y: 64, delay: 0.5, duration: 7.6 },
  { id: "telegram", x: 55, y: 70, delay: 2.0, duration: 7.0 },
  { id: "discord", x: 69, y: 62, delay: 0.7, duration: 5.5 },
  { id: "supabase", x: 81, y: 74, delay: 0.9, duration: 6.2 },
  { id: "canva", x: 91, y: 67, delay: 0.85, duration: 6.4 },

  // Sparse base
  { id: "claude-code", x: 15, y: 86, delay: 2.2, duration: 6.3 },
  { id: "hubspot", x: 42, y: 91, delay: 2.4, duration: 6.7 },
  { id: "zendesk", x: 63, y: 84, delay: 0.35, duration: 7.9 },
  { id: "whatsapp", x: 88, y: 90, delay: 1.0, duration: 7.5 },
];

/**
 * Mobile / tablet — same organic constellation, compressed into the upper band
 * above the stacked copy (still free-floating, not a rigid grid).
 */
export const constellationLayoutMobile: ConstellationSlot[] = [
  { id: "grok-bot", x: 50, y: 44, delay: 0, duration: 6.4 },

  { id: "prisma", x: 8, y: 8, delay: 1.65, duration: 5.9 },
  { id: "cloudflare", x: 26, y: 14, delay: 2.3, duration: 7.0 },
  { id: "github", x: 43, y: 6, delay: 1.6, duration: 5.6 },
  { id: "codex", x: 60, y: 12, delay: 1.7, duration: 5.7 },
  { id: "docker", x: 76, y: 7, delay: 2.05, duration: 7.2 },
  { id: "vercel", x: 92, y: 13, delay: 0.6, duration: 6.0 },

  { id: "google-apps-script", x: 10, y: 28, delay: 1.2, duration: 7.3 },
  { id: "figma", x: 26, y: 34, delay: 1.3, duration: 7.8 },
  { id: "claude", x: 40, y: 26, delay: 0.4, duration: 7.1 },
  { id: "cursor", x: 66, y: 30, delay: 0.8, duration: 5.8 },
  { id: "chatgpt", x: 81, y: 24, delay: 0.3, duration: 7.4 },
  { id: "api-webhooks", x: 94, y: 32, delay: 0.1, duration: 5.4 },

  { id: "notion", x: 8, y: 48, delay: 0.2, duration: 5.9 },
  { id: "gemini", x: 24, y: 54, delay: 1.1, duration: 6.8 },
  { id: "nextjs", x: 36, y: 42, delay: 1.8, duration: 7.2 },
  { id: "hermis-agent", x: 68, y: 46, delay: 1.9, duration: 6.1 },
  { id: "obsidian", x: 82, y: 52, delay: 1.4, duration: 6.6 },
  { id: "railway", x: 94, y: 48, delay: 1.55, duration: 5.8 },

  { id: "microsoft-teams", x: 10, y: 68, delay: 2.1, duration: 6.5 },
  { id: "slack", x: 26, y: 74, delay: 1.5, duration: 6.9 },
  { id: "muse", x: 40, y: 66, delay: 0.5, duration: 7.6 },
  { id: "telegram", x: 54, y: 72, delay: 2.0, duration: 7.0 },
  { id: "discord", x: 68, y: 68, delay: 0.7, duration: 5.5 },
  { id: "supabase", x: 82, y: 76, delay: 0.9, duration: 6.2 },
  { id: "canva", x: 94, y: 70, delay: 0.85, duration: 6.4 },

  { id: "claude-code", x: 16, y: 88, delay: 2.2, duration: 6.3 },
  { id: "hubspot", x: 44, y: 92, delay: 2.4, duration: 6.7 },
  { id: "zendesk", x: 62, y: 86, delay: 0.35, duration: 7.9 },
  { id: "whatsapp", x: 86, y: 90, delay: 1.0, duration: 7.5 },
];
