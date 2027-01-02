# Skinstric AI

Skinstric AI is a front-end recreation of the Skinstric skin-analysis flow for Brandon's FES Work Experience 3 virtual internship.

This repository is being built day by day. Day 1 covers project setup, shared layout, and the landing and intro screens. Day 2 adds the name and location form with validation. Day 3 completes Phase 1 with the API submit, localStorage, and Back/Proceed. Day 4 starts Phase 2 with gallery upload and the Phase 2 API. Day 5 adds the Phase 2 analysis menu. Day 6 adds the demographics results page. Day 7 polishes the Phase 2 flow.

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
- GSAP (landing fade, hover motion, and page fade-ins)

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

## Day 2 checklist

- [x] Name step (`Introduce Yourself`) then location step (`your city name`)
- [x] Letters-only validation with spaces, hyphens, apostrophes, and periods
- [x] Inline errors that block advancing until the value is valid
- [x] Name and location kept in app state

## Day 3 checklist

- [x] POST `{ name, location }` to the Phase 1 API after a valid city submit
- [x] Loading state, success state, and retry message on failure
- [x] Name, location, and API response saved to localStorage and rehydrated
- [x] Back returns to the previous screen; Proceed appears after a successful submit
- [x] Placeholder `/result` route for the Day 4 upload page
- [x] Day 2 validation and GitHub Pages setup kept in place

## Day 4 checklist

- [x] `/result` camera and gallery options with diamond styling
- [x] Gallery file picker converts the image to base64 and POSTs it to Phase 2
- [x] Preparing-analysis loading state and retry message on failure
- [x] Demographic scores stored in app state and localStorage
- [x] Successful upload routes to `/select`
- [x] Camera option kept as a Phase 3 stub
- [x] GitHub Pages setup left unchanged

## Day 5 checklist

- [x] `/select` analysis menu with A.I. ANALYSIS heading and intro copy
- [x] Four-diamond menu: Demographics, Cosmetic Concerns, Skin Type Details, Weather
- [x] Hover outline diamonds; only Demographics is clickable
- [x] Demographics and Get Summary open `/summary`
- [x] `/summary` reads stored Phase 2 data and redirects to `/result` when it is missing
- [x] Back returns to the upload page
- [x] GitHub Pages setup left unchanged

## Day 6 checklist

- [x] `/summary` demographics layout with Race, Age, and Sex sidebar blocks
- [x] Center prediction and confidence ring; right list sorted descending with 2-decimal percentages
- [x] Sidebar switches category; clicking a score updates the actual value in the sidebar
- [x] Default actual values are the highest-confidence predictions
- [x] User selections persist in localStorage
- [x] Missing Phase 2 data still redirects to `/result`
- [x] Back returns to `/select`; Home returns to `/`
- [x] GitHub Pages setup left unchanged

## Day 7 checklist

- [x] Upload preview appears as soon as an image is chosen and stays visible while it uploads
- [x] File type and 8 MB size checks show a clear error and allow re-picking
- [x] GSAP fade-ins on Phase 2 pages, skipped when `prefers-reduced-motion` is set
- [x] Phase 2 timeout and non-200 responses show a retry message
- [x] Direct `/select` and `/summary` visits without data redirect to the right earlier step
- [x] Phase 1 localStorage data stays intact
- [x] GitHub Pages setup and `404.html` fallback left unchanged

## Later phases

- Day 8: remaining Phase 2 polish
- Days 9-12: Phase 3 selfie capture
- Days 13-14: polish and README
