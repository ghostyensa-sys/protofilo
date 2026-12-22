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

/** Evenly space a row across the middle zone with consistent side padding. */
function rowSlots(
  ids: ToolId[],
  y: number,
  padX: number,
  durationBase: number,
  delayStart: number,
): ConstellationSlot[] {
  const n = ids.length;
  const span = 100 - padX * 2;
  return ids.map((id, index) => {
    const t = n === 1 ? 0.5 : index / (n - 1);
    const x = padX + span * t;
    return {
      id,
      x: Number(x.toFixed(2)),
      y,
      delay: Number((delayStart + index * 0.14).toFixed(2)),
      duration: Number((durationBase + (index % 3) * 0.25).toFixed(2)),
    };
  });
}

/**
 * Desktop constellation — intentional staggered rows in the middle zone.
 * Grok Bot sits on the center rail; surrounding rows keep even optical rhythm
 * with clear padding from leading copy and trailing portrait (zero overlap).
 */
export const constellationLayout: ConstellationSlot[] = [
  // Row 1 — infra crown
  ...rowSlots(
    ["github", "cloudflare", "vercel", "nextjs", "docker", "railway"],
    12,
    8,
    6.5,
    0.1,
  ),
  // Row 2 — builders (slightly inset)
  ...rowSlots(
    ["prisma", "figma", "claude", "cursor", "chatgpt", "api-webhooks"],
    31,
    12,
    6.7,
    0.35,
  ),
  // Row 3 — center rail with Grok Bot focal
  ...rowSlots(
    ["notion", "gemini", "grok-bot", "hermis-agent", "obsidian"],
    50,
    10,
    6.9,
    0.55,
  ),
  // Row 4 — product & comms (wider)
  ...rowSlots(
    [
      "microsoft-teams",
      "slack",
      "muse",
      "telegram",
      "discord",
      "supabase",
      "canva",
    ],
    69,
    6,
    7.0,
    0.2,
  ),
  // Row 5 — support & automation base
  ...rowSlots(
    [
      "claude-code",
      "google-apps-script",
      "hubspot",
      "codex",
      "zendesk",
      "whatsapp",
    ],
    88,
    10,
    7.2,
    0.4,
  ),
];

/**
 * Mobile / tablet — same intentional rows, compressed into the upper band.
 */
export const constellationLayoutMobile: ConstellationSlot[] = [
  ...rowSlots(
    ["github", "cloudflare", "vercel", "nextjs", "docker", "railway"],
    10,
    4,
    6.5,
    0.1,
  ),
  ...rowSlots(
    ["prisma", "figma", "claude", "cursor", "chatgpt", "api-webhooks"],
    28,
    6,
    6.7,
    0.35,
  ),
  ...rowSlots(
    ["notion", "gemini", "grok-bot", "hermis-agent", "obsidian"],
    48,
    5,
    6.9,
    0.55,
  ),
  ...rowSlots(
    [
      "microsoft-teams",
      "slack",
      "muse",
      "telegram",
      "discord",
      "supabase",
      "canva",
    ],
    68,
    3,
    7.0,
    0.2,
  ),
  ...rowSlots(
    [
      "claude-code",
      "google-apps-script",
      "hubspot",
      "codex",
      "zendesk",
      "whatsapp",
    ],
    88,
    5,
    7.2,
    0.4,
  ),
];
