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
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    let saved = null;
    try { saved = localStorage.getItem("maison_rafy_theme"); } catch (_) {}
    const initial = saved === "light" || saved === "dark" ? saved : (cfg.defaultTheme || "dark");

    const apply = theme => {
      const next = theme === "light" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      try { localStorage.setItem("maison_rafy_theme", next); } catch (_) {}
      if (label) label.textContent = next === "dark" ? "Ivory Mode" : "Obsidian Mode";
      if (themeMeta) themeMeta.setAttribute("content", next === "light" ? "#FAF8F4" : "#0B0A09");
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

    openBtn.setAttribute("aria-expanded", "false");
    openBtn.setAttribute("aria-controls", "mobileMenu");
    menu.setAttribute("aria-hidden", "true");

    const close = (restoreFocus = false) => {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      body.classList.remove("modal-open");
      if (restoreFocus) openBtn.focus();
    };
    openBtn.addEventListener("click", () => {
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      body.classList.add("modal-open");
      closeBtn?.focus();
    });
    if (closeBtn) closeBtn.addEventListener("click", () => close(true));
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => close(false)));
    window.addEventListener("keydown", e => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        close(true);
      }
    });
  }

  // 5. Portfolio Filter & Case Study Lightbox
  function initPortfolio() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-card");

    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter || "all";
        filterBtns.forEach(b => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          if (b.getAttribute("role") === "tab") {
            b.setAttribute("aria-selected", String(active));
          }
        });
        cards.forEach(card => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });

    const lb = document.getElementById("lightbox");
    if (!lb) return;
    let activeIdx = 0;
    let lastFocused = null;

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
      lastFocused = document.activeElement;
      const idx = PROJECTS.findIndex(p => p.id === id);
      render(idx >= 0 ? idx : 0);
      lb.classList.add("is-open");
      body.classList.add("modal-open");
      document.getElementById("lbClose")?.focus();
    };
    const close = () => {
      lb.classList.remove("is-open");
      body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
        lastFocused = null;
      }
    };

    cards.forEach(card => {
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.addEventListener("click", () => open(card.dataset.project));
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(card.dataset.project);
        }
      });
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
    items.forEach((item, idx) => {
      const trigger = item.querySelector(".service-trigger");
      const panel = item.querySelector(".service-panel");
      if (!trigger || !panel) return;
      const panelId = panel.id || `servicePanel${idx + 1}`;
      panel.id = panelId;
      trigger.setAttribute("aria-controls", panelId);
      trigger.setAttribute("aria-expanded", "false");
      panel.setAttribute("aria-hidden", "true");
      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        items.forEach(other => {
          other.classList.remove("is-open");
          const t = other.querySelector(".service-trigger");
          const p = other.querySelector(".service-panel");
          if (t) t.setAttribute("aria-expanded", "false");
          if (p) {
            p.style.maxHeight = "0px";
            p.setAttribute("aria-hidden", "true");
          }
        });
        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
          panel.setAttribute("aria-hidden", "false");
          panel.style.maxHeight = `${panel.scrollHeight}px`;
        }
      });
    });
    // Open first item softly by default
    const first = items[0];
    if (first) {
      first.classList.add("is-open");
      const t = first.querySelector(".service-trigger");
      const p = first.querySelector(".service-panel");
      if (t) t.setAttribute("aria-expanded", "true");
      if (p) {
        p.setAttribute("aria-hidden", "false");
        p.style.maxHeight = `${p.scrollHeight}px`;
      }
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

    // Developer Card slot — collapsed behind a sleek footer button on every page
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
        <div class="dev-toggle-bar">
          <button type="button" class="dev-toggle-btn" id="devCardToggle" aria-expanded="false" aria-controls="developerCardPanel">
            <span class="dev-toggle-dot" aria-hidden="true"></span>
            <span class="dev-toggle-label">Website Developer</span>
            <span class="dev-toggle-icon" aria-hidden="true">+</span>
          </button>
        </div>
        <div class="dev-card-panel" id="developerCardPanel" role="region" aria-label="Website developer information" aria-hidden="true">
          <div class="dev-card-panel-clip">
            <div class="dev-card-inner">
              <button type="button" class="dev-card-close" id="devCardClose" aria-label="Close developer card">✕</button>
              <div class="developer-card-head">
                ${dev.photo ? `<div class="developer-card-photo"><img src="${escapeHtml(dev.photo)}" alt="${escapeHtml(dev.name)}" loading="lazy"></div>` : ""}
                <div class="developer-card-info">
                  <span class="developer-card-label">${escapeHtml(dev.role || "Website Developer")}</span>
                  <strong class="developer-card-name">${escapeHtml(dev.name)}</strong>
                </div>
              </div>
              ${devActions.length ? `<div class="developer-slot-links">${devActions.join("")}</div>` : ""}
            </div>
          </div>
        </div>
      `;

      const toggleBtn = document.getElementById("devCardToggle");
      const closeBtn = document.getElementById("devCardClose");
      const panel = document.getElementById("developerCardPanel");

      const setOpen = isOpen => {
        devSlot.classList.toggle("is-open", isOpen);
        toggleBtn?.setAttribute("aria-expanded", String(isOpen));
        panel?.setAttribute("aria-hidden", String(!isOpen));
      };

      toggleBtn?.addEventListener("click", () => {
        setOpen(!devSlot.classList.contains("is-open"));
      });
      closeBtn?.addEventListener("click", () => {
        setOpen(false);
        toggleBtn?.focus();
      });
      window.addEventListener("keydown", e => {
        if (e.key === "Escape" && devSlot.classList.contains("is-open")) {
          setOpen(false);
          toggleBtn?.focus();
        }
      });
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

  // 11. Scalable Categorized Work Gallery (reads from site-config.js -> gallery)
  function initWorkGallery() {
    const section = document.getElementById("gallery");
    const grid = document.getElementById("galleryGrid");
    const catGrid = document.getElementById("galleryCategoryGrid");
    const showcase = document.getElementById("galleryShowcase");
    const filterBar = document.getElementById("galleryFilterBar");
    const countPill = document.getElementById("galleryCountPill");
    const activeEyebrow = document.getElementById("galleryActiveEyebrow");
    const activeTitle = document.getElementById("galleryActiveTitle");
    const backToAllBtn = document.getElementById("galleryBackToAll");
    const emptyState = document.getElementById("galleryEmpty");
    const loadMoreBtn = document.getElementById("galleryLoadMore");
    const showAllBtn = document.getElementById("galleryShowAll");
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

    // Minimalist architectural line icons for gallery category cards
    const CATEGORY_ICONS = {
      sofa: '<path d="M5 12V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V12"/><path d="M3 13.5A2 2 0 0 1 5 11.5h14a2 2 0 0 1 2 2V17H3v-3.5Z"/><path d="M5 17v2M19 17v2"/>',
      sectional: '<path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-6H5a2 2 0 0 1-2-2Z"/><path d="M3 9h10M13 12v7"/>',
      bed: '<path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M6.5 11V9a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M12.5 11V9a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2"/><path d="M3 11h18v6H3v-6ZM4 17v2M20 17v2"/>',
      door: '<path d="M5 21V9a7 7 0 0 1 14 0v12"/><path d="M12 2v19M3 21h18"/><circle cx="10" cy="13" r="0.6" fill="currentColor"/><circle cx="14" cy="13" r="0.6" fill="currentColor"/>',
      window: '<path d="M4 20V9a8 8 0 0 1 16 0v11H4Z"/><path d="M12 1v19M4 12h16M3 20h18"/>',
      kitchen: '<rect x="3" y="4" width="18" height="6"/><rect x="3" y="13" width="18" height="7"/><path d="M9 4v6M15 4v6M9 13v7M15 13v7M6 7h1M12 7h1M18 7h1M6 15.5h1.5M11.2 15.5h1.5M16.5 15.5h1.5"/>',
      wardrobe: '<rect x="4" y="3" width="16" height="18"/><path d="M12 3v18M4 17h16M10 10.5v2M14 10.5v2"/>',
      paneling: '<path d="M4 4h16v16H4z"/><path d="M7.2 4v16M10.4 4v16M13.6 4v16M16.8 4v16"/>',
      vanity: '<path d="M8 9V6.5a4 4 0 0 1 8 0V9"/><rect x="3" y="12" width="18" height="6"/><path d="M9 12v6M15 12v6M5.5 18v2M18.5 18v2"/>',
      dining: '<path d="M3 10h18M5 10l1 9M19 10l-1 9M9 10l-.5-4h-3M15 10l.5-4h3"/><path d="M7 14h10"/>',
      office: '<path d="M3 11h18v2H3zM5 13v7M19 13v7M14 13v7"/><rect x="7" y="5" width="10" height="6" rx="0.5"/>',
      stairs: '<path d="M3 20h18"/><path d="M4 20v-3h4v-3h4v-3h4V8h4V4"/>',
      arch: '<path d="M5 21V11a7 7 0 0 1 14 0v10M3 21h18"/>'
    };

    const getIconSvg = key =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CATEGORY_ICONS[key] || CATEGORY_ICONS.arch}</svg>`;

    const slugify = str =>
      String(str || "")
        .toLowerCase()
        .trim()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    const pad2 = n => String(n).padStart(2, "0");

    // Fallback preview frames so the gallery looks finished until real photos are added
    const previewItems = [
      { src: "./assets/images/wood-doors.jpg", title: "Solid Walnut Main Door", category: "Doors", caption: "Arched fluted pivot entrance with brass inlays" },
      { src: "./assets/images/project-penthouse.jpg", title: "Fluted Wall Paneling", category: "Wall Paneling", caption: "Curved smoked walnut slats & arch niche" },
      { src: "./assets/images/project-kitchen.jpg", title: "Custom Arched Kitchen", category: "Kitchens", caption: "Full-height walnut millwork & island" },
      { src: "./assets/images/hero-living.jpg", title: "Built-In Timber Library", category: "Offices & Libraries", caption: "Double-height smoked oak shelves & pilasters" },
      { src: "./assets/images/project-marble-bath.jpg", title: "Floating Oak Vanity", category: "Vanities", caption: "Sealed timber drawers with warm under-glow" },
      { src: "./assets/images/project-suite.jpg", title: "Smoked Oak Bedroom Suite", category: "Beds", caption: "Arched alcove suite with flush oak doors" }
    ];

    const resolveSrc = s => (/^(https?:|data:|\.{1,2}\/|\/)/i.test(s) ? s : folder + s);
    const allItems = (hasRealItems ? gCfg.items : previewItems).map(it => ({
      src: resolveSrc(it.src),
      title: it.title || "Untitled Work",
      category: (it.category || "Furniture").trim(),
      caption: it.caption || "",
      pos: it.pos || ""
    }));

    if (setupNote) setupNote.hidden = hasRealItems;

    // Build category catalog from site-config.js, preserving custom categories added later
    const configuredCats = Array.isArray(gCfg.categories) ? gCfg.categories : [];
    const categoryList = configuredCats.map(cat => ({
      id: cat.id || slugify(cat.name),
      name: String(cat.name || "").trim(),
      subtitle: cat.subtitle || "",
      icon: cat.icon || "arch"
    })).filter(cat => cat.name);

    const catByKey = new Map(categoryList.map(cat => [cat.name.toLowerCase(), cat]));

    allItems.forEach(item => {
      const key = item.category.toLowerCase();
      if (!catByKey.has(key)) {
        const extra = {
          id: slugify(item.category),
          name: item.category,
          subtitle: "Curated studio collection",
          icon: "arch"
        };
        categoryList.push(extra);
        catByKey.set(key, extra);
      } else {
        // Normalize item category casing to match canonical category name
        item.category = catByKey.get(key).name;
      }
    });

    const getCatCount = catName =>
      catName === "All"
        ? allItems.length
        : allItems.filter(i => i.category.toLowerCase() === catName.toLowerCase()).length;

    let activeCat = "All";
    let visibleCount = pageSize;
    let filtered = allItems.slice();

    // Fullscreen gallery viewer
    const glb = document.getElementById("galleryLightbox");
    let glbIdx = 0;
    let lastGalleryTrigger = null;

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
      lastGalleryTrigger = document.activeElement;
      renderViewer(idx);
      glb.classList.add("is-open");
      body.classList.add("modal-open");
      document.getElementById("glbClose")?.focus();
    };

    const closeViewer = () => {
      if (!glb) return;
      glb.classList.remove("is-open");
      body.classList.remove("modal-open");
      if (lastGalleryTrigger && typeof lastGalleryTrigger.focus === "function") {
        lastGalleryTrigger.focus();
        lastGalleryTrigger = null;
      }
    };

    const renderCategoryCards = () => {
      if (!catGrid) return;
      catGrid.innerHTML = categoryList.map((cat, idx) => {
        const count = getCatCount(cat.name);
        const isActive = activeCat.toLowerCase() === cat.name.toLowerCase();
        const badgeText = count > 0 ? `${count} ${count === 1 ? "Photo" : "Photos"}` : "Coming Soon";
        return `
          <button type="button" class="gallery-cat-card${isActive ? " is-active" : ""}${count === 0 ? " is-empty" : ""}" data-gcat-card="${escapeHtml(cat.name)}" aria-pressed="${isActive}">
            <div class="gallery-cat-top">
              <span class="gallery-cat-index">${pad2(idx + 1)}</span>
              <span class="gallery-cat-badge${count > 0 ? " has-items" : ""}">${badgeText}</span>
            </div>
            <div class="gallery-cat-icon">${getIconSvg(cat.icon)}</div>
            <div class="gallery-cat-bottom">
              <div>
                <h3 class="gallery-cat-title">${escapeHtml(cat.name)}</h3>
                ${cat.subtitle ? `<p class="gallery-cat-sub">${escapeHtml(cat.subtitle)}</p>` : ""}
              </div>
              <span class="gallery-cat-arrow" aria-hidden="true">↗</span>
            </div>
          </button>
        `;
      }).join("");
    };

    const renderGallery = () => {
      const isAll = activeCat === "All";
      filtered = isAll
        ? allItems.slice()
        : allItems.filter(i => i.category.toLowerCase() === activeCat.toLowerCase());
      const slice = filtered.slice(0, visibleCount);

      if (countPill) {
        countPill.textContent = isAll
          ? `${allItems.length} ${allItems.length === 1 ? "Work" : "Works"} · ${categoryList.length} Categories`
          : `${filtered.length} ${filtered.length === 1 ? "Work" : "Works"}`;
      }
      if (activeEyebrow) {
        activeEyebrow.textContent = isAll ? "Complete Archive" : "Selected Collection";
      }
      if (activeTitle) {
        activeTitle.textContent = isAll ? "All Works" : activeCat;
      }
      if (backToAllBtn) {
        backToAllBtn.hidden = isAll;
      }

      if (filtered.length === 0) {
        const meta = catByKey.get(activeCat.toLowerCase()) || { name: activeCat, subtitle: "", icon: "arch" };
        grid.innerHTML = "";
        grid.hidden = true;
        if (emptyState) {
          emptyState.hidden = false;
          emptyState.innerHTML = `
            <div class="gallery-empty-inner">
              <div class="gallery-empty-icon">${getIconSvg(meta.icon)}</div>
              <span class="eyebrow center">Archive Collection</span>
              <h3>${escapeHtml(meta.name)} — <em>Updating Soon</em></h3>
              <p>Photographs of our bespoke ${escapeHtml(meta.name.toLowerCase())} commissions are being curated for this collection. Explore our available works in the meantime or book a consultation to view private samples.</p>
              <div class="gallery-empty-actions">
                <button type="button" class="btn btn-gold" data-greset="1">Browse All Works</button>
                <a href="./contact.html" class="btn btn-outline">Request Samples →</a>
              </div>
            </div>
          `;
        }
        if (loadMoreBtn) loadMoreBtn.hidden = true;
        if (showAllBtn) showAllBtn.hidden = true;
        return;
      }

      grid.hidden = false;
      grid.classList.add("is-visible");
      if (emptyState) {
        emptyState.hidden = true;
        emptyState.innerHTML = "";
      }

      grid.innerHTML = slice.map((item, i) => {
        const isEager = i < 12;
        const loadAttrs = isEager ? 'loading="eager" decoding="auto"' : 'loading="lazy" decoding="async"';
        return `
        <button type="button" class="gallery-item" data-gidx="${i}" aria-label="View ${escapeHtml(item.title)}">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" ${loadAttrs}${item.pos ? ` style="object-position:${escapeHtml(item.pos)};"` : ""}>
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
      `;
      }).join("");

      grid.querySelectorAll("img").forEach(img => {
        if (img.complete && img.naturalWidth > 0) {
          img.closest(".gallery-item")?.classList.add("is-loaded");
        }
      });

      const remaining = filtered.length - slice.length;
      if (loadMoreBtn) {
        loadMoreBtn.hidden = remaining <= 0;
        if (remaining > 0) {
          loadMoreBtn.textContent = `Load More Works (${remaining} more) ↓`;
        }
      }
      if (showAllBtn) {
        showAllBtn.hidden = remaining <= 0 || remaining <= pageSize;
        if (!showAllBtn.hidden) {
          showAllBtn.textContent = `Show All ${filtered.length} Works`;
        }
      }
    };

    const renderFilters = () => {
      const allBtn = `<button type="button" role="tab" aria-selected="${activeCat === "All"}" class="filter-btn ${activeCat === "All" ? "is-active" : ""}" data-gcat="All">All <span class="filter-btn-count">${allItems.length}</span></button>`;
      const catBtns = categoryList.map(cat => {
        const count = getCatCount(cat.name);
        const isActive = activeCat.toLowerCase() === cat.name.toLowerCase();
        return `<button type="button" role="tab" aria-selected="${isActive}" class="filter-btn${isActive ? " is-active" : ""}${count === 0 ? " is-empty" : ""}" data-gcat="${escapeHtml(cat.name)}">${escapeHtml(cat.name)} <span class="filter-btn-count">${count}</span></button>`;
      }).join("");
      filterBar.innerHTML = allBtn + catBtns;
    };

    const selectCategory = (catName, opts = {}) => {
      activeCat = catName || "All";
      visibleCount = pageSize;
      renderCategoryCards();
      renderFilters();
      renderGallery();

      if (opts.updateHash !== false && window.history?.replaceState) {
        if (activeCat === "All") {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        } else {
          const meta = catByKey.get(activeCat.toLowerCase());
          const hash = meta ? meta.id : slugify(activeCat);
          window.history.replaceState(null, "", `#${hash}`);
        }
      }

      if (opts.scroll) {
        const targetEl = showcase || section;
        const yOffset = -112;
        const targetY = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      }
    };

    catGrid?.addEventListener("click", e => {
      const card = e.target.closest("[data-gcat-card]");
      if (!card) return;
      selectCategory(card.dataset.gcatCard || "All", { scroll: true });
    });

    filterBar.addEventListener("click", e => {
      const btn = e.target.closest("[data-gcat]");
      if (!btn) return;
      selectCategory(btn.dataset.gcat || "All", { scroll: false });
    });

    backToAllBtn?.addEventListener("click", () => {
      selectCategory("All", { scroll: false });
    });

    emptyState?.addEventListener("click", e => {
      if (e.target.closest("[data-greset]")) {
        selectCategory("All", { scroll: false });
      }
    });

    grid.addEventListener("load", e => {
      if (e.target && e.target.tagName === "IMG") {
        e.target.closest(".gallery-item")?.classList.add("is-loaded");
      }
    }, true);

    grid.addEventListener("error", e => {
      if (e.target && e.target.tagName === "IMG") {
        e.target.closest(".gallery-item")?.classList.add("is-loaded");
      }
    }, true);

    grid.addEventListener("click", e => {
      const card = e.target.closest("[data-gidx]");
      if (!card) return;
      openViewer(Number(card.dataset.gidx) || 0);
    });

    loadMoreBtn?.addEventListener("click", () => {
      visibleCount += pageSize;
      renderGallery();
    });

    showAllBtn?.addEventListener("click", () => {
      visibleCount = filtered.length;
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

    // Support direct links to a specific category (e.g., gallery.html#doors)
    const applyHashCategory = shouldScroll => {
      const initialHash = (window.location.hash || "").replace(/^#/, "").toLowerCase();
      const matchedCat = initialHash
        ? categoryList.find(c => c.id.toLowerCase() === initialHash || slugify(c.name) === initialHash)
        : null;

      if (matchedCat) {
        selectCategory(matchedCat.name, { updateHash: false, scroll: false });
        if (shouldScroll) {
          requestAnimationFrame(() => {
            const targetEl = showcase || section;
            targetEl.querySelectorAll("[data-reveal]").forEach(el => el.classList.add("is-visible"));
            const targetY = targetEl.getBoundingClientRect().top + window.pageYOffset - 112;
            window.scrollTo({ top: Math.max(0, targetY), behavior: "auto" });
          });
        }
        return true;
      }
      return false;
    };

    if (!applyHashCategory(true)) {
      renderCategoryCards();
      renderFilters();
      renderGallery();
    }

    window.addEventListener("hashchange", () => {
      if (!applyHashCategory(true)) {
        selectCategory("All", { updateHash: false, scroll: false });
      }
    });
  }

  // 11b. Home Gallery Teaser Strip (picks up to 3 distinct categories from site-config.js)
  function initHomeGalleryPreview() {
    const strip = document.getElementById("homeGalleryStrip");
    if (!strip) return;
    const gCfg = cfg.gallery || {};
    const folder = gCfg.folder || "./assets/gallery/";
    const resolveSrc = s => (/^(https?:|data:|\.{1,2}\/|\/)/i.test(s) ? s : folder + s);
    const allItems = Array.isArray(gCfg.items) && gCfg.items.length > 0 ? gCfg.items : [];
    if (!allItems.length) return;

    const cats = Array.isArray(gCfg.categories) ? gCfg.categories : [];
    const slugByCat = new Map(cats.map(c => [String(c.name || "").toLowerCase(), c.id]));

    // Showcase variety on Home (prefer Doors, Kitchens, Sofa Sets if available)
    const preferredOrder = ["Sofa Sets", "Doors", "Kitchens", "Beds", "Sectional Sofas"];
    const picked = [];
    const usedCats = new Set();

    preferredOrder.forEach(catName => {
      if (picked.length >= 3) return;
      const found = allItems.find(it => String(it.category || "").toLowerCase() === catName.toLowerCase());
      if (found) {
        picked.push(found);
        usedCats.add(catName.toLowerCase());
      }
    });

    for (const it of allItems) {
      if (picked.length >= 3) break;
      const key = String(it.category || "").toLowerCase();
      if (!usedCats.has(key)) {
        picked.push(it);
        usedCats.add(key);
      }
    }

    strip.innerHTML = picked.map(it => {
      const catKey = String(it.category || "").toLowerCase();
      const catHash = slugByCat.get(catKey) || "";
      const href = catHash ? `./gallery.html#${encodeURIComponent(catHash)}` : "./gallery.html";
      return `
      <a href="${href}" class="home-gallery-tile" aria-label="View ${escapeHtml(it.title || "Gallery Work")}">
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
    `;
    }).join("");

    const countEl = document.getElementById("homeGalleryCount");
    if (countEl) {
      const total = allItems.length;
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
