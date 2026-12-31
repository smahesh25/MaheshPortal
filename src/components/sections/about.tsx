import { about, competencies } from "@/content/site";
import { Reveal } from "../reveal";
import { Section, SectionHeading } from "../section";
import { SpotlightCard } from "../ui/spotlight-card";

export function About() {
  const [lead, ...others] = competencies;

  return (
    <Section id="about" subtle>
      <SectionHeading eyebrow="About" title={about.heading} />

      {/* Bento grid: narrative + focus panel + competency tiles */}
      <div className="mt-12 grid auto-rows-auto gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <SpotlightCard className="corner-ticks h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7 sm:p-8">
            <div className="space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={80}>
          <SpotlightCard className="corner-ticks h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7">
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
          </SpotlightCard>
        </Reveal>

        {/* Lead competency spans wide for bento rhythm */}
        <Reveal delay={140} className="lg:col-span-2">
          <SpotlightCard className="corner-ticks h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7">
            <p className="font-mono text-xs text-[var(--accent)]">01</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight">{lead.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{lead.body}</p>
          </SpotlightCard>
        </Reveal>

        {others.map((item, i) => (
          <Reveal key={item.title} delay={200 + i * 60}>
            <SpotlightCard className="corner-ticks h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7">
              <p className="font-mono text-xs text-[var(--accent)]">
                {String(i + 2).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-base font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
