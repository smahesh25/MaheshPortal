import { site } from "@/content/site";

const links = [
  {
    label: "LinkedIn",
    href: site.social.linkedin,
    icon: (
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.65h.05A4.17 4.17 0 0 1 17.6 8.7c3.2 0 3.8 2.03 3.8 4.67V21h-4v-6.4c0-1.53-.03-3.5-2.13-3.5-2.14 0-2.47 1.66-2.47 3.38V21h-4V9Z" />
    ),
  },
  {
    label: "GitHub",
    href: site.social.github,
    icon: (
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85l-.01 2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    ),
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          target={link.href.startsWith("mailto:") ? undefined : "_blank"}
          rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          className="grid size-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-muted transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <svg className="size-[18px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {link.icon}
          </svg>
        </a>
      ))}
    </div>
  );
}
