import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, posts, sortedPosts } from "@/content/posts";
import { site } from "@/content/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Not found" };

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [site.name],
    },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const index = sortedPosts.findIndex((p) => p.slug === slug);
  const next = sortedPosts[(index + 1) % sortedPosts.length];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <article className="pb-24 pt-32 sm:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="container-page max-w-2xl">
        <Link
          href="/blog"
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
          All writing
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-subtle">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>

        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted">{post.description}</p>

        <div className="mt-10 border-t border-[var(--border)] pt-10">
          {post.body.map((block) =>
            block.startsWith("## ") ? (
              <h2
                key={block.slice(0, 40)}
                className="mt-10 text-xl font-semibold tracking-tight text-balance first:mt-0"
              >
                {block.replace("## ", "")}
              </h2>
            ) : (
              <p
                key={block.slice(0, 40)}
                className="mt-5 text-base leading-[1.8] text-muted first:mt-0"
              >
                {block}
              </p>
            ),
          )}
        </div>

        <nav className="mt-16 border-t border-[var(--border)] pt-8">
          <Link href={`/blog/${next.slug}`} className="group block">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">Read next</span>
            <span className="mt-2 flex items-center justify-between gap-4">
              <span className="text-lg font-semibold tracking-tight text-balance transition group-hover:text-[var(--accent)]">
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
