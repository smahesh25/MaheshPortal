import { experience } from "@/content/site";
import { Reveal } from "../reveal";
import { Section, SectionHeading } from "../section";

export function Experience() {
  return (
    <Section id="experience" subtle>
      <SectionHeading
        eyebrow="Experience"
        title="14+ years, from engineer to AI engineering leader"
        description="Enterprise healthcare technology — building teams, platforms and the architecture underneath both."
      />

      <ol className="mt-14 space-y-10 sm:space-y-0">
        {experience.map((role, i) => (
          <Reveal
            as="li"
            key={`${role.org}-${role.period}`}
            delay={i * 70}
            className="relative sm:grid sm:grid-cols-[13rem_1fr] sm:gap-10 sm:pb-12"
          >
            {/* Timeline rail — desktop only */}
            <span
              aria-hidden="true"
              className="absolute left-[13rem] top-2 hidden h-full w-px -translate-x-1/2 bg-[var(--border)] sm:block"
            />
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
                  <li key={point.slice(0, 32)} className="flex gap-3 text-sm leading-relaxed text-muted">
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
    </Section>
  );
}
