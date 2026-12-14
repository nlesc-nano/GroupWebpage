---
version: 1
slug: "src-routes-page-svelte"
primary_target: "src/routes/+page.svelte"
related_targets: ["src/routes/publications/+page.svelte"]
---

Scope: the InfanteLab group site, home page (`/`) and publications page (`/publications/`). Mode: Persuade (the home page), with the publications page read as a Read surface inside the same world.

Audience: collaborators, funders and evaluators, peers in the field. Job: understand the research. Action: explore the research programmes and software; contact the group ("Work with us"). Proof on hand: the Kristyx render, research figures, software list, people, 164 publications. Constraints: keep all current content, the InfanteLab logo, the Kristyx hero dot with its credit, the BCMaterials and Ikerbasque logos. Avoid: startup or marketing feel, busy or flashy motion, hard-to-read text.

## Direction contract

THESIS: The site is a set of micrograph plates: each section is a specimen under the beam, lettered, measured and captioned. It refuses the category default (navy header, hero over a row of rounded cards) and the old frosted glass over warm gradient blobs.

OWN-WORLD: Paper-white ground (#f6f7f8) and near-black ink (#121417) for reading. Dark imaging fields (#121417 with faint 1 px lattice fringes) only for the hero and figure plates. Each research plate carries a data strip across the top of its dark field: the bold white panel letter (a, b, c, d) and the area's kicker in the sans on the left, its status with the orange dot in the mono on the right; the hero carries the same strip (label in the sans, specimen data in the mono), hairline rules (#d3d8dd), no radius over 4 px, no glass, no blur. No scale bars: the render's camera may use perspective, so a bar's length could not be made exact; the measured core size (3.7 nm, the volume-equivalent diameter of the 993 Cd and Se atoms) is stated in the data strip instead. The logo orange (#fa624a) marks only the live thing: the current section (header underline and section rail), focus rings, a hovered plate's letter, the 'Active' status dot. Text on paper that needs orange uses #b8361f (5.5:1). Type: Atkinson Hyperlegible Next for reading and headings, Atkinson Hyperlegible Mono for captions, labels and readouts.

STORY: A visitor sees a real quantum dot measured like a specimen and the group's name. They understand that this is a computational nanochemistry group on colloidal quantum dots that builds its own software. They believe it from the plates, readouts and publication list. Then they open a research plate or the contact section.

FIRST VIEWPORT: A 72 px solid paper header with the InfanteLab logo on the left and sans links on the right, the current section underlined in orange along the header's bottom edge (64 px with a menu button on phones). Below it, one full-width dark imaging field (100svh − 250 px, between 560 and 760 px). The left half holds the group name in white at 42–76 px, the lede at 20 px, and the two existing actions: a solid white "Explore research" (primary) and an outlined "Get in touch"; no eyebrow above the heading. A data strip runs across the top of the field: "Computational molecular science" on the left, the specimen line (CdSe core 3.7 nm · 88 oleate · 24 oleylammonium) in mono on the right. The right half holds the Kristyx dot under a soft beam spot, with the "Rendered with Kristyx" credit in its corner. A white caption band follows: partner logos and the PI on the left, the group description in the middle, and a readout table (research directions, software projects, people, publications) in tabular figures on the right; the logos reach the fold at 1440×900.

Signature interaction: beam focus. On load, the specimen resolves from defocus to sharp once while the beam spot converges and the strip's hairline draws in. Each research plate acquires once as it enters the view: a single scan line sweeps top to bottom over a figure that is always fully visible. The header lights the current section with an orange underline, and the section's rail line lengthens and turns orange. On a hovered plate, the field brightens and the letter turns orange. Nothing loops. Under reduced motion everything is static, and all content is visible without JavaScript.

FORM: Micrograph Plate, candidate 4 of 7 on the grounded list; seed:bf09b7fa84b1c535.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Decision: the user chose Micrograph Plate (the assigned card) on the decision page; build path code-led, no image generation.
