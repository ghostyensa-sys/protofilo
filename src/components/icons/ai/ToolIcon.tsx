import type { ToolId } from "@/content/ai-tools";
import {
  siClaude,
  siClaudecode,
  siCloudflare,
  siCursor,
  siDiscord,
  siDocker,
  siFigma,
  siGithub,
  siGoogleappsscript,
  siGooglegemini,
  siHubspot,
  siNextdotjs,
  siNotion,
  siObsidian,
  siPrisma,
  siRailway,
  siSupabase,
  siTelegram,
  siVercel,
  siWhatsapp,
  siZendesk,
} from "simple-icons";

type Props = {
  id: ToolId;
  size?: number;
  className?: string;
  /** Disambiguate SVG gradient / paint ids when the same mark is painted twice. */
  paintId?: string;
  /** `mono` = currentColor; `brand` = true original brand fills. */
  mode?: "mono" | "brand";
};

type PathIcon = { path: string; title: string };

const SIMPLE: Partial<Record<ToolId, PathIcon>> = {
  "google-apps-script": siGoogleappsscript,
  github: siGithub,
  claude: siClaude,
  "claude-code": siClaudecode,
  gemini: siGooglegemini,
  cursor: siCursor,
  telegram: siTelegram,
  whatsapp: siWhatsapp,
  obsidian: siObsidian,
  notion: siNotion,
  zendesk: siZendesk,
  hubspot: siHubspot,
  discord: siDiscord,
  vercel: siVercel,
  railway: siRailway,
  supabase: siSupabase,
  cloudflare: siCloudflare,
  nextjs: siNextdotjs,
  figma: siFigma,
  prisma: siPrisma,
  docker: siDocker,
};

/** Official / recognizable marks not currently shipped by simple-icons. */
const CUSTOM_PATHS: Partial<Record<ToolId, string>> = {
  "grok-bot":
    "M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815",
  chatgpt:
    "M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.53-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.83 2.79a4.5 4.5 0 0 1-6.15-1.64zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L4.01 14a4.5 4.5 0 0 1-1.67-6.1zm16.6 3.86-5.84-3.39 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.66zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.39.68zm1.1-2.37 2.6-1.5 2.61 1.5v3l-2.6 1.5-2.61-1.5z",
  codex:
    "M12 2.5 3.5 7v10L12 21.5 20.5 17V7L12 2.5Zm0 2.2 6.3 3.3v6.5L12 17.8l-6.3-3.3V7.99L12 4.7Z",
  muse: "M4.2 18.5V5.5h3.1l2.9 7.4h.2l2.9-7.4h3.1v13H14V10.2h-.2l-2.6 6.5H9.4L6.8 10.2H6.6V18.5H4.2Z",
  "hermis-agent":
    "M12 2.8c-2.4 0-4.4 1.9-4.4 4.3v1.1H6.2A2.2 2.2 0 0 0 4 10.4v7.2A2.2 2.2 0 0 0 6.2 19.8h11.6a2.2 2.2 0 0 0 2.2-2.2v-7.2a2.2 2.2 0 0 0-2.2-2.2h-1.4V7.1c0-2.4-2-4.3-4.4-4.3Zm0 1.8c1.4 0 2.6 1.1 2.6 2.5v1.1H9.4V7.1c0-1.4 1.2-2.5 2.6-2.5ZM8.2 12.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm7.6 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM9.5 16.4h5v1.5h-5v-1.5Z",
  "api-webhooks":
    "M8.2 4.5a3.3 3.3 0 0 1 3.2 2.6h1.2a4.5 4.5 0 1 0 0 1.8H11.4A3.3 3.3 0 1 1 8.2 4.5Zm7.6 4.2a3.3 3.3 0 0 1 3.1 2.5h1.3a4.5 4.5 0 1 0 0 1.8h-1.3a3.3 3.3 0 1 1-3.1-4.3Zm-7.6 4.4a3.3 3.3 0 0 1 3.2 2.6h1.2a4.5 4.5 0 1 0 0 1.8H11.4A3.3 3.3 0 1 1 8.2 13.1Z",
  slack:
    "M8.5 14.6a1.7 1.7 0 1 1-1.7-1.7h1.7v1.7Zm.9 0a1.7 1.7 0 1 1 3.4 0v-4.3a1.7 1.7 0 1 0-3.4 0v4.3Zm1.7-9.2a1.7 1.7 0 1 1 1.7 1.7V7.1h-1.7Zm0 .9a1.7 1.7 0 1 1 0 3.4h4.3a1.7 1.7 0 1 0 0-3.4H11.1Zm9.2 1.7a1.7 1.7 0 1 1-1.7-1.7h1.7Zm-.9 0a1.7 1.7 0 1 1-3.4 0v4.3a1.7 1.7 0 1 0 3.4 0V8.1Zm-1.7 9.2a1.7 1.7 0 1 1-1.7-1.7h1.7Zm0-.9a1.7 1.7 0 1 1 0-3.4h-4.3a1.7 1.7 0 1 0 0 3.4h4.3Z",
  "microsoft-teams":
    "M16.8 8.2h4.1A1.6 1.6 0 0 1 22.5 9.8v5.1a3.1 3.1 0 0 1-3.1 3.1h-.3a2.8 2.8 0 0 0 .4-1.4V9.7c0-.8-.7-1.5-1.5-1.5h-1.2V8.2Zm-5.7-3.5h5.1c.9 0 1.6.7 1.6 1.6v9.7a3.4 3.4 0 0 1-3.4 3.4H9.5a3.4 3.4 0 0 1-3.4-3.4V9.7a3.4 3.4 0 0 1 3.4-3.4h1.6V4.7Zm1.2 5.6v5.8h1.9v-5.8h-1.9ZM3.2 9.5h5.2v8.1H4.8A1.6 1.6 0 0 1 3.2 16V9.5Z",
  canva:
    "M12 2.4c-5.3 0-9.6 3.9-9.6 8.7 0 3.1 1.8 5.8 4.5 7.3-.1.6-.5 2.2-.6 2.5-.1.4.2.4.4.3.2-.1 2.5-1.5 3.3-2 .6.1 1.3.2 2 .2 5.3 0 9.6-3.9 9.6-8.7S17.3 2.4 12 2.4Zm-1.2 12.4c-1.8 0-2.8-.9-2.8-2.2 0-1.9 1.5-3.6 3.5-3.6 1.6 0 2.5.8 2.5 2 0 1.9-1.5 3.8-3.2 3.8Zm4.6 0c-1.5 0-2.4-.9-2.4-2.1 0-1.8 1.3-3.7 3.2-3.7 1.5 0 2.3.8 2.3 2 0 1.9-1.4 3.8-3.1 3.8Z",
};

/** Crisp brand SVG marks — simple-icons paths where available, official customs otherwise. */
export function ToolIcon({
  id,
  size = 28,
  className,
  paintId = "a",
  mode = "mono",
}: Props) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": true as const,
  };

  if (mode === "brand") {
    return <BrandPaint id={id} paintId={paintId} common={common} />;
  }

  const simple = SIMPLE[id];
  const custom = CUSTOM_PATHS[id];
  const d = simple?.path ?? custom;

  if (!d) {
    return (
      <svg {...common} fill="none">
        <circle
          cx="12"
          cy="12"
          r="7"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  return (
    <svg {...common} fill="currentColor">
      <path d={d} />
      {id === "codex" ? (
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      ) : null}
    </svg>
  );
}

function BrandPaint({
  id,
  paintId,
  common,
}: {
  id: ToolId;
  paintId: string;
  common: {
    width: number;
    height: number;
    viewBox: string;
    className?: string;
    "aria-hidden": true;
  };
}) {
  const geminiId = `tool-gemini-${paintId}`;
  const cursorId = `tool-cursor-${paintId}`;

  switch (id) {
    case "gemini":
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={geminiId} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="100%" stopColor="#8E75FF" />
            </linearGradient>
          </defs>
          <path fill={`url(#${geminiId})`} d={siGooglegemini.path} />
        </svg>
      );
    case "cursor":
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={cursorId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <path fill={`url(#${cursorId})`} d={siCursor.path} />
        </svg>
      );
    case "figma":
      return (
        <svg {...common} fill="none">
          <path
            fill="#F24E1E"
            d="M8 24a4 4 0 0 0 4-4v-4H8a4 4 0 1 0 0 8z"
          />
          <path fill="#A259FF" d="M4 16a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" />
          <path fill="#1ABCFE" d="M12 8h4a4 4 0 1 1 0 8h-4V8z" />
          <path fill="#0ACF83" d="M12 0h4a4 4 0 1 1 0 8h-4V0z" />
          <path fill="#F24E1E" d="M8 0a4 4 0 0 0 0 8h4V0H8z" />
        </svg>
      );
    case "slack":
      return (
        <svg {...common} fill="none">
          <path
            fill="#E01E5A"
            d="M8.5 14.6a1.7 1.7 0 1 1-1.7-1.7h1.7v1.7Z"
          />
          <path
            fill="#E01E5A"
            d="M9.4 14.6a1.7 1.7 0 1 1 3.4 0v-4.3a1.7 1.7 0 1 0-3.4 0v4.3Z"
          />
          <path
            fill="#36C5F0"
            d="M11.1 5.4a1.7 1.7 0 1 1 1.7 1.7V7.1h-1.7Z"
          />
          <path
            fill="#36C5F0"
            d="M11.1 6.3a1.7 1.7 0 1 1 0 3.4h4.3a1.7 1.7 0 1 0 0-3.4H11.1Z"
          />
          <path
            fill="#2EB67D"
            d="M20.3 8a1.7 1.7 0 1 1-1.7-1.7h1.7Z"
          />
          <path
            fill="#2EB67D"
            d="M19.4 8a1.7 1.7 0 1 1-3.4 0v4.3a1.7 1.7 0 1 0 3.4 0V8Z"
          />
          <path
            fill="#ECB22E"
            d="M17.7 17.2a1.7 1.7 0 1 1-1.7-1.7h1.7Z"
          />
          <path
            fill="#ECB22E"
            d="M17.7 16.3a1.7 1.7 0 1 1 0-3.4h-4.3a1.7 1.7 0 1 0 0 3.4h4.3Z"
          />
        </svg>
      );
    case "zendesk":
      return (
        <svg {...common} fill="#00A656">
          <path d={siZendesk.path} />
        </svg>
      );
    case "prisma":
      return (
        <svg {...common} fill="#5A67D8">
          <path d={siPrisma.path} />
        </svg>
      );
    case "docker":
      return (
        <svg {...common} fill="#2496ED">
          <path d={siDocker.path} />
        </svg>
      );
    case "railway":
      return (
        <svg {...common} fill="#C084FC">
          <path d={siRailway.path} />
        </svg>
      );
    case "codex":
      return (
        <svg {...common} fill="#10A37F">
          <path d={CUSTOM_PATHS.codex} />
          <circle cx="12" cy="12" r="2.2" fill="#10A37F" />
        </svg>
      );
    default: {
      const simple = SIMPLE[id];
      const custom = CUSTOM_PATHS[id];
      const d = simple?.path ?? custom;
      const brand =
        id === "github" ||
        id === "notion" ||
        id === "vercel" ||
        id === "nextjs" ||
        id === "grok-bot"
          ? "#FFFFFF"
          : id === "claude"
            ? "#D97757"
            : id === "claude-code"
              ? "#E8855E"
              : id === "chatgpt"
                ? "#10A37F"
                : id === "muse"
                  ? "#A855F7"
                  : id === "hermis-agent"
                    ? "#F59E0B"
                    : id === "api-webhooks"
                      ? "#38BDF8"
                      : id === "google-apps-script"
                        ? "#4285F4"
                        : id === "telegram"
                          ? "#26A5E4"
                          : id === "whatsapp"
                            ? "#25D366"
                            : id === "obsidian"
                              ? "#7C3AED"
                              : id === "hubspot"
                                ? "#FF7A59"
                                : id === "microsoft-teams"
                                  ? "#6264A7"
                                  : id === "discord"
                                    ? "#5865F2"
                                    : id === "supabase"
                                      ? "#3ECF8E"
                                      : id === "cloudflare"
                                        ? "#F38020"
                                        : id === "canva"
                                          ? "#00C4CC"
                                          : "#FFFFFF";

      return (
        <svg {...common} fill={brand}>
          {d ? <path d={d} /> : null}
        </svg>
      );
    }
  }
}
