"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experience } from "@/content/site";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section";

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  // Draw the rail as the list scrolls through the viewport.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-[var(--bg-subtle)] py-20 sm:py-28"
      style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="14+ years, from engineer to AI engineering leader"
          description="Enterprise healthcare technology — building teams, platforms and the architecture underneath both."
        />

        <ol ref={ref} className="relative mt-14 space-y-10 sm:space-y-0">
          {/* Animated rail (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-[13rem] top-2 hidden h-full w-px -translate-x-1/2 bg-[var(--border)] sm:block"
          >
            <motion.div
              style={{ scaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-[var(--accent)] to-emerald-400"
            />
          </div>

          {experience.map((role, i) => (
            <Reveal
              as="li"
              key={`${role.org}-${role.period}`}
              delay={i * 70}
              className="relative sm:grid sm:grid-cols-[13rem_1fr] sm:gap-10 sm:pb-12"
            >
              <span
                aria-hidden="true"
                className="absolute left-[13rem] top-2 hidden size-2.5 -translate-x-1/2 rounded-full border-2 border-[var(--bg-subtle)] bg-[var(--accent)] sm:block"
              />

              <div className="sm:pr-8 sm:text-right">
                <p className="font-mono text-xs tracking-wide text-[var(--accent)]">{role.period}</p>
                <p className="mt-1.5 text-xs text-subtle">{role.location}</p>
              </div>

              <div className="mt-3 sm:mt-0 sm:pl-2">
                <h3 className="text-lg font-semibold tracking-tight text-balance">{role.title}</h3>
                <p className="mt-1 text-sm text-muted">
                  {role.org}
                  {role.teamSize ? <span className="text-subtle"> · {role.teamSize}</span> : null}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {role.points.map((point) => (
                    <li
                      key={point.slice(0, 32)}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-[var(--fg-subtle)]"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
