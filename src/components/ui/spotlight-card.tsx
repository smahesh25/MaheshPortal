"use client";

import { useRef, useState } from "react";

/**
 * Card that renders a soft radial highlight following the pointer.
 * Pointer tracking is skipped on touch/coarse-pointer devices.
 */
export function SpotlightCard({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <Tag
      ref={ref as React.Ref<never>}
      onPointerMove={onMove}
      onPointerLeave={() => setPos(null)}
      className={`group/spot relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={
          pos
            ? {
                background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, var(--glow), transparent 70%)`,
              }
            : undefined
        }
      />
      <div className="relative">{children}</div>
    </Tag>
  );
}
