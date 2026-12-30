# Maison Rafy — Work Gallery Folders (121 Photos)

Every category has its own folder inside `assets/gallery/`. To add future photos:
1. Drop your image (`.webp`, `.jpg`, `.jpeg`, or `.png`) into the matching category folder below.
2. Add a matching entry inside [`assets/js/site-config.js`](../js/site-config.js) under `gallery.items`.
3. Upload **both** the new photo file and the updated `assets/js/site-config.js` to GitHub.

```js
{
  src: "doors/11.webp",
  title: "Arched Teak Entrance Door",
  category: "Doors",
  caption: "Solid teak double door with brass inlay"
}
```

## Registered Collections

| Category Name | Folder Path | Current Photos | Direct Link Hash |
| --- | --- | :-: | --- |
| `Sofa Sets` | `assets/gallery/sofa-sets/` | 13 (`9.webp`–`21.webp`) | `gallery.html#sofa-sets` |
| `Sectional Sofas` | `assets/gallery/sectional-sofas/` | 8 (`1.webp`–`8.webp`) | `gallery.html#sectional-sofas` |
| `Beds` | `assets/gallery/beds/` | 10 (`1.webp`–`10.webp`) | `gallery.html#beds` |
| `Doors` | `assets/gallery/doors/` | 10 (`1.webp`–`10.webp`) | `gallery.html#doors` |
| `Windows` | `assets/gallery/windows/` | 10 (`1.webp`–`10.webp`) | `gallery.html#windows` |
| `Kitchens` | `assets/gallery/kitchens/` | 10 (`1.webp`–`10.webp`) | `gallery.html#kitchens` |
| `Wardrobes` | `assets/gallery/wardrobes/` | 10 (`1.webp`–`10.webp`) | `gallery.html#wardrobes` |
| `Wall Paneling` | `assets/gallery/wall-paneling/` | 10 (`1.webp`–`10.webp`) | `gallery.html#wall-paneling` |
| `Vanities` | `assets/gallery/vanities/` | 10 (`1.webp`–`10.webp`) | `gallery.html#vanities` |
| `Dining & Tables` | `assets/gallery/dining-tables/` | 10 (`1.webp`–`10.webp`) | `gallery.html#dining-tables` |
| `Offices & Libraries` | `assets/gallery/offices/` | 10 (`1.webp`–`10.webp`) | `gallery.html#offices` |
| `Staircases & Ceilings` | `assets/gallery/staircases-ceilings/` | 10 (`1.webp`–`10.webp`) | `gallery.html#staircases-ceilings` |

**Total:** 121 registered photos.

## Notes
- Category filter buttons and photo counts update **automatically** from `gallery.items`.
- `gallery.pageSize` is set to `12` so every 10-photo category opens completely in a single view while `All` stays fast.
- All images use native `loading="lazy"` and `decoding="async"` for smooth mobile performance.
- Recommended image size: `1200px–1600px` WebP/JPG (~50KB–300KB each).
- Optional crop tuning: add `pos: "center 20%"` inside an item object to control `object-position`.
