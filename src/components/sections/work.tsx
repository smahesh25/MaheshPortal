import Link from "next/link";
import { projects } from "@/content/site";
import { Reveal } from "../reveal";
import { Section, SectionHeading } from "../section";
import { SpotlightCard } from "../ui/spotlight-card";

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);

function StatusPill({ status }: { status: string }) {
  const tone =
    status === "Production"
      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
      : status === "In development"
        ? "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400"
        : "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-muted";

  return (
    <span className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${tone}`}>{status}</span>
  );
}

export function Work() {
  return (
    <Section id="work">
      <SectionHeading
        eyebrow="Selected work"
        title="Platforms, agents and the teams behind them"
        description="Enterprise AI systems I architected, built or led to production. Client and internal program names are generalized — the architecture, scale and outcomes are not."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {featured.map((project, i) => (
          <Reveal
            as="article"
            key={project.slug}
            delay={i * 70}
            // An odd card count would leave a hole in the 2-col grid, so the
            // last one spans full width when the count is odd.
            className={`h-full ${
              i === featured.length - 1 && featured.length % 2 === 1 ? "lg:col-span-2" : ""
            }`}
          >
            <SpotlightCard className="group corner-ticks flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-7 transition hover:-translate-y-1 hover:border-[var(--border-strong)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                {project.category}
              </span>
              <StatusPill status={project.status} />
            </div>

            <h3 className="mt-4 text-xl font-semibold tracking-tight text-balance">{project.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>

            <p className="mt-5 border-l-2 border-[var(--accent)] pl-4 text-sm leading-relaxed">
              {project.impact}
            </p>

            {project.metrics ? (
              <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-[var(--border)] py-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="sr-only">{metric.label}</dt>
                    <dd>
                      <span className="block font-mono text-base font-semibold tabular-nums">
                        {metric.value}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-subtle">
                        {metric.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <Link
              href={`/work/${project.slug}`}
              className="mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-medium text-[var(--accent)] transition group-hover:gap-2.5"
            >
              Case study
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <span className="sr-only">for {project.title}</span>
            </Link>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Also delivered</h3>
      </Reveal>

      <ul className="mt-5 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {rest.map((project, i) => (
          <Reveal as="li" key={project.slug} delay={i * 50}>
            <Link
              href={`/work/${project.slug}`}
              className="group flex flex-col gap-2 py-5 transition sm:flex-row sm:items-center sm:gap-6"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-base font-medium tracking-tight transition group-hover:text-[var(--accent)]">
                  {project.title}
                </span>
                <span className="mt-1 block text-sm text-muted">{project.category}</span>
              </span>
              <span className="flex items-center gap-3">
                <StatusPill status={project.status} />
                <svg
                  className="size-4 shrink-0 text-subtle transition group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
