---
name: InfanteLab
description: Computational and Predictive Nanochemistry Group. The site is a set of micrograph plates.
colors:
  signal: "#fa624a"
  signal-ink: "#b8361f"
  focus-ring: "#e0452c"
  paper: "#f6f7f8"
  paper-2: "#eceef0"
  white: "#ffffff"
  ink: "#121417"
  ink-hover: "#2b3137"
  ink-2: "#3a4249"
  ink-3: "#555e66"
  rule: "#d3d8dd"
  rule-2: "#7a838b"
  field: "#121417"
  field-2: "#1c2025"
  field-rule: "#2f353b"
  on-field: "#ffffff"
  on-field-2: "#c9cfd5"
  on-field-3: "#9aa3ab"
  highlight-tint: "#fdf3f0"
typography:
  display:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 1.6rem + 3.6vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 1.1rem + 0.8vw, 1.6rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-small:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.5
  data:
    fontFamily: "'Atkinson Hyperlegible Mono Variable', ui-monospace, 'Cascadia Mono', Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    letterSpacing: "0.01em"
    fontFeature: "tnum"
rounded:
  sm: "2px"
  dot: "50%"
spacing:
  gutter: "clamp(20px, 5vw, 72px)"
  section: "clamp(72px, 9vw, 136px)"
  rail: "clamp(150px, 14vw, 220px)"
  rail-gap: "clamp(24px, 4vw, 64px)"
  measure: "68ch"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "50px"
  button-outline-hover:
    backgroundColor: "{colors.paper-2}"
  button-field-primary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "50px"
  button-field-primary-hover:
    backgroundColor: "{colors.signal}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "11px 14px"
    height: "48px"
  term-chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "5px 10px"
  nav-link:
    textColor: "{colors.ink-2}"
    height: "72px"
  nav-link-current:
    textColor: "{colors.ink}"
  plate-strip:
    backgroundColor: "{colors.field}"
    textColor: "{colors.on-field-2}"
    typography: "{typography.label}"
    padding: "11px 14px 10px"
---

# Design System: InfanteLab

## Overview

**Creative North Star: "The Micrograph Plate"**

Every section is a specimen under the beam: lettered, measured and captioned. Reading happens on cool paper in near-black ink. Specimens (the hero render, the research figures, the portraits) sit in dark imaging fields with faint 1 px lattice fringes. Each field carries a data strip along its top edge, with identity on the left and measured state on the right, so the page reads like a stack of instrument plates rather than a run of marketing cards.

The system is flat, hairline-ruled and quiet. Structure comes from 1 px rules, a left label rail and ink top-rules on lists and tables, not from cards, shadows or radius. One colour is alive: the logo orange marks only the thing that is live at this moment. Motion makes the specimen alive and keeps everything else quiet: the hero dot turns slowly as a ray-traced turntable you can drag, the research figure stays pinned and changes plate by plate as you read, and text arrives once, then holds still.

The system rejects the category default (navy header, hero over a row of rounded cards) and the previous frosted glass over warm gradient blobs.

**Key Characteristics:**
- Paper for reading, dark imaging fields only for specimens.
- Data strips across the top of every field: sans identity left, mono measurement right.
- Section labels live in a left rail with a short rule, never above the heading.
- Hairline rules (1 px) and 2 px corners; no glass, no blur, no card shadows.
- Orange signals the live thing only; mono sets data only.

## Colors

A cool grey-neutral paper and ink system with a single live signal, the logo orange.

### Primary
- **Logo Signal Orange** (signal): marks only the live thing. The current-section underline in the header, the lit rail rule of the current section, focus rings inside imaging fields, a hovered plate's letter, the status and highlight dots, link underlines, the hover fill of the primary button on a field. On paper it measures 2.8:1, so it is a mark, never text. On the field it measures 6.1:1.
- **Signal Ink** (signal-ink): the orange for text on paper (5.5:1). Inline action links ("Website", publication DOI/PDF links), the tool-row arrow on hover, form error text and border, the "Highlighted" flag.
- **Focus Ember** (focus-ring): the 2 px focus outline on paper (3.9:1, meets the non-text 3:1 floor).

### Neutral
- **Cool Paper** (paper): the page ground, the header, the contact form panel. Ink on it measures 17.2:1.
- **Paper Shade** (paper-2): hover fill for outline buttons.
- **Caption Surface** (surface): caption bands under a field, the contact section, input fields, term chips, hovered tool rows.
- **Logo Plate** (logo-plate): the light tile under software logos, and in the dark theme the shared plate under the partner logos; logos are drawn for white and are never recoloured (the group's own header mark has a light-ink twin for the dark theme).
- **Specimen Ink** (ink): headings and primary text; also the 1 px top-rule that opens a list or table (readouts, tools, references, news, contact details).
- **Ink Hover** (ink-hover): hover fill of solid ink buttons, and the bright centre of the hero's beam spot.
- **Graphite** (ink-2): body copy, ledes on paper, nav links at rest (9.5:1).
- **Slate** (ink-3): rail labels, roles, secondary meta, venue lines (6.2:1).
- **Hairline** (rule): every 1 px divider, section top borders, chip and tile outlines.
- **Strong Hairline** (rule-2): outline-button and input borders, the menu toggle.
- **Imaging Field** (field): the hero, the publications page hero, research plates and portrait wells, always with the fringe overlay (`repeating-linear-gradient(118deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 7px)`).
- **Field Rule** (field-rule): the hairline under a data strip inside a field.
- **On-Field White** (on-field): headings and the plate letter inside a field (18.5:1).
- **On-Field Mist** (on-field-2): ledes, data readouts and strip text inside a field (11.8:1).
- **On-Field Haze** (on-field-3): strip labels and the render credit inside a field (7.2:1).
- **Highlight Tint** (highlight-tint): background of a highlighted publication on the publications record.

### Dark Theme
A switch at the end of the header navigation (a full "Dark theme" / "Light theme" row in the phone menu) sets `data-theme` on the root; until the visitor picks, the system setting decides, and `app.html` applies it before the first paint. The dark theme moves only the reading side: Cool Paper becomes Dark Slate (#1a1d21, a step above the field so specimens still read as inset), Paper Shade #23272c, Caption Surface #1f2328, Specimen Ink #eef1f4 (14.9:1), Graphite #c4cbd2 (10.3:1), Slate #9fa8b1 (7.0:1), Hairline #30363d, Strong Hairline #6f7881 (3.8:1), Signal Ink #ff8f78 (7.6:1). Imaging fields, on-field colours, the turntable and the plates are the same in both themes. Solid ink buttons invert (light fill, dark text).

### Named Rules
**The Live Signal Rule.** Logo orange marks only what is live now: the current section, focus, a hovered plate, a status or highlight dot. It is never decoration and never body text on paper; text that must be orange on paper uses Signal Ink.

**The Field Is for Specimens Rule.** Dark imaging fields hold specimens (renders, figures, portraits) and the page hero. Reading copy, lists and forms stay on paper or caption white.

## Typography

**Display Font:** Atkinson Hyperlegible Next (variable, self-hosted, OFL-1.1), with Segoe UI and system-ui fallback
**Body Font:** Atkinson Hyperlegible Next
**Label/Mono Font:** Atkinson Hyperlegible Mono (variable, self-hosted, OFL-1.1), with ui-monospace, Cascadia Mono, Consolas fallback

**Character:** One legibility-first family in two cuts. The sans carries every heading and every reading line at weight 700 and 400; the mono is the instrument's voice and appears only where a value is read off.

### Hierarchy
- **Display** (700, clamp 2.6–4.75rem, 1.02, -0.025em): the page H1 inside the hero field only. On phones the home H1 clamps to 2.2–2.6rem.
- **Headline** (700, clamp 2–3rem, 1.08, -0.015em): section H2s in the plate head; publication year headings.
- **Title** (700, clamp 1.35–1.6rem, 1.2): research plate titles and compact sub-block headings.
- **Title Small** (700, 1.25rem, 1.3): tool names, person names, reference and news titles; also the hero lede size.
- **Body** (400, 1.125rem, 1.6): all running text, held to a 68ch measure. Research questions set in italic at 1.25rem.
- **Label** (600–700, 0.9375rem): rail labels, roles, strip labels, chips, form labels, footer text.
- **Data** (mono 400–700, 0.875rem, tabular figures, 0.01em): readout values, dates, years, the specimen line, status words, record counts.

### Named Rules
**The Instrument Voice Rule.** Mono is for data only: readouts, dates, years, the specimen line, status. Never for headings, labels, navigation or prose.

**The No Slashed Zero Rule.** Do not put a Ø sign or a lone zero-like glyph in mono where it could be misread: the mono face slashes its zero. Write measurements as words and units ("CdSe core 3.7 nm").

## Layout

A full-bleed stack of horizontal plates separated by 1 px rules, with a side gutter of clamp(20px, 5vw, 72px) and vertical section padding of clamp(72px, 9vw, 136px).

Each content section uses a two-column plate head: a left label rail (clamp(150px, 14vw, 220px)) and the heading column, separated by clamp(24px, 4vw, 64px). The section body is indented by rail plus gap so content aligns with the heading, not the label. At 760 px and below the rail collapses: section labels are hidden (sub-block labels such as alumni and visitors stay, below their heading), and the body loses its indent.

The home page opens with a 72 px sticky paper header (64 px under 860 px), then the hero field (clamp(560px, 100svh − 250px, 760px)) split about 54/46 between copy and specimen, then a white caption band in three columns (logos and PI, description, readout table) that drops to two at 1100 px and one at 640 px. Research plates pair figure and text at 5:6 and stack at 980 px. People use an auto-fill grid of 200 px minimum cells (two columns on phones). References and news use a fixed date column (80–110 px) beside the text, collapsing to one column on phones. The publications record pins its year heading in the rail with `position: sticky` at 96 px.

**The Rail Rule.** Section labels live in the left rail with an 18 px rule before them, never above the heading. When the section is current, the rule lengthens to 30 px and turns signal orange.

## Elevation & Depth

Flat. Depth is conveyed by ground, not lift: paper versus caption white versus the dark imaging field, plus the hairline and ink top-rule vocabulary. The hero's beam spot is a radial gradient inside the field, not a shadow.

### Shadow Vocabulary
- **Menu drop** (`box-shadow: 0 18px 30px -18px rgba(18, 20, 23, 0.25)`): the phone navigation panel only, to separate the open menu from the page beneath.

### Named Rules
**The No Glass Rule.** No backdrop blur, no translucent panels, no card shadows. A surface is paper, white or field.

## Shapes

Rectilinear and ruled. Every corner is 2 px (buttons, chips, inputs, tool tiles, the menu toggle, year-index links); nothing exceeds 4 px. The only circles are the 8 px status and highlight dots. Figures and portraits are square-cornered. Lines are 1 px hairlines; a 1 px ink rule opens each list or table; the live marks are thicker (3 px header underline, 1.5 px rail rule and link underline).

## Components

### Buttons
Solid and plain, set in the sans at 1.0625rem/700.
- **Shape:** near-square corners (2px), 50 px minimum height, 0 24px padding, optional 16 px icon after a 10 px gap.
- **Primary:** ink fill, white text; hover shifts to Ink Hover.
- **Outline:** transparent with a Strong Hairline border; hover darkens the border to ink and fills Paper Shade.
- **On a field:** primary inverts to white fill with ink text and hovers to signal orange; outline uses a #6b747c border that hovers to white with a 6% white fill.
- **Hover / Focus:** 180 ms colour transitions on `cubic-bezier(0.16, 1, 0.3, 1)`; 2 px Focus Ember outline at 3 px offset (signal orange inside fields).
- **Form submit:** same as primary at 52 px height and 220 px minimum width; disabled at 60% opacity.

### Chips
- **Style:** method terms and tool tags are 2 px-cornered tags with a Hairline border; method terms sit on white in Graphite at Label size, tool tags are transparent in Slate at 0.875rem.
- **State:** static; they are not filters.

### Cards / Containers
There are no cards. Content groups are rows between hairlines (tools, references, news, roster entries) or plates in a field.
- **Corner Style:** square, or 2px.
- **Background:** paper, caption white, or field.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1 px Hairline between rows; 1 px ink rule on top of a list.
- **Internal Padding:** rows at 20–24px vertical; the contact form panel at clamp(24px, 3vw, 36px) on paper with a Hairline border.

### Inputs / Fields
- **Style:** white fill, 1 px Strong Hairline border, 2 px corners, 48 px minimum height, 11px 14px padding, 1.0625rem text; labels sit above in Graphite at Label size, weight 700.
- **Focus:** border goes to ink plus a 2 px Focus Ember outline at 1 px offset. Hover darkens the border to Slate.
- **Error:** status message boxed in a Hairline frame on white; errors switch the border and text to Signal Ink.

### Navigation
A sticky paper header with the logo (48 px tall, 40 px on phones) left and sans links right at 1.0625rem/600 in Graphite. Hover and current go to ink. The current section is lit by a 3 px signal-orange underline drawn along the header's bottom edge (scaleX, 320 ms), driven by a scroll-spy band across the middle of the viewport. Under 860 px a 48 px outlined menu toggle opens a full-width paper panel of 52 px rows; the current row shows a 3 px orange bar at its left instead of the underline. Escape closes the menu. The theme switch ends the link row as a 40 px hairline-outlined square showing the theme it switches to (moon in light, sun in dark, 20 px line icons at 1.7 stroke); in the phone panel it is the last row, icon plus "Dark theme" or "Light theme".

### Data Strip (signature)
A strip across the top edge of every imaging field. Left: identity in the sans at Label size (On-Field Haze in the hero, On-Field Mist on plates); on a research plate this is the bold white panel letter (a, b, c, d) at 1.25rem/800 followed by the area name. Right: the measured state in mono (a plate's status word after an 8 px orange dot); the hero's strip carries its identity only. A 1 px Field Rule closes the strip; in the hero it draws in from the left once on load (1100 ms).

### Research Plate (signature)
A dark field figure (16:10, fringed) under its data strip, beside the text column. On first entry into view a single scan line sweeps the field top to bottom once (1400 ms); the figure is always fully visible and the sweep only passes over it. On hover the figure brightens to 1.1 and the panel letter turns orange.

### Readout Table (signature)
A definition list opened by a 1 px ink rule, each row a label (Graphite, Label size) and a mono value (ink, 700, 1.125rem, tabular) justified apart, separated by hairlines. Used in the caption band and on the publications record.

### Contact Sheet
People as square fringed portrait wells (initials in On-Field Mist when no photo) above a role label, a name, and a focus line. Hover lifts brightness 1.06 and contrast 1.04. Former members and visitors use 64 px portrait wells in a ruled roster.

## Motion

One curve for arrivals, `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`; no bounce. Motion is opt-in: `app.html` adds `.motion` only when reduced motion is off, so without script or under `prefers-reduced-motion` the page is complete and still.

- **Hero arrival (first load only).** Title words rise out of their line masks from first paint, 40 ms apart (750 ms each); strip, lede and buttons follow within 280 ms (700 ms each), so the headline has settled about 0.9 s after first paint. In parallel the specimen comes into focus (blur to sharp, beam converges, 1.5 s) and the strip hairline draws in. None of this runs under reduced motion.
- **Specimen turntable (signature).** One 12 s turn of the same Kristyx dot, H.264 on black, shown with `mix-blend-mode: lighten` under a radial mask: 640 px (1.4 MB) from 700 px wide, 360 px (0.9 MB) below. It loads after the page is idle, fades in over the matching still, then plays; it pauses off screen and in background tabs. Drag scrubs (right turns forward), arrow keys step a 24th of a turn, and the "Drag to turn" hint lights orange while dragging. Skipped under reduced motion or Save-Data.
- **Beam light.** On fine pointers a soft light follows the mouse across the dark hero field.
- **Research stage.** From 980 px the figure is sticky beside the four studies; as each study crosses the middle of the viewport its plate wipes in top to bottom (clip-path, 1 s) behind an orange scan line, the a to d index and the study's left rule light orange. Under reduced motion the plates swap instantly and the pinned layout stays. On phones each plate sits inline and settles from a slight zoom as it scrolls.
- **Scroll entrances (once).** Section headings rise line by line out of masks; intros rise 28 px; lists (software, people, papers, news, contact) cascade 34 px with at most 0.5 s of stagger; readouts count up from zero. Only content below the fold at setup is animated, and setup waits two frames after mount.
- **Reading progress.** A 3 px orange line along the top edge of the header tracks scroll position.
- **Theme switch.** The new palette spreads out from the switch in a circle until it covers the screen (clip-path on the view-transition snapshot, 650 ms ease-out); colour transitions pause so the palette lands whole. Under reduced motion, or without View Transitions, it changes at once.
- **Page glide.** A click lights the destination in the header at once (no underline transition while a page change is under way). The header then holds still while the new page covers the old one in a single cut and settles 22 px upward under it (460 ms); there is no crossfade, so two pages never show through each other. After the first navigation pages skip their own arrival choreography, so the glide is the only arrival, and a section link from another page lands on its section without a smooth scroll.

## Do's and Don'ts

### Do:
- **Do** set reading on Cool Paper in Specimen Ink, Graphite and Slate; keep every text pairing at or above the measured ratios (17.2, 9.5, 6.2 on paper; 18.5, 11.8, 7.2 on the field).
- **Do** put a data strip on every imaging field: sans identity left, mono measurement right, a 1 px Field Rule below.
- **Do** place section labels in the left rail with the 18 px rule, and light the rail rule and the header underline in orange for the current section.
- **Do** open lists and tables with a 1 px ink rule and separate rows with 1 px hairlines.
- **Do** state measurements as text where a strip carries one, with the value's derivation known.
- **Do** keep motion in service of the specimen and the reading order (see Motion): the turntable is the only thing that loops, every entrance plays once, and under `prefers-reduced-motion` the page is still: the turntable never loads, plates swap without the wipe, and all content shows without JavaScript.
- **Do** use only real project assets in fields: research figures, portraits, logos, the Kristyx render with its credit.

### Don't:
- **Don't** use signal orange (#fa624a) for text on paper (2.8:1); use Signal Ink.
- **Don't** use orange for decoration, backgrounds, or anything that is not live.
- **Don't** set headings, labels, navigation or prose in the mono.
- **Don't** put an eyebrow or kicker line above a heading or title; labels belong in the rail or the data strip.
- **Don't** add scale bars to perspective renders; state the measured size instead.
- **Don't** use radius over 4 px, glass, backdrop blur, card shadows, or rounded cards in a row.
- **Don't** loop anything but the hero turntable, and never hide content that is already on screen in order to animate it back in.
