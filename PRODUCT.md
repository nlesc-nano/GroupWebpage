# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, in no fixed order (confirmed with the group, December 2026):

- **Collaborators**: experimental groups, other theorists and industry looking for a computational partner on colloidal quantum dots and semiconductor nanocrystals.
- **Funders and evaluators**: Ikerbasque, EU and grant reviewers checking the group's programme, people and track record.
- **Peers in the field**: researchers following the group's papers and open software.

Future PhD students and postdocs were not chosen as a primary audience.

## Product Purpose

The public website of the Computational and Predictive Nanochemistry Group (InfanteLab), led by Prof. Ivan Infante, Ikerbasque Research Professor at BCMaterials (UPV/EHU Science Park, Leioa, Spain). It presents the research programme, open software, people, publications, news and a collaboration contact form.

Success: a visitor understands the group's research quickly. That is the primary goal; contacting the group, reading papers and trying the software follow from it.

## Positioning

The group combines atomistic simulation, machine-learning force fields and open software built in-house (Kristyx, QD Builder, QDEX, QuantumDotSpace, Orchestr.AI, auto-FOX, miniCAT) to model realistic colloidal quantum dots, with their surfaces, ligands, defects and shells, at experimental sizes.

## Operating Context

- Static SvelteKit site (adapter-static), deployed to GitHub Pages from `main` only; work happens on branches such as `samad`.
- Content lives in `src/lib/content/site.ts`; publications are generated from `scopus_papers.bib` (164 records) into `src/lib/content/publications.json`.
- Images: originals in `assets/`, served as WebP built by `scripts/build-images.mjs`.
- Contact form posts to Formbricks.
- Routes: home (`/`) and the full publication list (`/publications/`).

## Capabilities and Constraints

- Home sections: hero, research positioning band, four research directions, software and resources, people, alumni, visitors, highlighted publications, news, work with us (contact).
- All current content stays: every section, text, person and paper. A redesign changes look and motion only; no copy is replaced or claims added without asking.
- The site must stay static and fast (it was optimised in December 2026: small WebP images, srcset on the hero).

## Brand Commitments

- InfanteLab logo: the orange icosahedron with the navy network mark, and the wordmark (`assets/source-logos/`).
- The Kristyx render in the hero: a CdSe quantum dot capped with oleate and oleylammonium, credited "Rendered with Kristyx".
- BCMaterials and Ikerbasque logos near the top of the page.

## Evidence on Hand

- 164 publications (Scopus export) with highlighted selections.
- Seven software projects with logos and links.
- Team, alumni and visitor lists with photos where available (`static/photos/`); initials are shown when a photo is missing.
- Research figures for the four directions (`assets/figures/direction-*.png`).
- News entries in `site.ts`. No testimonials, metrics or funding figures exist on the site; do not invent them.

## Product Principles

1. Research first: the first screens explain what the group studies and why it matters.
2. Credibility through real evidence: papers, software and people, never invented numbers or quotes.
3. Readable for scientists: precise wording, high contrast, comfortable text on long pages.
4. Fast and static: no motion or asset that makes the site slow or fragile.

## Accessibility & Inclusion

Text and controls meet WCAG 2.2 AA contrast; animations respect `prefers-reduced-motion`.
