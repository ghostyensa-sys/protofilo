"use client";

import { useId } from "react";
import { AnimShell } from "./Shell";
import type { AnimIconProps } from "./types";

/** 10. WhatsApp */
export function WhatsAppIcon(props: AnimIconProps) {
  return (
    <AnimShell id="whatsapp" {...props}>
      <span className="brand-anim__safe" style={{ overflow: "visible" }}>
        <svg
          className="brand-anim__svg wa-mark"
          viewBox="0 0 24 24"
          width={props.size}
          height={props.size}
          aria-hidden
        >
          <path
            fill="#25D366"
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
          />
        </svg>
        <span className="wa-dot" />
        <span className="wa-plus">+1</span>
      </span>
    </AnimShell>
  );
}

/** 11. Telegram */
export function TelegramIcon(props: AnimIconProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <AnimShell id="telegram" {...props}>
      <span className="brand-anim__safe" style={{ borderRadius: "50%" }}>
        <svg
          className="brand-anim__svg"
          viewBox="0 0 256 256"
          width={props.size}
          height={props.size}
          aria-hidden
        >
          <defs>
            <linearGradient id={`${uid}-tg`} x1="50%" x2="50%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#2AABEE" />
              <stop offset="100%" stopColor="#229ED9" />
            </linearGradient>
            <clipPath id={`${uid}-clip`}>
              <circle cx="128" cy="128" r="128" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${uid}-clip)`}>
            <path
              fill={`url(#${uid}-tg)`}
              d="M128 0C94.06 0 61.48 13.494 37.5 37.49A128.038 128.038 0 0 0 0 128c0 33.934 13.5 66.514 37.5 90.51C61.48 242.506 94.06 256 128 256s66.52-13.494 90.5-37.49c24-23.996 37.5-56.576 37.5-90.51 0-33.934-13.5-66.514-37.5-90.51C194.52 13.494 161.94 0 128 0Z"
            />
            <path
              className="tg-plane"
              fill="#FFF"
              d="M57.94 126.648c37.32-16.256 62.2-26.974 74.64-32.152 35.56-14.786 42.94-17.354 47.76-17.441 1.06-.017 3.42.245 4.96 1.49 1.28 1.05 1.64 2.47 1.82 3.467.16.996.38 3.266.2 5.038-1.92 20.24-10.26 69.356-14.5 92.026-1.78 9.592-5.32 12.808-8.74 13.122-7.44.684-13.08-4.912-20.28-9.63-11.26-7.386-17.62-11.982-28.56-19.188-12.64-8.328-4.44-12.906 2.76-20.386 1.88-1.958 34.64-31.748 35.26-34.45.08-.338.16-1.598-.6-2.262-.74-.666-1.84-.438-2.64-.258-1.14.256-19.12 12.152-54 35.686-5.1 3.508-9.72 5.218-13.88 5.128-4.56-.098-13.36-2.584-19.9-4.708-8-2.606-14.38-3.984-13.82-8.41.28-2.304 3.46-4.662 9.52-7.072Z"
            />
          </g>
        </svg>
      </span>
    </AnimShell>
  );
}

/** 12. Slack */
export function SlackIcon(props: AnimIconProps) {
  return (
    <AnimShell id="slack" {...props}>
      <svg
        className="brand-anim__svg"
        viewBox="0 0 2447.6 2452.5"
        width={props.size}
        height={props.size}
        aria-hidden
      >
        <g clipRule="evenodd" fillRule="evenodd">
          <path
            className="slack-seg slack-seg--0"
            fill="#36c5f0"
            d="m897.4 0c-135.3.1-244.8 109.9-244.7 245.2-.1 135.3 109.5 245.1 244.8 245.2h244.8v-245.1c.1-135.3-109.5-245.1-244.9-245.3.1 0 .1 0 0 0m0 654h-652.6c-135.3.1-244.9 109.9-244.8 245.2-.2 135.3 109.4 245.1 244.7 245.3h652.7c135.3-.1 244.9-109.9 244.8-245.2.1-135.4-109.5-245.2-244.8-245.3z"
          />
          <path
            className="slack-seg slack-seg--1"
            fill="#2eb67d"
            d="m2447.6 899.2c.1-135.3-109.5-245.1-244.8-245.2-135.3.1-244.9 109.9-244.8 245.2v245.3h244.8c135.3-.1 244.9-109.9 244.8-245.3zm-652.7 0v-654c.1-135.2-109.4-245-244.7-245.2-135.3.1-244.9 109.9-244.8 245.2v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.3z"
          />
          <path
            className="slack-seg slack-seg--2"
            fill="#ecb22e"
            d="m1550.1 2452.5c135.3-.1 244.9-109.9 244.8-245.2.1-135.3-109.5-245.1-244.8-245.2h-244.8v245.2c-.1 135.2 109.5 245 244.8 245.2zm0-654.1h652.7c135.3-.1 244.9-109.9 244.8-245.2.2-135.3-109.4-245.1-244.7-245.3h-652.7c-135.3.1-244.9 109.9-244.8 245.2-.1 135.4 109.4 245.2 244.7 245.3z"
          />
          <path
            className="slack-seg slack-seg--3"
            fill="#e01e5a"
            d="m0 1553.2c-.1 135.3 109.5 245.1 244.8 245.2 135.3-.1 244.9-109.9 244.8-245.2v-245.2h-244.8c-135.3.1-244.9 109.9-244.8 245.2zm652.7 0v654c-.2 135.3 109.4 245.1 244.7 245.3 135.3-.1 244.9-109.9 244.8-245.2v-653.9c.2-135.3-109.4-245.1-244.7-245.3-135.4 0-244.9 109.8-244.8 245.1 0 0 0 .1 0 0"
          />
        </g>
      </svg>
    </AnimShell>
  );
}

/** 13. Microsoft Teams — official SVG with figure groups */
export function TeamsIcon(props: AnimIconProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <AnimShell id="microsoft-teams" {...props}>
      <span className="brand-anim__safe" style={{ overflow: "visible" }}>
        <svg
          className="brand-anim__svg"
          viewBox="4 4 36 38"
          width={props.size}
          height={props.size}
          fill="none"
          aria-hidden
        >
          <defs>
            <radialGradient
              id={`${uid}-a`}
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(13.4784 0 0 33.2694 39.797 22.174)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#A98AFF" />
              <stop offset=".14" stopColor="#8C75FF" />
              <stop offset=".565" stopColor="#5F50E2" />
              <stop offset=".9" stopColor="#3C2CB8" />
            </radialGradient>
            <radialGradient
              id={`${uid}-b`}
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(12.1875 30.39997 -30.74442 12.3256 8.812 16.4)"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#85C2FF" />
              <stop offset=".69" stopColor="#7588FF" />
              <stop offset="1" stopColor="#6459FE" />
            </radialGradient>
            <radialGradient
              id={`${uid}-e`}
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(0 -10 12.6216 0 33 11.571)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".268" stopColor="#6868F7" />
              <stop offset="1" stopColor="#3923B1" />
            </radialGradient>
            <radialGradient
              id={`${uid}-h`}
              cx="0"
              cy="0"
              r="1"
              gradientTransform="matrix(0 -12 15.146 0 18 8.286)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".268" stopColor="#8282FF" />
              <stop offset="1" stopColor="#3923B1" />
            </radialGradient>
            <radialGradient
              id={`${uid}-k`}
              cx="0"
              cy="0"
              r="1"
              gradientTransform="rotate(45 -25.763 16.328) scale(22.6274)"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".047" stopColor="#688EFF" />
              <stop offset=".947" stopColor="#230F94" />
            </radialGradient>
          </defs>
          <g className="teams-fig teams-fig--b">
            <path
              fill={`url(#${uid}-a)`}
              d="M22 20h12a6 6 0 0 1 6 6v10a6 6 0 0 1-12 0V26a6 6 0 0 0-6-6Z"
            />
            <path fill={`url(#${uid}-e)`} d="M33 18a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
          </g>
          <g className="teams-fig teams-fig--a">
            <path
              fill={`url(#${uid}-b)`}
              d="M8 24a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v12a6 6 0 0 0 6 6H18c-5.523 0-10-4.477-10-10v-8Z"
            />
            <path fill={`url(#${uid}-h)`} d="M18 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" />
          </g>
          <rect width="16" height="16" x="4" y="23" fill={`url(#${uid}-k)`} rx="3.25" />
          <path
            fill="#fff"
            d="M15.48 28.105h-2.448v7.466h-2.065v-7.466H8.52V26.43h6.96v1.676Z"
          />
        </svg>
        <span
          className="teams-ping"
          style={{
            position: "absolute",
            top: "58%",
            left: "22%",
            width: 5,
            height: 5,
            borderRadius: "50%",
            background: "#A78BFA",
            boxShadow: "0 0 6px #A78BFA",
            opacity: 0,
            pointerEvents: "none",
          }}
        />
      </span>
    </AnimShell>
  );
}

/** 14. Discord — body + separate eyes */
export function DiscordIcon(props: AnimIconProps) {
  return (
    <AnimShell id="discord" {...props}>
      <svg
        className="brand-anim__svg discord-body"
        viewBox="0 0 256 199"
        width={props.size}
        height={props.size}
        aria-hidden
      >
        <path
          fill="#5865F2"
          d="M216.856 16.597A208.502 208.502 0 0 0 164.042 0c-2.275 4.113-4.933 9.645-6.766 14.046-19.692-2.961-39.203-2.961-58.533 0-1.832-4.4-4.55-9.933-6.846-14.046a207.809 207.809 0 0 0-52.855 16.638C5.618 67.147-3.443 116.4 1.087 164.956c22.169 16.555 43.653 26.612 64.775 33.193A161.094 161.094 0 0 0 79.735 175.3a136.413 136.413 0 0 1-21.846-10.632 108.636 108.636 0 0 0 5.356-4.237c42.122 19.702 87.89 19.702 129.51 0a131.66 131.66 0 0 0 5.355 4.237 136.07 136.07 0 0 1-21.886 10.653c4.006 8.02 8.638 15.67 13.873 22.848 21.142-6.58 42.646-16.637 64.815-33.213 5.316-56.288-9.08-105.09-38.056-148.36Z"
        />
        <ellipse className="discord-eye" cx="85.474" cy="108.915" rx="23.015" ry="26.18" fill="#fff" />
        <ellipse className="discord-eye" cx="170.525" cy="108.915" rx="23.015" ry="26.18" fill="#fff" />
      </svg>
    </AnimShell>
  );
}
