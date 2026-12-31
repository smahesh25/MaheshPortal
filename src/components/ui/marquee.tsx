/**
 * Infinite horizontal ticker. The track is duplicated so the CSS translate
 * of -50% loops seamlessly. Pauses on hover and under reduced-motion.
 */
export function Marquee({ items }: { items: readonly string[] }) {
  return (
    <div className="marquee-mask relative overflow-hidden py-2">
      <div className="marquee-track flex w-max gap-3">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-3" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span
                key={item}
                className="whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs text-muted"
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
