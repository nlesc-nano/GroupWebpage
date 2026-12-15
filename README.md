# InfanteLab group website

Static SvelteKit website for the Computational and Predictive Nanochemistry Group (InfanteLab) at
BCMaterials. The site presents the group's research programmes, people, publications, open software,
news, and contact information.

## Local development

Requirements: Node.js 22.17 or later (SvelteKit 3 needs it) and npm.

```sh
npm install
npm run dev
```

Useful validation commands:

```sh
npm run check
npm run build
npm run preview
```

The production build uses `@sveltejs/adapter-static` and is written to `build/`.

## Repository structure

- `src/lib/content/site.ts` — editable group, research, project, team, news, software, and contact data.
- `src/lib/content/publications.json` — generated publication data used by the website.
- `src/lib/components/SiteHeader.svelte` — shared responsive site header and navigation.
- `src/routes/+page.svelte` — homepage presentation.
- `src/routes/publications/+page.svelte` — complete publication record.
- `scopus_papers.bib` — publication source of truth.
- `scripts/convert-publications.mjs` — deterministic BibTeX-to-JSON converter.
- `assets/` — full-size originals: `photos/`, `figures/` (research images and the Kristyx hero render) and `source-logos/`.
- `scripts/build-images.mjs` — turns the originals into the small WebP images the site serves.
- `static/photos/`, `static/figures/`, `static/logos/` — the generated web images (do not edit by hand).
- `static/social-card.jpg` — the 1200 × 630 link-preview image for LinkedIn, X, Slack and others.

## Editing site content

Most copy and structured content lives in `src/lib/content/site.ts`. Edit the relevant exported
array or the `group` object; the Svelte pages consume those values automatically.

Keep public news entries specific and verifiable. Avoid draft notes, placeholder instructions, or
internal completion checklists in public-facing arrays.

## Images: photos, figures and logos

The site never serves an original picture. Originals go in `assets/` (`assets/photos/`,
`assets/figures/`, `assets/source-logos/`), and `scripts/build-images.mjs` writes a small WebP copy of
each to `static/`, sized to about twice what the page shows and stripped of camera and GPS data.

To add or replace a picture:

1. Put the original in the matching `assets/` folder (any size; a phone photo is fine).
2. If it is new, add a line for it in `scripts/build-images.mjs`.
3. Run `npm run assets:build`.
4. Set the path in `src/lib/content/site.ts` without a leading slash, for example
   `photo: 'photos/jane-doe.webp'`. `npm run check` fails if the file does not exist.
5. Commit the original and the generated file.

Member photos are shown as small circles; if one is missing the card shows the person's initials.

The link-preview image `static/social-card.jpg` is composed from the Kristyx hero render and the
InfanteLab logo. It must stay an opaque JPEG or PNG of 1200 × 630, because LinkedIn shows transparent
images on black.

## Publications

`scopus_papers.bib` is the publication source of truth: Ivan Infante's Scopus export. Do not
manually maintain the generated JSON.

After updating or correcting the BibTeX file, regenerate publications:

```sh
npm run publications:build
```

Then review the record count and run `npm run check` and `npm run build`. Highlight selection is
defined by the converter script and should remain deterministic.

## SEO and deployment URL

Set `PUBLIC_SITE_URL` to the final production origin before building, without a trailing slash:

```sh
PUBLIC_SITE_URL=https://example.org npm run build
```

When present, it is used to generate canonical URLs and absolute social-image URLs. Open Graph,
Twitter card, favicon, and Schema.org research-organization metadata are generated automatically.
Each page can set its own title and description by returning `meta` from its load function (see
`src/routes/publications/+page.ts`).

After a deploy, paste a page address into the LinkedIn Post Inspector
(https://www.linkedin.com/post-inspector/) to check the preview; it also makes LinkedIn forget an
older cached preview.

`static/sitemap.xml` lists the pages for search engines; add a line there when you add a page.

## Deployment

The repository produces a fully static `build/` directory. Deploy that directory to the chosen
static host. A typical release flow is:

```sh
npm ci
npm run assets:build
npm run publications:build
npm run check
PUBLIC_SITE_URL=https://example.org npm run build
```

Replace the example origin with the real public URL. Verify the homepage, `/publications/`, mobile
navigation, external links, favicon, and social preview after deployment.

GitHub Pages publishes the site from `main` only (`.github/workflows/deploy-pages.yml`), so changes on
other branches go live once they are merged into `main`.
