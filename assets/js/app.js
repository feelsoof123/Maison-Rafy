(() => {
  "use strict";

  const cfg = window.MAISON_RAFY_CONFIG || {};
  const html = document.documentElement;
  const body = document.body;

  // Curated Woodwork & Interior Portfolio Case Studies
  const PROJECTS = [
    {
      id: "walnut-doors",
      index: "01",
      title: "Arched Walnut Pivot Doors",
      category: "doors-paneling",
      label: "Doors & Paneling",
      subtitle: "Monumental fluted solid walnut double doors with inlaid brass strips",
      image: "./assets/images/wood-doors.jpg",
      narrative:
        "A grand first impression carved in seasoned solid walnut. Vertical milled fluting catches shifting daylight across arched double pivot leaves, finished with ultra-slim champagne brass inlays and custom architectural pull handles.",
      specs: [
        ["Craft", "Solid Timber Pivot Doors"],
        ["Timber", "Seasoned Solid Walnut"],
        ["Detailing", "Fluted Ribs & Brass Inlay"],
        ["Finish", "Hand-Rubbed Matte Oil / PU"]
      ],
      palette: ["#2E2118", "#593E2B", "#C8A45D", "#E6DCCE"]
    },
    {
      id: "obsidian-penthouse",
      index: "02",
      title: "Fluted Walnut Wall Paneling",
      category: "doors-paneling",
      label: "Doors & Paneling",
      subtitle: "Curved smoked walnut slats, backlit arch niche & herringbone floor",
      image: "./assets/images/project-penthouse.jpg",
      narrative:
        "Floor-to-ceiling fluted walnut panels wrap curved architectural corners seamlessly, integrating concealed warm LED grazing inside an arched display niche above a herringbone hardwood floor.",
      specs: [
        ["Craft", "Architectural Wall Paneling"],
        ["Timber", "Smoked Walnut Slats & Veneer"],
        ["Flooring", "Chevron / Herringbone Oak"],
        ["Lighting", "Concealed Warm Arch Glow"]
      ],
      palette: ["#161310", "#493B30", "#C8A45D", "#DDD4C6"]
    },
    {
      id: "viola-kitchen",
      index: "03",
      title: "Custom Arched Wood Kitchen",
      category: "kitchen-vanity",
      label: "Kitchens & Joinery",
      subtitle: "Tall fluted walnut cabinetry framing a sculpted stone island & arch",
      image: "./assets/images/project-kitchen.jpg",
      narrative:
        "Bespoke kitchen millwork built around precision grain matching and a dramatic curved walnut arch. Soft-close tall larders conceal appliances while showcasing natural timber warmth beside veined stone.",
      specs: [
        ["Craft", "Bespoke Kitchen Millwork"],
        ["Cabinetry", "Fluted Walnut & Veneer"],
        ["Hardware", "Soft-Close & Brushed Brass"],
        ["Accent", "Natural Veined Marble"]
      ],
      palette: ["#241E1A", "#6D5B4E", "#D6CBBF", "#C8A45D"]
    },
    {
      id: "calacatta-salon",
      index: "04",
      title: "Smoked Oak Library Lounge",
      category: "living-suites",
      label: "Rooms & Suites",
      subtitle: "Floor-to-ceiling built-in bookshelves, fluted pilasters & wood portals",
      image: "./assets/images/hero-living.jpg",
      narrative:
        "Monumental dark oak bookcases, fluted architectural pilasters, and deeply paneled door portals give this double-height living room timeless warmth, framing the central arched stone fireplace.",
      specs: [
        ["Craft", "Library & Portal Joinery"],
        ["Timber", "Stained Smoked Oak"],
        ["Detailing", "Fluted Pilasters & Crown Trim"],
        ["Finish", "Low-Sheen Architectural Matte"]
      ],
      palette: ["#0B0A09", "#4A3A2D", "#C8A45D", "#F4EFE6"]
    },
    {
      id: "marble-spa",
      index: "05",
      title: "Floating Smoked Oak Vanity",
      category: "kitchen-vanity",
      label: "Kitchens & Joinery",
      subtitle: "Moisture-sealed timber vanity cabinetry with under-glow illumination",
      image: "./assets/images/project-marble-bath.jpg",
      narrative:
        "Precision-sealed floating vanity joinery engineered specifically for high-humidity spaces. Continuous grain-matched oak drawers float above recessed linear lighting with clean matte pulls.",
      specs: [
        ["Craft", "Custom Bath Vanity Joinery"],
        ["Timber", "Sealed Smoked Oak"],
        ["Protection", "Marine-Grade Matte Coating"],
        ["Lighting", "Recessed Under-Cabinet LED"]
      ],
      palette: ["#3B2E23", "#C8A45D", "#D8CCBC", "#F2EDE4"]
    },
    {
      id: "ivory-suite",
      index: "06",
      title: "Smoked Oak Master Suite",
      category: "living-suites",
      label: "Rooms & Suites",
      subtitle: "Full-height custom flush wood doors, plank flooring & calm arch alcove",
      image: "./assets/images/project-suite.jpg",
      narrative:
        "Full-height smoked oak doors with minimal shadow reveals anchor a serene suite lined in wide-plank engineered wood flooring, balancing rich dark grain against soft alabaster plaster.",
      specs: [
        ["Craft", "Full-Height Doors & Flooring"],
        ["Timber", "Smoked Oak Flush Veneer"],
        ["Flooring", "Wide-Plank Matte Oak"],
        ["Mood", "Quiet Residential Warmth"]
      ],
      palette: ["#2A241E", "#6B5847", "#E9E2D7", "#C8A45D"]
    },
    {
      id: "material-library",
      index: "07",
      title: "Timber, Brass & Stone Library",
      category: "materiality",
      label: "Timber & Finishes",
      subtitle: "Hand-selected smoked oak veneer, knurled brass pulls & natural stone",
      image: "./assets/images/studio-materials.jpg",
      narrative:
        "Every commission begins at the finish table — selecting seasoned hardwood grains, testing silky matte polish sheen, and pairing timbers with tactile stone, textured linen, and solid brass hardware.",
      specs: [
        ["Craft", "Material & Finish Specification"],
        ["Timber", "Oak, Walnut & Teak Samples"],
        ["Hardware", "Solid Knurled Brass"],
        ["Pairings", "Travertine, Marble & Linen"]
      ],
      palette: ["#0B0A09", "#5B4A3A", "#DCD4C8", "#C8A45D"]
    }
  ];

  // Utility: Toast feedback
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  // 1. Preloader (plays once per session so returning to Home feels instant)
  function initPreloader() {
    const pre = document.getElementById("preloader");
    if (!pre) return;
    try {
      if (sessionStorage.getItem("maison_rafy_intro_seen") === "1") {
        pre.remove();
        return;
      }
    } catch (_) {}
    body.classList.add("is-loading");
    const dismiss = () => {
      pre.classList.add("is-done");
      body.classList.remove("is-loading");
      try { sessionStorage.setItem("maison_rafy_intro_seen", "1"); } catch (_) {}
    };
    window.addEventListener("load", () => setTimeout(dismiss, 900), { once: true });
    // Safety fallback so slow networks never trap the user
    setTimeout(dismiss, 2400);
  }

  // 2. Theme Toggle (Obsidian Dark <-> Alabaster Ivory)
  function initTheme() {
    const btn = document.getElementById("themeToggle");
    const label = document.getElementById("themeToggleLabel");
    const saved = localStorage.getItem("maison_rafy_theme");
    const initial = saved === "light" || saved === "dark" ? saved : (cfg.defaultTheme || "dark");

    const apply = theme => {
      html.setAttribute("data-theme", theme);
      localStorage.setItem("maison_rafy_theme", theme);
      if (label) label.textContent = theme === "dark" ? "Ivory Mode" : "Obsidian Mode";
    };

    apply(initial);
    if (btn) {
      btn.addEventListener("click", () => {
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next);
        showToast(next === "dark" ? "Obsidian Dark Atmosphere Active" : "Alabaster Ivory Atmosphere Active");
      });
    }
  }

  // 3. Header Scroll State + Scroll Progress Rail + Parallax Hero
  function initScrollChoreography() {
    const header = document.getElementById("siteHeader");
    const rail = document.getElementById("scrollRailFill");
    const heroImg = document.getElementById("heroParallaxImg");

    const update = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 48);
      if (rail) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        rail.style.width = `${Math.min(100, (y / max) * 100)}%`;
      }
      if (heroImg && y < window.innerHeight * 1.2) {
        heroImg.style.transform = `translate3d(0, ${y * 0.14}px, 0) scale(1.07)`;
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    // Scroll reveal observer
    const reveals = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      reveals.forEach(el => io.observe(el));
    } else {
      reveals.forEach(el => el.classList.add("is-visible"));
    }
  }

  // 4. Mobile Menu Drawer
  function initMobileMenu() {
    const openBtn = document.getElementById("mobileToggle");
    const closeBtn = document.getElementById("mobileClose");
    const menu = document.getElementById("mobileMenu");
    if (!menu || !openBtn) return;

    const close = () => {
      menu.classList.remove("is-open");
      body.classList.remove("modal-open");
    };
    openBtn.addEventListener("click", () => {
      menu.classList.add("is-open");
      body.classList.add("modal-open");
    });
    if (closeBtn) closeBtn.addEventListener("click", close);
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
  }

  // 5. Portfolio Filter & Case Study Lightbox
  function initPortfolio() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-card");

    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";
        filterBtns.forEach(b => b.classList.toggle("is-active", b === btn));
        cards.forEach(card => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });

    const lb = document.getElementById("lightbox");
    if (!lb) return;
    let activeIdx = 0;

    const render = idx => {
      activeIdx = (idx + PROJECTS.length) % PROJECTS.length;
      const p = PROJECTS[activeIdx];
      document.getElementById("lbImg").src = p.image;
      document.getElementById("lbImg").alt = p.title;
      document.getElementById("lbCat").textContent = `${p.index} · ${p.label}`;
      document.getElementById("lbTitle").textContent = p.title;
      document.getElementById("lbDesc").textContent = p.narrative;
      document.getElementById("lbSpecs").innerHTML = p.specs
        .map(([k, v]) => `<div class="lightbox-spec-row"><span>${k}</span><strong>${v}</strong></div>`)
        .join("");
      document.getElementById("lbPalette").innerHTML = p.palette
        .map(hex => `<i style="background:${hex};" title="${hex}"></i>`)
        .join("");
    };

    const open = id => {
      const idx = PROJECTS.findIndex(p => p.id === id);
      render(idx >= 0 ? idx : 0);
      lb.classList.add("is-open");
      body.classList.add("modal-open");
    };
    const close = () => {
      lb.classList.remove("is-open");
      body.classList.remove("modal-open");
    };

    cards.forEach(card => {
      card.addEventListener("click", () => open(card.dataset.project));
    });
    document.getElementById("lbClose")?.addEventListener("click", close);
    document.getElementById("lbPrev")?.addEventListener("click", () => render(activeIdx - 1));
    document.getElementById("lbNext")?.addEventListener("click", () => render(activeIdx + 1));
    lb.addEventListener("click", e => { if (e.target === lb) close(); });

    window.addEventListener("keydown", e => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") render(activeIdx - 1);
      if (e.key === "ArrowRight") render(activeIdx + 1);
    });

    // Open a specific case study directly if linked via hash (e.g., portfolio.html#walnut-doors)
    const hashId = (window.location.hash || "").replace(/^#/, "");
    if (hashId && PROJECTS.some(p => p.id === hashId)) {
      open(hashId);
    }
  }

  // 6. Interactive Atmosphere (Daylight / Evening) Slider
  function initAtmosphereSlider() {
    const range = document.getElementById("atmosphereRange");
    const daylight = document.getElementById("atmosphereDaylight");
    const handle = document.getElementById("atmosphereHandle");
    if (!range || !daylight || !handle) return;

    const apply = val => {
      const pct = Math.max(0, Math.min(100, Number(val)));
      daylight.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      handle.style.left = `${pct}%`;
    };
    apply(range.value || 52);
    range.addEventListener("input", e => apply(e.target.value));
  }

  // 7. Services Accordion
  function initServices() {
    const items = document.querySelectorAll(".service-item");
    items.forEach(item => {
      const trigger = item.querySelector(".service-trigger");
      const panel = item.querySelector(".service-panel");
      if (!trigger || !panel) return;
      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        items.forEach(other => {
          other.classList.remove("is-open");
          const p = other.querySelector(".service-panel");
          if (p) p.style.maxHeight = "0px";
        });
        if (!isOpen) {
          item.classList.add("is-open");
          panel.style.maxHeight = `${panel.scrollHeight}px`;
        }
      });
    });
    // Open first item softly by default
    const first = items[0];
    if (first) {
      first.classList.add("is-open");
      const p = first.querySelector(".service-panel");
      if (p) p.style.maxHeight = `${p.scrollHeight}px`;
    }
  }

  // 8. Brand Palette Click-to-Copy
  function initSwatches() {
    document.querySelectorAll(".swatch").forEach(btn => {
      btn.addEventListener("click", () => {
        const hex = btn.dataset.hex;
        if (!hex) return;
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(hex).then(() => showToast(`Copied ${hex}`)).catch(() => showToast(hex));
        } else {
          showToast(hex);
        }
      });
    });
  }

  // 9. Hydrate Contact & Developer Slots from site-config.js (zero fake details)
  function initConfigSlots() {
    const c = cfg.contact || {};
    const rows = [];
    if (c.ownerName) rows.push(["Principal", escapeHtml(c.ownerName)]);
    if (c.phone) rows.push(["Phone", `<a href="tel:${encodeURIComponent(c.phone)}">${escapeHtml(c.phone)}</a>`]);
    if (c.whatsapp) rows.push(["WhatsApp", `<a href="https://wa.me/${c.whatsapp.replace(/\D/g, "")}" target="_blank" rel="noopener noreferrer">Direct Chat</a>`]);
    if (c.email) rows.push(["Email", `<a href="mailto:${encodeURIComponent(c.email)}">${escapeHtml(c.email)}</a>`]);
    if (c.address || c.city) rows.push(["Studio", escapeHtml([c.address, c.city].filter(Boolean).join(", "))]);
    rows.push(["Consultations", escapeHtml(c.hours || "By Private Appointment")]);

    const box = document.getElementById("contactStatusRows");
    if (box) {
      const hasDirect = Boolean(c.ownerName || c.phone || c.email || c.whatsapp || c.address);
      if (!hasDirect) {
        rows.unshift(["Direct Details", "Updating Shortly"]);
      }
      box.innerHTML = rows
        .map(([k, v]) => `<div class="contact-status-row"><span>${k}</span><strong>${v}</strong></div>`)
        .join("");

      const badge = document.getElementById("contactPreviewBadge");
      if (badge) badge.hidden = hasDirect;
    }

    const s = cfg.socials || {};
    const socialRow = document.getElementById("socialLinksRow");
    if (socialRow) {
      const links = Object.entries(s)
        .filter(([, url]) => Boolean(url))
        .map(([name, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)}</a>`);
      socialRow.innerHTML = links.join("");
      socialRow.hidden = links.length === 0;
    }

    // Reserved Studio Map slot (renders on contact.html once contact.mapEmbedUrl is added)
    const mapSlot = document.getElementById("studioMapSlot");
    if (mapSlot && c.mapEmbedUrl) {
      mapSlot.hidden = false;
      mapSlot.innerHTML = `<iframe src="${escapeHtml(c.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Maison Rafy Studio Location" allowfullscreen></iframe>`;
    }

    // Reserved Owner / Founder Profile slot (renders on about.html once enabled in site-config.js)
    const owner = cfg.owner || {};
    const ownerSlot = document.getElementById("ownerCardSlot");
    if (ownerSlot && owner.enabled && owner.name) {
      ownerSlot.hidden = false;
      ownerSlot.innerHTML = `
        ${owner.photo ? `<div class="owner-slot-photo"><img src="${escapeHtml(owner.photo)}" alt="${escapeHtml(owner.name)}"></div>` : ""}
        <div class="owner-slot-meta">
          <span>${escapeHtml(owner.role || "Founder & Principal Designer")}</span>
          <h3>${escapeHtml(owner.name)}</h3>
          ${owner.bio ? `<p>${escapeHtml(owner.bio)}</p>` : ""}
        </div>
      `;
    }

    // Developer Card slot (auto-renders inside footer on every page when enabled in site-config.js)
    const dev = cfg.developer || {};
    const devSlot = document.getElementById("developerCardSlot");
    if (devSlot && dev.enabled && dev.name) {
      devSlot.hidden = false;
      const devActions = [];
      const phones = Array.isArray(dev.phones) ? dev.phones.filter(Boolean) : (dev.phone ? [dev.phone] : []);
      phones.forEach(num => {
        const clean = String(num).replace(/[^\d+]/g, "");
        devActions.push(`<a href="tel:${encodeURIComponent(clean)}" class="dev-chip">Call · ${escapeHtml(num)}</a>`);
      });
      if (dev.whatsapp) {
        const waNum = String(dev.whatsapp).replace(/\D/g, "");
        const waLabel = dev.whatsappDisplay || dev.whatsapp;
        devActions.push(`<a href="https://wa.me/${waNum}" target="_blank" rel="noopener noreferrer" class="dev-chip dev-chip-gold">WhatsApp · ${escapeHtml(waLabel)}</a>`);
      }
      if (dev.email) {
        devActions.push(`<a href="mailto:${encodeURIComponent(dev.email)}" class="dev-chip">${escapeHtml(dev.email)}</a>`);
      }
      if (dev.github) {
        devActions.push(`<a href="${escapeHtml(dev.github)}" target="_blank" rel="noopener noreferrer" class="dev-chip">GitHub</a>`);
      }
      devSlot.innerHTML = `
        <div class="developer-card-head">
          ${dev.photo ? `<div class="developer-card-photo"><img src="${escapeHtml(dev.photo)}" alt="${escapeHtml(dev.name)}" loading="lazy"></div>` : ""}
          <div class="developer-card-info">
            <span class="developer-card-label">${escapeHtml(dev.role || "Website Developer")}</span>
            <strong class="developer-card-name">${escapeHtml(dev.name)}</strong>
          </div>
        </div>
        ${devActions.length ? `<div class="developer-slot-links">${devActions.join("")}</div>` : ""}
      `;
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 10. Inquiry Brief Builder (works gracefully even before contact email/WhatsApp are added)
  function initInquiryForm() {
    const form = document.getElementById("inquiryForm");
    const feedback = document.getElementById("formFeedback");
    const downloadBtn = document.getElementById("downloadBriefBtn");
    if (!form) return;

    const getBriefText = () => {
      const name = document.getElementById("inqName").value.trim();
      const projectType = document.getElementById("inqType").value;
      const area = document.getElementById("inqArea").value.trim();
      const timeline = document.getElementById("inqTimeline").value;
      const notes = document.getElementById("inqNotes").value.trim();
      return [
        "MAISON RAFY — PRIVATE CONSULTATION BRIEF",
        "----------------------------------------",
        `Client / Reference : ${name || "Not provided"}`,
        `Project Discipline : ${projectType}`,
        `Approx. Area / City: ${area || "To be discussed"}`,
        `Preferred Timeline : ${timeline}`,
        "",
        "Project Vision & Notes:",
        notes || "To be shared during consultation."
      ].join("\n");
    };

    form.addEventListener("submit", e => {
      e.preventDefault();
      const brief = getBriefText();
      const c = cfg.contact || {};

      if (c.whatsapp) {
        const wa = `https://wa.me/${c.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(brief)}`;
        window.open(wa, "_blank", "noopener,noreferrer");
        showToast("Opening WhatsApp Consultation...");
        return;
      }
      if (c.email) {
        window.location.href = `mailto:${encodeURIComponent(c.email)}?subject=${encodeURIComponent("Maison Rafy — Project Inquiry")}&body=${encodeURIComponent(brief)}`;
        showToast("Opening Email Draft...");
        return;
      }

      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(brief).catch(() => {});
      }
      if (feedback) {
        feedback.classList.add("is-visible");
        feedback.textContent =
          "Your consultation brief has been prepared and copied to your clipboard. You can also download it as a text file to share during your appointment.";
      }
      showToast("Consultation brief copied");
    });

    downloadBtn?.addEventListener("click", () => {
      const blob = new Blob([getBriefText()], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "maison-rafy-project-brief.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("Project brief downloaded");
    });
  }

  // 11. Scalable Work Gallery (reads from site-config.js -> gallery.items)
  function initWorkGallery() {
    const section = document.getElementById("gallery");
    const grid = document.getElementById("galleryGrid");
    const filterBar = document.getElementById("galleryFilterBar");
    const countPill = document.getElementById("galleryCountPill");
    const loadMoreBtn = document.getElementById("galleryLoadMore");
    const setupNote = document.getElementById("gallerySetupNote");
    if (!section || !grid || !filterBar) return;

    const gCfg = cfg.gallery || {};
    if (gCfg.enabled === false) {
      section.hidden = true;
      return;
    }

    const folder = gCfg.folder || "./assets/gallery/";
    const pageSize = Math.max(3, Number(gCfg.pageSize) || 9);
    const hasRealItems = Array.isArray(gCfg.items) && gCfg.items.length > 0;

    // Fallback preview frames so the gallery looks finished until real photos are added
    const previewItems = [
      { src: "./assets/images/wood-doors.jpg", title: "Solid Walnut Main Door", category: "Doors", caption: "Arched fluted pivot entrance with brass inlays" },
      { src: "./assets/images/project-penthouse.jpg", title: "Fluted Wall Paneling", category: "Paneling", caption: "Curved smoked walnut slats & arch niche" },
      { src: "./assets/images/project-kitchen.jpg", title: "Custom Arched Kitchen", category: "Kitchens", caption: "Full-height walnut millwork & island" },
      { src: "./assets/images/hero-living.jpg", title: "Built-In Timber Library", category: "Joinery", caption: "Double-height smoked oak shelves & pilasters" },
      { src: "./assets/images/project-marble-bath.jpg", title: "Floating Oak Vanity", category: "Vanities", caption: "Sealed timber drawers with warm under-glow" },
      { src: "./assets/images/project-suite.jpg", title: "Flush Suite Doors & Floor", category: "Doors", caption: "Full-height oak doors & wide-plank wood floor" }
    ];

    const resolveSrc = s => (/^(https?:|data:|\.{1,2}\/|\/)/i.test(s) ? s : folder + s);
    const allItems = (hasRealItems ? gCfg.items : previewItems).map(it => ({
      src: resolveSrc(it.src),
      title: it.title || "Untitled Work",
      category: it.category || "Furniture",
      caption: it.caption || "",
      pos: it.pos || ""
    }));

    if (setupNote) setupNote.hidden = hasRealItems;

    const categories = ["All", ...Array.from(new Set(allItems.map(i => i.category)))];
    let activeCat = "All";
    let visibleCount = pageSize;
    let filtered = allItems.slice();

    const pad2 = n => String(n).padStart(2, "0");

    // Fullscreen gallery viewer
    const glb = document.getElementById("galleryLightbox");
    let glbIdx = 0;

    const renderViewer = idx => {
      if (!glb || !filtered.length) return;
      glbIdx = (idx + filtered.length) % filtered.length;
      const item = filtered[glbIdx];
      document.getElementById("glbImg").src = item.src;
      document.getElementById("glbImg").alt = item.title;
      document.getElementById("glbCat").textContent = item.category;
      document.getElementById("glbTitle").textContent = item.title;
      document.getElementById("glbDesc").textContent = item.caption;
      document.getElementById("glbCounter").textContent = `${pad2(glbIdx + 1)} / ${pad2(filtered.length)}`;
    };

    const openViewer = idx => {
      if (!glb) return;
      renderViewer(idx);
      glb.classList.add("is-open");
      body.classList.add("modal-open");
    };

    const closeViewer = () => {
      if (!glb) return;
      glb.classList.remove("is-open");
      body.classList.remove("modal-open");
    };

    const renderGallery = () => {
      filtered = activeCat === "All" ? allItems.slice() : allItems.filter(i => i.category === activeCat);
      const slice = filtered.slice(0, visibleCount);
      if (countPill) {
        countPill.textContent = `${filtered.length} ${filtered.length === 1 ? "Work" : "Works"}`;
      }

      grid.innerHTML = slice.map((item, i) => `
        <button type="button" class="gallery-item" data-gidx="${i}" aria-label="View ${escapeHtml(item.title)}">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async"${item.pos ? ` style="object-position:${escapeHtml(item.pos)};"` : ""}>
          <div class="gallery-item-overlay">
            <div class="gallery-item-top">
              <span class="gallery-item-cat">${escapeHtml(item.category)}</span>
              <span class="gallery-item-zoom">⤢</span>
            </div>
            <div class="gallery-item-meta">
              <h4>${escapeHtml(item.title)}</h4>
              ${item.caption ? `<p>${escapeHtml(item.caption)}</p>` : ""}
            </div>
          </div>
        </button>
      `).join("");

      if (loadMoreBtn) {
        const remaining = filtered.length - slice.length;
        loadMoreBtn.hidden = remaining <= 0;
        if (remaining > 0) {
          loadMoreBtn.textContent = `Load More Works (${remaining} more) ↓`;
        }
      }
    };

    const renderFilters = () => {
      filterBar.innerHTML = categories.map(cat => `
        <button type="button" class="filter-btn ${cat === activeCat ? "is-active" : ""}" data-gcat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
      `).join("");
    };

    filterBar.addEventListener("click", e => {
      const btn = e.target.closest("[data-gcat]");
      if (!btn) return;
      activeCat = btn.dataset.gcat || "All";
      visibleCount = pageSize;
      renderFilters();
      renderGallery();
    });

    grid.addEventListener("click", e => {
      const card = e.target.closest("[data-gidx]");
      if (!card) return;
      openViewer(Number(card.dataset.gidx) || 0);
    });

    loadMoreBtn?.addEventListener("click", () => {
      visibleCount += pageSize;
      renderGallery();
    });

    document.getElementById("glbClose")?.addEventListener("click", closeViewer);
    document.getElementById("glbPrev")?.addEventListener("click", () => renderViewer(glbIdx - 1));
    document.getElementById("glbNext")?.addEventListener("click", () => renderViewer(glbIdx + 1));
    glb?.addEventListener("click", e => { if (e.target === glb) closeViewer(); });

    window.addEventListener("keydown", e => {
      if (!glb || !glb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeViewer();
      if (e.key === "ArrowLeft") renderViewer(glbIdx - 1);
      if (e.key === "ArrowRight") renderViewer(glbIdx + 1);
    });

    renderFilters();
    renderGallery();
  }

  // 11b. Home Gallery Teaser Strip (reads first 3 items from site-config.js)
  function initHomeGalleryPreview() {
    const strip = document.getElementById("homeGalleryStrip");
    if (!strip) return;
    const gCfg = cfg.gallery || {};
    const folder = gCfg.folder || "./assets/gallery/";
    const resolveSrc = s => (/^(https?:|data:|\.{1,2}\/|\/)/i.test(s) ? s : folder + s);
    const items = Array.isArray(gCfg.items) && gCfg.items.length > 0 ? gCfg.items.slice(0, 3) : [];
    if (!items.length) return;

    strip.innerHTML = items.map(it => `
      <a href="./gallery.html" class="home-gallery-tile" aria-label="View ${escapeHtml(it.title || "Gallery Work")}">
        <img src="${escapeHtml(resolveSrc(it.src))}" alt="${escapeHtml(it.title || "Maison Rafy Work")}" loading="lazy" decoding="async"${it.pos ? ` style="object-position:${escapeHtml(it.pos)};"` : ""}>
        <div class="gallery-item-overlay">
          <div class="gallery-item-top">
            <span class="gallery-item-cat">${escapeHtml(it.category || "Woodwork")}</span>
            <span class="gallery-item-zoom">↗</span>
          </div>
          <div class="gallery-item-meta">
            <h4>${escapeHtml(it.title || "Untitled Work")}</h4>
            ${it.caption ? `<p>${escapeHtml(it.caption)}</p>` : ""}
          </div>
        </div>
      </a>
    `).join("");

    const countEl = document.getElementById("homeGalleryCount");
    if (countEl) {
      const total = gCfg.items.length;
      countEl.textContent = `${total} ${total === 1 ? "Work" : "Works"}`;
    }
  }

  // 12. Disable right-click & text selection on content (keep form fields usable on all screens)
  function initContentProtection() {
    const isEditable = target => {
      if (!target || !target.closest) return false;
      return Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
    };

    document.addEventListener("contextmenu", e => {
      if (isEditable(e.target)) return;
      e.preventDefault();
    });

    document.addEventListener("selectstart", e => {
      if (isEditable(e.target)) return;
      e.preventDefault();
    });

    document.addEventListener("dragstart", e => {
      if (isEditable(e.target)) return;
      e.preventDefault();
    });
  }

  // Boot
  initContentProtection();
  initPreloader();
  initTheme();
  initScrollChoreography();
  initMobileMenu();
  initPortfolio();
  initHomeGalleryPreview();
  initWorkGallery();
  initAtmosphereSlider();
  initServices();
  initSwatches();
  initConfigSlots();
  initInquiryForm();
})();
