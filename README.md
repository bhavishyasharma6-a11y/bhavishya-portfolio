# Bhavishya — Portfolio V5

Minimalist personal portfolio built with **Astro 5** and **TypeScript** for **Bhavishya** (Prince Edward Island, Canada).

## Key Configuration (`src/data/siteConfig.ts` & `src/data/projects.ts`)

1. **Contact & Resume Links (`src/data/siteConfig.ts`)**:
   - `email`, `linkedinUrl`, `githubUrl`, and `resumeUrl` default to `""` so unverified or placeholder links are never published.
   - Populate these fields (e.g. place a PDF at `public/resume/Bhavishya-Resume.pdf` and set `resumeUrl: "/resume/Bhavishya-Resume.pdf"`) when ready to display them.
2. **Projects (`src/data/projects.ts`)**:
   - Contains the 6 curated projects with dedicated pages at `/projects/<slug>/`.
   - Private reference drafts from earlier versions remain isolated in `src/data/projectDrafts.ts` and are not published.

## Commands

- `npm run dev` — Start local development server
- `npm run typecheck` — Run `astro check` and `tsc --noEmit`
- `npm run build` — Build static production output to `dist/`
- `npm run preview` — Preview the production build locally
