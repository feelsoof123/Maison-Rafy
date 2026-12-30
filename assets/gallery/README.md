# Maison Rafy — Work Gallery Folders

Har category ka apna dedicated folder `assets/gallery/` ke andar bana hua hai. Jab bhi nayi photos add karni hon, unhein mutaliqa folder me daal dein (`.jpg`, `.jpeg`, `.png`, ya `.webp`) aur [`assets/js/site-config.js`](../js/site-config.js) ke `gallery.items` me register kar dein:

```js
items: [
  {
    src: "doors/door-01.webp",
    title: "Main Entrance Pivot Door",
    category: "Doors",
    caption: "Solid walnut arched door with brass inlay"
  },
  {
    src: "kitchens/kitchen-01.webp",
    title: "Walnut Modular Kitchen",
    category: "Kitchens",
    caption: "Fluted cabinetry with soft-close hardware"
  }
]
```

## Available Folders & Categories

| Category Name | Folder Path | Direct Link Hash |
| --- | --- | --- |
| `Sofa Sets` | `assets/gallery/sofa-sets/` | `gallery.html#sofa-sets` |
| `Sectional Sofas` | `assets/gallery/sectional-sofas/` | `gallery.html#sectional-sofas` |
| `Beds` | `assets/gallery/beds/` | `gallery.html#beds` |
| `Doors` | `assets/gallery/doors/` | `gallery.html#doors` |
| `Windows` | `assets/gallery/windows/` | `gallery.html#windows` |
| `Kitchens` | `assets/gallery/kitchens/` | `gallery.html#kitchens` |
| `Wardrobes` | `assets/gallery/wardrobes/` | `gallery.html#wardrobes` |
| `Wall Paneling` | `assets/gallery/wall-paneling/` | `gallery.html#wall-paneling` |
| `Vanities` | `assets/gallery/vanities/` | `gallery.html#vanities` |
| `Dining & Tables` | `assets/gallery/dining-tables/` | `gallery.html#dining-tables` |
| `Offices & Libraries` | `assets/gallery/offices/` | `gallery.html#offices` |
| `Staircases & Ceilings` | `assets/gallery/staircases-ceilings/` | `gallery.html#staircases-ceilings` |

## Notes
- Empty folders me `.gitkeep` file rakhi gayi hai taake GitHub / Git unhein preserve rakhe. Photos add karne ke baad `.gitkeep` rehne dein ya hata dein — dono theek hain.
- Empty categories par website automatically **Updating Soon** panel dikhati hai jab tak aap unke liye photos register na kar dein.
- Ready-to-uncomment example lines har folder ke sath `assets/js/site-config.js` me pehle se maujood hain.
- **Load More** pagination (`gallery.pageSize`) aur `loading="lazy"` site ko 100+ photos ke baad bhi fast rakhte hain.
- Recommended photo width: `1200px–1600px` JPG/WebP (~150KB–400KB each).
