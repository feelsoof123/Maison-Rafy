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
  defaultTheme: "dark", // "dark" (obsidian) or "light" (ivory)

  // Fill these in whenever ready — leave empty "" to keep preview state clean.
  contact: {
    ownerName: "",        // e.g., "Rafy ..."
    phone: "",            // e.g., "+92 300 0000000"
    whatsapp: "",         // e.g., "923000000000" (digits only)
    email: "",            // e.g., "studio@maisonrafy.com"
    address: "",          // e.g., "Gulberg / Clifton Studio Address"
    city: "",             // e.g., "Karachi / Lahore / Dubai"
    hours: "By Private Appointment"
  },

  socials: {
    instagram: "",        // e.g., "https://instagram.com/maisonrafy"
    pinterest: "",
    linkedin: "",
    behance: ""
  },

  // Optional Developer Card — keep enabled: false until ready
  developer: {
    enabled: false,
    name: "",
    role: "",
    photo: "",
    github: "",
    whatsapp: ""
  },

  // Future-Ready Work Gallery — drop real photos into assets/gallery/
  // and list them in `items` below. Category filters, lazy loading,
  // "Load More" pagination, and the full-screen lightbox update automatically.
  gallery: {
    enabled: true,
    pageSize: 9,
    folder: "./assets/gallery/",
    items: [
      // Example entry (uncomment and replace once real photos are added):
      // { src: "door-01.jpg", title: "Solid Walnut Main Door", category: "Doors", caption: "Arched fluted pivot entrance" },
      // { src: "kitchen-01.jpg", title: "Custom Wood Kitchen", category: "Kitchens", caption: "Fluted walnut tall cabinetry" }
    ]
  }
};
