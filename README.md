# MAISON RAFY — Interior Design Studio

A luxury, zero-dependency, multi-page GitHub Pages-ready website crafted directly from the official **MAISON RAFY** dark/ivory gold-monogram identity.

**Live Website:** [https://feelsoof123.github.io/Maison-Rafy/](https://feelsoof123.github.io/Maison-Rafy/)

## Pages (Standard Multi-Page Structure)
- **`index.html` — Home:** Full hero showcase, studio overview, featured portfolio preview, gallery preview strip, interactive *Daylight Ivory vs. Obsidian Evening* slider, and consultation call-to-action.
- **`about.html` — About:** Woodwork philosophy, four core pillars, reserved founder/owner profile slot, 4-step studio process, visual identity logos, and copyable hex color swatches.
- **`portfolio.html` — Portfolio:** Filterable case studies with full-screen modal, material specs, finish palettes, keyboard navigation (`←`, `→`, `Esc`), and direct hash links (e.g., `portfolio.html#walnut-doors`).
- **`gallery.html` — Gallery:** Scalable real-work photo archive (`assets/gallery/`) with automatic category filters, lazy loading, *Load More* pagination, and full-screen viewer.
- **`services.html` — Services:** Expandable woodwork disciplines accordion and 4-step project workflow.
- **`contact.html` — Contact:** Consultation brief builder (copy/download/WhatsApp/email ready), auto-hydrated contact & social links, and reserved studio map embed slot.

## Site Configuration (`assets/js/site-config.js`)
Everything below is configured in `assets/js/site-config.js` (empty fields stay cleanly hidden until filled in):
- **`seo`:** Site URL, default description, and OG image reference (each HTML page also has dedicated SEO/OG comments for custom per-page banners).
- **`contact`:** Configured for **Muhammad Kamish** (`+92 316 8334634`, WhatsApp `923168334634`, email `maisonrafy@gmail.com`). Studio `address`, `city`, and `mapEmbedUrl` (auto-renders map on `contact.html`) remain ready to fill in later.
- **`owner`:** Founder profile card enabled for **Muhammad Kamish** (`assets/images/owner.jpeg`), auto-rendering on `about.html`.
- **`socials`:** Reserved for Instagram, Facebook, Pinterest, LinkedIn, Behance, YouTube.
- **`developer`:** Developer credit card in the footer (enabled for Shaiekh Fielsouf Ansari).
- **`gallery`:** Currently holds 21 work photos (`1.webp`–`21.webp`) and scales easily to 100+.

## Project Structure
```text
├── 404.html
├── index.html
├── about.html
├── portfolio.html
├── gallery.html
├── services.html
├── contact.html
├── favicon.svg
├── og-image.jpg
├── og-image.png
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/styles.css
    ├── js/site-config.js
    ├── js/app.js
    ├── gallery/
    │   ├── 1.webp … 21.webp
    │   └── README.md
    └── images/
        ├── brand-cards.jpg
        ├── developer.webp
        ├── owner.jpeg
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
1. Create a public GitHub repository (e.g., `Maison-Rafy`).
2. Upload everything inside this folder (except `assets/originals/`).
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)` → Save**.
4. Your site will be live within 1–2 minutes.
