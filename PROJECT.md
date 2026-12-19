# FORMA Studio — case study

**Type:** independent concept project, designed and built by DivytheTech
**Scope:** art direction, UX, visual design, front-end development, QA
**Status:** working website, runs locally and deploys to any Node host

> FORMA Studio is a fictional practice, invented for this project. It has no clients, and the
> projects shown are not real commissions. All architectural photography is illustrative: it shows
> real buildings by other architects, used as stand-ins under the Unsplash License and credited on
> the site. Those buildings are not FORMA designs. This study describes design and engineering
> decisions only. It claims no business results.

![Home page on desktop](portfolio-assets/previews/01-home-desktop.jpg)

## The brief

Design and build a website for a small architecture and interior practice that could stand
beside the sites of established studios. It needed to:

- present projects as architecture is presented in print: image first, with room to breathe;
- explain how the studio works and what it offers, without invented credentials;
- give prospective clients a clear way to start a conversation;
- work equally well on a 390px phone and a 1920px display.

## Concept

The studio's line is *Architecture for the long view*: buildings that start on site, reuse
what already exists and age well. The site follows the same idea. It avoids trend decoration
and gives the photographs, the type and the order of the content the main role.

Three references shaped the direction:

1. **Architectural drawings.** Thin rules, a title-block spec sheet, a 404 page drawn as a plan
   of a room with no door.
2. **Swiss editorial layout.** A strict 12-column grid, broken on purpose with asymmetric
   offsets, so each project gets its own composition instead of sitting in a card grid.
3. **Materials.** The palette is taken from plaster, concrete, charcoal and oxidised steel.

## Design decisions

### Colour

| Token | Hex | Use |
| --- | --- | --- |
| Paper | `#eeeae2` | Page background, warm and less stark than white |
| Stone | `#e2ddd3` | Image placeholders, hover fills |
| Ink | `#1e1d1b` | Text, dark sections, footer |
| Graphite | `#57534c` | Secondary text (AA contrast on paper) |
| Rule | `#cfc9bd` | Hairlines and dividers |
| Oxide | `#8a5a3c` | Focus rings and the one accent, used sparingly |

There are no gradients except legibility scrims over photographs, no glow and no glass effects.
Corners stay square throughout, as in a drawing.

### Typography

One family, **Archivo**, loaded as a variable font with both weight and width axes. Display
headings use a condensed width (`font-stretch: 72–75%`) at large fluid sizes, so headlines read
like lettering on a drawing sheet. Body text uses the normal width at a comfortable measure
(under 70 characters). A single family keeps the page calm. The contrast comes from width and
size rather than from a second typeface.

Fluid type utilities (`type-display-xl` to `type-meta`) are defined once in `globals.css` with
`clamp()`, so the scale adapts smoothly between breakpoints.

### Layout

- **Home:** a full-bleed hero photograph. The headline reveals line by line, followed by a short
  studio statement, three featured projects (each in its own composition), a dark band on the
  studio's thinking and services, and a contact invitation.
- **Projects:** an editorial index whose three layouts alternate down the page. The image is
  chosen to fit each layout's orientation, so a portrait photograph is never cropped into a
  landscape frame. On hover-capable devices a second image of the project crossfades in.
- **Project detail:** a hero with the name set over the photograph, an overview beside a
  title-block spec sheet, a dark concept section with the material palette, then a photographic
  sequence of full-width, paired, offset and captioned images. It ends with a large link to the
  next project.
- **About / Services:** philosophy, approach and principles. Four services with scope and
  deliverables, and a six-stage process. The process is numbered because it is a real sequence;
  nothing else on the site is.

### Mobile

The phone layouts are composed for the small screen, not shrunk from desktop:

- The home hero becomes a tall photograph followed by the headline on paper, rather than text
  squeezed over an image.
- The project filter becomes a horizontally scrolling row that bleeds past the page margin.
- The menu is a full-screen dark panel with large links, a clip-path reveal, focus trapping,
  Escape to close and scroll locking.
- Spec sheets, paired images and the footer collapse to single columns with their own spacing.

![Home page on mobile](portfolio-assets/previews/03-home-mobile.jpg)

### Motion

Motion is limited to moments that carry meaning:

- the hero entrance (a slow image scale plus the masked headline lines);
- image reveals as photographs enter the view (a clip-path opening);
- hover states on project images and links;
- the filter's sliding active marker, and list items reflowing when the filter changes;
- the mobile menu opening and closing.

All motion uses `MotionConfig reducedMotion="user"` plus a CSS fallback. Content is visible
without waiting for an animation, and with reduced motion enabled the reveals become simple fades.

## Functionality

- **Category filters** on the projects page (Residential, Interiors, Cultural, Commercial).
  Buttons use `aria-pressed`, project counts are shown, and the result is announced to screen
  readers through a polite live region.
- **Contact form** with client-side validation:
  - Fields validate on blur, then live once touched.
  - A failed submit shows an error summary that takes focus and links to each field.
  - Errors are tied to their inputs with `aria-describedby` and `aria-invalid`.
  - A valid enquiry shows a confirmation that says plainly that no message was sent. A
    "Write another enquiry" button resets the form.
  - The demo disclosure appears **before** the form, not after submission.
- **Photo credits** page listing every image with its photographer and Unsplash source, grouped
  by project.
- **Custom 404** with useful onward links.

## Engineering

| Area | Approach |
| --- | --- |
| Framework | Next.js 16 App Router, Turbopack, Cache Components, strict TypeScript |
| Styling | Tailwind CSS 4, with tokens and utilities centralised in `@theme` |
| Data | Typed project, site and photo modules. Pages render from data, not hard-coded markup |
| Rendering | Every page is prerendered at build time. Project pages use `generateStaticParams` and stream behind `<Suspense>` for instant client navigation |
| Images | Photographs are resized once at source (max 2400px, mozjpeg). `next/image` serves responsive WebP with precomputed blur placeholders and explicit `sizes`, and only the hero is preloaded |
| Fonts | `next/font` self-hosts Archivo with no layout shift. TTF copies are used only for OG image rendering |
| SEO | Per-page titles, descriptions and canonicals. Open Graph and Twitter cards with generated 1200×630 images per project. `sitemap.xml`, `robots.txt`, SVG favicon, ICO and Apple touch icon |
| Accessibility | Semantic landmarks, one `h1` per page, skip link, visible focus rings, keyboard-operable controls, labelled form fields, live regions, `prefers-reduced-motion`, AA text contrast |

## Testing and results

All checks below were run on the final build.

| Check | Result |
| --- | --- |
| `npm run typecheck` | Passes, no errors |
| `npm run lint` | Passes, no warnings |
| `npm run build` | Passes. 25 routes, every page static or partially prerendered |
| Playwright (`npm test`) | **38 passed, 2 skipped by design** (each viewport-specific test runs only where it applies), across a desktop project (1440×900) and a mobile project (390×844, touch) |

The Playwright suite covers:

- each page returns 200, has one `h1`, a title, a canonical link and an OG image, no broken
  images, no horizontal overflow and no runtime errors;
- primary navigation on desktop and through the mobile menu;
- the mobile menu's dialog role, focus trap, Escape to close, focus return and scroll lock;
- the skip link moving focus to the main content;
- project filters, including the screen-reader announcement;
- contact form empty submission, the error summary and its links, email validation, a successful
  demo submission, its focus handling and reset;
- the next-project link, the custom 404, the sitemap, robots and OG image responses.

### Manual review

The site was checked in a real browser at 1920, 1440, 1024, 768 and 390px. Issues found and
fixed during the visual refinement pass:

- Portrait photographs cropped badly in landscape index frames. Images are now chosen by orientation.
- Decorative category badges in the index replaced with a plain definition list.
- The page-intro paragraph dropped below the title on large screens. It now sits on the same row.
- A footer column wrapped onto its own row at 1440px, and the footer wordmark was resized.
- The mobile menu's email address overflowed at 390px. It now wraps on its own line.
- Unit values ("74 m²") broke across lines. They now use non-breaking spaces.
- Page-level Open Graph metadata dropped the shared social image. A metadata helper now keeps it on every page.
- The project route read params outside `<Suspense>`, which blocked instant navigation. The page was split into a shell and streamed content.

### Known limitation

An unknown project URL (for example `/projects/not-a-project`) shows the custom 404 page and is
marked `noindex`, but returns HTTP 200 rather than 404. Next.js 16 sends the status before the
streamed project content calls `notFound()`. This is documented framework behaviour. Unknown
top-level URLs return a true 404.

## Credits

- Illustrative photography from Unsplash (Unsplash License). Photographers are credited per image at
  `/credits`. During a rights review, five photos were replaced: one showed visitors, two showed a
  third-party framed artwork, one showed a signed drawing, and one had a carved sculpture in the
  foreground. No photo now shows identifiable people, logos, or framed or sculptural artworks.
- Archivo by Omnibus-Type (SIL Open Font License). Lucide icons (ISC License, with Feather-derived
  icons under MIT).
- Full sources and licence texts: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Concept, design and development: DivytheTech.

## Screenshots

Compressed previews are in `portfolio-assets/previews/`. Full-resolution PNGs, including
full-page captures, are generated locally with `npm run screenshots` and are not committed.

| Preview | View |
| --- | --- |
| `01-home-desktop.jpg` | Home, desktop |
| `03-home-mobile.jpg` | Home, mobile |
| `05-projects-gallery-desktop.jpg` | Project gallery |
| `07-project-detail-desktop.jpg` | Project detail (Bamboo Court House) |
| `09-project-detail-mobile.jpg` | Project detail, mobile (Terrace Library) |
| `10-contact-desktop.jpg`, `11-contact-mobile.jpg` | Contact |
| `12-mobile-menu.jpg` | Mobile menu |
