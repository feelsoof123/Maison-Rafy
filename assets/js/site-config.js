/**
 * MAISON RAFY — Site Configuration
 * -------------------------------------------------------------
 * Add the owner's name, phone, email, WhatsApp, studio address,
 * social links, and developer card details here later.
 * The website automatically reads this config without touching HTML.
 */
window.MAISON_RAFY_CONFIG = {
  brandName: "MAISON RAFY",
  tagline: "Interior Design Studio",
  siteUrl: "https://feelsoof123.github.io/Maison-Rafy/",
  defaultTheme: "dark", // "dark" (obsidian) or "light" (ivory)

  // Future SEO Images & Details — update per-page meta tags in each HTML file
  // whenever page-specific OG images or descriptions are ready.
  seo: {
    defaultOgImage: "https://feelsoof123.github.io/Maison-Rafy/og-image.jpg",
    defaultDescription: "Maison Rafy is a luxury woodwork and interior design studio specializing in solid walnut doors, fluted wall paneling, bespoke kitchens, wardrobes, and architectural timber craftsmanship."
  },

  // Contact details — auto-hydrated on contact.html & inquiry form
  contact: {
    ownerName: "Muhammad Kamish",
    phone: "+92 316 8334634",
    whatsapp: "923168334634",
    email: "maisonrafy@gmail.com",
    address: "",          // e.g., "Studio Address"
    city: "",             // e.g., "Karachi / Lahore / Dubai"
    hours: "By Private Appointment",
    mapEmbedUrl: ""       // e.g., Google Maps iframe embed URL (renders on contact.html)
  },

  // Owner / Founder Profile — renders on about.html
  owner: {
    enabled: true,
    name: "Muhammad Kamish",
    role: "Founder & Principal Designer",
    photo: "./assets/images/owner.jpeg",
    bio: "Leading Maison Rafy with a commitment to seasoned solid hardwoods, precision architectural joinery, and timeless interior craftsmanship — overseeing every commission from material selection to final installation."
  },

  socials: {
    instagram: "",        // e.g., "https://instagram.com/maisonrafy"
    facebook: "",
    pinterest: "",
    linkedin: "",
    behance: "",
    youtube: ""
  },

  // Developer Credit Card — collapsed behind a footer button on every page
  // (visitors click "Website Developer" to open it)
  developer: {
    enabled: true,
    name: "Shaiekh Fielsouf Ansari",
    role: "Website Designer & Developer",
    photo: "./assets/images/developer.webp",
    phones: ["03331255512", "03111855512"],
    whatsapp: "923111855512",
    whatsappDisplay: "03111855512",
    email: "feelsoof123@gmail.com",
    github: "https://github.com/feelsoof123"
  },

  // Future-Ready Work Gallery — drop real photos into assets/gallery/
  // and list them in `items` below using the matching `category` name.
  // Category cards, filter buttons with counts, direct hash links (e.g.
  // gallery.html#doors), lazy loading, "Load More" pagination, and the
  // full-screen lightbox all update automatically.
  gallery: {
    enabled: true,
    pageSize: 12,
    folder: "./assets/gallery/",
    categories: [
      { id: "sofa-sets", name: "Sofa Sets", subtitle: "Living room seating suites", icon: "sofa" },
      { id: "sectional-sofas", name: "Sectional Sofas", subtitle: "L-shaped & corner lounge sofas", icon: "sectional" },
      { id: "beds", name: "Beds", subtitle: "Solid wood beds & bedroom suites", icon: "bed" },
      { id: "doors", name: "Doors", subtitle: "Arched walnut & carved entrances", icon: "door" },
      { id: "windows", name: "Windows", subtitle: "Carved frames & timber shutters", icon: "window" },
      { id: "kitchens", name: "Kitchens", subtitle: "Bespoke cabinetry & islands", icon: "kitchen" },
      { id: "wardrobes", name: "Wardrobes", subtitle: "Walk-in closets & storage walls", icon: "wardrobe" },
      { id: "wall-paneling", name: "Wall Paneling", subtitle: "Fluted walls, louvers & TV units", icon: "paneling" },
      { id: "vanities", name: "Vanities", subtitle: "Moisture-sealed bath cabinetry", icon: "vanity" },
      { id: "dining-tables", name: "Dining & Tables", subtitle: "Dining, coffee & console tables", icon: "dining" },
      { id: "offices", name: "Offices & Libraries", subtitle: "Executive desks & built-in shelves", icon: "office" },
      { id: "staircases-ceilings", name: "Staircases & Ceilings", subtitle: "Wood treads, rails & ceiling beams", icon: "stairs" }
    ],
    items: [
      // Sectional Sofas (assets/gallery/sectional-sofas/) — 8 photos
      { src: "sectional-sofas/1.webp", title: "Taupe Channeled Sectional Sofa", category: "Sectional Sofas", caption: "Warm taupe L-shaped sofa with brass legs & matching round stool", pos: "center 92%" },
      { src: "sectional-sofas/2.webp", title: "Emerald Teal Ribbed Sectional", category: "Sectional Sofas", caption: "Fluted teal corner sofa with tufted ottoman & dual side stools" },
      { src: "sectional-sofas/3.webp", title: "Deep Green Velvet Sectional", category: "Sectional Sofas", caption: "Channeled emerald velvet L-shaped sofa with gold trim & glass table" },
      { src: "sectional-sofas/4.webp", title: "Espresso Velvet Corner Sofa", category: "Sectional Sofas", caption: "Rich dark brown L-shaped sofa with tufted square ottoman & brass feet" },
      { src: "sectional-sofas/5.webp", title: "Warm Taupe Chaise Sectional", category: "Sectional Sofas", caption: "Plush velvet corner chaise with matching tufted ottoman & brass legs" },
      { src: "sectional-sofas/6.webp", title: "Chocolate Ribbed Corner Sofa", category: "Sectional Sofas", caption: "Dark brown ribbed sectional with diamond-tufted arms & low wood table" },
      { src: "sectional-sofas/7.webp", title: "Ivory Channeled Corner Sofa", category: "Sectional Sofas", caption: "Cream L-shaped sofa paired with a matching mirrored coffee table" },
      { src: "sectional-sofas/8.webp", title: "Dove Gray Chaise Sectional", category: "Sectional Sofas", caption: "Ribbed gray lounge sofa with black & brass accents & tufted ottoman" },

      // Sofa Sets (assets/gallery/sofa-sets/) — 13 photos
      { src: "sofa-sets/9.webp", title: "Ivory Cream 4-Piece Sofa Set", category: "Sofa Sets", caption: "Channeled cream sofa suite with matching square ottoman & footstool" },
      { src: "sofa-sets/10.webp", title: "Champagne Fluted Sofa Set", category: "Sofa Sets", caption: "Warm beige sofa pair framed in brushed gold trim with marble table" },
      { src: "sofa-sets/11.webp", title: "Teal Blue Velvet Sofa Suite", category: "Sofa Sets", caption: "Tufted teal seating set with brass frames & white drawer coffee table" },
      { src: "sofa-sets/12.webp", title: "Charcoal Quilted Sofa Set", category: "Sofa Sets", caption: "Modern gray quilted seating with gold piping & marble-top table" },
      { src: "sofa-sets/13.webp", title: "Ivory & Dark Wood Sofa Suite", category: "Sofa Sets", caption: "Channeled cream seating accented with dark timber & brass trim" },
      { src: "sofa-sets/14.webp", title: "Teal Velvet Lounge Set (Side View)", category: "Sofa Sets", caption: "Angled view of tufted teal armchairs & sofa around white center table" },
      { src: "sofa-sets/15.webp", title: "Warm Gray Walnut-Trim Sofa Set", category: "Sofa Sets", caption: "Channeled stone-gray sofa suite framed in dark walnut armrests", pos: "center 68%" },
      { src: "sofa-sets/16.webp", title: "Caramel Brown Fluted Sofa Set", category: "Sofa Sets", caption: "Two-tone brown fluted seating paired with patterned cream cushions" },
      { src: "sofa-sets/17.webp", title: "Cream Ribbed Lounge Suite", category: "Sofa Sets", caption: "Textured ivory corduroy sofa set arranged with a stone coffee table" },
      { src: "sofa-sets/18.webp", title: "Curved Slate & Oatmeal Sofa Set", category: "Sofa Sets", caption: "Sculpted two-tone curved sofas with matching swivel lounge chairs", pos: "center 55%" },
      { src: "sofa-sets/19.webp", title: "Sand Beige Barrel-Chair Suite", category: "Sofa Sets", caption: "Compact neutral sofa paired with fluted barrel armchairs & wood legs", pos: "center 68%" },
      { src: "sofa-sets/20.webp", title: "Pearl White Channeled Sofa Set", category: "Sofa Sets", caption: "Bright airy 3-piece white seating set with round marble coffee table", pos: "center 55%" },
      { src: "sofa-sets/21.webp", title: "Sage Green Textured Sofa Set", category: "Sofa Sets", caption: "Natural sage sofa & armchair with rounded wood legs & round ottomans", pos: "center 18%" },

      // Beds (assets/gallery/beds/) — 10 photos
      { src: "beds/1.webp", title: "Bespoke Bed Design 01", category: "Beds", caption: "Custom bedroom frame & architectural woodwork" },
      { src: "beds/2.webp", title: "Bespoke Bed Design 02", category: "Beds", caption: "Custom bedroom frame & architectural woodwork" },
      { src: "beds/3.webp", title: "Bespoke Bed Design 03", category: "Beds", caption: "Custom bedroom frame & architectural woodwork" },
      { src: "beds/4.webp", title: "Bespoke Bed Design 04", category: "Beds", caption: "Custom bedroom frame & architectural woodwork" },
      { src: "beds/5.webp", title: "Bespoke Bed Design 05", category: "Beds", caption: "Custom bedroom frame & architectural woodwork" },
      { src: "beds/6.webp", title: "Bespoke Bed Design 06", category: "Beds", caption: "Custom bedroom frame & architectural woodwork" },
      { src: "beds/7.webp", title: "Bespoke Bed Design 07", category: "Beds", caption: "Custom bedroom frame & architectural woodwork" },
      { src: "beds/8.webp", title: "Bespoke Bed Design 08", category: "Beds", caption: "Custom bedroom frame & architectural woodwork" },
      { src: "beds/9.webp", title: "Bespoke Bed Design 09", category: "Beds", caption: "Custom bedroom frame & architectural woodwork" },
      { src: "beds/10.webp", title: "Bespoke Bed Design 10", category: "Beds", caption: "Custom bedroom frame & architectural woodwork" },

      // Doors (assets/gallery/doors/) — 10 photos
      { src: "doors/1.webp", title: "Signature Door Design 01", category: "Doors", caption: "Solid timber entrance & refined joinery" },
      { src: "doors/2.webp", title: "Signature Door Design 02", category: "Doors", caption: "Solid timber entrance & refined joinery" },
      { src: "doors/3.webp", title: "Signature Door Design 03", category: "Doors", caption: "Solid timber entrance & refined joinery" },
      { src: "doors/4.webp", title: "Signature Door Design 04", category: "Doors", caption: "Solid timber entrance & refined joinery" },
      { src: "doors/5.webp", title: "Signature Door Design 05", category: "Doors", caption: "Solid timber entrance & refined joinery" },
      { src: "doors/6.webp", title: "Signature Door Design 06", category: "Doors", caption: "Solid timber entrance & refined joinery" },
      { src: "doors/7.webp", title: "Signature Door Design 07", category: "Doors", caption: "Solid timber entrance & refined joinery" },
      { src: "doors/8.webp", title: "Signature Door Design 08", category: "Doors", caption: "Solid timber entrance & refined joinery" },
      { src: "doors/9.webp", title: "Signature Door Design 09", category: "Doors", caption: "Solid timber entrance & refined joinery" },
      { src: "doors/10.webp", title: "Signature Door Design 10", category: "Doors", caption: "Solid timber entrance & refined joinery" },

      // Windows (assets/gallery/windows/) — 10 photos
      { src: "windows/1.webp", title: "Timber Window Design 01", category: "Windows", caption: "Custom window frame & architectural shutters" },
      { src: "windows/2.webp", title: "Timber Window Design 02", category: "Windows", caption: "Custom window frame & architectural shutters" },
      { src: "windows/3.webp", title: "Timber Window Design 03", category: "Windows", caption: "Custom window frame & architectural shutters" },
      { src: "windows/4.webp", title: "Timber Window Design 04", category: "Windows", caption: "Custom window frame & architectural shutters" },
      { src: "windows/5.webp", title: "Timber Window Design 05", category: "Windows", caption: "Custom window frame & architectural shutters" },
      { src: "windows/6.webp", title: "Timber Window Design 06", category: "Windows", caption: "Custom window frame & architectural shutters" },
      { src: "windows/7.webp", title: "Timber Window Design 07", category: "Windows", caption: "Custom window frame & architectural shutters" },
      { src: "windows/8.webp", title: "Timber Window Design 08", category: "Windows", caption: "Custom window frame & architectural shutters" },
      { src: "windows/9.webp", title: "Timber Window Design 09", category: "Windows", caption: "Custom window frame & architectural shutters" },
      { src: "windows/10.webp", title: "Timber Window Design 10", category: "Windows", caption: "Custom window frame & architectural shutters" },

      // Kitchens (assets/gallery/kitchens/) — 10 photos
      { src: "kitchens/1.webp", title: "Custom Kitchen Design 01", category: "Kitchens", caption: "Bespoke cabinetry & tailored storage" },
      { src: "kitchens/2.webp", title: "Custom Kitchen Design 02", category: "Kitchens", caption: "Bespoke cabinetry & tailored storage" },
      { src: "kitchens/3.webp", title: "Custom Kitchen Design 03", category: "Kitchens", caption: "Bespoke cabinetry & tailored storage" },
      { src: "kitchens/4.webp", title: "Custom Kitchen Design 04", category: "Kitchens", caption: "Bespoke cabinetry & tailored storage" },
      { src: "kitchens/5.webp", title: "Custom Kitchen Design 05", category: "Kitchens", caption: "Bespoke cabinetry & tailored storage" },
      { src: "kitchens/6.webp", title: "Custom Kitchen Design 06", category: "Kitchens", caption: "Bespoke cabinetry & tailored storage" },
      { src: "kitchens/7.webp", title: "Custom Kitchen Design 07", category: "Kitchens", caption: "Bespoke cabinetry & tailored storage" },
      { src: "kitchens/8.webp", title: "Custom Kitchen Design 08", category: "Kitchens", caption: "Bespoke cabinetry & tailored storage" },
      { src: "kitchens/9.webp", title: "Custom Kitchen Design 09", category: "Kitchens", caption: "Bespoke cabinetry & tailored storage" },
      { src: "kitchens/10.webp", title: "Custom Kitchen Design 10", category: "Kitchens", caption: "Bespoke cabinetry & tailored storage" },

      // Wardrobes (assets/gallery/wardrobes/) — 10 photos
      { src: "wardrobes/1.webp", title: "Custom Wardrobe Design 01", category: "Wardrobes", caption: "Tailored closet joinery & refined storage" },
      { src: "wardrobes/2.webp", title: "Custom Wardrobe Design 02", category: "Wardrobes", caption: "Tailored closet joinery & refined storage" },
      { src: "wardrobes/3.webp", title: "Custom Wardrobe Design 03", category: "Wardrobes", caption: "Tailored closet joinery & refined storage" },
      { src: "wardrobes/4.webp", title: "Custom Wardrobe Design 04", category: "Wardrobes", caption: "Tailored closet joinery & refined storage" },
      { src: "wardrobes/5.webp", title: "Custom Wardrobe Design 05", category: "Wardrobes", caption: "Tailored closet joinery & refined storage" },
      { src: "wardrobes/6.webp", title: "Custom Wardrobe Design 06", category: "Wardrobes", caption: "Tailored closet joinery & refined storage" },
      { src: "wardrobes/7.webp", title: "Custom Wardrobe Design 07", category: "Wardrobes", caption: "Tailored closet joinery & refined storage" },
      { src: "wardrobes/8.webp", title: "Custom Wardrobe Design 08", category: "Wardrobes", caption: "Tailored closet joinery & refined storage" },
      { src: "wardrobes/9.webp", title: "Custom Wardrobe Design 09", category: "Wardrobes", caption: "Tailored closet joinery & refined storage" },
      { src: "wardrobes/10.webp", title: "Custom Wardrobe Design 10", category: "Wardrobes", caption: "Tailored closet joinery & refined storage" },

      // Wall Paneling (assets/gallery/wall-paneling/) — 10 photos
      { src: "wall-paneling/1.webp", title: "Wall Paneling Design 01", category: "Wall Paneling", caption: "Architectural slatwork & feature wall craft" },
      { src: "wall-paneling/2.webp", title: "Wall Paneling Design 02", category: "Wall Paneling", caption: "Architectural slatwork & feature wall craft" },
      { src: "wall-paneling/3.webp", title: "Wall Paneling Design 03", category: "Wall Paneling", caption: "Architectural slatwork & feature wall craft" },
      { src: "wall-paneling/4.webp", title: "Wall Paneling Design 04", category: "Wall Paneling", caption: "Architectural slatwork & feature wall craft" },
      { src: "wall-paneling/5.webp", title: "Wall Paneling Design 05", category: "Wall Paneling", caption: "Architectural slatwork & feature wall craft" },
      { src: "wall-paneling/6.webp", title: "Wall Paneling Design 06", category: "Wall Paneling", caption: "Architectural slatwork & feature wall craft" },
      { src: "wall-paneling/7.webp", title: "Wall Paneling Design 07", category: "Wall Paneling", caption: "Architectural slatwork & feature wall craft" },
      { src: "wall-paneling/8.webp", title: "Wall Paneling Design 08", category: "Wall Paneling", caption: "Architectural slatwork & feature wall craft" },
      { src: "wall-paneling/9.webp", title: "Wall Paneling Design 09", category: "Wall Paneling", caption: "Architectural slatwork & feature wall craft" },
      { src: "wall-paneling/10.webp", title: "Wall Paneling Design 10", category: "Wall Paneling", caption: "Architectural slatwork & feature wall craft" },

      // Vanities (assets/gallery/vanities/) — 10 photos
      { src: "vanities/1.webp", title: "Custom Vanity Design 01", category: "Vanities", caption: "Moisture-sealed cabinetry & refined detailing" },
      { src: "vanities/2.webp", title: "Custom Vanity Design 02", category: "Vanities", caption: "Moisture-sealed cabinetry & refined detailing" },
      { src: "vanities/3.webp", title: "Custom Vanity Design 03", category: "Vanities", caption: "Moisture-sealed cabinetry & refined detailing" },
      { src: "vanities/4.webp", title: "Custom Vanity Design 04", category: "Vanities", caption: "Moisture-sealed cabinetry & refined detailing" },
      { src: "vanities/5.webp", title: "Custom Vanity Design 05", category: "Vanities", caption: "Moisture-sealed cabinetry & refined detailing" },
      { src: "vanities/6.webp", title: "Custom Vanity Design 06", category: "Vanities", caption: "Moisture-sealed cabinetry & refined detailing" },
      { src: "vanities/7.webp", title: "Custom Vanity Design 07", category: "Vanities", caption: "Moisture-sealed cabinetry & refined detailing" },
      { src: "vanities/8.webp", title: "Custom Vanity Design 08", category: "Vanities", caption: "Moisture-sealed cabinetry & refined detailing" },
      { src: "vanities/9.webp", title: "Custom Vanity Design 09", category: "Vanities", caption: "Moisture-sealed cabinetry & refined detailing" },
      { src: "vanities/10.webp", title: "Custom Vanity Design 10", category: "Vanities", caption: "Moisture-sealed cabinetry & refined detailing" },

      // Dining & Tables (assets/gallery/dining-tables/) — 10 photos
      { src: "dining-tables/1.webp", title: "Dining & Table Design 01", category: "Dining & Tables", caption: "Handcrafted table joinery & luxury finish" },
      { src: "dining-tables/2.webp", title: "Dining & Table Design 02", category: "Dining & Tables", caption: "Handcrafted table joinery & luxury finish" },
      { src: "dining-tables/3.webp", title: "Dining & Table Design 03", category: "Dining & Tables", caption: "Handcrafted table joinery & luxury finish" },
      { src: "dining-tables/4.webp", title: "Dining & Table Design 04", category: "Dining & Tables", caption: "Handcrafted table joinery & luxury finish" },
      { src: "dining-tables/5.webp", title: "Dining & Table Design 05", category: "Dining & Tables", caption: "Handcrafted table joinery & luxury finish" },
      { src: "dining-tables/6.webp", title: "Dining & Table Design 06", category: "Dining & Tables", caption: "Handcrafted table joinery & luxury finish" },
      { src: "dining-tables/7.webp", title: "Dining & Table Design 07", category: "Dining & Tables", caption: "Handcrafted table joinery & luxury finish" },
      { src: "dining-tables/8.webp", title: "Dining & Table Design 08", category: "Dining & Tables", caption: "Handcrafted table joinery & luxury finish" },
      { src: "dining-tables/9.webp", title: "Dining & Table Design 09", category: "Dining & Tables", caption: "Handcrafted table joinery & luxury finish" },
      { src: "dining-tables/10.webp", title: "Dining & Table Design 10", category: "Dining & Tables", caption: "Handcrafted table joinery & luxury finish" },

      // Offices & Libraries (assets/gallery/offices/) — 10 photos
      { src: "offices/1.webp", title: "Office & Library Design 01", category: "Offices & Libraries", caption: "Executive desk & built-in shelving woodwork" },
      { src: "offices/2.webp", title: "Office & Library Design 02", category: "Offices & Libraries", caption: "Executive desk & built-in shelving woodwork" },
      { src: "offices/3.webp", title: "Office & Library Design 03", category: "Offices & Libraries", caption: "Executive desk & built-in shelving woodwork" },
      { src: "offices/4.webp", title: "Office & Library Design 04", category: "Offices & Libraries", caption: "Executive desk & built-in shelving woodwork" },
      { src: "offices/5.webp", title: "Office & Library Design 05", category: "Offices & Libraries", caption: "Executive desk & built-in shelving woodwork" },
      { src: "offices/6.webp", title: "Office & Library Design 06", category: "Offices & Libraries", caption: "Executive desk & built-in shelving woodwork" },
      { src: "offices/7.webp", title: "Office & Library Design 07", category: "Offices & Libraries", caption: "Executive desk & built-in shelving woodwork" },
      { src: "offices/8.webp", title: "Office & Library Design 08", category: "Offices & Libraries", caption: "Executive desk & built-in shelving woodwork" },
      { src: "offices/9.webp", title: "Office & Library Design 09", category: "Offices & Libraries", caption: "Executive desk & built-in shelving woodwork" },
      { src: "offices/10.webp", title: "Office & Library Design 10", category: "Offices & Libraries", caption: "Executive desk & built-in shelving woodwork" },

      // Staircases & Ceilings (assets/gallery/staircases-ceilings/) — 10 photos
      { src: "staircases-ceilings/1.webp", title: "Staircase & Ceiling Design 01", category: "Staircases & Ceilings", caption: "Architectural timber stairs & ceiling craft" },
      { src: "staircases-ceilings/2.webp", title: "Staircase & Ceiling Design 02", category: "Staircases & Ceilings", caption: "Architectural timber stairs & ceiling craft" },
      { src: "staircases-ceilings/3.webp", title: "Staircase & Ceiling Design 03", category: "Staircases & Ceilings", caption: "Architectural timber stairs & ceiling craft" },
      { src: "staircases-ceilings/4.webp", title: "Staircase & Ceiling Design 04", category: "Staircases & Ceilings", caption: "Architectural timber stairs & ceiling craft" },
      { src: "staircases-ceilings/5.webp", title: "Staircase & Ceiling Design 05", category: "Staircases & Ceilings", caption: "Architectural timber stairs & ceiling craft" },
      { src: "staircases-ceilings/6.webp", title: "Staircase & Ceiling Design 06", category: "Staircases & Ceilings", caption: "Architectural timber stairs & ceiling craft" },
      { src: "staircases-ceilings/7.webp", title: "Staircase & Ceiling Design 07", category: "Staircases & Ceilings", caption: "Architectural timber stairs & ceiling craft" },
      { src: "staircases-ceilings/8.webp", title: "Staircase & Ceiling Design 08", category: "Staircases & Ceilings", caption: "Architectural timber stairs & ceiling craft" },
      { src: "staircases-ceilings/9.webp", title: "Staircase & Ceiling Design 09", category: "Staircases & Ceilings", caption: "Architectural timber stairs & ceiling craft" },
      { src: "staircases-ceilings/10.webp", title: "Staircase & Ceiling Design 10", category: "Staircases & Ceilings", caption: "Architectural timber stairs & ceiling craft" }
    ]
  }
};
