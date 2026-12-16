# Lakshmi Narayana Katikala — Portfolio

Animated, responsive developer portfolio built with **Angular 21** (standalone, signals, zoneless,
incremental hydration), **Tailwind v4** with CSS-variable design tokens, and **GSAP + Lenis**
(lazy-loaded, skipped for reduced motion). Output is a fully **prerendered static site**.

Design rationale and reference-site notes: [DESIGN_NOTES.md](./DESIGN_NOTES.md).

## Run it

```bash
npm install
npm start          # ng serve → http://localhost:4200
npm test           # Angular CLI default runner (Vitest)
npm run build      # prerendered static site → dist/portfolio/browser
npm run preview    # serve the built output locally
```

Node 20.19+ / 22 recommended. `prebuild`/`prestart` regenerate `sitemap.xml` and `robots.txt`.

## Edit your content

Everything is in `src/app/data/` — no component edits needed. Search the repo for `TODO` to
find every spot where real details should be added.

| File | What it controls |
|---|---|
| `profile.data.ts` | Name, role, summary, contact details, nav links, photo, certifications, resume path |
| `skills.data.ts` | Skill groups, icons, marquee |
| `experience.data.ts` | Job timeline and the project cards inside it |
| `projects.data.ts` | Project stories and the `/projects/:slug` case-study pages |
| `site.json` | **`siteUrl`** — set this to your real domain (used for canonical, OG, sitemap, JSON-LD) |

### Add real numbers
Each project has `metrics: []`. Add entries once you have **true** figures. Nothing is invented.

### Add screenshots
Each project has an optional `image?: string`. Drop a file in `public/` (e.g. `public/shots/zestbot.webp`)
and set `image: '/shots/zestbot.webp'`; the code-built mockup is replaced automatically.

### Add GitHub / Live links
Set `links: { github: 'https://…', live: 'https://…' }`. Buttons only render when a link exists.

### Photo and resume
- Photo: put an image in `public/`, set `photo` in `profile.data.ts`.
- Resume: replace `public/Lakshmi-Narayana-Katikala-Resume.pdf` (keep the filename or update `resumeHref`).

## Contact form

The form posts to **Formspree** or **Web3Forms**. Nothing secret is committed.

1. Create a form at [formspree.io](https://formspree.io) (or a key at [web3forms.com](https://web3forms.com)).
2. Edit `src/environments/environment.ts`:
   ```ts
   contact: { provider: 'formspree', formspreeId: 'xyzabcde', web3formsKey: '' }
   ```
   Formspree IDs and Web3Forms access keys are public by design (they ship in client JS), so keeping
   them in the environment file is fine. Never put a private API key here.
3. Until configured, the form shows a clear "not configured" error instead of faking success.

Spam protection: hidden honeypot field plus a minimum-fill-time check.

## Deploy

All three produce the same static output (`dist/portfolio/browser`).

- **Vercel** — import the repo; `vercel.json` is already set up.
- **Netlify** — import the repo; `netlify.toml` is already set up.
- **GitHub Pages** — enable *Settings → Pages → Source: GitHub Actions*; `.github/workflows/deploy.yml` deploys on push to `main`.
  Works for `USER.github.io` or a custom domain. It does **not** support a `/repo-name/` subpath, because assets and in-page links use root-absolute paths.

After deploying, set `siteUrl` in `src/app/data/site.json` and rebuild so canonical URLs, the sitemap and social previews point at the real domain.

## Project layout

```
src/app/
  core/       theme, motion (GSAP/Lenis loader), nav, SEO services
  data/       typed content files (edit these)
  features/   navbar, hero, about, skills, experience, projects, education, contact, footer
  pages/      home, project-detail
  shared/     ui primitives, code-built visuals (mockups, diagrams, donut)
public/       favicons, OG image, fonts, resume placeholder
```

## Accessibility and motion

Skip link, visible focus, AA contrast in both themes, keyboard-operable menu/accordions,
`prefers-reduced-motion` honoured (animation libraries are not even downloaded). Only transform/opacity are animated.
