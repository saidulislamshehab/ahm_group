# FIND Real Estate — Hero Section Replication

Self-contained replication of the header and hero section from `https://www.findrealestate.com/`.

## Structure

- `index.html` — Header, hero markup, inline SVG logos/icons, and "Find Properties" modal
- `css/fonts.css` — Local `@font-face` declarations for `Instrument Sans` and `Lora`
- `css/styles.css` — Responsive layout, typography, button/nav hover roll animations, SVG mask composite, and modal styling
- `js/main.js` — Intro entrance timeline, scroll-driven sticky hero scrub (building parallax/zoom, cloud drift, smoke rise, SVG `FIND Real Estate` stroke draw, and masked composite reveal), header scroll hide/show, dropdowns, mobile menu, and modal controls
- `assets/images/` — Downloaded hero imagery (`back.jpg`, `house.png`, `cloud.png`, `smoke.png`, `favicon.svg`)
- `assets/fonts/` — Downloaded WOFF2 web fonts (`instrument-sans-latin.woff2`, `instrument-sans-latin-ext.woff2`, `lora-latin.woff2`)

## Preview Locally

Serve the folder over HTTP (required for local font loading and clean asset paths):

```bash
npx serve .
# or
python -m http.server 8080
```
