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

/**
 * Card with razor-sharp 1px specular border that tracks the cursor —
 * no foggy radial fill blob.
 */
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
    // Local coords for the border mask; document --spot-x/--spot-y also drive fixed borders
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    node.style.setProperty("--card-spot-x", `${x}px`);
    node.style.setProperty("--card-spot-y", `${y}px`);
  }

  const shared = {
    ref: ref as never,
    onMouseMove: onMove,
    className: `spotlight-card spot-card ${className}`,
    style: {
      "--card-spot-x": "50%",
      "--card-spot-y": "40%",
    } as CSSProperties,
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
