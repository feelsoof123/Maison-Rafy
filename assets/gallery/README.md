# Maison Rafy — Work Gallery Folder

Drop your real woodwork & project photographs inside this folder (`.jpg`, `.jpeg`, `.png`, or `.webp`).

Then register them inside [`assets/js/site-config.js`](../js/site-config.js) under `gallery.items`:

```js
items: [
  {
    src: "door-01.jpg",
    title: "Main Entrance Pivot Door",
    category: "Doors",
    caption: "Solid walnut arched door with brass inlay"
  },
  {
    src: "kitchen-01.jpg",
    title: "Walnut Modular Kitchen",
    category: "Kitchens",
    caption: "Fluted cabinetry with soft-close hardware"
  }
]
```

## Notes
- Category filter tabs are created **automatically** from whatever categories you use.
- **Load More** pagination (`gallery.pageSize`) keeps the page fast even with 100+ photos.
- Images use native `loading="lazy"` so GitHub Pages stays quick on mobile & desktop.
- Recommended photo width: `1200px–1600px` JPG/WebP (~150KB–400KB each).
