"use client";

import type { ConstellationSlot, ToolId } from "@/content/ai-tools";
import { useEffect, useMemo, useRef, useState } from "react";

const CYCLE_MS_MIN = 5200;
const CYCLE_MS_MAX = 7200;
const PLAY_MS = 3400;
const ADJACENCY_PCT = 18;
const EMPTY_IDS = new Set<ToolId>();

function randBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function isAdjacent(
  a: ConstellationSlot,
  b: ConstellationSlot,
  threshold = ADJACENCY_PCT,
) {
  return Math.hypot(a.x - b.x, a.y - b.y) < threshold;
}

function pickNonAdjacent(
  layout: ConstellationSlot[],
  count: number,
  exclude: Set<ToolId>,
): ToolId[] {
  const pool = layout
    .map((slot) => slot.id)
    .filter((id) => !exclude.has(id))
    .sort(() => Math.random() - 0.5);

  const picked: ToolId[] = [];
  const pickedSlots: ConstellationSlot[] = [];

  for (const id of pool) {
    if (picked.length >= count) break;
    const slot = layout.find((s) => s.id === id);
    if (!slot) continue;
    if (pickedSlots.some((other) => isAdjacent(slot, other))) continue;
    picked.push(id);
    pickedSlots.push(slot);
  }

  return picked;
}

/**
 * Lightweight idle director — wakes 2–3 non-adjacent icons every ~5.2–7.2s
 * for one unhurried signature cycle (~3.4s), then settles.
 */
export function useConstellationDirector({
  layout,
  enabled,
  hoverId,
}: {
  layout: ConstellationSlot[];
  enabled: boolean;
  hoverId: ToolId | null;
}) {
  const [activeIds, setActiveIds] = useState<Set<ToolId>>(() => new Set());
  const [playTokens, setPlayTokens] = useState<Partial<Record<ToolId, number>>>(
    {},
  );
  const hoverRef = useRef(hoverId);

  useEffect(() => {
    hoverRef.current = hoverId;
  }, [hoverId]);

  useEffect(() => {
    if (!enabled || layout.length === 0) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let clearTimer: ReturnType<typeof setTimeout> | null = null;

    const schedule = () => {
      const delay = randBetween(CYCLE_MS_MIN, CYCLE_MS_MAX);
      timer = setTimeout(() => {
        if (cancelled) return;
        const exclude = new Set<ToolId>();
        if (hoverRef.current) exclude.add(hoverRef.current);
        const count = Math.random() < 0.45 ? 2 : 3;
        const next = pickNonAdjacent(layout, count, exclude);
        setActiveIds(new Set(next));
        setPlayTokens((prev) => {
          const copy = { ...prev };
          for (const id of next) {
            copy[id] = (copy[id] ?? 0) + 1;
          }
          return copy;
        });

        clearTimer = setTimeout(() => {
          if (cancelled) return;
          setActiveIds(new Set());
          schedule();
        }, PLAY_MS);
      }, delay);
    };

    schedule();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      if (clearTimer) clearTimeout(clearTimer);
    };
  }, [enabled, layout]);

  const effectiveActive = useMemo(
    () => (enabled ? activeIds : EMPTY_IDS),
    [enabled, activeIds],
  );

  return { activeIds: effectiveActive, playTokens };
}
