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

  // Fill these in whenever ready — leave empty "" to keep preview state clean.
  contact: {
    ownerName: "",        // e.g., "Rafy ..."
    phone: "",            // e.g., "+92 300 0000000"
    whatsapp: "",         // e.g., "923000000000" (digits only)
    email: "",            // e.g., "studio@maisonrafy.com"
    address: "",          // e.g., "Studio Address"
    city: "",             // e.g., "Karachi / Lahore / Dubai"
    hours: "By Private Appointment",
    mapEmbedUrl: ""       // e.g., Google Maps iframe embed URL (renders on contact.html)
  },

  // Optional Owner / Founder Profile — auto-renders on about.html when enabled: true
  owner: {
    enabled: false,
    name: "",
    role: "Founder & Principal Designer",
    photo: "",            // e.g., "./assets/images/owner.jpg"
    bio: ""
  },

  socials: {
    instagram: "",        // e.g., "https://instagram.com/maisonrafy"
    facebook: "",
    pinterest: "",
    linkedin: "",
    behance: "",
    youtube: ""
  },

  // Developer Credit Card — renders automatically inside the footer on every page
  developer: {
    enabled: true,
    name: "Shaiekh Fielsouf Ansari",
    role: "Website Designer & Developer",
    photo: "./assets/images/developer.webp",
    phones: ["03331255512", "03111855512"],
    whatsapp: "923111855512",
    whatsappDisplay: "03111855512",
    email: "feelsoof123@gmail.com",
    github: ""
  },

  // Future-Ready Work Gallery — drop real photos into assets/gallery/
  // and list them in `items` below. Category filters, lazy loading,
  // "Load More" pagination, and the full-screen lightbox update automatically.
  gallery: {
    enabled: true,
    pageSize: 9,
    folder: "./assets/gallery/",
    items: [
      // Doors
      { src: "1.webp", title: "Sunburst Carved Main Entrance", category: "Doors", caption: "Radial carved solid wood double door with fluted frame & sidelights" },
      { src: "2.webp", title: "Gold-Inlaid Carved Double Door", category: "Doors", caption: "Horizontal-slat timber entrance with sculpted floral brass relief panels" },
      { src: "3.webp", title: "Fluted Solid Wood Entrance Door", category: "Doors", caption: "Vertical fluted double doors with long antique brass pulls & ring knocker" },

      // Kitchens
      { src: "4.webp", title: "Classic Carved Wood Kitchen", category: "Kitchens", caption: "Warm timber cabinetry with lattice doors, plate rack & sculpted hood" },
      { src: "5.webp", title: "U-Shaped Timber Kitchen", category: "Kitchens", caption: "Solid wood cabinetry with leaded-glass display doors & tapered hood" },
      { src: "6.webp", title: "L-Shaped Mahogany Kitchen", category: "Kitchens", caption: "Rich wood millwork with louvered uppers & built-in appliance tower" },

      // Bedrooms
      { src: "7.webp", title: "Live-Edge Platform Bed Suite", category: "Bedrooms", caption: "Natural grain solid wood bed with backlit carved wall panels" },
      { src: "8.webp", title: "Walnut Low-Profile Platform Bed", category: "Bedrooms", caption: "Extended horizontal wood headboard paired with vertical fluted paneling" },
      { src: "9.webp", title: "Minimalist Slatted Bed & Nightstands", category: "Bedrooms", caption: "Floating grooved bedside tables with warm under-glow lighting" },

      // Windows
      { src: "10.webp", title: "Carved Floral Wood Window", category: "Windows", caption: "High-gloss solid timber casement window with diamond transom lights" },
      { src: "11.webp", title: "Ornate Curved-Grille Window", category: "Windows", caption: "Sculpted wooden frame with floral jamb carvings & curved slat detailing" },
      { src: "12.webp", title: "Mahogany Sliding Glass Window", category: "Windows", caption: "Clean modern wood-tone frame with fixed transom & side panels" },

      // Office
      { src: "13.webp", title: "Executive Walnut Office Suite", category: "Office", caption: "Walnut & matte black desk with matching shelving & fluted wall panels" },
      { src: "14.webp", title: "Sculptural White Executive Desk", category: "Office", caption: "Modern geometric desk with rounded display shelving & chevron flooring" },
      { src: "15.webp", title: "Two-Tone Contemporary Office Desk", category: "Office", caption: "Gloss white & amber-wood executive desk with dark slatted feature wall" }
    ]
  }
};
