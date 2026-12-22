"use client";

import { useId } from "react";
import { AnimShell } from "./Shell";
import type { AnimIconProps } from "./types";

/** 25. Figma */
export function FigmaIcon(props: AnimIconProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <AnimShell id="figma" {...props}>
      <svg
        className="brand-anim__svg"
        viewBox="0 0 54 80"
        width={props.size}
        height={props.size}
        fill="none"
        aria-hidden
      >
        <defs>
          <clipPath id={`${uid}-clip`}>
            <rect width="53.3333" height="80" fill="white" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${uid}-clip)`}>
          <path
            className="fig-part fig-part--0"
            d="M13.3333 80.0002C20.6933 80.0002 26.6667 74.0268 26.6667 66.6668V53.3335H13.3333C5.97333 53.3335 0 59.3068 0 66.6668C0 74.0268 5.97333 80.0002 13.3333 80.0002Z"
            fill="#0ACF83"
          />
          <path
            className="fig-part fig-part--1"
            d="M0 39.9998C0 32.6398 5.97333 26.6665 13.3333 26.6665H26.6667V53.3332H13.3333C5.97333 53.3332 0 47.3598 0 39.9998Z"
            fill="#A259FF"
          />
          <path
            className="fig-part fig-part--2"
            d="M0 13.3333C0 5.97333 5.97333 0 13.3333 0H26.6667V26.6667H13.3333C5.97333 26.6667 0 20.6933 0 13.3333Z"
            fill="#F24E1E"
          />
          <path
            className="fig-part fig-part--3"
            d="M26.6667 0H40.0001C47.3601 0 53.3334 5.97333 53.3334 13.3333C53.3334 20.6933 47.3601 26.6667 40.0001 26.6667H26.6667V0Z"
            fill="#FF7262"
          />
          <path
            className="fig-part fig-part--4"
            d="M53.3334 39.9998C53.3334 47.3598 47.3601 53.3332 40.0001 53.3332C32.6401 53.3332 26.6667 47.3598 26.6667 39.9998C26.6667 32.6398 32.6401 26.6665 40.0001 26.6665C47.3601 26.6665 53.3334 32.6398 53.3334 39.9998Z"
            fill="#1ABCFE"
          />
        </g>
      </svg>
    </AnimShell>
  );
}

/** 26. Canva */
export function CanvaIcon(props: AnimIconProps) {
  const uid = useId().replace(/:/g, "");
  return (
    <AnimShell id="canva" {...props}>
      <span className="brand-anim__safe" style={{ borderRadius: "50%" }}>
        <svg
          className="brand-anim__svg"
          viewBox="0 0 80 80"
          width={props.size}
          height={props.size}
          fill="none"
          aria-hidden
        >
          <defs>
            <radialGradient
              id={`${uid}-0`}
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(15.453 70.9057) rotate(-49.416) scale(61.8733)"
            >
              <stop stopColor="#6420FF" />
              <stop offset="1" stopColor="#6420FF" stopOpacity="0" />
            </radialGradient>
            <radialGradient
              id={`${uid}-1`}
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(21.1788 9.09457) rotate(54.703) scale(69.7735)"
            >
              <stop stopColor="#00C4CC" />
              <stop offset="1" stopColor="#00C4CC" stopOpacity="0" />
            </radialGradient>
            <clipPath id={`${uid}-clip`}>
              <rect width="80" height="80" fill="white" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${uid}-clip)`}>
            <g className="canva-disc">
              <path
                d="M40 80C62.0914 80 80 62.0914 80 40C80 17.9086 62.0914 0 40 0C17.9086 0 0 17.9086 0 40C0 62.0914 17.9086 80 40 80Z"
                fill="#7D2AE7"
              />
              <path
                d="M40 80C62.0914 80 80 62.0914 80 40C80 17.9086 62.0914 0 40 0C17.9086 0 0 17.9086 0 40C0 62.0914 17.9086 80 40 80Z"
                fill={`url(#${uid}-0)`}
              />
              <path
                d="M40 80C62.0914 80 80 62.0914 80 40C80 17.9086 62.0914 0 40 0C17.9086 0 0 17.9086 0 40C0 62.0914 17.9086 80 40 80Z"
                fill={`url(#${uid}-1)`}
              />
            </g>
            <path
              className="canva-c"
              d="M57.2691 48.2052C56.939 48.2052 56.6485 48.484 56.3462 49.0928C52.9323 56.0153 47.0358 60.9134 40.2125 60.9134C32.3228 60.9134 27.437 53.7913 27.437 43.9522C27.437 27.2855 36.7232 17.6491 44.8796 17.6491C48.691 17.6491 51.0186 20.0443 51.0186 23.8559C51.0186 28.3796 48.4485 30.7748 48.4485 32.3702C48.4485 33.0864 48.8939 33.5201 49.7773 33.5201C53.3264 33.5201 57.4918 29.4419 57.4918 23.6808C57.4918 18.0947 52.63 13.9888 44.4737 13.9888C30.994 13.9888 19.0142 26.4858 19.0142 43.777C19.0142 57.1614 26.6572 66.0061 38.45 66.0061C50.9668 66.0061 58.2043 53.5526 58.2043 49.5105C58.2043 48.6153 57.7466 48.2052 57.2691 48.2052Z"
              fill="white"
            />
          </g>
        </svg>
        <span className="brand-anim__sheen" />
      </span>
    </AnimShell>
  );
}

/** 27. Notion */
export function NotionIcon(props: AnimIconProps) {
  return (
    <AnimShell id="notion" {...props}>
      <svg
        className="brand-anim__svg notion-cube"
        viewBox="0 0 256 268"
        width={props.size}
        height={props.size}
        aria-hidden
      >
        <path
          fill="#FFF"
          d="M16.092 11.538 164.09.608c18.179-1.56 22.85-.508 34.28 7.801l47.243 33.282C253.406 47.414 256 48.975 256 55.207v182.527c0 11.439-4.155 18.205-18.696 19.24L65.44 267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826 213.814C2.586 205.487 0 199.254 0 191.97V29.726c0-9.352 4.155-17.153 16.092-18.188Z"
        />
        <path
          fill="#000"
          d="M164.09.608 16.092 11.538C4.155 12.573 0 20.374 0 29.726v162.245c0 7.284 2.585 13.516 8.826 21.843l34.789 45.237c5.715 7.284 10.912 8.844 21.825 8.327l171.864-10.404c14.532-1.035 18.696-7.801 18.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37 8.409C186.94.1 182.27-.952 164.09.608ZM69.327 52.22c-14.033.945-17.216 1.159-25.186-5.323L23.876 30.778c-2.06-2.086-1.026-4.69 4.163-5.207l142.274-10.395c11.947-1.043 18.17 3.12 22.842 6.758l24.401 17.68c1.043.525 3.638 3.637.517 3.637L71.146 52.095l-1.819.125Zm-16.36 183.954V81.222c0-6.767 2.077-9.887 8.3-10.413L230.02 60.93c5.724-.517 8.31 3.12 8.31 9.879v153.917c0 6.767-1.044 12.49-10.387 13.008l-161.487 9.361c-9.343.517-13.489-2.594-13.489-10.921ZM212.377 89.53c1.034 4.681 0 9.362-4.681 9.897l-7.783 1.542v114.404c-6.758 3.637-12.981 5.715-18.18 5.715-8.308 0-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1 3.646s0 9.362-12.989 9.362l-35.814 2.077c-1.043-2.086 0-7.284 3.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68 1.55-11.439 8.826-11.965l38.426-2.585 52.958 81.113v-71.76l-13.498-1.552c-1.043-5.733 3.111-9.896 8.3-10.404l35.84-2.087Z"
        />
      </svg>
    </AnimShell>
  );
}

/** 28. Obsidian — keep official multi-facet mark via image + glint overlay for authenticity of complex gradients */
export function ObsidianIcon(props: AnimIconProps) {
  return (
    <AnimShell id="obsidian" {...props}>
      <span className="brand-anim__safe">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/icons/obsidian.svg"
          alt=""
          width={props.size}
          height={props.size}
          className="brand-anim__img"
          draggable={false}
        />
        <span className="obs-glint" />
      </span>
    </AnimShell>
  );
}

/** 29. HubSpot */
export function HubSpotIcon(props: AnimIconProps) {
  return (
    <AnimShell id="hubspot" {...props}>
      <svg
        className="brand-anim__svg hs-mark"
        viewBox="0 0 24 24"
        width={props.size}
        height={props.size}
        aria-hidden
      >
        <path
          fill="#FF7A59"
          d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z"
        />
      </svg>
    </AnimShell>
  );
}

/** 30. Zendesk — four path quarters as two visual halves */
export function ZendeskIcon(props: AnimIconProps) {
  return (
    <AnimShell id="zendesk" {...props}>
      <svg
        className="brand-anim__svg"
        viewBox="0 0 24 24"
        width={props.size}
        height={props.size}
        aria-hidden
      >
        <g className="zd-half zd-half--a">
          <path fill="#00A656" d="M12.914 2.904V16.29L24 2.905H12.914z" />
          <path
            fill="#00A656"
            d="M0 2.906C0 5.966 2.483 8.45 5.543 8.45s5.542-2.484 5.543-5.544H0z"
          />
        </g>
        <g className="zd-half zd-half--b">
          <path fill="#00A656" d="M11.086 7.713L0 21.096h11.086V7.713z" />
          <path
            fill="#00A656"
            d="M18.456 15.553c-3.063 0-5.542 2.48-5.542 5.543H24c0-3.06-2.48-5.543-5.544-5.543z"
          />
        </g>
      </svg>
    </AnimShell>
  );
}
