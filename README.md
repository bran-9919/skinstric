# Skinstric AI

Skinstric AI is a front-end recreation of the Skinstric skin-analysis flow for Brandon's FES Work Experience 3 virtual internship.

This repository is being built day by day. Day 1 covers project setup, shared layout, and the landing and intro screens.

## Setup

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

## Stack

- React + Vite
- Tailwind CSS
- React Router
- react-icons
- GSAP (landing fade and hover motion)

## Deployment

- **Vercel:** `vercel.json` rewrites all routes to `index.html` so client-side routing works.
- **GitHub Pages:** `.github/workflows/deploy.yml` builds on push to `main`, copies `dist/index.html` to `dist/404.html`, and publishes `dist`. Vite `base` is `/skinstric/` in GitHub Actions and `/` otherwise. The router uses `import.meta.env.BASE_URL` as its `basename`.

## Day 1 checklist

- [x] Vite + React + Tailwind + React Router + react-icons
- [x] `.gitignore` excludes `node_modules` and `dist`
- [x] Vercel SPA rewrite
- [x] GitHub Pages workflow, `base`, and router `basename`
- [x] Shared header (`SKINSTRIC`, `[ INTRO ]`, `ENTER CODE`)
- [x] Landing screen with diamond motifs, `DISCOVER A.I.`, `TAKE TEST`, and mobile `ENTER EXPERIENCE`
- [x] Intro screen (`/testing`) with analysis diamonds and Back
- [x] Responsive layout at desktop, tablet, and mobile

## Later phases

- Day 2: name + location form with validation
- Day 3: Phase 1 API POST, localStorage, Back/Proceed
- Days 4-8: Phase 2 image upload and demographics
- Days 9-12: Phase 3 selfie capture
- Days 13-14: polish and README
