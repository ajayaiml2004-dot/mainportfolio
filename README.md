# Ajay Kumar R — Portfolio

A minimal, black-themed portfolio for **Ajay Kumar R**, Generative AI Developer.

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4
- Inter Variable + JetBrains Mono (self-hosted via Fontsource)
- React Icons
- Deployed to GitHub Pages via GitHub Actions

## Commands

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Structure

- `src/data/portfolio.ts` — profile, projects, skills, education, certifications and nav links
- `src/App.tsx` — page layout (hero, about, skills, work, contact)
- `src/components/RecruiterPanel.tsx` — interactive "Recruiter in 30 seconds" question panel
- `src/components/ProjectList.tsx` — expandable project list
- `src/components/TechIcon.tsx` — maps tech names to brand icons
- `src/components/Reveal.tsx` — scroll-triggered fade-in wrapper
