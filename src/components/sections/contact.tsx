import { site } from "@/content/site";
import { Reveal } from "../reveal";
import { Section } from "../section";
import { SocialLinks } from "../social-links";

export function Contact() {
  return (
    <Section id="contact" subtle>
      <Reveal className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)] px-7 py-14 text-center sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-64 blur-3xl"
          style={{ background: "radial-gradient(ellipse at top, var(--glow) 0%, transparent 70%)" }}
        />

        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Contact</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Let&apos;s build something worth shipping.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
            I&apos;m open to AI leadership and forward-deployed engineering roles, and always happy to
            talk about agentic systems, platform engineering or anything in between.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${site.email}?subject=Hello%20Mahesh`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--fg)] px-6 py-3.5 text-sm font-medium text-[var(--bg)] transition hover:opacity-85 active:scale-[0.98] sm:w-auto"
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2.5" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {site.email}
            </a>
            <a
              href={site.resumePath}
              download
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-3.5 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98] sm:w-auto"
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16" />
              </svg>
              Download résumé
            </a>
          </div>

          <div className="mt-9 flex justify-center">
            <SocialLinks />
          </div>

          <p className="mt-8 text-xs text-subtle">Based in {site.location} · Open to remote</p>
        </div>
      </Reveal>
    </Section>
  );
}
