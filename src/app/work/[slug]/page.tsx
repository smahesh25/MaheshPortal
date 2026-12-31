import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { ArchitectureDiagram } from "@/components/ui/architecture-diagram";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Not found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pb-24 pt-32 sm:pt-40">
      <div className="container-page max-w-3xl">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-[var(--accent)]"
        >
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
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          All work
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            {project.category}
          </span>
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-muted">
            {project.status}
          </span>
        </div>

        <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">{project.summary}</p>

        {project.metrics ? (
          <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-[var(--border)] py-6">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt className="sr-only">{metric.label}</dt>
                <dd>
                  <span className="block font-mono text-2xl font-semibold tabular-nums sm:text-3xl">
                    {metric.value}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-subtle">{metric.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">Outcome</p>
          <p className="mt-3 text-base leading-relaxed">{project.impact}</p>
        </div>

        {project.architecture ? (
          <div className="mt-10">
            <ArchitectureDiagram architecture={project.architecture} />
          </div>
        ) : null}

        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
            What I contributed
          </h2>
          <ul className="mt-5 space-y-4">
            {project.contributions.map((item) => (
              <li key={item.slice(0, 32)} className="flex gap-3.5 text-base leading-relaxed text-muted">
                <svg
                  className="mt-1 size-4 shrink-0 text-[var(--accent)]"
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
        </section>

        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Technology</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono text-xs text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-14 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5 text-sm leading-relaxed text-subtle">
          Internal program names, client identifiers and proprietary implementation details are
          omitted. Architecture, scope and outcomes described here are accurate.
        </p>

        <nav className="mt-14 border-t border-[var(--border)] pt-8">
          <Link href={`/work/${next.slug}`} className="group block">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Next project</span>
            <span className="mt-2 flex items-center justify-between gap-4">
              <span className="text-xl font-semibold tracking-tight transition group-hover:text-[var(--accent)]">
                {next.title}
              </span>
              <svg
                className="size-5 shrink-0 text-subtle transition group-hover:translate-x-1 group-hover:text-[var(--accent)]"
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
        </nav>
      </div>
    </article>
  );
}
