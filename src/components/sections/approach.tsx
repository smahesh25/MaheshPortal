import { approach } from "@/content/site";
import { Reveal } from "../reveal";
import { Section, SectionHeading } from "../section";

export function Approach() {
  return (
    <Section id="approach">
      <SectionHeading
        eyebrow="How I work"
        title="A delivery process built for systems that must actually run"
        description="The same sequence whether I'm writing the code or reviewing someone else's — it front-loads the questions that are expensive to answer late."
      />

      <ol className="mt-14 space-y-px overflow-hidden rounded-2xl border border-[var(--border)]">
        {approach.map((item, i) => (
          <Reveal
            as="li"
            key={item.step}
            delay={i * 60}
            className="group relative grid gap-3 bg-[var(--bg-elevated)] p-6 transition hover:bg-[var(--bg-subtle)] sm:grid-cols-[5rem_1fr] sm:gap-8 sm:p-7"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-px scale-y-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-y-100"
            />
            <span className="font-mono text-sm text-[var(--accent)]">{item.step}</span>
            <div>
              <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
