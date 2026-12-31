import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <p className="font-mono text-sm tracking-[0.2em] text-[var(--accent)]">404</p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
        The link may be out of date, or the page may have moved.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition hover:opacity-85 active:scale-[0.98]"
      >
        Back home
      </Link>
    </div>
  );
}
