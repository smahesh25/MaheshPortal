import Image from "next/image";
import { site, stats, techMarquee } from "@/content/site";
import { Reveal } from "../reveal";
import { SocialLinks } from "../social-links";
import { GradientText } from "../ui/gradient-text";
import { Marquee } from "../ui/marquee";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-36">
      {/* Layered background: blueprint grid + drifting aurora */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="tech-grid absolute inset-0" />
        <div
          className="aurora absolute left-1/2 top-[-22rem] h-[40rem] w-[58rem] -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, var(--glow) 0%, transparent 62%)" }}
        />
        <div
          className="aurora absolute right-[-12rem] top-[6rem] h-[26rem] w-[26rem] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(16,185,129,0.10) 0%, transparent 65%)",
            animationDelay: "-9s",
          }}
        />
      </div>

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
        <div>
        <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {site.kicker}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-7 text-4xl font-semibold leading-[1.06] tracking-tight text-balance sm:text-6xl lg:text-[3.75rem]">
            <GradientText>I lead AI engineering teams</GradientText>
            <span className="mt-1 block text-muted">— and ship the systems myself.</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-7 text-lg leading-relaxed text-muted">{site.tagline}</p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition hover:opacity-85 active:scale-[0.98]"
            >
              View selected work
              <svg
                className="size-4 transition-transform group-hover:translate-x-0.5"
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
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-6 py-3 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98]"
            >
              Get in touch
            </a>
            <SocialLinks className="sm:ml-2" />
          </div>
        </Reveal>
        </div>

        {/* Portrait — follows the headline on mobile so the message leads. */}
        <Reveal delay={160}>
          <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[22rem] lg:max-w-none">
            {/* Offset arch outline — echoes the frame, adds depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-t-full  opacity-25"
              style={{ borderBottomLeftRadius: "1.5rem", borderBottomRightRadius: "1.5rem" }}
            />
            {/* Arch-framed portrait */}
            <figure
              className="relative overflow-hidden rounded-t-[15%] bg-[var(--bg-subtle)] shadow-2xl ring-1 ring-[var(--border)]"
              style={{ borderBottomLeftRadius: "1.5rem", borderBottomRightRadius: "1.5rem" }}
            >
              <Image
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                width={1000}
                height={1250}
                priority
                sizes="(max-width: 640px) 19rem, (max-width: 1024px) 22rem, 28rem"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              {/* Base gradient ties the photo into the page background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/35 to-transparent"
              />
            </figure>

            {/* Name / role plate overlapping the base of the arch */}
            <div
              className="absolute inset-x-0 bottom-0 z-10 border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-5 py-3.5 shadow-xl backdrop-blur-sm"
              style={{ borderBottomLeftRadius: "1.5rem", borderBottomRightRadius: "1.5rem" }}
            >
              <p className="text-sm font-semibold tracking-tight">{site.name}</p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                AI/ML Engineering Leader · FDE
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container-page">
        <Reveal delay={320}>
          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-[var(--border)] pt-10 sm:gap-x-10 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="relative pl-4">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 h-7 w-px bg-[var(--accent)]"
                />
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-mono text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 block text-sm font-medium">{stat.label}</span>
                  <span className="mt-0.5 block text-xs text-subtle">{stat.detail}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal delay={400} className="mt-14">
        <Marquee items={techMarquee} />
      </Reveal>
    </section>
  );
}
