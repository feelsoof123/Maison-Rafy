# Contributing to MAISON RAFY

Thank you for helping maintain the **MAISON RAFY** website. Keep all changes clean, dependency-free, and compatible with static **GitHub Pages** hosting.

## Core Principles

- **Zero dependencies:** Pure HTML, CSS, and Vanilla JS only — no build step required.
- **Case-sensitive paths:** GitHub Pages runs on Linux. Always use **lowercase** folder and file names (e.g. `assets/gallery/doors/11.webp`).
- **Config-driven updates:** Studio details, contact links, owner/developer cards, and gallery items belong in [`assets/js/site-config.js`](./assets/js/site-config.js).
- **Formatting:** Follow `.editorconfig` (2 spaces, UTF-8, LF line endings, trailing newline).

## Adding New Gallery Photos

1. Compress the image (recommended: **1200–1600px wide**, WebP format, ~50–300 KB).
2. Place it inside the matching lowercase folder under `assets/gallery/<category>/`.
3. Add a matching object inside `gallery.items` in `assets/js/site-config.js`:
   ```js
   {
     src: "doors/11.webp",
     title: "Arched Teak Entrance Door",
     category: "Doors",
     caption: "Solid teak double door with brass inlay"
   }
   ```
   *(Optional)* Add `pos: "center 25%"` to adjust `object-position` framing.
4. Commit both the image file **and** the updated `assets/js/site-config.js` together.
5. Do **not** commit uncompressed backups inside `assets/originals/`.

## Cache Busting

When modifying `assets/css/styles.css`, `assets/js/app.js`, or `assets/js/site-config.js`, bump the `?v=YYYYMMDD` query string across all six main HTML pages (`index.html`, `about.html`, `portfolio.html`, `gallery.html`, `services.html`, `contact.html`) so returning visitors receive the latest assets.

## Automated Checks

Every push and pull request targeting `main` runs the GitHub Actions workflow [`.github/workflows/validate.yml`](./.github/workflows/validate.yml), which checks:

- JavaScript syntax (`site-config.js` and `app.js`)
- Case-sensitive existence of every gallery image listed in `site-config.js`
- Case-sensitive existence of every local `href` / `src` link in HTML files
- Valid JSON syntax in `site.webmanifest`
- Well-formed XML in `sitemap.xml`
- Zero unintended tracking of `assets/originals/`

## Pull Request Checklist

- [ ] Tested in both **Obsidian Dark** and **Alabaster Ivory** themes.
- [ ] Checked desktop and mobile layouts.
- [ ] Confirmed all new filenames are lowercase and referenced accurately.
- [ ] Bumped `?v=` query strings if CSS/JS changed.
- [ ] Passed the **Site Validation** GitHub Actions check.
