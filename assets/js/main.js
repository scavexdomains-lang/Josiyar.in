/* josiyar.in® – The Guru of Kaliyuga | Vanilla JS Progressive Enhancement */
(function () {
  "use strict";

  const WHATSAPP_E164 = "919363065266";
  const WHATSAPP_DISPLAY = "+91 93630 65266";

  function buildWhatsAppUrl(message) {
    const text =
      message ||
      "Namaste josiyar.in®, I would like to enquire about booking a private astrology consultation with Senthilbalaji.P.";
    return "https://wa.me/" + WHATSAPP_E164 + "?text=" + encodeURIComponent(text);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 1. Dynamic Copyright Year */
  document.querySelectorAll("[data-current-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* 2. Desktop Services Dropdown */
  const desktopDropdown = document.querySelector("[data-desktop-services]");
  if (desktopDropdown) {
    const trigger = desktopDropdown.querySelector("[data-services-toggle]");
    const panel = desktopDropdown.querySelector("[data-services-panel]");
    let closeTimer = null;

    function setOpen(open) {
      if (!panel || !trigger) return;
      panel.hidden = !open;
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      const svg = trigger.querySelector("svg");
      if (svg) svg.style.transform = open ? "rotate(180deg)" : "";
    }

    desktopDropdown.addEventListener("mouseenter", function () {
      if (closeTimer) clearTimeout(closeTimer);
      setOpen(true);
    });
    desktopDropdown.addEventListener("mouseleave", function () {
      closeTimer = setTimeout(function () {
        setOpen(false);
      }, 150);
    });
    if (trigger) {
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        setOpen(trigger.getAttribute("aria-expanded") !== "true");
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    document.addEventListener("click", function (e) {
      if (!desktopDropdown.contains(e.target)) setOpen(false);
    });
  }

  /* 3. Mobile Navigation Drawer (<dialog>) */
  const drawer = document.getElementById("mobile-nav-drawer");
  const openBtn = document.querySelector('[aria-controls="mobile-nav-drawer"]');
  const closeBtn = drawer ? drawer.querySelector("[data-drawer-close]") : null;

  if (drawer && openBtn) {
    function openDrawer() {
      if (!drawer.open && typeof drawer.showModal === "function") {
        drawer.showModal();
        openBtn.setAttribute("aria-expanded", "true");
      }
    }
    function closeDrawer() {
      if (drawer.open) drawer.close();
      openBtn.setAttribute("aria-expanded", "false");
    }

    openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) closeDrawer();
    });
    drawer.addEventListener("close", function () {
      openBtn.setAttribute("aria-expanded", "false");
    });

    const svcToggle = drawer.querySelector("[data-mobile-services-toggle]");
    const svcList = drawer.querySelector("[data-mobile-services-list]");
    if (svcToggle && svcList) {
      svcToggle.addEventListener("click", function () {
        const isOpen = svcToggle.getAttribute("aria-expanded") === "true";
        svcToggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
        svcList.hidden = isOpen;
        const svg = svcToggle.querySelector("svg");
        if (svg) svg.style.transform = isOpen ? "" : "rotate(180deg)";
      });
    }
  }

  /* 4. Interactive Pillar Tabs */
  const pillarHost = document.querySelector("[data-pillar-tabs]");
  if (pillarHost) {
    const tabs = pillarHost.querySelectorAll("[data-pillar-tab]");
    const panels = pillarHost.querySelectorAll("[data-pillar-panel]");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const id = tab.getAttribute("data-pillar-tab");
        tabs.forEach(function (t) {
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute("data-pillar-panel") !== id;
        });
      });
    });
  }

  /* 5. Smooth Scroll Reveal & Heading Bar Expansion */
  const reduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll("[data-reveal]");

  if (!reduced && "IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach(function (el) {
      el.classList.add("reveal-pending");
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-revealed");
    });
  }

  /* 6. Knowledge Centre Data & Interactive Filtering */
  const KNOWLEDGE_DATA = [
    {
      slug: "venus-and-rahu-in-kaliyuga-philosophy",
      title: "Venus (Sukra) and Rahu in the Philosophy of josiyar.in®",
      category: "Venus and Rahu",
      readingTime: "5 min read",
      date: "2026-11-18",
      featured: true,
      excerpt:
        "How Senthilbalaji.P frames Venus as Guru of Kaliyuga and Rahu as King of Kaliyuga to help seekers balance ambition, harmony, and prosperity.",
      image: "/images/editorial/planetary-philosophy.jpg",
      alt: "Sculpted gold orbital rings cradling pearl-gold and obsidian-emerald spheres",
    },
    {
      slug: "foundations-of-vedic-astrology",
      title: "Foundations of Vedic Astrology: Clarity for Important Decisions",
      category: "Vedic Astrology",
      readingTime: "6 min read",
      date: "2026-11-10",
      excerpt:
        "How spirit-guided Jyotisha readings bring stability, ethical discernment, and clear direction across life’s milestones.",
      image: "/images/editorial/vedic-manuscripts.jpg",
      alt: "Traditional South Indian palm-leaf manuscripts beside a lit brass oil lamp",
    },
    {
      slug: "siddhar-bogar-heritage-and-palani-tradition",
      title: "Siddhar Boghar, Navapashana & the Sanjeevi Mantra Lineage",
      category: "Siddhar Boghar",
      readingTime: "6 min read",
      date: "2026-11-02",
      excerpt:
        "Exploring the sacred lineage of Siddhar Boghar, the 64,000-herb Palani Murugan Navapashana tradition, and reverence for Sukrachariyar.",
      image: "/images/editorial/siddhar-herbal.jpg",
      alt: "Carved bronze ritual vessel, sandalwood, turmeric, and dried botanicals on stone",
    },
    {
      slug: "vedic-numerology-names-and-numbers",
      title: "Vedic Numerology: Exploring Name Harmony and Birth Numbers",
      category: "Vedic Numerology",
      readingTime: "4 min read",
      date: "2026-10-25",
      excerpt:
        "How traditional Vedic numerology relates birth dates and phonetic name patterns to destiny alignment.",
      image: "/images/editorial/vedic-numerology.jpg",
      alt: "Engraved brass geometric grid tablet and handmade paper on emerald leather",
    },
    {
      slug: "understanding-planetary-interpretations",
      title: "Understanding Planetary Interpretations Beyond Fear-Based Myths",
      category: "Planetary Interpretations",
      readingTime: "5 min read",
      date: "2026-10-18",
      excerpt:
        "Why ethical Vedic consultation focuses on stability, awareness, and constructive alignment rather than fear.",
      image: "/images/editorial/hero-armillary.jpg",
      alt: "Antique brass armillary sphere on dark emerald velvet and star charts",
    },
    {
      slug: "marriage-compatibility-beyond-scores",
      title: "Marriage Compatibility: Looking Beyond Mechanical Point Scores",
      category: "Marriage Compatibility",
      readingTime: "5 min read",
      date: "2026-10-11",
      excerpt:
        "Why thoughtful marriage matching examines temperament, communication, and planetary harmony—not app totals alone.",
      image: "/images/editorial/marriage-harmony.jpg",
      alt: "Deep emerald silk with gold zari border, lit brass lamps, and jasmine",
    },
    {
      slug: "career-and-business-astrology-timing",
      title: "Career & Business Astrology: Reflecting on Transitions and Timing",
      category: "Career and Business Astrology",
      readingTime: "5 min read",
      date: "2026-10-03",
      excerpt:
        "How leaders, public figures, and entrepreneurs integrate astrological strategy with disciplined execution.",
      image: "/images/editorial/business-wealth.jpg",
      alt: "Antique brass compass, dividers, and dark emerald jade seal on cream parchment",
    },
    {
      slug: "traditional-gemology-responsible-approach",
      title: "Traditional Gemology: A Measured Approach to Planetary Gemstones",
      category: "Gemology",
      readingTime: "4 min read",
      date: "2026-09-24",
      excerpt:
        "Why personalised chart evaluation must precede any gemstone recommendation.",
      image: "/images/editorial/sacred-remedies.jpg",
      alt: "Natural emerald and yellow sapphire beside rudraksha beads and brass kalasha",
    },
    {
      slug: "prasanna-astrology-when-a-question-arises",
      title: "Prasanna Astrology: Seeking Clarity When a Specific Question Arises",
      category: "Prasanna Astrology",
      readingTime: "4 min read",
      date: "2026-09-15",
      excerpt:
        "An overview of question-based Prasanna readings when instant clarity is needed or birth time is unknown.",
      image: "/images/editorial/prasanna-oracle.jpg",
      alt: "White cowrie shells, aged brass bowl, and sandalwood beads on emerald velvet",
    },
    {
      slug: "personalised-traditional-remedies",
      title: "Traditional Remedies: Scientifically Structured, Spiritually Aligned",
      category: "Traditional Remedies",
      readingTime: "5 min read",
      date: "2026-09-06",
      excerpt:
        "How josiyar.in® designs easy-to-follow, personalised remedies rooted in Siddhar Boghar’s sacred wisdom.",
      image: "/images/editorial/health-vitality.jpg",
      alt: "Brass mortar and pestle, copper vessel, and tulsi leaves on travertine",
    },
  ];

  function articleCardMarkup(a, includeImage) {
    const imgHtml = includeImage
      ? '<div class="lux-card-media"><img src="' +
        a.image +
        '" alt="' +
        escapeHtml(a.alt) +
        '" loading="lazy" /></div>'
      : "";
    return (
      '<article class="lux-card">' +
      "<div>" +
      imgHtml +
      '<div class="lux-card-body">' +
      '<p style="margin:0 0 0.45rem;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#006b4b;">' +
      escapeHtml(a.category) +
      " &bull; " +
      escapeHtml(a.readingTime) +
      "</p>" +
      '<h3 class="lux-card-title"><a href="/knowledge-centre/' +
      a.slug +
      '">' +
      escapeHtml(a.title) +
      "</a></h3>" +
      '<p class="lux-card-text">' +
      escapeHtml(a.excerpt) +
      "</p></div></div>" +
      '<div class="lux-card-foot">' +
      '<span style="font-size:12px;color:#465b54;">' +
      a.date +
      "</span>" +
      '<a href="/knowledge-centre/' +
      a.slug +
      '" class="lux-card-link">Read &rarr;</a>' +
      "</div></article>"
    );
  }

  // Homepage Knowledge Tabs
  const homeKcHost = document.querySelector("[data-home-kc]");
  if (homeKcHost) {
    const tabs = homeKcHost.querySelectorAll("button[role='tab']");
    const grid = homeKcHost.querySelector("[data-home-kc-grid]");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const cat = tab.textContent.trim();
        tabs.forEach(function (t) {
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        if (!grid) return;
        const list =
          cat === "All"
            ? KNOWLEDGE_DATA.filter(function (a) {
                return !a.featured;
              }).slice(0, 3)
            : KNOWLEDGE_DATA.filter(function (a) {
                return a.category === cat;
              }).slice(0, 3);
        grid.innerHTML = list
          .map(function (a) {
            return articleCardMarkup(a, true);
          })
          .join("");
      });
    });
  }

  // Archive Page Search & Filter
  const kcSearch = document.getElementById("kc-search");
  const kcArchiveHost = document.querySelector("[data-archive-kc]");
  if (kcArchiveHost) {
    const tabs = kcArchiveHost.querySelectorAll("button[role='tab']");
    const grid = kcArchiveHost.querySelector("[data-archive-grid]");
    const countEl = kcArchiveHost.querySelector("[data-archive-count]");
    let selectedCat = "All";

    function renderArchive() {
      const q = kcSearch ? kcSearch.value.trim().toLowerCase() : "";
      const list = KNOWLEDGE_DATA.filter(function (a) {
        const okCat = selectedCat === "All" || a.category === selectedCat;
        if (!okCat) return false;
        if (!q) return true;
        return (
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
        );
      });
      if (countEl) {
        countEl.innerHTML =
          "Showing <strong>" +
          list.length +
          "</strong> " +
          (list.length === 1 ? "article" : "articles") +
          (selectedCat !== "All" ? " in " + escapeHtml(selectedCat) : "");
      }
      if (!grid) return;
      if (list.length === 0) {
        grid.innerHTML =
          '<div class="info-tile" style="grid-column:1/-1;text-align:center;padding:3rem 1.5rem;"><p style="font-family:var(--font-display);font-weight:700;color:#092f26;margin:0;">No matching articles found.</p><p class="lux-card-text">Try clearing your search or choosing another category.</p></div>';
        return;
      }
      grid.innerHTML = list
        .map(function (a) {
          return articleCardMarkup(a, true);
        })
        .join("");
    }

    if (kcSearch) kcSearch.addEventListener("input", renderArchive);
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        selectedCat = tab.textContent.trim();
        tabs.forEach(function (t) {
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        renderArchive();
      });
    });
  }

  /* 7. Copy Article URL Button */
  document.querySelectorAll("[data-copy-article-url]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href).then(function () {
          const span = btn.querySelector("span");
          if (span) {
            span.textContent = "Copied!";
            setTimeout(function () {
              span.textContent = "Copy Link";
            }, 2200);
          }
        });
      }
    });
  });

  /* 7b. Global Back Button Navigation */
  document.querySelectorAll("[data-back-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (window.history.length > 1 && document.referrer) {
        window.history.back();
      } else {
        window.location.href = "/";
      }
    });
  });

  /* 8. Filled 3-Step WhatsApp Booking Experience (book.html) */
  const bookingHost = document.getElementById("booking-wizard-host");
  if (bookingHost) {
    const params = new URLSearchParams(window.location.search);
    const rawService = (params.get("service") || "").trim();

    const SERVICE_CARDS = [
      { name: "Marriage Consultation", sub: "Compatibility & Porutham", img: "/images/editorial/marriage-harmony.jpg", couple: true },
      { name: "Love & Relationships", sub: "Harmony & Emotional Balance", img: "/images/editorial/prasanna-oracle.jpg", couple: true },
      { name: "Career & Business", sub: "Growth & Strategic Timing", img: "/images/editorial/business-wealth.jpg", couple: false },
      { name: "Vedic Numerology", sub: "Names, Numbers & Destiny", img: "/images/editorial/vedic-numerology.jpg", couple: false },
      { name: "Prasanna Astrology", sub: "Instant Question Clarity", img: "/images/editorial/prasanna-oracle.jpg", couple: false },
      { name: "Gemology", sub: "Planetary Gemstone Guidance", img: "/images/editorial/sacred-remedies.jpg", couple: false },
      { name: "Psychology", sub: "Astrology & Mind Insight", img: "/images/editorial/consultation-study.jpg", couple: false },
      { name: "Face Reading Prasannam", sub: "Facial Features & Destiny", img: "/images/editorial/vedic-manuscripts.jpg", couple: false },
      { name: "Wealth & Property", sub: "Financial & Asset Stability", img: "/images/editorial/international-globe.jpg", couple: false },
      { name: "Health Astrology", sub: "Vitality & Well-being", img: "/images/editorial/siddhar-herbal.jpg", couple: false },
      { name: "Horoscope and Birth Chart Services", sub: "Jathakam & Dasha Reading", img: "/images/editorial/hero-armillary.jpg", couple: false },
      { name: "Health and Longevity Astrology", sub: "Constitutional Balance", img: "/images/editorial/health-vitality.jpg", couple: false },
      { name: "Education and Children Astrology", sub: "Academic & Child Milestones", img: "/images/editorial/vedic-manuscripts.jpg", couple: false },
      { name: "Financial and Property Astrology", sub: "Real Estate & Asset Cycles", img: "/images/editorial/business-wealth.jpg", couple: false },
      { name: "Muhurtham and Auspicious Timing", sub: "Auspicious Panchangam Dates", img: "/images/editorial/marriage-harmony.jpg", couple: false },
      { name: "Vedic Astrology Specialised Services", sub: "Custom Confidential Readings", img: "/images/editorial/consultation-study.jpg", couple: false },
      { name: "Dosha Analysis and Traditional Remedies", sub: "Dosha & Siddhar Remedies", img: "/images/editorial/siddhar-herbal.jpg", couple: false },
      { name: "Horoscope and Child Birth Chart Services", sub: "Newborn Jathakam & Naming", img: "/images/editorial/vedic-manuscripts.jpg", couple: false },
      { name: "Planetary Transit Consultation (Daily, Weekly, Monthly, Yearly and Decades)", sub: "Guru, Sani, Rahu & Venus", img: "/images/editorial/planetary-philosophy.jpg", couple: false },
    ];

    const CATEGORIES = SERVICE_CARDS.map(function (c) {
      return c.name;
    }).concat(["Other Enquiry"]);

    const SERVICE_ALIASES = {
      "planetary transit consultation": "Planetary Transit Consultation (Daily, Weekly, Monthly, Yearly and Decades)",
      "planetary transit consultation (daily, weekly, monthly, yearly and decads)": "Planetary Transit Consultation (Daily, Weekly, Monthly, Yearly and Decades)",
      "marriage & compatibility consultation": "Marriage Consultation",
      "marriage and compatibility consultation": "Marriage Consultation",
      "love & personal relationships": "Love & Relationships",
      "love and personal relationships": "Love & Relationships",
      "career & business astrology": "Career & Business",
      "wealth & property astrology": "Wealth & Property",
      "health & vitality astrology": "Health Astrology",
      "traditional vedic gemology consultation": "Gemology",
      "vedic numerology consultation": "Vedic Numerology",
      "prasanna astrology consultation": "Prasanna Astrology",
      "astrology & psychological insight": "Psychology",
    };

    function resolveService(val) {
      if (!val) return "";
      if (CATEGORIES.includes(val)) return val;
      const lower = val.toLowerCase();
      if (SERVICE_ALIASES[lower]) return SERVICE_ALIASES[lower];
      const match = CATEGORIES.find(function (c) {
        return c.toLowerCase() === lower;
      });
      return match || "";
    }

    function getServiceImage(name) {
      const card = SERVICE_CARDS.find(function (c) {
        return c.name === name;
      });
      return card ? card.img : "/images/editorial/hero-armillary.jpg";
    }

    function isCoupleService(cat) {
      return cat === "Marriage Consultation" || cat === "Love & Relationships";
    }

    const initialService = resolveService(rawService);
    const METHODS = [
      "Online Consultation",
      "Phone Consultation",
      "WhatsApp Consultation",
      "In-Person Consultation (subject to availability)",
    ];
    const SLOTS = [
      "Morning (09:00 AM – 12:00 PM IST)",
      "Afternoon (12:00 PM – 03:30 PM IST)",
      "Evening (04:00 PM – 07:30 PM IST)",
      "Late Evening / International Time Zone (Coordinate on WhatsApp)",
    ];

    const todayStr = new Date().toISOString().split("T")[0];
    let step = initialService ? 2 : 1;
    const state = {
      category: initialService,
      method: "Online Consultation",
      fullName: "",
      whatsappNumber: "",
      email: "",
      country: "",
      city: "",
      preferredDate: "",
      preferredTime: "",
      dateOfBirth: "",
      timeOfBirth: "",
      placeOfBirth: "",
      gender: "",
      maleName: "",
      maleDob: "",
      maleTob: "",
      malePob: "",
      femaleName: "",
      femaleDob: "",
      femaleTob: "",
      femalePob: "",
      question: "",
      additionalInfo: "",
      whatsappConsent: false,
    };

    function formatMsg() {
      const lines = [
        "NEW CONSULTATION BOOKING – JOSIYAR.IN®",
        "",
        "Selected Service:",
        "Service: " + state.category,
        "Method: " + state.method,
        "Preferred Date: " + state.preferredDate,
        "Preferred Time: " + state.preferredTime,
        "",
        "Contact Details:",
        "Name: " + state.fullName.trim(),
        "WhatsApp: " + state.whatsappNumber.trim(),
        "Email: " + (state.email.trim() || "Not provided"),
        "Location: " + state.city.trim() + ", " + state.country.trim(),
        "",
      ];

      if (isCoupleService(state.category)) {
        lines.push(
          "Male Person Birth Details:",
          "Name: " + state.maleName.trim(),
          "Date of Birth: " + state.maleDob,
          "Time of Birth: " + (state.maleTob.trim() || "Not provided / Unknown"),
          "Place of Birth: " + state.malePob.trim(),
          "",
          "Female Person Birth Details:",
          "Name: " + state.femaleName.trim(),
          "Date of Birth: " + state.femaleDob,
          "Time of Birth: " + (state.femaleTob.trim() || "Not provided / Unknown"),
          "Place of Birth: " + state.femalePob.trim()
        );
      } else {
        lines.push(
          "Birth Details:",
          "Date of Birth: " + state.dateOfBirth,
          "Time of Birth: " + (state.timeOfBirth.trim() || "Not provided / Unknown"),
          "Place of Birth: " + state.placeOfBirth.trim()
        );
        if (state.gender) lines.push("Gender: " + state.gender);
      }

      lines.push(
        "",
        "Consultation Question:",
        state.question.trim(),
        "",
        "Additional Information:",
        state.additionalInfo.trim() || "None",
        "",
        "Source: josiyar.in® (Senthilbalaji.P)",
        "",
        "Please review this appointment request and confirm availability."
      );
      return lines.join("\n");
    }

    function validateAll() {
      if (!state.category) return "Please select a consultation service first.";
      if (!state.method) return "Please choose a consultation method.";
      if (isCoupleService(state.category)) {
        if (!state.maleName.trim()) return "Please enter the Male person's full name.";
        if (!state.maleDob) return "Please enter the Male person's date of birth.";
        if (!state.malePob.trim()) return "Please enter the Male person's place of birth.";
        if (!state.femaleName.trim()) return "Please enter the Female person's full name.";
        if (!state.femaleDob) return "Please enter the Female person's date of birth.";
        if (!state.femalePob.trim()) return "Please enter the Female person's place of birth.";
      } else {
        if (!state.dateOfBirth) return "Please enter your date of birth.";
        if (!state.placeOfBirth.trim()) return "Please enter your place of birth.";
      }
      if (!state.fullName.trim()) return "Please enter your full name.";
      if (!state.whatsappNumber.trim() || state.whatsappNumber.trim().length < 7)
        return "Please enter a valid WhatsApp number with country code.";
      if (state.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim()))
        return "Please enter a valid email address or leave it blank.";
      if (!state.country.trim()) return "Please enter your country.";
      if (!state.city.trim()) return "Please enter your city.";
      if (!state.preferredDate) return "Please choose a preferred date.";
      if (!state.preferredTime) return "Please choose a preferred time window.";
      if (!state.question.trim()) return "Please briefly describe your question or concern.";
      if (!state.whatsappConsent) return "Please confirm consent to share your details via WhatsApp.";
      return null;
    }

    function render(err, waHref) {
      const couple = isCoupleService(state.category);
      const svcImg = getServiceImage(state.category);
      const stepLabel =
        step === 1
          ? "Step 01 of 03 • Select Service"
          : step === 2
          ? "Step 02 of 03 • Confirm Service & Method"
          : "Step 03 of 03 • Complete Details";

      const topBarHtml =
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.85rem;padding:1rem 1.35rem;background:linear-gradient(135deg,#092f26 0%,#006b4b 100%);color:#ffffff;border-bottom:2px solid var(--gold);">' +
        '<div style="display:flex;align-items:center;gap:0.85rem;min-width:0;">' +
        (state.category
          ? '<img src="' +
            escapeHtml(svcImg) +
            '" alt="' +
            escapeHtml(state.category) +
            '" style="width:46px;height:46px;border-radius:10px;object-fit:cover;border:1.5px solid var(--gold);flex-shrink:0;" />'
          : '<span style="width:42px;height:42px;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;background:rgba(213,173,63,0.2);border:1px solid var(--gold);font-family:var(--font-display);font-weight:700;color:var(--gold-light);flex-shrink:0;">01</span>') +
        '<div style="min-width:0;">' +
        '<div style="font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--gold-light);">' +
        stepLabel +
        "</div>" +
        '<div style="font-family:var(--font-display);font-size:1.05rem;font-weight:700;color:#ffffff;line-height:1.25;">' +
        (state.category ? escapeHtml(state.category) : "Choose Your Consultation Service") +
        "</div>" +
        (state.category && step > 1
          ? '<div style="font-size:12px;color:rgba(255,255,255,0.82);margin-top:2px;">' +
            escapeHtml(state.method) +
            (couple ? " &bull; Male &amp; Female Birth Details Required" : "") +
            "</div>"
          : "") +
        "</div></div>" +
        (step > 1
          ? '<button type="button" id="bk-back-svc" class="back-btn" style="background:rgba(255,255,255,0.14);color:#ffffff;border-color:rgba(231,203,120,0.65);">&larr; All Services</button>'
          : "") +
        "</div>";

      if (step === 1) {
        const pickerHtml =
          '<div style="padding:clamp(1.15rem,3vw,1.85rem);" class="space-y-4">' +
          (err
            ? '<div role="alert" style="padding:0.85rem 1rem;border-radius:12px;background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;font-size:14px;font-weight:600;">' +
              escapeHtml(err) +
              "</div>"
            : "") +
          '<div class="bk-svc-grid">' +
          SERVICE_CARDS.map(function (c) {
            const sel = state.category === c.name;
            return (
              '<button type="button" data-pick-svc="' +
              escapeHtml(c.name) +
              '" class="bk-svc-card' +
              (sel ? " is-selected" : "") +
              '">' +
              '<div><div class="bk-svc-thumb"><img src="' +
              escapeHtml(c.img) +
              '" alt="' +
              escapeHtml(c.name) +
              '" loading="lazy" /></div>' +
              '<div style="padding:10px 4px 2px;">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;">' +
              '<span style="font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:' +
              (sel ? "var(--gold-light)" : "var(--emerald-dark)") +
              ';">' +
              (c.couple ? "Male &amp; Female" : "Consultation") +
              "</span></div>" +
              '<div style="font-family:var(--font-display);font-size:0.92rem;font-weight:700;line-height:1.25;">' +
              escapeHtml(c.name) +
              "</div>" +
              '<div style="font-size:12px;margin-top:4px;opacity:0.85;">' +
              escapeHtml(c.sub) +
              "</div></div></div>" +
              '<div class="bk-svc-foot"><span>' +
              (sel ? "✓ Selected" : "Select Service") +
              '</span><span aria-hidden="true">&rarr;</span></div></button>'
            );
          }).join("") +
          "</div></div>";

        bookingHost.innerHTML =
          '<div class="form-card" style="padding:0;overflow:hidden;">' + topBarHtml + pickerHtml + "</div>";

        bookingHost.querySelectorAll("[data-pick-svc]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            state.category = btn.getAttribute("data-pick-svc");
            step = 2;
            render(null, null);
            bookingHost.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        });
        return;
      }

      if (step === 2) {
        const step2Html =
          '<div style="padding:clamp(1.15rem,3vw,1.85rem);" class="space-y-4">' +
          (err
            ? '<div role="alert" style="padding:0.85rem 1rem;border-radius:12px;background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;font-size:14px;font-weight:600;">' +
              escapeHtml(err) +
              "</div>"
            : "") +
          '<div class="bk-panel space-y-4">' +
          '<div><label class="field-label" for="bk-cat">Or Choose from All 19 Specialised Services *</label>' +
          '<select id="bk-cat" data-f="category" class="field-input" style="background:#ffffff;"><option value="">— Select any consultation service —</option>' +
          CATEGORIES.map(function (c) {
            return (
              '<option value="' +
              escapeHtml(c) +
              '"' +
              (state.category === c ? " selected" : "") +
              ">" +
              escapeHtml(c) +
              "</option>"
            );
          }).join("") +
          "</select></div>" +
          '<div><span class="field-label">Consultation Method *</span><div class="bk-method-grid">' +
          METHODS.map(function (m) {
            const sel = state.method === m;
            return (
              '<button type="button" data-pick-method="' +
              escapeHtml(m) +
              '" class="bk-method-pill' +
              (sel ? " is-selected" : "") +
              '">' +
              '<span style="width:16px;height:16px;border-radius:50%;border:2px solid ' +
              (sel ? "var(--gold-light)" : "var(--emerald)") +
              ';display:inline-flex;align-items:center;justify-content:center;font-size:10px;flex-shrink:0;">' +
              (sel ? "✓" : "") +
              "</span><span>" +
              escapeHtml(m) +
              "</span></button>"
            );
          }).join("") +
          "</div></div></div>" +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.85rem;padding-top:0.25rem;">' +
          '<button type="button" id="bk-step2-back" class="btn-secondary btn-sm">&larr; Back to Services</button>' +
          '<button type="button" id="bk-to-step3" class="btn-primary">Continue to Details &rarr;</button>' +
          "</div></div>";

        bookingHost.innerHTML =
          '<div class="form-card" style="padding:0;overflow:hidden;">' + topBarHtml + step2Html + "</div>";

        const backSvcBtn = document.getElementById("bk-back-svc");
        if (backSvcBtn) {
          backSvcBtn.addEventListener("click", function () {
            step = 1;
            render(null, null);
          });
        }
        const step2Back = document.getElementById("bk-step2-back");
        if (step2Back) {
          step2Back.addEventListener("click", function () {
            step = 1;
            render(null, null);
          });
        }
        const catSel = document.getElementById("bk-cat");
        if (catSel) {
          catSel.addEventListener("change", function () {
            state.category = catSel.value;
            render(null, null);
          });
        }
        bookingHost.querySelectorAll("[data-pick-method]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            state.method = btn.getAttribute("data-pick-method");
            render(null, null);
          });
        });
        const toStep3 = document.getElementById("bk-to-step3");
        if (toStep3) {
          toStep3.addEventListener("click", function () {
            if (!state.category) return render("Please select a consultation service first.", null);
            if (!state.method) return render("Please choose a consultation method.", null);
            step = 3;
            render(null, null);
            bookingHost.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
        return;
      }

      const birthSectionHtml = couple
        ? '<div class="bk-panel space-y-4">' +
          '<div><h3 class="lux-heading" style="margin:0;font-size:1.15rem;">Male &amp; Female <span class="accent">Birth Details</span></h3>' +
          '<p class="text-muted mt-1" style="margin-bottom:0;font-size:13.5px;">Male Person details on the left, Female Person details on the right (stacked below each other on mobile). Leave birth time blank if unknown.</p></div>' +
          '<div class="bk-couple-grid">' +
          '<div class="bk-partner-box is-male">' +
          '<h4 class="lux-card-title" style="color:#006b4b;margin:0 0 0.85rem;">Male Person Details</h4>' +
          '<div class="space-y-4">' +
          '<div><label class="field-label" for="bk-m-name">Male Full Name *</label><input id="bk-m-name" data-f="maleName" class="field-input" style="background:#ffffff;" type="text" required value="' +
          escapeHtml(state.maleName) +
          '" placeholder="Enter male person name" /></div>' +
          '<div><label class="field-label" for="bk-m-dob">Date of Birth *</label><input id="bk-m-dob" data-f="maleDob" class="field-input" style="background:#ffffff;" type="date" required value="' +
          escapeHtml(state.maleDob) +
          '" /></div>' +
          '<div><label class="field-label" for="bk-m-tob">Time of Birth (Optional)</label><input id="bk-m-tob" data-f="maleTob" class="field-input" style="background:#ffffff;" type="time" value="' +
          escapeHtml(state.maleTob) +
          '" /></div>' +
          '<div><label class="field-label" for="bk-m-pob">Place of Birth *</label><input id="bk-m-pob" data-f="malePob" class="field-input" style="background:#ffffff;" type="text" required value="' +
          escapeHtml(state.malePob) +
          '" placeholder="City, State / Country" /></div>' +
          "</div></div>" +
          '<div class="bk-partner-box is-female">' +
          '<h4 class="lux-card-title" style="color:#006b4b;margin:0 0 0.85rem;">Female Person Details</h4>' +
          '<div class="space-y-4">' +
          '<div><label class="field-label" for="bk-f-name">Female Full Name *</label><input id="bk-f-name" data-f="femaleName" class="field-input" style="background:#ffffff;" type="text" required value="' +
          escapeHtml(state.femaleName) +
          '" placeholder="Enter female person name" /></div>' +
          '<div><label class="field-label" for="bk-f-dob">Date of Birth *</label><input id="bk-f-dob" data-f="femaleDob" class="field-input" style="background:#ffffff;" type="date" required value="' +
          escapeHtml(state.femaleDob) +
          '" /></div>' +
          '<div><label class="field-label" for="bk-f-tob">Time of Birth (Optional)</label><input id="bk-f-tob" data-f="femaleTob" class="field-input" style="background:#ffffff;" type="time" value="' +
          escapeHtml(state.femaleTob) +
          '" /></div>' +
          '<div><label class="field-label" for="bk-f-pob">Place of Birth *</label><input id="bk-f-pob" data-f="femalePob" class="field-input" style="background:#ffffff;" type="text" required value="' +
          escapeHtml(state.femalePob) +
          '" placeholder="City, State / Country" /></div>' +
          "</div></div></div></div>"
        : '<div class="bk-panel space-y-4">' +
          '<div><h3 class="lux-heading" style="margin:0;font-size:1.15rem;">Birth <span class="accent">Details</span></h3>' +
          '<p class="text-muted mt-1" style="margin-bottom:0;font-size:13.5px;">If your exact birth time is unknown, leave it blank—Prasanna or numerology context can still be discussed.</p></div>' +
          '<div class="grid-2">' +
          '<div><label class="field-label" for="bk-dob">Date of Birth *</label><input id="bk-dob" data-f="dateOfBirth" class="field-input" style="background:#ffffff;" type="date" required value="' +
          escapeHtml(state.dateOfBirth) +
          '" /></div>' +
          '<div><label class="field-label" for="bk-tob">Time of Birth (Optional)</label><input id="bk-tob" data-f="timeOfBirth" class="field-input" style="background:#ffffff;" type="time" value="' +
          escapeHtml(state.timeOfBirth) +
          '" /></div>' +
          '<div><label class="field-label" for="bk-pob">Place of Birth *</label><input id="bk-pob" data-f="placeOfBirth" class="field-input" style="background:#ffffff;" type="text" required value="' +
          escapeHtml(state.placeOfBirth) +
          '" placeholder="City, State / Country" /></div>' +
          '<div><label class="field-label" for="bk-gender">Gender (Optional)</label><select id="bk-gender" data-f="gender" class="field-input" style="background:#ffffff;"><option value="">Optional</option><option value="Male"' +
          (state.gender === "Male" ? " selected" : "") +
          '>Male</option><option value="Female"' +
          (state.gender === "Female" ? " selected" : "") +
          '>Female</option><option value="Other"' +
          (state.gender === "Other" ? " selected" : "") +
          ">Other</option></select></div></div></div>";

      const handoff = waHref
        ? '<div class="info-tile info-tile-mint mt-4"><p style="margin:0;font-weight:700;color:#006b4b;">WhatsApp Booking Message Prepared!</p><p class="lux-card-text">Please send the message inside WhatsApp (' +
          WHATSAPP_DISPLAY +
          '). Confirmation is separate and subject to availability.</p><div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1rem;"><a class="btn-primary btn-sm" href="' +
          waHref +
          '" target="_blank" rel="noopener noreferrer">Open WhatsApp Now</a><button type="button" id="bk-copy" class="btn-secondary btn-sm">Copy Booking Message</button></div></div>'
        : "";

      const step3Html =
        '<form id="bk-form" novalidate style="padding:clamp(1.15rem,3vw,1.85rem);" class="space-y-4">' +
        (err
          ? '<div role="alert" style="padding:0.85rem 1rem;border-radius:12px;background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;font-size:14px;font-weight:600;">' +
            escapeHtml(err) +
            "</div>"
          : "") +
        birthSectionHtml +
        '<div class="bk-panel space-y-4">' +
        '<div><h3 class="lux-heading" style="margin:0;font-size:1.15rem;">Your Contact &amp; <span class="accent">Preferred Timing</span></h3></div>' +
        '<div class="grid-2">' +
        '<div style="grid-column:1/-1;"><label class="field-label" for="bk-name">Your Full Name *</label><input id="bk-name" data-f="fullName" class="field-input" style="background:#ffffff;" type="text" autocomplete="name" required value="' +
        escapeHtml(state.fullName) +
        '" placeholder="Enter your full name" /></div>' +
        '<div><label class="field-label" for="bk-wa">WhatsApp Number *</label><input id="bk-wa" data-f="whatsappNumber" class="field-input" style="background:#ffffff;" type="tel" autocomplete="tel" required value="' +
        escapeHtml(state.whatsappNumber) +
        '" placeholder="+91 98765 43210" /></div>' +
        '<div><label class="field-label" for="bk-email">Email Address (Optional)</label><input id="bk-email" data-f="email" class="field-input" style="background:#ffffff;" type="email" autocomplete="email" value="' +
        escapeHtml(state.email) +
        '" placeholder="you@example.com" /></div>' +
        '<div><label class="field-label" for="bk-country">Country *</label><input id="bk-country" data-f="country" class="field-input" style="background:#ffffff;" type="text" autocomplete="country-name" required value="' +
        escapeHtml(state.country) +
        '" placeholder="e.g. India, UK, UAE" /></div>' +
        '<div><label class="field-label" for="bk-city">City *</label><input id="bk-city" data-f="city" class="field-input" style="background:#ffffff;" type="text" required value="' +
        escapeHtml(state.city) +
        '" placeholder="e.g. Chennai, London, Singapore" /></div>' +
        '<div><label class="field-label" for="bk-date">Preferred Date *</label><input id="bk-date" data-f="preferredDate" class="field-input" style="background:#ffffff;" type="date" min="' +
        todayStr +
        '" required value="' +
        escapeHtml(state.preferredDate) +
        '" /></div>' +
        '<div><label class="field-label" for="bk-slot">Preferred Time *</label><select id="bk-slot" data-f="preferredTime" class="field-input" style="background:#ffffff;" required><option value="">— Select time window —</option>' +
        SLOTS.map(function (sl) {
          return (
            '<option value="' +
            escapeHtml(sl) +
            '"' +
            (state.preferredTime === sl ? " selected" : "") +
            ">" +
            escapeHtml(sl) +
            "</option>"
          );
        }).join("") +
        "</select></div></div></div>" +
        '<div class="bk-panel space-y-4">' +
        '<div><label class="field-label" for="bk-q">' +
        (couple ? "Relationship / Compatibility Question *" : "Specific Question or Concern *") +
        '</label><textarea id="bk-q" data-f="question" rows="3" class="field-input" style="background:#ffffff;" required placeholder="Briefly share what you would like to discuss.">' +
        escapeHtml(state.question) +
        "</textarea></div>" +
        '<div><label class="field-label" for="bk-add">Additional Information (Optional)</label><textarea id="bk-add" data-f="additionalInfo" rows="2" class="field-input" style="background:#ffffff;" placeholder="Any extra context or time zone notes.">' +
        escapeHtml(state.additionalInfo) +
        "</textarea></div>" +
        '<label style="display:flex;align-items:flex-start;gap:10px;padding:0.9rem 1rem;border-radius:12px;border:1px solid rgba(9,47,38,0.16);background:#ffffff;font-size:13.5px;color:#0c261f;cursor:pointer;">' +
        '<input type="checkbox" data-f="whatsappConsent"' +
        (state.whatsappConsent ? " checked" : "") +
        ' style="margin-top:3px;accent-color:#079e69;" />' +
        "<span>I consent to share these details via WhatsApp with <strong>josiyar.in®</strong> (" +
        WHATSAPP_DISPLAY +
        "). I understand opening WhatsApp does not automatically confirm an appointment—confirmation is subject to availability.</span></label>" +
        handoff +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.85rem;padding-top:0.5rem;">' +
        '<button type="button" id="bk-step3-back" class="btn-secondary btn-sm">&larr; Back</button>' +
        '<button type="submit" class="btn-primary">Confirm &amp; Send on WhatsApp &rarr;</button>' +
        "</div></div></form>";

      bookingHost.innerHTML =
        '<div class="form-card" style="padding:0;overflow:hidden;">' +
        topBarHtml +
        step3Html +
        "</div>";

      const backSvcBtn = document.getElementById("bk-back-svc");
      if (backSvcBtn) {
        backSvcBtn.addEventListener("click", function () {
          step = 1;
          render(null, null);
        });
      }
      const step3Back = document.getElementById("bk-step3-back");
      if (step3Back) {
        step3Back.addEventListener("click", function () {
          step = 2;
          render(null, null);
        });
      }

      bookingHost.querySelectorAll("[data-f]").forEach(function (el) {
        const key = el.getAttribute("data-f");
        const evt =
          el.type === "checkbox" || el.type === "radio" || el.tagName === "SELECT"
            ? "change"
            : "input";
        el.addEventListener(evt, function () {
          if (el.type === "checkbox") state[key] = Boolean(el.checked);
          else state[key] = el.value;
        });
      });

      const copyBtn = document.getElementById("bk-copy");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(formatMsg()).then(function () {
              copyBtn.textContent = "Copied!";
            });
          }
        });
      }

      const form = document.getElementById("bk-form");
      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          const eMsg = validateAll();
          if (eMsg) return render(eMsg, null);
          const href = buildWhatsAppUrl(formatMsg());
          render(null, href);
          window.open(href, "_blank", "noopener,noreferrer");
        });
      }
    }

    render(null, null);
  }

  /* 9. Contact Enquiry Form (contact.html) */
  const ctForm = document.getElementById("contact-enquiry-form");
  if (ctForm) {
    let type = "General Consultation Enquiry";
    const typeBtns = ctForm.querySelectorAll("[data-enquiry-type]");
    const errBox = ctForm.querySelector("[data-contact-error]");
    const resBox = ctForm.querySelector("[data-contact-result]");

    typeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        type = btn.getAttribute("data-enquiry-type") || type;
        typeBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });

    ctForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = (document.getElementById("ct-name") || {}).value || "";
      const phone = (document.getElementById("ct-phone") || {}).value || "";
      const loc = (document.getElementById("ct-loc") || {}).value || "";
      const msg = (document.getElementById("ct-msg") || {}).value || "";
      const consent = ctForm.querySelector('input[type="checkbox"]');

      function fail(text) {
        if (errBox) {
          errBox.textContent = text;
          errBox.hidden = false;
        }
      }
      if (!name.trim()) return fail("Please enter your full name.");
      if (!phone.trim()) return fail("Please enter your WhatsApp or phone number.");
      if (!loc.trim()) return fail("Please enter your city and country.");
      if (!msg.trim()) return fail("Please enter your enquiry message.");
      if (consent && !consent.checked)
        return fail("Please confirm consent to send via WhatsApp.");
      if (errBox) errBox.hidden = true;

      const text = [
        "CONTACT ENQUIRY – " + type.toUpperCase() + " – JOSIYAR.IN®",
        "",
        "Name: " + name.trim(),
        "WhatsApp / Contact: " + phone.trim(),
        "Location: " + loc.trim(),
        "",
        "Message:",
        msg.trim(),
      ].join("\n");
      const href = buildWhatsAppUrl(text);
      if (resBox) {
        resBox.hidden = false;
        const a = resBox.querySelector("a");
        if (a) a.href = href;
        const cb = resBox.querySelector("button");
        if (cb) {
          cb.onclick = function () {
            if (navigator.clipboard) {
              navigator.clipboard.writeText(text).then(function () {
                cb.textContent = "Copied!";
              });
            }
          };
        }
      }
      window.open(href, "_blank", "noopener,noreferrer");
    });
  }
})();
