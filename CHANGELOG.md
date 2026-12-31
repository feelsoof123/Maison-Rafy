# Changelog

All notable changes to the **MAISON RAFY** website repository are documented here.

## [1.1.0] — 2026-12-31

### Added
- **GitHub Pages & Repository Standards:** Added `.nojekyll`, `.gitignore`, `.gitattributes`, `.editorconfig`, `LICENSE` (All Rights Reserved notice), `SECURITY.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, pull request template, and structured issue templates.
- **GitHub Actions CI (`.github/workflows/validate.yml`):** Automated validation on push and pull request for JS syntax, case-sensitive gallery image references, HTML local links, `site.webmanifest` JSON, `sitemap.xml` XML, and clean repo hygiene.
- **Web App Manifest (`site.webmanifest`):** Added installable web app metadata referencing brand icons and colors.
- **Structured Data (JSON-LD):** Added `Organization` schema on `index.html` and `BreadcrumbList` schema on inner pages using verified studio configuration data.
- **Accessibility & UX Polish:**
  - Added "Skip to main content" link across all main pages.
  - Added keyboard `:focus-visible` outlines matching the Champagne Gold accent palette.
  - Added `@media print` styles for clean printing of project and contact pages.
  - Added synchronous `<head>` theme initialization script to eliminate dark-to-ivory flash (FOUC) during navigation.
  - Added `aria-current="page"`, `aria-expanded`, `aria-controls`, `aria-selected`, and `Escape` key closing with focus restoration for navigation, accordions, filters, and modals.
- **SEO & Metadata:** Added `og:locale`, `<lastmod>` dates in `sitemap.xml`, and `data-route` path fixing for icons/manifest on nested `404.html` routes.

### Fixed
- Guarded `localStorage` access in `assets/js/app.js` with `try/catch` so private/restricted browsers cannot interrupt script initialization.
- Synchronized `<meta name="theme-color">` dynamically when switching between Obsidian Dark (`#0B0A09`) and Alabaster Ivory (`#FAF8F4`) modes (including `404.html`).
- Fixed nested-route favicon/manifest resolution on `404.html`.

### Changed
- Bumped asset cache-busting query strings to `?v=20261231`.
- Updated `README.md` with repository structure, automated validation details, and standards documentation.

## [1.0.0] — 2026-12-30

### Added
- Multi-page static website (`index.html`, `about.html`, `portfolio.html`, `gallery.html`, `services.html`, `contact.html`, `404.html`).
- Dual Obsidian Dark / Alabaster Ivory theme persisted via `localStorage`.
- Config-driven architecture via `assets/js/site-config.js`.
- 121-photo categorized gallery across 12 folders with hash routing, pagination, lazy loading, and keyboard-enabled full-screen viewer.
- Interactive daylight vs. evening atmosphere slider, services accordion, brand palette click-to-copy swatches, consultation brief builder, and collapsible developer credit card.
- Initial `robots.txt`, `sitemap.xml`, `favicon.svg`, and Open Graph preview banners.
