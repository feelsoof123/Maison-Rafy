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
    github: "https://github.com/feelsoof123"
  },

  // Future-Ready Work Gallery — drop real photos into assets/gallery/
  // and list them in `items` below. Category filters, lazy loading,
  // "Load More" pagination, and the full-screen lightbox update automatically.
  gallery: {
    enabled: true,
    pageSize: 9,
    folder: "./assets/gallery/",
    items: [
      // Sectional Sofas (L-Shaped & Corner)
      { src: "1.webp", title: "Taupe Channeled Sectional Sofa", category: "Sectional Sofas", caption: "Warm taupe L-shaped sofa with brass legs & matching round stool", pos: "center 92%" },
      { src: "2.webp", title: "Emerald Teal Ribbed Sectional", category: "Sectional Sofas", caption: "Fluted teal corner sofa with tufted ottoman & dual side stools" },
      { src: "3.webp", title: "Deep Green Velvet Sectional", category: "Sectional Sofas", caption: "Channeled emerald velvet L-shaped sofa with gold trim & glass table" },
      { src: "4.webp", title: "Espresso Velvet Corner Sofa", category: "Sectional Sofas", caption: "Rich dark brown L-shaped sofa with tufted square ottoman & brass feet" },
      { src: "5.webp", title: "Warm Taupe Chaise Sectional", category: "Sectional Sofas", caption: "Plush velvet corner chaise with matching tufted ottoman & brass legs" },
      { src: "6.webp", title: "Chocolate Ribbed Corner Sofa", category: "Sectional Sofas", caption: "Dark brown ribbed sectional with diamond-tufted arms & low wood table" },
      { src: "7.webp", title: "Ivory Channeled Corner Sofa", category: "Sectional Sofas", caption: "Cream L-shaped sofa paired with a matching mirrored coffee table" },
      { src: "8.webp", title: "Dove Gray Chaise Sectional", category: "Sectional Sofas", caption: "Ribbed gray lounge sofa with black & brass accents & tufted ottoman" },

      // Sofa Sets (Living Room Suites)
      { src: "9.webp", title: "Ivory Cream 4-Piece Sofa Set", category: "Sofa Sets", caption: "Channeled cream sofa suite with matching square ottoman & footstool" },
      { src: "10.webp", title: "Champagne Fluted Sofa Set", category: "Sofa Sets", caption: "Warm beige sofa pair framed in brushed gold trim with marble table" },
      { src: "11.webp", title: "Teal Blue Velvet Sofa Suite", category: "Sofa Sets", caption: "Tufted teal seating set with brass frames & white drawer coffee table" },
      { src: "12.webp", title: "Charcoal Quilted Sofa Set", category: "Sofa Sets", caption: "Modern gray quilted seating with gold piping & marble-top table" },
      { src: "13.webp", title: "Ivory & Dark Wood Sofa Suite", category: "Sofa Sets", caption: "Channeled cream seating accented with dark timber & brass trim" },
      { src: "14.webp", title: "Teal Velvet Lounge Set (Side View)", category: "Sofa Sets", caption: "Angled view of tufted teal armchairs & sofa around white center table" },
      { src: "15.webp", title: "Warm Gray Walnut-Trim Sofa Set", category: "Sofa Sets", caption: "Channeled stone-gray sofa suite framed in dark walnut armrests", pos: "center 68%" },
      { src: "16.webp", title: "Caramel Brown Fluted Sofa Set", category: "Sofa Sets", caption: "Two-tone brown fluted seating paired with patterned cream cushions" },
      { src: "17.webp", title: "Cream Ribbed Lounge Suite", category: "Sofa Sets", caption: "Textured ivory corduroy sofa set arranged with a stone coffee table" },
      { src: "18.webp", title: "Curved Slate & Oatmeal Sofa Set", category: "Sofa Sets", caption: "Sculpted two-tone curved sofas with matching swivel lounge chairs", pos: "center 55%" },
      { src: "19.webp", title: "Sand Beige Barrel-Chair Suite", category: "Sofa Sets", caption: "Compact neutral sofa paired with fluted barrel armchairs & wood legs", pos: "center 68%" },
      { src: "20.webp", title: "Pearl White Channeled Sofa Set", category: "Sofa Sets", caption: "Bright airy 3-piece white seating set with round marble coffee table", pos: "center 55%" },
      { src: "21.webp", title: "Sage Green Textured Sofa Set", category: "Sofa Sets", caption: "Natural sage sofa & armchair with rounded wood legs & round ottomans", pos: "center 18%" }
    ]
  }
};
