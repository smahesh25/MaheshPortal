import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, sortedPosts } from "@/content/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on agentic AI systems, the AI-infused SDLC, platform engineering and leading engineering teams.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="pb-24 pt-32 sm:pt-40">
      <div className="container-page max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Writing</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Notes on building AI systems
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Lessons from taking agentic platforms to production, and from leading the teams that build
          them.
        </p>

        <ul className="mt-14 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {sortedPosts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block py-7">
                <div className="flex flex-wrap items-center gap-3 text-xs text-subtle">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="mt-2.5 text-xl font-semibold tracking-tight text-balance transition group-hover:text-[var(--accent)]">
                  {post.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{post.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
