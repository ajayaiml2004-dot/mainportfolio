# Ajay Kumar R — Portfolio

A 3D portfolio for **Ajay Kumar R**, Generative AI Developer.

Built with Vite, React, TypeScript, React Three Fiber (Three.js), Tailwind CSS v4 and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open the printed URL (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

The production output goes to `dist/`.

## Editing content

All text and links live in one place: `src/data/portfolio.ts`.

- `profile` — name, role, tagline, bio, email, phone, social links
- `projects` — the four projects, their highlights, tech and links
- `skillGroups` — skills grouped by category
- `education`, `certifications` — About section details

## Design tokens

Defined in `src/index.css` under `@theme`:

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#14161C` | page background |
| `surface` | `#1F232D` | raised surfaces |
| `edge` | `#343A47` | borders and hairlines |
| `bone` | `#EAE6DE` | primary text |
| `haze` | `#8A90A0` | secondary text |
| `lumen` | `#9B8CFF` | accent and 3D key light |
| `ember` | `#E6B980` | 3D rim light only |

Typefaces: Instrument Serif (display) and Schibsted Grotesk (body), self-hosted via Fontsource.

## Assets

- `public/ajay.jpg` — portrait for the About section
- `public/Ajay_Kumar_R_GenAI_Developer_Resume.pdf` — "Download CV"
- `public/favicon.svg` — site icon

## Deploy to GitHub Pages

The site is configured for the project URL `https://ajayaiml2004-dot.github.io/mainportfolio/` (`base: "/mainportfolio/"` in `vite.config.ts`, repo `ajayaiml2004-dot/mainportfolio`).

1. Push this project to the `main` branch of `ajayaiml2004-dot/mainportfolio`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions** (the workflow also asks GitHub to enable Pages automatically).
3. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

If you rename the repo, change `base` in `vite.config.ts` to match the new repo name.

## Accessibility and performance

- `prefers-reduced-motion` is respected: the orb stays still, the load sequence is skipped and expand animations are instant.
- The 3D canvas is lazy-loaded with `React.lazy`, so text renders first.
- Device pixel ratio is capped at 1.5, particle count and geometry detail are reduced on small screens.
- If WebGL is unavailable, a CSS glow remains as a fallback.
