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
    pageSize: 9,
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
      // Sectional Sofas (assets/gallery/sectional-sofas/)
      { src: "sectional-sofas/1.webp", title: "Taupe Channeled Sectional Sofa", category: "Sectional Sofas", caption: "Warm taupe L-shaped sofa with brass legs & matching round stool", pos: "center 92%" },
      { src: "sectional-sofas/2.webp", title: "Emerald Teal Ribbed Sectional", category: "Sectional Sofas", caption: "Fluted teal corner sofa with tufted ottoman & dual side stools" },
      { src: "sectional-sofas/3.webp", title: "Deep Green Velvet Sectional", category: "Sectional Sofas", caption: "Channeled emerald velvet L-shaped sofa with gold trim & glass table" },
      { src: "sectional-sofas/4.webp", title: "Espresso Velvet Corner Sofa", category: "Sectional Sofas", caption: "Rich dark brown L-shaped sofa with tufted square ottoman & brass feet" },
      { src: "sectional-sofas/5.webp", title: "Warm Taupe Chaise Sectional", category: "Sectional Sofas", caption: "Plush velvet corner chaise with matching tufted ottoman & brass legs" },
      { src: "sectional-sofas/6.webp", title: "Chocolate Ribbed Corner Sofa", category: "Sectional Sofas", caption: "Dark brown ribbed sectional with diamond-tufted arms & low wood table" },
      { src: "sectional-sofas/7.webp", title: "Ivory Channeled Corner Sofa", category: "Sectional Sofas", caption: "Cream L-shaped sofa paired with a matching mirrored coffee table" },
      { src: "sectional-sofas/8.webp", title: "Dove Gray Chaise Sectional", category: "Sectional Sofas", caption: "Ribbed gray lounge sofa with black & brass accents & tufted ottoman" },

      // Sofa Sets (assets/gallery/sofa-sets/)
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

      // ---- Future Uploads (drop photo into matching folder inside assets/gallery/ and uncomment) ----
      // { src: "beds/bed-01.webp", title: "Walnut King Bed", category: "Beds", caption: "Solid walnut frame with fluted headboard" },
      // { src: "doors/door-01.webp", title: "Arched Main Entrance Door", category: "Doors", caption: "Solid teak double pivot door with brass pulls" },
      // { src: "windows/window-01.webp", title: "Carved Timber Window", category: "Windows", caption: "Custom hardwood frame with louver shutters" },
      // { src: "kitchens/kitchen-01.webp", title: "Modular Walnut Kitchen", category: "Kitchens", caption: "Soft-close cabinetry with stone countertop" },
      // { src: "wardrobes/wardrobe-01.webp", title: "Walk-In Glass Wardrobe", category: "Wardrobes", caption: "Backlit smoked oak closet with island" },
      // { src: "wall-paneling/paneling-01.webp", title: "Fluted Media Wall", category: "Wall Paneling", caption: "Vertical walnut slats with warm LED grazing" },
      // { src: "vanities/vanity-01.webp", title: "Floating Oak Vanity", category: "Vanities", caption: "Moisture-sealed drawers with brushed brass tap" },
      // { src: "dining-tables/dining-01.webp", title: "Solid Wood Dining Table", category: "Dining & Tables", caption: "8-seater hand-finished walnut dining suite" },
      // { src: "offices/office-01.webp", title: "Executive Study Desk", category: "Offices & Libraries", caption: "Custom desk with built-in bookcases" },
      // { src: "staircases-ceilings/stairs-01.webp", title: "Hardwood Staircase", category: "Staircases & Ceilings", caption: "Solid oak treads with recessed step lighting" }
    ]
  }
};
