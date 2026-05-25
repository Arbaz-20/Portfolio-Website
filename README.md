# Arbaz Khan — Portfolio

A modern, premium, fully responsive personal portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS** and **Framer Motion**. Features dark/light mode, animated gradient backgrounds, scroll-reveal sections, a 3D-tilt project grid, an embedded resume viewer, and a clean contact section with direct links to email & LinkedIn.

## Stack

- Next.js 15 + React 19 (App Router, RSC)
- TypeScript (strict)
- Tailwind CSS 3 (custom theme, dark mode via `class`)
- Framer Motion (scroll reveal, layout, hover/tilt, stagger)
- next-themes (system / light / dark)
- Lucide React (icons)

> No backend, no env vars, no third-party services — the site is fully static and deploys cleanly to Vercel's free tier.

## Project structure

```
src/
├── app/
│   ├── layout.tsx             # Root layout, fonts, SEO metadata, JSON-LD
│   ├── page.tsx               # Composes all sections
│   ├── globals.css            # Tailwind layers + utilities
│   ├── sitemap.ts
│   ├── robots.ts
│   └── manifest.ts
├── components/                # Reusable UI primitives
│   ├── Navbar.tsx             # Sticky, glassy, scroll-aware, active section
│   ├── Footer.tsx
│   ├── ThemeProvider.tsx
│   ├── ThemeToggle.tsx        # Dark / light toggle
│   ├── ScrollProgress.tsx     # Top gradient progress bar
│   ├── BackgroundBlobs.tsx    # Animated gradient orbs + grid
│   ├── SectionHeading.tsx
│   ├── ProjectCard.tsx        # 3D tilt + hover effects
│   ├── SkillBar.tsx           # Animated progress bars
│   ├── TimelineItem.tsx
│   └── ScrollToTop.tsx
├── sections/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Resume.tsx
│   └── Contact.tsx            # Direct links to email + LinkedIn
├── data/                      # Content lives here — edit me!
│   ├── profile.ts
│   ├── skills.ts
│   ├── projects.ts
│   └── experience.ts
├── hooks/
│   └── useActiveSection.ts
└── lib/
    ├── animations.ts          # Framer Motion variants
    └── utils.ts               # cn() helper
```

## 1 · Local setup

```bash
# from D:\Arbaz Portfolio Website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 2 · Add your personal assets

Already in place inside `public/`:

- `public/Arbaz_Khan_Resume.pdf` — your resume
- `public/profile.png` — your headshot

Optional drop-ins:

| File | Where |
| --- | --- |
| `og-image.png` *(recommended)* | `public/og-image.png` — 1200×630 social preview card |
| `favicon.ico` *(optional)* | `public/favicon.ico` |

## 3 · Update your real social links

Open [`src/data/profile.ts`](src/data/profile.ts) and replace these placeholders with the real URLs:

```ts
github:   "https://github.com/<your-handle>",
linkedin: "https://www.linkedin.com/in/<your-handle>",
```

All other personal details (name, title, email, phone, location, summary) are already filled in from your resume.

## 4 · Customize content

- **Projects** → `src/data/projects.ts`
- **Skills / progress bars** → `src/data/skills.ts`
- **Experience & education timeline** → `src/data/experience.ts`
- **Hero highlights** → `src/data/profile.ts`

## 5 · Deploy to Vercel

1. Push this folder to a new GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) → import the repo.
3. **Framework Preset**: Next.js (auto-detected). **Build command**: `next build` (default).
4. Click **Deploy** — no environment variables required.
5. Add your custom domain in Vercel → Settings → Domains.

> Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://arbazkhan.dev`) so the sitemap and Open Graph tags use your real URL instead of the default.

## SEO checklist (already configured)

- ✅ Dynamic `metadata` API (title / description / template)
- ✅ Open Graph + Twitter card tags
- ✅ Canonical URL via `alternates`
- ✅ Robots + Googlebot directives
- ✅ Person JSON-LD structured data
- ✅ `app/sitemap.ts` and `app/robots.ts`
- ✅ `app/manifest.ts` (PWA-ready)
- ✅ Viewport with theme color (light / dark)
- ✅ Skip-to-content link, semantic landmarks, ARIA labels

## Performance notes

- Next.js `<Image>` for the headshot with `priority` + responsive sizes
- `framer-motion` + `lucide-react` listed in `experimental.optimizePackageImports`
- Tailwind purges unused styles (only `src/app` / `src/components` / `src/sections` scanned)
- `prefers-reduced-motion` honored across animations
- Fonts loaded via `next/font` (Inter + JetBrains Mono) with `display: swap`

## Scripts

```bash
npm run dev         # dev server
npm run build       # production build
npm run start       # serve the production build
npm run lint        # eslint
npm run type-check  # tsc --noEmit
```

## License

MIT — but the content (resume, photo, copy) belongs to Arbaz Khan.
