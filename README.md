# maheshsamudrala.com

Personal portfolio site for Mahesh Babu Samudrala — AI engineering leader and forward deployed engineer.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS v4**. Deploys to Vercel with zero configuration.

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

> **Note on `.npmrc`** — this directory contains an `.npmrc` pointing at an internal
> Artifactory registry. On a corporate network `registry.npmjs.org` may be blocked
> (NXDOMAIN), so `npm install` can fail. If that happens, install from a personal
> network, or temporarily set `registry=https://registry.npmjs.org/`.
> Do not commit internal registry credentials to a public repository.

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build locally
npm run lint       # eslint (next lint was removed in Next 16)
npm run typecheck  # tsc --noEmit
```

## Project structure

```
src/
  app/
    layout.tsx              root layout, metadata, fonts, theme script
    page.tsx                home page (composes all sections)
    globals.css             design tokens + Tailwind theme
    opengraph-image.tsx     generated 1200x630 social card
    sitemap.ts / robots.ts  SEO
    not-found.tsx           404
    work/[slug]/page.tsx    project case studies (static)
    blog/                   writing index + posts (static)
  components/
    ui/
      spotlight-card.tsx    pointer-tracking highlight card
      scroll-progress.tsx   top scroll-progress bar
      marquee.tsx           infinite tech ticker
      gradient-text.tsx     animated gradient headline
      architecture-diagram.tsx  layered system diagram
    header.tsx              sticky nav + mobile sheet + scroll-spy
    footer.tsx
    theme-toggle.tsx        dark/light switch
    theme-script.tsx        pre-paint theme (prevents flash)
    reveal.tsx              scroll-into-view animation
    section.tsx             section + heading primitives
    social-links.tsx
    sections/               hero, about, work, approach, experience, skills, contact
  content/
    site.ts                 ALL profile content — edit here
    posts.ts                blog posts — edit here
public/
  MaheshBabu_Samudrala_Resume.pdf
_source/                    original resume documents (git-ignored, not deployed)
```

## Editing content

Everything on the site is driven by two files — you do not need to touch components to update copy:

- **`src/content/site.ts`** — name, role, tagline, stats, about copy, projects (incl. per-project `metrics` and `architecture` diagrams), delivery `approach`, experience, skills, certifications, tech marquee, nav.
- **`src/content/posts.ts`** — blog posts. Add an object to the `posts` array and the index page, post page, sitemap and static route are generated automatically.

### Before going live

1. **Verify the résumé PDF** — `public/MaheshBabu_Samudrala_Resume.pdf` is served publicly. Confirm it does not contain your phone number or work email, since those were intentionally left off the site.
2. **Stats** — the numbers in `stats` (engineers led, program scope) are derived from the source resume. Confirm they're how you want to state them publicly.
3. **Audit `public/`** — everything in that folder is publicly reachable by direct URL even if nothing links to it. Keep internal certificates, grading reports and employer-branded badges in `_source/` instead.

### Confidentiality

Internal program and product codenames are deliberately genericized throughout `site.ts`. Projects are described by capability, architecture and scale rather than by client or internal project name. Keep that convention when adding new entries.

## Deploying to Vercel

1. Push this directory to a GitHub repository.
2. In Vercel, **Add New → Project** and import the repo. Framework preset is detected as Next.js; no build settings to change.
3. Deploy.
4. **Settings → Domains** → add `maheshsamudrala.com` and `www.maheshsamudrala.com`.
5. At your domain registrar, set the DNS records Vercel shows:
   - `A` record for `@` → `76.76.21.21`
   - `CNAME` for `www` → `cname.vercel-dns.com`

   (Use whatever values the Vercel dashboard displays — they take precedence over the above.)
6. Wait for DNS propagation; Vercel issues the TLS certificate automatically.

The canonical URL is set from `site.url` in `src/content/site.ts`, which drives metadata, the sitemap and `robots.txt`.

## Design notes

- **Theme** — design tokens are CSS custom properties on `:root` / `.dark` in `globals.css`. Dark mode is class-based, defaults to the OS preference, and persists to `localStorage`.
- **Motion** — scroll reveals use `IntersectionObserver` and respect `prefers-reduced-motion`.
- **Accessibility** — skip link, keyboard-visible focus rings, labelled icon buttons, semantic landmarks.
- **Performance** — fully static; the only client components are the header, theme toggle and reveal wrapper.
