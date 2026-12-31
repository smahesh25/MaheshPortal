import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-muted">{description}</p> : null}
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className = "",
  subtle = false,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  subtle?: boolean;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-20 sm:py-28 ${subtle ? "bg-[var(--bg-subtle)]" : ""} ${className}`}
      style={
        subtle
          ? { borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }
          : undefined
      }
    >
      <div className="container-page">{children}</div>
    </section>
  );
}
