# alvinzeneli.com

A minimal, editorial personal site for Alvin Zeneli — About and Contact, nothing else. Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Run it locally

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  layout.tsx        # fonts, global <head> metadata, JSON-LD structured data
  page.tsx           # assembles Nav + Hero(About) + Contact
  globals.css         # base styles, selection color, reduced-motion overrides
  robots.ts            # robots.txt (generated)
  sitemap.ts            # sitemap.xml (generated)
  opengraph-image.tsx    # auto-generated social preview image
  icon.svg                 # favicon (simple "AZ" monogram)
components/
  Nav.tsx             # fixed nav, appears/blurs on scroll
  Hero.tsx            # the About section (name, descriptor, intro copy)
  Contact.tsx          # the closing "Let's connect" section
  TextReveal.tsx         # word-by-word scroll-reveal text animation
  Reveal.tsx               # generic fade+rise scroll reveal
lib/
  content.ts          # ALL editable copy and links live here
```

## Editing your content

Almost everything you'll want to change lives in **`lib/content.ts`**:

- `site` — page title, meta description, canonical URL
- `about` — the descriptor line and the intro paragraphs
- `experience` — your current role plus a list of previous roles (title, company, dates). Each entry has a `description` field left empty for now — fill it in whenever you're ready and it'll appear automatically under that role.
- `skills` — the list of pills shown in Core Skills
- `contact` — heading, subheading, LinkedIn URL, and your email

### Replace the placeholder email

`lib/content.ts` currently has:

```ts
email: "your.email@alvinzeneli.com",
```

Swap that for your real address before deploying — it's used for the "Email" link in Contact (as a `mailto:` link).

### Company logos

Each role's badge already points at a real logo image in `/public/logos` via that role's `logoSrc` in `lib/content.ts`. The `logo` field (an initial + color) is just a fallback used only if `logoSrc` is empty or the image fails to load — so it stays safe to leave in place.

To swap a logo later: replace the file in `/public/logos` (keep the same filename, or update `logoSrc` to point at a new one).

### Add a photo later

The layout already reserves space for a portrait next to the About text on larger screens. To turn it on:

1. Drop an image into `/public`, e.g. `/public/alvin.jpg`.
2. In `lib/content.ts`, set `about.photo.enabled = true` and `about.photo.src = "/alvin.jpg"`.

No other code changes needed — the grid layout and reveal animation are already wired up.

## Design notes

- **Type**: Fraunces (display serif, used for the name and headings) paired with Inter (body/UI).
- **Palette**: warm off-white paper, near-black ink, a muted clay accent used sparingly (hover arrows), all defined in `tailwind.config.ts`.
- **Motion**: word-by-word text reveals on scroll, a subtle parallax drift on the name, an underline-wipe on link hover, and a fixed nav that fades in a blurred background as you scroll. Everything respects `prefers-reduced-motion` (see `globals.css`).
- **Navigation**: "About" and "Contact" are anchor links to sections on a single page — the whole site is intentionally one page for now.

## SEO

Already wired up in `app/layout.tsx` and `lib/content.ts`:

- Page title: "Alvin Zeneli | Revenue Operations & Sales Strategy"
- Meta description, canonical URL, Open Graph + Twitter card metadata
- An auto-generated Open Graph image (`app/opengraph-image.tsx`) — no image file to maintain
- `robots.txt` and `sitemap.xml` generated automatically
- JSON-LD `Person` structured data (name, job title, employer, LinkedIn) to help search engines associate your name with your professional identity
- Semantic HTML: one `<h1>` (your name), `<h2>` for the Contact heading

Once deployed, submit the site in [Google Search Console](https://search.google.com/search-console) to speed up indexing for searches of your name.

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. In [Vercel](https://vercel.com/new), import the repository (framework preset "Next.js" is auto-detected).
3. Add `alvinzeneli.com` as a custom domain in the Vercel project's Domains settings and follow its DNS instructions.
4. Deploy — every push to your main branch will redeploy automatically.

No environment variables are required for this project.
