"use client";

import { ToolIcon } from "@/components/icons/ai/ToolIcon";
import {
  aiTools,
  constellationLayout,
  constellationLayoutMobile,
  type AiTool,
  type ToolId,
} from "@/content/ai-tools";
import { useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";

const PROXIMITY_PX = 130;
const REST_OPACITY = 0.32;

function subscribeFinePointer(onChange: () => void) {
  const media = window.matchMedia("(pointer: fine)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getFinePointer() {
  return window.matchMedia("(pointer: fine)").matches;
}

function subscribeNarrow(onChange: () => void) {
  const media = window.matchMedia("(max-width: 639px)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getNarrow() {
  return window.matchMedia("(max-width: 639px)").matches;
}

const toolsById = Object.fromEntries(aiTools.map((t) => [t.id, t])) as Record<
  ToolId,
  AiTool
>;

/**
 * Floating constellation of real brand icons — no heading, no explainer.
 * Dimmed at rest; proximity tint + hover brand snap with name pill.
 */
export function HeroConstellation({ isRtl }: { isRtl: boolean }) {
  const reduce = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    () => false,
  );
  const narrow = useSyncExternalStore(subscribeNarrow, getNarrow, () => false);
  const stageRef = useRef<HTMLDivElement>(null);
  const iconRefs = useRef<Map<ToolId, HTMLButtonElement>>(new Map());
  const [hoverId, setHoverId] = useState<ToolId | null>(null);
  const [proximity, setProximity] = useState<Partial<Record<ToolId, number>>>(
    {},
  );

  const layout = useMemo(
    () => (narrow ? constellationLayoutMobile : constellationLayout),
    [narrow],
  );

  const onPointerMove = useCallback(
    (event: PointerEvent) => {
      if (!finePointer || reduce) return;
      const next: Partial<Record<ToolId, number>> = {};
      for (const [id, node] of iconRefs.current) {
        const rect = node.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(event.clientX - cx, event.clientY - cy);
        if (dist < PROXIMITY_PX) {
          next[id] = 1 - dist / PROXIMITY_PX;
        }
      }
      setProximity(next);
    },
    [finePointer, reduce],
  );

  const onPointerLeave = useCallback(() => {
    setProximity({});
    setHoverId(null);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !finePointer) return;
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
    return () => {
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [finePointer, onPointerLeave, onPointerMove]);

  return (
    <div
      ref={stageRef}
      id="tools"
      className="hero-constellation pointer-events-none absolute inset-x-[2%] top-[4.5rem] z-[15] h-[6rem] sm:inset-x-auto sm:start-[2%] sm:top-[10%] sm:h-[22%] sm:w-[42%] lg:top-[10%] lg:h-[22%] lg:w-[42%]"
      aria-label="Tools"
    >
      <ul className="relative h-full w-full list-none">
        {layout.map((slot) => {
          const tool = toolsById[slot.id];
          if (!tool) return null;
          const featured = Boolean(tool.featured);
          const hovered = hoverId === tool.id;
          const prox = proximity[tool.id] ?? 0;
          // Mirror within the leading open-sky stage for RTL.
          const x = isRtl ? 100 - slot.x : slot.x;
          // ~28–34px glyphs; Grok Bot slightly larger (~42–46px).
          const size = featured
            ? narrow
              ? 42
              : 46
            : narrow
              ? 28
              : 32;
          const opacity = hovered
            ? 1
            : REST_OPACITY + prox * (0.72 - REST_OPACITY);
          const tint = hovered ? 1 : prox * 0.55;

          return (
            <li
              key={tool.id}
              className="absolute"
              style={{
                left: `${x}%`,
                top: `${slot.y}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <button
                type="button"
                ref={(node) => {
                  if (node) iconRefs.current.set(tool.id, node);
                  else iconRefs.current.delete(tool.id);
                }}
                className={`constellation-orb pointer-events-auto ${
                  featured ? "constellation-orb--featured" : ""
                } ${hovered ? "constellation-orb--hot" : ""} ${
                  reduce ? "" : "constellation-orb--float"
                }`}
                style={
                  {
                    "--orb-brand": tool.brand,
                    "--orb-opacity": opacity,
                    "--orb-tint": tint,
                    "--orb-delay": `${slot.delay}s`,
                    "--orb-duration": `${slot.duration}s`,
                    width: size + 16,
                    height: size + 16,
                  } as CSSProperties
                }
                aria-label={tool.name}
                onPointerEnter={() => setHoverId(tool.id)}
                onPointerLeave={() =>
                  setHoverId((current) => (current === tool.id ? null : current))
                }
                onFocus={() => setHoverId(tool.id)}
                onBlur={() =>
                  setHoverId((current) => (current === tool.id ? null : current))
                }
              >
                {hovered ? (
                  <span className="constellation-pill" aria-hidden>
                    <span
                      className="constellation-pill__dot"
                      style={{ background: tool.brand }}
                    />
                    {tool.name}
                  </span>
                ) : null}
                {featured ? (
                  <span className="constellation-halo" aria-hidden />
                ) : null}
                <span className="constellation-orb__glyph">
                  <ToolIcon
                    id={tool.id}
                    size={size}
                    paintId={`const-${tool.id}`}
                    mode={hovered || tint > 0.35 ? "brand" : "mono"}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
