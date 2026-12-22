"use client";

import "./brand-anims.css";

import {
  ChatGptIcon,
  ClaudeCodeIcon,
  ClaudeIcon,
  CodexIcon,
  CursorIcon,
  GeminiIcon,
  GrokBotIcon,
} from "./AiIcons";
import {
  DiscordIcon,
  SlackIcon,
  TeamsIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "./CommsIcons";
import {
  CanvaIcon,
  FigmaIcon,
  HubSpotIcon,
  NotionIcon,
  ObsidianIcon,
  ZendeskIcon,
} from "./DesignIcons";
import {
  CloudflareIcon,
  DockerIcon,
  GitHubIcon,
  GoogleAppsScriptIcon,
  NextjsIcon,
  PrismaIcon,
  RailwayIcon,
  SupabaseIcon,
  VercelIcon,
} from "./DevIcons";
import { RasterCharm } from "./RasterCharm";
import type { AnimatedBrandMarkProps } from "./types";
import { brandIconsById } from "@/data/brand-icons";

/**
 * Bespoke animated brand mark for the MIRAGE hero constellation.
 * Uses official SVG paths (or HD PNG assets) — never cheap redraws.
 */
export function AnimatedBrandMark({
  id,
  size = 28,
  playing,
  playKey,
  priority,
  className,
}: AnimatedBrandMarkProps) {
  const common = { size, playing, playKey, className };

  switch (id) {
    case "grok-bot":
      return <GrokBotIcon {...common} />;
    case "claude-code":
      return <ClaudeCodeIcon {...common} />;
    case "claude":
      return <ClaudeIcon {...common} />;
    case "gemini":
      return <GeminiIcon {...common} />;
    case "chatgpt":
      return <ChatGptIcon {...common} />;
    case "codex":
      return <CodexIcon {...common} />;
    case "cursor":
      return <CursorIcon {...common} />;
    case "muse":
      return (
        <RasterCharm
          id="muse"
          src={brandIconsById.muse.src}
          priority={priority}
          {...common}
        />
      );
    case "hermis-agent":
      return (
        <RasterCharm
          id="hermis-agent"
          src={brandIconsById["hermis-agent"].src}
          priority={priority}
          {...common}
        />
      );
    case "whatsapp":
      return <WhatsAppIcon {...common} />;
    case "telegram":
      return <TelegramIcon {...common} />;
    case "slack":
      return <SlackIcon {...common} />;
    case "microsoft-teams":
      return <TeamsIcon {...common} />;
    case "discord":
      return <DiscordIcon {...common} />;
    case "github":
      return <GitHubIcon {...common} />;
    case "vercel":
      return <VercelIcon {...common} />;
    case "nextjs":
      return <NextjsIcon {...common} />;
    case "railway":
      return <RailwayIcon {...common} />;
    case "supabase":
      return <SupabaseIcon {...common} />;
    case "cloudflare":
      return <CloudflareIcon {...common} />;
    case "docker":
      return <DockerIcon {...common} />;
    case "prisma":
      return <PrismaIcon {...common} />;
    case "api-webhooks":
      return (
        <RasterCharm
          id="api-webhooks"
          src={brandIconsById["api-webhooks"].src}
          priority={priority}
          overlays={
            <>
              <span className="api-ping api-ping--a" />
              <span className="api-ping api-ping--b" />
            </>
          }
          {...common}
        />
      );
    case "google-apps-script":
      return <GoogleAppsScriptIcon {...common} />;
    case "figma":
      return <FigmaIcon {...common} />;
    case "canva":
      return <CanvaIcon {...common} />;
    case "notion":
      return <NotionIcon {...common} />;
    case "obsidian":
      return <ObsidianIcon {...common} />;
    case "hubspot":
      return <HubSpotIcon {...common} />;
    case "zendesk":
      return <ZendeskIcon {...common} />;
    default:
      return null;
  }
}
