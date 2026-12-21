"use client";

import {
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

type SpotlightCardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  as?: "div" | "article" | "a";
  href?: string;
};

export function SpotlightCard({
  children,
  className = "",
  as = "div",
  href,
  ...props
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement>(null);

  function onMove(event: MouseEvent<HTMLElement>) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    node.style.setProperty("--spot-x", `${x}%`);
    node.style.setProperty("--spot-y", `${y}%`);
  }

  const shared = {
    ref: ref as never,
    onMouseMove: onMove,
    className: `spotlight-card ${className}`,
    style: { "--spot-x": "50%", "--spot-y": "40%" } as CSSProperties,
    ...props,
  };

  if (as === "a" && href) {
    return (
      <a href={href} {...shared}>
        {children}
      </a>
    );
  }

  if (as === "article") {
    return <article {...shared}>{children}</article>;
  }

  return <div {...shared}>{children}</div>;
}
