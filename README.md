# johncardozo.github.io

Personal site and online CV of John Cardozo, senior software engineer in Bogotá, Colombia.

Live: https://johncardozo.github.io/

## Stack

Plain HTML, CSS and a little vanilla JavaScript. No build step, no framework, no dependencies. Fonts are self-hosted. Visits are counted with Cloudflare Web Analytics, which sets no cookies. Light and dark themes follow the system setting, with a manual toggle.

## Run it locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Layout

| Path | What it holds |
| --- | --- |
| `index.html` | The whole page |
| `404.html` | Not-found page served by GitHub Pages |
| `css/style.css` | Styles, light and dark themes |
| `js/main.js` | Theme toggle, compact menu, computed years, number count-up |
| `assets/fonts/` | Self-hosted Cinzel, Nunito Sans and Noto Serif |
| `assets/img/` | Portrait and the social card (`og.jpg`) |
| `assets/logos/`, `assets/orgs/` | Vendor marks (certifications) and organisation logos (career, education, teaching) |
| `robots.txt`, `sitemap.xml` | Search engine files |
| `PRODUCT.md`, `DESIGN.md`, `.impeccable/` | Product facts and design system notes; kept in the repo, not published (see `_config.yml`) |

## Editing notes

- The year counts ("30+ years") are computed from 1996 in `js/main.js`. The other numbers in the numbers band, the Teaching band and the timeline are typed in `index.html` and need updating by hand when the underlying lists change.
- Images carry their origin note (provenance) inside the file or in a `.json` sidecar.

## Rights

© John Cardozo. All rights reserved. The portrait is mine. Organisation and vendor logos belong to their owners and are used only to identify them.
