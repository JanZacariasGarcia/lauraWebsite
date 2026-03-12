# Laura Cosgrave — Portfolio 2026

Interactive portfolio website for Laura Cosgrave, NCAD Applied Art — Ceramics and Glass and Visual Culture.

**Series:** Material Familiarity — Beached Assemblage · Mollusk · Reflecting Through Rose-Coloured Glasses · Exhibiting

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Deploy to Vercel

### Option 1 — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Next.js with no extra configuration required.

### Option 2 — Vercel Dashboard

1. Push this repository to GitHub (or GitLab / Bitbucket)
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Click **Deploy** — no build settings need to be changed

The site will be live at your Vercel URL in ~1–2 minutes.

## Project Structure

```
app/
  layout.tsx              — Root layout, fonts & metadata
  page.tsx                — Main page, assembles all sections
  globals.css             — Tailwind v4 theme & custom utilities
  components/
    Navigation.tsx        — Sticky nav with active-section detection
    Hero.tsx              — Full-bleed parallax hero
    About.tsx             — Artist statement, two-column layout
    ProjectSection.tsx    — Reusable project section (text + gallery)
    Gallery.tsx           — Masonry / grid / featured gallery
    Lightbox.tsx          — Full-screen modal with keyboard navigation
    ExhibitingSection.tsx — Horizontal-scroll exhibiting strip
    SectionDivider.tsx    — Animated divider between sections
    Footer.tsx            — Contact & credits
public/
  images/                 — 43 artwork photographs extracted from portfolio PDF
```
