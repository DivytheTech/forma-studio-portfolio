# FORMA Studio

**A concept website for a fictional architecture and interior design practice.**
Designed and built by [DivytheTech](https://github.com/DivytheTech) as an independent portfolio project.

> **This is a fictional portfolio concept.** FORMA Studio does not exist. Its projects, texts and
> contact details are invented for this demonstration, and the contact form sends nothing.
> **All architectural photography is illustrative:** it shows real buildings by other architects,
> used as stand-ins under the [Unsplash License](https://unsplash.com/license). These buildings are
> not FORMA designs, and no authorship of them is claimed. Photographers are credited on the site's
> `/credits` page and in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). No client, award or result
> shown here is real.

![FORMA Studio home page](portfolio-assets/previews/01-home-desktop.jpg)

## Contents

- [Features](#features)
- [Technologies](#technologies)
- [Screenshots](#screenshots)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Testing](#testing)
- [Deployment](#deployment)
- [Project structure](#project-structure)
- [Credits and licences](#credits-and-licences)

The design rationale and QA results are in the case study, [PROJECT.md](PROJECT.md).

## Features

**Pages**

- **Home:** a full-bleed hero with a masked headline reveal, the studio statement, three featured
  projects in individual editorial compositions, the services and a contact invitation.
- **Projects:** an editorial index with working category filters (Residential, Interiors, Cultural,
  Commercial). The filter has a live result count for screen readers, and a second image crossfades
  in on hover.
- **Project detail (×5):** the hero, an overview, a title-block spec sheet, the concept and
  materials, a photographic sequence and a next-project link.
- **About, Services, Contact, Photo credits** and a custom **404** page.

**Contact form**

- Client-side validation that runs on blur and then live as you type.
- An error summary that takes focus and links to each field.
- A success state, clearly disclosed as a demonstration, with no data sent or stored.

**Design and motion**

- One typeface (Archivo, using its width axis), a material-based palette, an asymmetric 12-column grid.
- Phone layouts composed separately, not shrunk from desktop. The mobile menu traps focus, closes
  with Escape and locks page scrolling.
- Restrained motion that respects `prefers-reduced-motion`. No content waits on an animation.

**Engineering**

- Every page is prerendered at build time.
- Optimised responsive images with blur placeholders.
- Per-page metadata, generated Open Graph images, a sitemap, robots and favicons.
- Semantic, keyboard-accessible markup with a skip link and visible focus states.

## Technologies

| Area | Tools |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components), React 19 |
| Language | TypeScript (strict) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com), with design tokens in `src/app/globals.css` |
| Motion | [Motion for React](https://motion.dev) |
| Icons | [Lucide](https://lucide.dev) |
| Images | `next/image`, [sharp](https://sharp.pixelplumbing.com) for the source images and OG cards |
| Quality | ESLint 10, [Playwright](https://playwright.dev) |

No API keys, paid services or secrets are needed.

## Screenshots

| Home, desktop | Project gallery |
| --- | --- |
| ![Home, desktop](portfolio-assets/previews/01-home-desktop.jpg) | ![Project gallery](portfolio-assets/previews/05-projects-gallery-desktop.jpg) |
| **Project detail** | **Contact** |
| ![Project detail](portfolio-assets/previews/07-project-detail-desktop.jpg) | ![Contact form](portfolio-assets/previews/10-contact-desktop.jpg) |

| Home, mobile | Project, mobile | Menu, mobile | Contact, mobile |
| --- | --- | --- | --- |
| ![Home, mobile](portfolio-assets/previews/03-home-mobile.jpg) | ![Project, mobile](portfolio-assets/previews/09-project-detail-mobile.jpg) | ![Mobile menu](portfolio-assets/previews/12-mobile-menu.jpg) | ![Contact, mobile](portfolio-assets/previews/11-contact-mobile.jpg) |

These are compressed previews. To make full-resolution captures, including full-page versions,
run the site and use `npm run screenshots`.

## Getting started

Requirements: **Node.js 20.9 or newer** and npm.

```bash
git clone https://github.com/DivytheTech/forma-studio-portfolio.git
cd forma-studio-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

To run the production build locally:

```bash
npm run build
npm run start
```

### Environment

Only one optional variable is used. Copy `.env.example` to `.env.local` to change it.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Absolute URL for canonical links, Open Graph tags, sitemap and robots | `https://forma-studio.example` |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Serves the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generates route types, then runs `tsc --noEmit` |
| `npm test` | Playwright tests (builds and serves the site on port 3300) |
| `npm run screenshots` | Captures full-resolution PNGs into `portfolio-assets/` from a running server (`BASE_URL`, default `http://localhost:3000`). These are ignored by Git |
| `npm run previews` | Creates the compressed README previews in `portfolio-assets/previews/` from those PNGs |
| `npm run photos` | Re-downloads and optimises the photographs listed in `src/data/photo-sources.json` |
| `npm run icons` | Regenerates `favicon.ico` and `apple-icon.png` |

The photographs are already committed in `public/images/`, so `npm run photos` is only needed to
change the selection.

## Testing

```bash
npx playwright install chromium   # first run only
npm test
```

The suite runs against the production build in two projects: desktop (1440×900) and a 390px touch
phone. It covers:

- every page renders with a single `h1`, metadata, no broken images, no horizontal overflow and no
  runtime errors;
- navigation, including the mobile menu's focus trap and Escape handling;
- the skip link and the project filters;
- contact form validation, the error summary and the demo success state;
- the 404 page, the sitemap, robots and the Open Graph images.

Latest run: **38 passed, 2 skipped by design**. Two tests apply only to one viewport. TypeScript,
ESLint and the production build all pass.

## Deployment

**Vercel:** import the repository, keep the detected Next.js settings, set
`NEXT_PUBLIC_SITE_URL` to your domain, and deploy.

**Any Node.js host:**

```bash
npm ci
npm run build
npm run start -- --port 3000
```

Serve it behind your reverse proxy. Node is needed at runtime for image optimisation and the
generated Open Graph images, so a purely static export is not supported.

## Project structure

```
src/
  app/                 routes, metadata, sitemap, robots, icons, OG images, 404
  components/          layout, home, projects, project detail, contact, motion, ui
  data/                typed project, site and photo data
  lib/                 metadata and OG-image helpers
public/images/         optimised photographs (Unsplash License)
assets/fonts/          Archivo TTFs for OG image rendering (SIL OFL, licence included)
scripts/               photo, icon, screenshot and preview scripts
tests/                 Playwright tests
portfolio-assets/      README screenshot previews (full-resolution PNGs are generated locally)
```

## Credits and licences

Full sources and licence texts are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

- **Photography (illustrative):** 40 photographs from [Unsplash](https://unsplash.com), used under
  the [Unsplash License](https://unsplash.com/license), which permits copying, modifying and
  distributing, including commercially. They show real buildings by other architects and stand in
  for fictional FORMA projects; they are not FORMA designs. The images were chosen to avoid
  identifiable people, logos and framed or sculptural artworks. Every photographer and source
  page is listed in `src/data/photo-sources.json` and credited on the site's `/credits` page.
- **Typeface:** [Archivo](https://github.com/Omnibus-Type/Archivo) by Omnibus-Type, SIL Open Font
  License 1.1. The licence text is in [`assets/fonts/OFL.txt`](assets/fonts/OFL.txt).
- **Icons:** [Lucide](https://lucide.dev), ISC License. The four icons used derive from Feather (MIT).
- **Brand:** the FORMA name, logo mark and copy were created for this concept. Any resemblance to a
  real practice is unintended.
