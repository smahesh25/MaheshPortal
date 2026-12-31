import type { Architecture } from "@/content/site";

/**
 * Renders a layered architecture as stacked tiers of labelled nodes.
 * Pure CSS/HTML so it stays crisp, themeable and accessible.
 */
export function ArchitectureDiagram({ architecture }: { architecture: Architecture }) {
  return (
    <figure className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-6">
      <figcaption className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">
        Architecture
      </figcaption>

      <div className="mt-5 space-y-3">
        {architecture.layers.map((layer, i) => (
          <div key={layer.name}>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                {layer.name}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {layer.nodes.map((node) => (
                  <li
                    key={node}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs"
                  >
                    {node}
                  </li>
                ))}
              </ul>
            </div>

            {/* Connector between tiers */}
            {i < architecture.layers.length - 1 ? (
              <div aria-hidden="true" className="flex justify-center py-1">
                <svg
                  className="size-4 text-[var(--fg-subtle)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted">{architecture.caption}</p>
    </figure>
  );
}
