import { certifications, education, skillGroups } from "@/content/site";
import { Reveal } from "../reveal";
import { Section, SectionHeading } from "../section";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Capabilities"
        title="The stack I build and lead with"
        description="Hands-on across the AI and platform stack — the tools below are ones I've shipped production systems with, not just evaluated."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal
            key={group.title}
            delay={i * 60}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6"
          >
            <h3 className="text-sm font-semibold tracking-tight">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-muted transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 border-t border-[var(--border)] pt-12 sm:grid-cols-2">
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Certifications</h3>
          <ul className="mt-5 space-y-4">
            {certifications.map((cert) => (
              <li key={cert.title} className="flex items-start justify-between gap-4">
                <span>
                  <span className="block text-sm font-medium">{cert.title}</span>
                  <span className="mt-0.5 block text-xs text-subtle">{cert.issuer}</span>
                </span>
                <span className="font-mono text-xs text-muted">{cert.year}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Education</h3>
          <ul className="mt-5 space-y-4">
            {education.map((item) => (
              <li key={item.degree}>
                <span className="block text-sm font-medium text-balance">{item.degree}</span>
                <span className="mt-0.5 block text-xs text-subtle">
                  {item.school} · {item.location}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
