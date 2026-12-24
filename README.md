# MAISON RAFY — Interior Design Studio

A luxury, zero-dependency, GitHub Pages-ready website crafted directly from the official **MAISON RAFY** dark/ivory gold-monogram identity.

## Features
- **Dual Signature Theme:** Live **Obsidian Noir** ↔ **Alabaster Ivory** switcher that automatically swaps between the official dark and light logos.
- **Architectural Preloader & Motion:** Animated `MR` arch monogram intro, hairline scroll progress rail, subtle hero parallax, and staggered reveal choreography.
- **Curated Portfolio & Case-Study Lightbox:** Filterable interiors with full-screen modal, material specs, color palettes, and keyboard navigation (`←`, `→`, `Esc`).
- **Interactive Atmosphere Slider:** Drag to compare *Alabaster Daylight* vs *Obsidian Evening* lighting moods.
- **Disciplines Accordion & 4-Phase Process:** Clean expandable service architecture and atelier workflow.
- **Visual Identity Showcase:** Cropped business card mockup, both official logos, and click-to-copy hex swatches.
- **Scalable Work Gallery (`assets/gallery/`):** Drop dozens or hundreds of real woodwork photos inside `assets/gallery/` and register them in `site-config.js` — automatic category filters, lazy loading, "Load More" pagination, and full-screen viewer included.
- **Future-Ready Config:** Add owner name, phone, WhatsApp, email, address, social links, gallery photos, and the optional developer card anytime inside [`assets/js/site-config.js`](./assets/js/site-config.js) without editing HTML.

## Project Structure
```text
├── .nojekyll
├── .gitignore
├── 404.html
├── favicon.svg
├── index.html
├── og-image.png
├── README.md
└── assets/
    ├── css/styles.css
    ├── js/site-config.js
    ├── js/app.js
    └── images/
        ├── brand-cards.jpg
        ├── logo-dark.png
        ├── logo-light.png
        ├── mr-monogram.png
        ├── hero-living.jpg
        ├── wood-doors.jpg
        ├── project-penthouse.jpg
        ├── project-kitchen.jpg
        ├── project-suite.jpg
        ├── project-marble-bath.jpg
        └── studio-materials.jpg
```

## Deploy on GitHub Pages
1. Create a new public GitHub repository (e.g., `maison-rafy`).
2. Upload everything inside this folder (except `assets/originals/`).
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)` → Save**.
4. Your site will be live within 1–2 minutes.
