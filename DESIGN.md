---
name: John Cardozo, Online CV
description: A numbers-led stack of full-bleed paper, cocoa, deep and midnight bands; giant Cinzel camel figures open the evidence behind them, in the RBI ivory, camel, cocoa and midnight palette with Noto Serif for reading and Nunito Sans for labels.
colors:
  soft-ivory: "#f9f0ec"
  warm-camel: "#ac8054"
  cocoa-umber: "#593f36"
  midnight-ink: "#1e2026"
  camel-text: "#85592f"
  camel-tint: "#dcc0a0"
  night-soft: "#c9bdb6"
  night-rule: "#3a3b42"
  cocoa-soft: "#d9c8bf"
  cocoa-rule: "#7d6056"
  paper-rule: "#e2d3ca"
  dark-paper: "#16181d"
  dark-rule: "#33343a"
  deep-ivory: "#f1e4dd"
  deep-dark: "#2b211f"
  cert-card: "#272a32"
  cert-card-hi: "#2e323b"
  cert-card-dark: "#352a27"
  cert-card-hi-dark: "#3d312d"
  cert-rule-dark: "#4a3a35"
typography:
  display-statement:
    fontFamily: "Cinzel, Trajan Pro, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2rem, 3.9vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0.035em"
  display-figure:
    fontFamily: "Cinzel, Trajan Pro, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(3.2rem, 7.5vw, 6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  display-section:
    fontFamily: "Cinzel, Trajan Pro, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.1rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.12em"
  headline:
    fontFamily: "Noto Serif, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Noto Serif, Iowan Old Style, Georgia, serif"
    fontSize: "1.35rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Noto Serif, Iowan Old Style, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Nunito Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  hairline: "2px"
  logo-tile: "8px"
  logo-small: "6px"
  client-mark: "4px"
  card: "6px"
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "clamp(1.25rem, 5vw, 4rem)"
  wrap: "80rem"
  band-pad: "clamp(4rem, 9vw, 7.5rem)"
  ledger-column: "11rem"
  column-gap: "2rem"
  measure: "66ch"
  entry-pad: "2rem"
components:
  header:
    backgroundColor: "{colors.soft-ivory}"
    textColor: "{colors.cocoa-umber}"
    height: "4rem"
  button-pill:
    backgroundColor: "{colors.warm-camel}"
    textColor: "{colors.midnight-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: ".7rem 1.5rem"
  button-pill-hover:
    backgroundColor: "{colors.midnight-ink}"
    textColor: "{colors.soft-ivory}"
  theme-toggle:
    textColor: "{colors.cocoa-umber}"
    rounded: "{rounded.circle}"
    size: "2.4rem"
  figure:
    textColor: "{colors.soft-ivory}"
    typography: "{typography.display-figure}"
    padding: "0 0 1.5rem"
  portrait-frame:
    backgroundColor: "{colors.cocoa-umber}"
    width: "16rem"
  cert-card:
    backgroundColor: "{colors.cert-card}"
    textColor: "{colors.soft-ivory}"
    rounded: "{rounded.card}"
    padding: "1rem 1.1rem"
  cert-card-feature:
    backgroundColor: "{colors.cert-card-hi}"
    textColor: "{colors.soft-ivory}"
    rounded: "{rounded.card}"
    padding: "1rem 1.1rem"
  cert-type-pill:
    backgroundColor: "{colors.warm-camel}"
    textColor: "{colors.midnight-ink}"
    rounded: "{rounded.pill}"
    padding: ".05rem .5rem"
  entry:
    textColor: "{colors.midnight-ink}"
    padding: "2rem 0"
  org-logo:
    backgroundColor: "#ffffff"
    rounded: "{rounded.logo-tile}"
    size: "3.25rem"
    padding: ".2rem"
  org-logo-mono:
    textColor: "{colors.midnight-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.logo-tile}"
    size: "3.25rem"
  org-logo-compact:
    backgroundColor: "#ffffff"
    rounded: "{rounded.logo-small}"
    size: "2.5rem"
  client-mark:
    backgroundColor: "#ffffff"
    rounded: "{rounded.client-mark}"
    size: "1.9rem"
---

# Design System: John Cardozo, Online CV

## Overview

**Creative North Star: "The Figures Ledger"**

The numbers are the structure. The page is a stack of full-bleed bands, paper hero, cocoa figures, deep career, paper education, midnight certifications and cocoa contact, and two static rows of four giant camel numerals sit near its head ("Software development": 30+ years computed from 1996 by script, organizations engineered for, tickets delivered, AI credentials; "Teaching": universities, courses, ~2,420 students estimated, theses). A hanging-label ledger carries the career on the slightly deeper "deep" band, and a paper band holds education and skills (education as cards, skills as a ruled list). A cocoa Teaching band, an ivory "long view" timeline band and a midnight "cert" band follow; the certifications are a grid of cards, and an "Engineering with AI" band of four icon cards sits just before the cocoa contact band, which pairs the intro with a ruled list of icon links. Typography and numbers carry every image-like job; the only picture is one portrait in a hairline camel frame, plus single-colour vendor marks inside the certification cards and small white organisation logo tiles on career and education rows.

The personality is calm, literate and exact: readability first, elegance from proportion and a stately inscriptional display face, professionalism from consistency. Bands change ground, never form: every band shares one 80rem wrap, one gutter, one hairline vocabulary. Motion is a one-second upward "rise" on the hero, a camel underline that scales in under a figure, and colour transitions on interaction.

The build refuses the sidebar CV, a portfolio built only of icon cards, and a split hero with a badge row.

**Key Characteristics:**
- Alternating full-bleed bands: paper hero (ivory or #16181d), cocoa figures, paper "Engineering with AI", deep career (#f1e4dd or #2b211f), paper education and skills, midnight certifications (#1e2026 light, #2b211f dark), cocoa contact.
- Two static rows of four giant Cinzel numerals under small Cinzel row labels; they count up once on scroll.
- A sticky 4rem theme-aware paper header: name mark, section nav (Impact, Career, Education & skills, Teaching, Timeline, Certifications, AI, Contact) and a round theme toggle; there is no Email button in the header. Under 62rem, when JavaScript runs, the links move into a Menu button and dropdown panel; without JavaScript they wrap onto rows beneath the brand.
- Hanging 11rem label column on a 2rem gutter, reused by the career ledger and earlier roles.
- Three voices: Cinzel capitals for statement, figures and section titles; Noto Serif for reading; Nunito Sans for labels.
- A 12-column certification card grid of compact horizontal cards (every card spans 4, featured ones differ only by a gradient and camel-mixed border) grouped under AI and agents, Cloud, teaching and agile, and Data; each card carries a 2.75rem single-colour vendor logo at left.
- Organisation identity: a white rounded logo tile (3.25rem; 2.5rem in the earlier-career list) leads each career, earlier-career and education entry, with a Cinzel monogram tile when no logo exists; EPAM client roles also carry a 1.9rem inline client mark.
- Light and dark token sets: the paper and deep bands, the cert band and the header change; cocoa figures and contact bands stay put in both themes.

## Colors

The RBI palette whole: four named colours plus derived tints that exist only because camel is too light for small text.

### Primary
- **Warm Camel** (`warm-camel`, #ac8054): the hero Email pill's border and tint, the giant numerals, the portrait's hairline frame, the social card outline and selection background. At 3.1:1 on ivory it is never small text on light ground. In dark theme the paper and deep band accent is a slightly lighter camel, #b78b5d (5.1:1 on #2b211f).
- **Camel Text** (`camel-text`, #85592f): the derived accent on ivory (5.2:1): section titles, organisation lines, practice labels, links, markers and numerals on the light paper band.
- **Camel Tint** (`camel-tint`, #dcc0a0): the accent on cocoa and midnight (5.5:1 or better): section titles, links, focus rings, numerals on cocoa.

### Secondary
- **Cocoa Umber** (`cocoa-umber`, #593f36): the figures and contact band ground, the portrait frame backing, and soft ink on light paper.

### Neutral
- **Soft Ivory** (`soft-ivory`, #f9f0ec): paper ground in light theme, text on midnight and cocoa, body ink in dark theme.
- **Midnight Ink** (`midnight-ink`, #1e2026): body ink in light theme, the pill label and the page background behind bands. `dark-paper` (#16181d) is the paper ground (hero, career, header) in dark theme.
- **Deep** (`deep-ivory` #f1e4dd light, `deep-dark` #2b211f dark): the career band ground, a half-step off paper.
- **Night Soft** (`night-soft`, #c9bdb6): secondary text on midnight and on dark paper. **Cocoa Soft** (`cocoa-soft`, #d9c8bf): secondary text on cocoa. Light paper and deep use cocoa umber itself as soft ink; dark paper and deep use night soft.
- **Cert band** (`midnight-ink` #1e2026 light theme, `deep-dark` #2b211f dark theme): the certifications ground. Cards sit one step lighter: `cert-card` #272a32 (hover and feature `cert-card-hi` #2e323b) on midnight, `cert-card-dark` #352a27 (`cert-card-hi-dark` #3d312d) on the dark brown; the dark-theme hairline is `cert-rule-dark` #4a3a35. Secondary text is `night-soft`, accent `camel-tint`.
- **Hairlines:** `paper-rule` (#e2d3ca) on ivory and deep, `dark-rule` (#33343a) on dark paper, `cocoa-rule` (#7d6056) on cocoa. `night-rule` (#3a3b42) belongs to the `band--night` variant, defined in CSS but not used by any shipped band.

### Named Rules
**The Camel Contrast Rule.** Raw camel is for large numerals, fills, rings and underlines. Camel as small text is always a derived tint: `camel-text` on ivory, `camel-tint` on cocoa and midnight.

**The Band-Scope Rule.** Each band sets its own local palette (`--bg`, `--fg`, `--soft`, `--rule`, `--accent`, `--big`); components read only those. Components never branch on theme or band.

**The Fixed-Cocoa Rule.** The cocoa bands (figures, contact) are identical in both themes; theme toggles the paper tokens (`--paper`, `--paper-ink`, `--paper-soft`, `--paper-rule`, `--paper-accent`, `--deep`), which drive the hero, AI, career, education and header. The cert band is the one other band that retargets itself (midnight in light theme, #2b211f in dark).

## Typography

**Display Font:** Cinzel (variable, self-hosted woff2, with Trajan Pro, Iowan Old Style, Georgia, serif)
**Body Font:** Noto Serif (variable, roman and italic, self-hosted, with Iowan Old Style, Georgia, serif)
**Label Font:** Nunito Sans (variable, self-hosted, with system-ui stack)

**Character:** Inscriptional capitals announce the claim and the numbers; a bookish serif carries every sentence; a soft humanist sans handles dates, labels and navigation.

### Hierarchy
- **Display, statement** (Cinzel 400, clamp 2rem to 3.5rem, 1.15, 0.035em, uppercase, balanced): the hero h1 ("Senior software engineer. Front end to cloud. AI-assisted by default."), with the final sentence as a block-level accent span (camel text on ivory, camel on dark paper).
- **Display, figure** (Cinzel 400, clamp 3.2rem to 6rem, 1, lining tabular figures): the four numerals.
- **Display, section** (Cinzel 400, clamp 1.5rem to 2.1rem, 0.12em, uppercase, accent): band h2. The contact h2 enlarges to clamp 2.2rem to 5rem in ivory.
- **Headline** (Noto Serif 500, clamp 1.35rem to 1.75rem, 1.35): the evidence panel claim. The AI band lead is the same weight, larger: clamp 1.35rem to 1.9rem, 1.4, 38ch.
- **Title** (Noto Serif 600, 1.35rem, 1.3): each role (h3); education titles and AI practice headings 1.2rem. Certification group headings (`.group`) are Nunito Sans 700, 0.9rem, uppercase, 0.06em, accent, over a hairline; each card title (h4) is Noto Serif 600, 1rem (featured 1.05rem); the vendor label is sans 700, 0.72rem uppercase. Monogram tiles are Cinzel, 0.82rem (0.68rem compact), 0.06em.
- **Body** (Noto Serif 400, 1.0625rem, 1.7, 66ch): prose and bullets; hero intro 1.15rem at 40ch.
- **Label** (Nunito Sans 600, 0.85 to 0.95rem, tabular figures): dates, nav, figure labels and hints, skill terms (700), tags, footer.

### Named Rules
**The Three-Voice Rule.** Cinzel for statement, figures, section titles and ledger labels; serif for anything read as a sentence; sans for dates, navigation and labels.

**The Italic-Org Rule.** Organisation and role-in-context lines are italic serif in the accent colour; italic is not general emphasis.

## Layout

Every band is `padding: clamp(4rem, 9vw, 7.5rem)` vertically around one `.wrap`: 80rem max, `clamp(1.25rem, 5vw, 4rem)` gutter. The hero is a 1.2fr / 1fr grid (statement, centred 16rem portrait) with a clamp 2rem to 3rem gap, vertically centred, and tighter vertical padding than other bands. Figures are two four-column grids, hairline-bottomed. The career ledger and earlier roles share one grid: an 11rem label column, a 2rem gap, a fluid column, rows with hairline dividers (career entries 2rem apart). The AI cards are a 2-column grid capped at 62rem; the contact band is a two-column grid (intro, link list). Education and skills sit in a 1.2fr / 1fr two-column grid on a paper band; The certifications have their own band: a 60ch lead, then three groups, each a 12-column grid with a .75rem gap in which every card spans 4. Career entries put a logo tile and title block in a flex `.head` row (1rem gap); earlier-career rows use an 11rem / 2.5rem / fluid grid; education entries a 3.25rem / fluid grid. Prose is capped at 66ch.

Breakpoints: at 62rem the nav collapses into the Menu button (without JavaScript it wraps onto rows), two-column bands and the contact band go single column, figures become 2 by 2, the hero stays two-column (1.35fr / 1fr) with a 13rem portrait, and cards span 6; at 40rem the hero stacks to one column, every card spans the full row, the label column stacks above content, figure hints hide and the AI cards stack; the programs table turns into cards below 50rem. Anchors scroll smoothly with 4.5rem offset. Print turns every band to black on white, hides header and toggle and expands the collapsed sections.

## Elevation & Depth

Flat and tonal everywhere except the certification cards. Depth is band-to-band ground changes, 1px hairlines, and no figure underline. The portrait adds a 1px camel outline offset 14px from its frame. Certification cards are one tone lighter than their band and respond to hover with a 2px lift (compact variant), a camel border and one soft offset shadow.

### Shadow Vocabulary
- **Card lift** (`box-shadow: 0 18px 28px -18px rgba(0,0,0,.6)`): certification card hover only; removed in print.

### Named Rules
**The Rules-Not-Boxes Rule.** Separation is a hairline or a change of band. Boxes are reserved for discrete, parallel items: certification cards (with a hover shadow), AI cards and education cards (a 12px radius, 1px hairline and a 4% tint, no shadow). Career, skills, contact links and the timeline stay ruled, never boxed.

## Shapes

Square and ruled, with one soft corner. Round forms are the hero pills and Menu button (999px), the theme toggle and contact icons (50%) and the certification type pills (999px); certification cards use a 6px radius, AI and education cards 12px. Focus rings are 3px solid accent, 3px offset, 2px radius (ivory on the pill). The portrait is a 4:5 rectangle with a camel hairline outline offset 14px.

## Components

### Header
Sticky, 4rem min, paper ground (ivory or #16181d, follows theme) with a 1px paper-rule bottom border. Cinzel uppercase name mark (1.05rem, 0.14em) in paper ink left; Nunito Sans 600 nav links in paper soft that darken to paper ink; round theme toggle right (no Email button in the header; email lives in the hero and the contact band). Under 62rem (when JavaScript runs) the links move into a "Menu" pill button (outline, Nunito 700, CSS chevron that flips when open) that opens a full-width panel under the header: Cinzel uppercase links at 1.05rem, 0.12em, ruled between. It closes on link tap, Escape (focus returns to the button), outside tap or growing past 62rem. Without JavaScript the links wrap in rows beneath the header as before.

### Buttons
- **Pill CTA (`.pill`):** camel fill, midnight label, Nunito Sans 700, 0.95rem, 999px radius, `.7rem 1.5rem`. It is no longer used in the header or hero (see Hero Actions); kept in the CSS for reuse.
- **Theme toggle:** 2.4rem circle, 1px paper-rule border, paper-soft outline sun or moon icon; hover brightens both.
- **Inline links:** band accent, 1px underline at 45% that goes full on hover.

### Figures (signature)
Two rows of four static figures (no interaction). Each is a giant Cinzel numeral in the band's `--big` (camel tint on cocoa), then a 600 label and a soft hint, closed by a hairline. Each row has a small Cinzel caps label. "Software development" (years building software, organizations engineered for, tickets delivered, AI and agents credentials) runs at up to 4.75rem. "Teaching" (universities, courses, students, theses) uses the same component at up to 3.5rem. Both rows count up once when the band scrolls into view (reduced motion shows final values). Two columns under 62rem; the hints are hidden under 40rem.

### Career Ledger
Date in the 11rem hanging column (sans, soft ink, tabular figures); title (600 serif), italic accent organisation line, bullets with accent markers at 66ch, sans tags line. A hairline closes each row; earlier roles use the same grid with a compact one-line form.

### AI Cards
A 2-column grid of four cards (one column under 40rem), max 62rem wide: Claude Code, Claude Design, Across the SDLC, Agents and MCP. Each card has a 12px radius, 1px band-rule border and a 4% foreground tint. Header row: a 1.5rem stroke icon (terminal, pen, cycle, network; same 1.6 stroke family as the other icons) beside the label in Cinzel caps at 1rem in the band accent. Then a 1.15rem 600 serif title and a soft description. The section sits just before Get in touch, after Certifications.

### Portrait
4:5 frame, 16rem wide (13rem under 62rem), on cocoa backing, image top-cropped at 50% 18%, 1px camel outline offset 14px; Cinzel caption name beneath in band ink. Provenance: assets/img/portrait.webp (sidecar portrait.webp.json) is the user-supplied portrait (AI used only for the background, per the user); og.jpg is a 1200x630 screenshot of the hero, used with the summary_large_image card.

### Certification Card (signature)
A compact horizontal card in a 12-column grid (span 4; span 6 on tablet, 12 on phone). A grid with areas `logo / body / verify`: a 2.75rem single-colour vendor logo at left spanning both rows, then vendor label (sans caps 0.72rem, soft), Noto Serif title (1rem), a meta row (type pill, date, optional Expired chip) and a camel Verify credential link (0.82rem) with a 1px underline. Featured cards are the same size, distinguished by a diagonal lighter gradient and a camel-mixed border. 1px hairline border, 6px radius, 1rem 1.1rem padding, 1rem column gap. Hover or focus-within: lifts 2px, border turns camel, ground steps to the hi tone, soft shadow (see Elevation). The logo is a CSS mask over a tinted background: `#c9bdb6` at rest, camel on hover and on featured cards. Type pills: Certification is filled camel with a midnight label; Training is outlined in the hairline colour. Expired is a soft grey-tinted chip. Logos are cropped from the user's own EPAM Experts certificate screenshot and reduced to single-colour alpha masks (assets/logos: aws, anthropic, datacamp, epam, google, openai, scrumstudy); they are vendor trademarks used only to identify issuers. The compact variant lives in a CSS block marked cert-compact-v2 at the end of style.css and overrides the earlier roomy rules.

### Organisation Logo Tile
A square identity mark that leads each Career, Earlier career and Education entry: 3.25rem, 8px radius, white ground, 1px band-hairline border, 0.2rem inset, contained image (2.5rem and 6px in the earlier-career list). Where no logo exists a monogram tile replaces it: Cinzel initials on a 16% accent tint of the band ground, in band ink. On EPAM client roles an inline 1.9rem client mark (4px radius, white, hairline) precedes the client name in the italic organisation line. Tiles stay white in both themes so full-colour institutional marks remain legible; they are the one place colour logos appear.

### Hero Actions
Three matching outline pills, each with a 1.1rem stroke icon (envelope, LinkedIn, GitHub; the same 1.7 stroke as the theme toggle): Nunito 600 0.95rem, 1px paper-rule border, paper ink text. "Email me" is the lead: camel border, a 14% camel tint and a camel icon, so it stands out without a different shape. Hover turns border and text camel. Tightened under 40rem so all three fit one row on a 390px phone.

### Archive Disclosure
A native `<details class="archive">` used for "The early years" (Career), "All programs" (Teaching) and "Timeline" (The long view); all start collapsed. Summary row: Cinzel caps in the band accent, a CSS-border chevron that rotates when open, a right-aligned sans hint ("Click to expand", "Click to collapse" when open, drawn in CSS and hidden from screen readers) followed by the count ("4 roles", "19 programs · 121 courses"; it drops to its own line on phones), hairlines above and below. No JavaScript; the content stays in the HTML. Prints open.

### Teaching Band
Cocoa band. A figures row (`dl`, three columns on desktop, two on phone) in the Cinzel numeral style: institutions, programs, courses, estimated students, years teaching (computed from 1996), years as program director. "What I taught" is a ruled list of topics with a name, a one-line example, a rounded proportional bar and the course count (49, 16, 15, 13, 13, 8, 6; sums to 120). "All programs" is a real table (University with logo tile, Program, Semesters, Subjects, Courses) that collapses to bordered cards below 50rem.

### Life Timeline (signature)
A paper band (Soft Ivory in light, Midnight Ink in dark, following the theme) titled "The long view"; bars and legend swatches use the foreground colour (ink on ivory, ivory on ink). One row per organisation, in order of first year, with a logo tile and a small role line. A shared 1996 to 2026 axis with gridlines every five years. Three bar styles: solid ink pill for engineering, hatched pill for teaching, outlined pill for program director; rows that mix kinds stack the two bars. Bars are CSS only (`--s` start, `--w` width, `--n` axis length). On phones the track drops under the name and the axis hides.

### Contact Band
Cocoa band in two columns (stacked under 62rem): the "Get in touch" title and one-line intro at left, a ruled list of five links at right. Each row is a whole-row link: a 2.75rem round icon (stroke 1.6: envelope, LinkedIn, GitHub, ORCID iD, graduation cap for Scholar) in the band accent, a 700 sans label and a soft handle or description beneath. Email is the lead row (camel-tinted icon, the address shown in full). Hover turns the label camel and tints the icon. The copyright and privacy lines sit full width below.

### Education and Skills
Education entries are cards (12px radius, 1px band-rule border, 4% foreground tint, 1rem apart) with the organisation logo tile at left: 600 serif title, italic accent institution, sans year, soft description. Skills: definition list, sans 700 accent term, serif description, ruled between.

## Do's and Don'ts

### Do:
- **Do** keep the hero, header, AI, career and education bands on paper tokens so they follow the theme; keep cocoa bands fixed.
- **Do** keep vendor logos on certification cards single-colour masks (soft at rest, camel on emphasis) and group credentials in the 12-column card grid; organisation logos sit in white hairline tiles.
- **Do** let the band do the structuring: change ground, keep the 80rem wrap and gutter.
- **Do** read colours from the band's local tokens, and check new ones in both themes.
- **Do** use `camel-text` (#85592f) for camel text on ivory and `camel-tint` (#dcc0a0) on cocoa and midnight.
- **Do** set numbers in Cinzel with lining tabular figures; hang dates and ledger labels in the 11rem column.
- **Do** keep body at 1.0625rem, 1.7 line height, 66ch.
- **Do** honour `prefers-reduced-motion` (all animation and transition disabled).

### Don't:
- **Don't** use a sidebar rail, an icon-card grid as the page's structure, or a split hero with a badge row.
- **Don't** wrap career entries, skills or contact links in cards, shadows or tinted boxes; cards belong to certifications, AI items and education entries only.
- **Don't** set body prose in Nunito Sans or Cinzel, or dates and labels in the serif.
- **Don't** set small text in raw camel (#ac8054) on ivory; it fails contrast.
- **Don't** add imagery beyond the portrait, the single-colour vendor marks and the organisation logo tiles; numbers and type are the visuals. Don't put full-colour logos anywhere except white organisation tiles and client marks.

<!-- Not canonized: the footer line carries an inline style (margin, size, colour inherit), a one-off. The pill, skip link and contact heading hard-code hexes (#1e2026, #ac8054, #f9f0ec) instead of tokens; the html scrollbar-color (#7d6056 on #16181d) is hard-coded and stays dark in light theme; band--night and its night-rule are unused; the AI band and education band both sit on plain paper, so the deep band appears only once; the cert band, card tones, card shadow and logo tint (#c9bdb6) are hard-coded hexes rather than tokens, and `.cert--feature` repeats `flex-direction: column`; cocoa band tokens are hard-coded rather than derived. The hero accent span and hero-specific sizes are one-offs; the white tile ground (#fff), the cert-compact-v2 override block (which leaves dead roomy rules above it, e.g. 4px lift and 1.75rem feature padding) are hard-coded or superseded rather than tokens. No craft-floor refusals (kickers, eyebrows, glyph icons, hard shadows, system display faces) found in the CSS. -->
