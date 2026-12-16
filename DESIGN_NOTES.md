# Design Notes

## The one style: "Ink & Signal"

A dark-first, editorial developer portfolio. Near-black ink surfaces, one loud
**signal-lime** accent, a soft lime→teal gradient used only for glow and big
display moments, and a warm-paper light theme that keeps the same bones.
Typography does most of the work; cards are quiet and bordered, glass is used
in exactly two places (navbar, hero badge). Motion is paced, not constant.

Why this and not "violet gradient SaaS": lime on ink reads as technical and
confident, it is rare in portfolio templates, and it suits a backend-leaning
full-stack profile (terminal green, status-OK green) without being a hacker
cliché.

## Palette (CSS variables in `src/styles.css`)

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0a0a0f` | `#f6f4ee` | page |
| `--surface` | `#12121a` | `#ffffff` | cards |
| `--surface-2` | `#1a1a25` | `#efece3` | nested / hover |
| `--border` | `rgb(255 255 255 / .09)` | `rgb(10 10 15 / .10)` | hairlines |
| `--text` | `#f2f2f5` | `#12121a` | body (AA on bg) |
| `--text-muted` | `#a1a1b0` | `#55556a` | secondary (AA on bg) |
| `--accent` | `#c6ff3d` | `#c6ff3d` | fills, glows, focus ring |
| `--accent-ink` | `#0a0a0f` | `#0a0a0f` | text placed on accent fills |
| `--accent-text` | `#c6ff3d` | `#3d6600` | accent used as text (AA in both themes) |
| `--grad-a / --grad-b` | `#c6ff3d` / `#2dd4bf` | same | gradient mesh, glow |

Rule: lime is never used as small text on the light theme; `--accent-text`
is used instead, so contrast stays AA.

## Type pairing

- **Display:** Bricolage Grotesque (variable) — characterful, tight, big sizes.
- **Body/UI:** Inter (variable).
- **Mono accents:** JetBrains Mono (variable) — eyebrows, chips, code-ish labels.

All three are self-hosted through `@fontsource-variable/*` (no third-party
font request, `font-display: swap`, latin subset only).

Fluid scale with `clamp()`:

- Hero name: `clamp(2.75rem, 1.2rem + 7.5vw, 8rem)`
- Section titles: `clamp(2rem, 1.2rem + 3.6vw, 4.25rem)`
- Body: `clamp(1rem, .95rem + .2vw, 1.125rem)`

## Spacing, radius, shadow

- 4 px base. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (`--space-1 … --space-10`).
- Section vertical rhythm: `clamp(4rem, 3rem + 6vw, 9rem)`.
- Radius: `--radius-sm 10px`, `--radius 18px`, `--radius-lg 28px`, `--radius-pill 999px`.
- Shadows are soft and tinted: `--shadow-card`, `--shadow-glow` (lime at 18 % alpha).
- Container: `max-width: 1320px`, gutter `clamp(16px, 4vw, 48px)`.

## What I took from each reference

| Reference | What I observed | What I adopted |
|---|---|---|
| **scrolltide.co** | Library of scroll-driven templates; marquee tech strip under the hero, "at a glance" sections that introduce themselves with a counter + eyebrow, one band at a time, big wordmark bleed footers (e.g. "Wordmark Bleed", "Portfolio Close" in its footer catalogue). | One section = one beat. Eyebrow → headline → content, revealed with a short fade/slide-up and staggered children (≈ 80 ms steps, 0.7 s, `power3.out`). A tech marquee directly after the hero. Lenis smooth scroll. No parallax overload: only hero accents and the timeline line are scrubbed. |
| **navbar.gallery** | Catalogue of navbars filed by type: dropdown, full-screen, static, sidebar; styles "Blurred", "Minimal", "Dark", "Animated". Mobile menus are mostly full-screen. | Floating **glass pill** navbar, centered, shrinks on scroll; sliding **active-section indicator** (a pill that translates under the active link); **full-screen animated mobile menu** with staggered links and an animated hamburger → X. |
| **footer.design** | Filters include "Large Type", "Typographic", "Dark", "Bold", "Animated". | **Large-type footer**: CTA headline, nav + social columns, a giant name wordmark that bleeds off the bottom edge, back-to-top button, auto-updating year. |
| **cta.gallery** | Categories: Button, Form, Navigation, Newsletter… CTA collection built around one dominant action. | Contact section opens with a single huge sentence ("Have something to build? Let's talk."), one primary button (email), secondary (LinkedIn/GitHub) clearly lower in hierarchy, then the form. Only one lime-filled button per viewport. |
| **styles.refero.design** | Library of real-site styles distilled to DESIGN.md: palette, type, spacing. Tags like "Cinematic dark", "Non-boring enterprise". | The method: pick one named style and write it down as tokens. Mine is "Ink & Signal" above, with explicit contrast rules per theme. |
| **superhero.io** | **Could not use.** The fetch resolved to an unrelated Australian share-trading site (superhero.com.au), not an illustration library. | Nothing copied. For personality I draw an original geometric "monogram avatar" placeholder in SVG (`LN`), to be replaced by a real photo. |
| **3dicons.co** | 1,400+ renders, stated as CC0 (no attribution required, commercial OK). | Same glossy 3D *look*, but I cannot download the PNGs from this sandbox (network allow-list), so skill/accent icons are **hand-built SVG/CSS "3D-style" glyphs** (layered gradients, inner highlight, soft shadow). If you want the real ones: download from 3dicons.co, drop them in `public/icons/3d/` and point `icon` in `skills.data.ts` at them. |
| **21st.dev** | React + Tailwind components: spotlight cards, bento grids, marquees, shimmer buttons, limelight nav, timelines. | Re-implemented from scratch as Angular standalone components (no React code copied): `SpotlightCard` (pointer-tracked radial gradient), `TiltCard` (transform-only 3D tilt), bento grid for skills, `Marquee` (CSS keyframes, pauses on hover/reduced-motion), shimmer-border primary button, vertical timeline with drawn line. |

## Motion principles

1. Only `transform` and `opacity` animate. No layout properties.
2. GSAP + ScrollTrigger are dynamically imported (`import('gsap')`) in a single `MotionService`, only in the browser, only if `prefers-reduced-motion: no-preference`.
3. If reduced motion is on, or JS fails, content is simply visible: reveal states are applied by JS, never by default CSS (so SSR/no-JS shows everything).
4. Lenis is also dynamic and disabled for reduced motion and for touch devices that already scroll natively well.
5. Cursor-glow is `(hover: hover) and (pointer: fine)` only.
6. No preloader (a preloader costs LCP for no benefit).

## Responsive rules

Mobile first. Breakpoints: `sm 640`, `lg 1024`, `xl 1440` (Tailwind custom). 44 px minimum tap targets. `min-width: 0` on grid children, `overflow-x: clip` on `body`. Landscape phones: hero uses `min-height: 100svh` but drops its vertical padding under `(max-height: 500px)`.
