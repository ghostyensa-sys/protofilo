"use client";

import { AnimatedBrandMark } from "@/components/icons/animated/AnimatedBrandMark";
import {
  aiToolsById,
  constellationLayout,
  constellationLayoutMobile,
  type ToolId,
} from "@/content/ai-tools";
import { useConstellationDirector } from "@/hooks/useConstellationDirector";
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

/** Tight precision spotlight — never foggy. */
const PROXIMITY_PX = 160;
const REST_OPACITY = 0.34;

function subscribeFinePointer(onChange: () => void) {
  const media = window.matchMedia("(pointer: fine)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getFinePointer() {
  return window.matchMedia("(pointer: fine)").matches;
}

function subscribeNarrow(onChange: () => void) {
  const media = window.matchMedia("(max-width: 1023px)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getNarrow() {
  return window.matchMedia("(max-width: 1023px)").matches;
}

/**
 * Floating constellation of real brand icons — no heading, no explainer.
 * Organic free-float across the open middle gap; dimmed at rest; vivid on
 * hover / 160px spotlight. Grok Bot stays slightly featured near center.
 * Idle director wakes 2–3 non-adjacent icons for signature micro-animations.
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
  const [hoverTokens, setHoverTokens] = useState<Partial<Record<ToolId, number>>>(
    {},
  );
  const [proximity, setProximity] = useState<Partial<Record<ToolId, number>>>(
    {},
  );

  const layout = useMemo(
    () => (narrow ? constellationLayoutMobile : constellationLayout),
    [narrow],
  );

  const { activeIds, playTokens } = useConstellationDirector({
    layout,
    enabled: !reduce,
    hoverId,
  });

  const bumpHoverToken = useCallback((id: ToolId) => {
    setHoverTokens((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }, []);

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
      className="hero-constellation pointer-events-none absolute inset-x-[3%] top-[4.75rem] z-[15] h-[9.5rem] sm:h-[11rem] lg:inset-x-auto lg:top-[10%] lg:bottom-[22%] lg:start-[37%] lg:end-[47%] lg:h-auto xl:start-[35%] xl:end-[46%] 2xl:start-[30%] 2xl:end-[44%]"
      aria-label="Tools"
    >
      <ul className="relative h-full w-full list-none">
        {layout.map((slot) => {
          const tool = aiToolsById[slot.id];
          if (!tool) return null;
          const featured = Boolean(tool.featured);
          const hovered = hoverId === tool.id;
          const idlePlaying = !reduce && !hovered && activeIds.has(tool.id);
          const playing = !reduce && (hovered || idlePlaying);
          const playKey =
            (hovered ? hoverTokens[tool.id] : playTokens[tool.id]) ?? 0;
          const prox = proximity[tool.id] ?? 0;
          // Mirror within the middle-gap stage for RTL (portrait swaps to leading).
          const x = isRtl ? 100 - slot.x : slot.x;
          const size = featured
            ? narrow
              ? 46
              : 56
            : narrow
              ? 26
              : 32;
          const opacity = hovered
            ? 1
            : idlePlaying
              ? Math.max(REST_OPACITY + 0.5, 0.88)
              : REST_OPACITY + prox * (0.92 - REST_OPACITY);
          const tint = hovered ? 1 : idlePlaying ? 0.75 : prox * 0.85;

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
                  idlePlaying ? "constellation-orb--playing" : ""
                } ${
                  prox > 0.35 && !hovered && !idlePlaying
                    ? "constellation-orb--lit"
                    : ""
                } ${reduce ? "" : "constellation-orb--float"}`}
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
                data-icon-id={tool.id}
                onPointerEnter={() => {
                  setHoverId(tool.id);
                  if (!reduce) bumpHoverToken(tool.id);
                }}
                onPointerLeave={() =>
                  setHoverId((current) =>
                    current === tool.id ? null : current,
                  )
                }
                onFocus={() => {
                  setHoverId(tool.id);
                  if (!reduce) bumpHoverToken(tool.id);
                }}
                onBlur={() =>
                  setHoverId((current) =>
                    current === tool.id ? null : current,
                  )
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
                  <AnimatedBrandMark
                    id={tool.id}
                    size={size}
                    playing={playing}
                    playKey={playKey}
                    priority={featured}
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
