import { about, competencies } from "@/content/site";
import { Reveal } from "../reveal";
import { Section, SectionHeading } from "../section";

export function About() {
  return (
    <Section id="about" subtle>
      <SectionHeading eyebrow="About" title={about.heading} />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">Focus areas</p>
            <ul className="mt-5 space-y-4">
              {about.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <svg
                    className="mt-0.5 size-4 shrink-0 text-[var(--accent)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {competencies.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={i * 60}
            className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition hover:-translate-y-1 hover:border-[var(--border-strong)]"
          >
            <p className="font-mono text-xs text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 text-base font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
