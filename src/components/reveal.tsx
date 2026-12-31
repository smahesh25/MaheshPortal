"use client";

import { useEffect, useRef, useState } from "react";

type RevealTag = "div" | "section" | "li" | "article";

/**
 * Fades + lifts children into view once, when they first intersect the viewport.
 * The observer is the external system here, so `visible` is only ever set from
 * its callback — never synchronously in the effect body.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: RevealTag;
}) {
  const ref = useRef<HTMLElement | null>(null);
  // Always start hidden so server and client markup agree. Engines without
  // IntersectionObserver are handled in the effect below, which reveals
  // immediately rather than leaving content permanently hidden.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      // No observer support — reveal on the next frame (after hydration, so
      // this is a normal update rather than a hydration mismatch).
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-visible={visible}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </Tag>
  );
}
