"use client";

import { ToolIcon } from "@/components/icons/ai/ToolIcon";
import { Reveal } from "@/components/motion/Reveal";
import { aiTools, type AiTool } from "@/content/ai-tools";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

const SPRING = { stiffness: 160, damping: 28, mass: 0.45 };

function subscribeFinePointer(onChange: () => void) {
  const media = window.matchMedia("(pointer: fine)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getFinePointer() {
  return window.matchMedia("(pointer: fine)").matches;
}

export function AiTools({ dictionary }: { dictionary: Dictionary }) {
  const reduce = useReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointer,
    () => false,
  );
  const spotlightOn = Boolean(finePointer && !reduce);
  const gridRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hasPointer, setHasPointer] = useState(false);

  const mask = useMotionTemplate`radial-gradient(210px circle at ${x}px ${y}px, #000 0%, #000 30%, transparent 72%)`;
  const glow = useMotionTemplate`radial-gradient(250px circle at ${x}px ${y}px, color-mix(in srgb, var(--spot-cobalt) 18%, transparent) 0%, color-mix(in srgb, var(--spot-crimson) 12%, transparent) 36%, transparent 68%)`;

  const syncMouse = useCallback(
    (clientX: number, clientY: number) => {
      const grid = gridRef.current;
      if (!grid) return;
      const rect = grid.getBoundingClientRect();
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;
      rawX.set(localX);
      rawY.set(localY);
      grid.style.setProperty("--mouse-x", `${localX}px`);
      grid.style.setProperty("--mouse-y", `${localY}px`);
      setHasPointer(true);
    },
    [rawX, rawY],
  );

  useEffect(() => {
    if (!spotlightOn) return;
    const grid = gridRef.current;
    if (!grid) return;

    function onMove(event: PointerEvent) {
      syncMouse(event.clientX, event.clientY);
    }

    function onLeave() {
      setHasPointer(false);
      setActiveId(null);
    }

    grid.addEventListener("pointermove", onMove, { passive: true });
    grid.addEventListener("pointerleave", onLeave);
    return () => {
      grid.removeEventListener("pointermove", onMove);
      grid.removeEventListener("pointerleave", onLeave);
    };
  }, [spotlightOn, syncMouse]);

  return (
    <section id="tools" className="scroll-mt-24 py-16 sm:py-20">
      <div className="frame">
        <Reveal className="mb-10 max-w-2xl">
          <p className="eyebrow mb-3 text-xs text-[var(--muted)]">
            {dictionary.aiTools.eyebrow}
          </p>
          <h2 className="font-display display-tight text-3xl text-[var(--ink)] sm:text-4xl">
            {dictionary.aiTools.title}
          </h2>
          <p className="mt-3 max-w-xl text-[var(--ink-soft)]">
            {dictionary.aiTools.lead}
          </p>
        </Reveal>

        <div
          ref={gridRef}
          className={`tools-spotlight relative ${
            spotlightOn ? "tools-spotlight--live" : "tools-spotlight--static"
          }`}
        >
          {spotlightOn && hasPointer ? (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 opacity-90"
              style={{ background: glow }}
            />
          ) : null}

          <ul className="tools-grid relative z-[1] grid list-none grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {aiTools.map((tool) => (
              <li
                key={tool.id}
                className={tool.featured ? "tools-cell--featured" : undefined}
              >
                <ToolTile
                  tool={tool}
                  active={activeId === tool.id}
                  spotlightOn={spotlightOn}
                  onActivate={() => setActiveId(tool.id)}
                  onDeactivate={() =>
                    setActiveId((current) =>
                      current === tool.id ? null : current,
                    )
                  }
                />
              </li>
            ))}
          </ul>

          {spotlightOn ? (
            <motion.div
              aria-hidden
              className="tools-lit-layer pointer-events-none absolute inset-0 z-[2]"
              style={{
                WebkitMaskImage: hasPointer ? mask : "none",
                maskImage: hasPointer ? mask : "none",
                opacity: hasPointer ? 1 : 0,
              }}
            >
              <ul className="tools-grid grid h-full list-none grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                {aiTools.map((tool) => (
                  <li
                    key={`lit-${tool.id}`}
                    className={tool.featured ? "tools-cell--featured" : undefined}
                  >
                    <div
                      className={`tools-tile tools-tile--lit ${
                        tool.featured ? "tools-tile--featured" : ""
                      }`}
                    >
                      <span className="tools-tile__mark">
                        <ToolIcon
                          id={tool.id}
                          size={tool.featured ? 36 : 26}
                          paintId={`lit-${tool.id}`}
                        />
                      </span>
                      <span className="tools-tile__label">{tool.name}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function ToolTile({
  tool,
  active,
  spotlightOn,
  onActivate,
  onDeactivate,
}: {
  tool: AiTool;
  active: boolean;
  spotlightOn: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  return (
    <button
      type="button"
      className={`tools-tile ${tool.featured ? "tools-tile--featured" : ""} ${
        active ? "tools-tile--active" : ""
      } ${spotlightOn ? "tools-tile--dim" : ""}`}
      onPointerEnter={onActivate}
      onPointerLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      aria-label={tool.name}
    >
      <span className="tools-tile__mark">
        <ToolIcon
          id={tool.id}
          size={tool.featured ? 36 : 26}
          paintId={`base-${tool.id}`}
        />
      </span>
      <span className="tools-tile__label">{tool.name}</span>
    </button>
  );
}
