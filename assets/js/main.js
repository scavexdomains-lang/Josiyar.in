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
      title: "Siddhar Bogar, Navapashana & the Sanjeevi Mantra Lineage",
      category: "Siddhar Bogar",
      readingTime: "6 min read",
      date: "2026-11-02",
      excerpt:
        "Exploring the sacred lineage of Siddhar Bogar, the 64,000-herb Palani Murugan Navapashana tradition, and reverence for Sukrachariyar.",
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
        "How josiyar.in® designs easy-to-follow, personalised remedies rooted in Siddhar Bogar’s sacred wisdom.",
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

  /* 8. User-Friendly 4-Step WhatsApp Booking Wizard (book.html) */
  const bookingHost = document.getElementById("booking-wizard-host");
  if (bookingHost) {
    const params = new URLSearchParams(window.location.search);
    const rawService = (params.get("service") || "").trim();

    const CATEGORIES = [
      "Vedic Numerology",
      "Prasanna Astrology",
      "Gemology",
      "Psychology",
      "Face Reading Prasannam",
      "Marriage Consultation",
      "Career & Business",
      "Love & Relationships",
      "Wealth & Property",
      "Health Astrology",
      "Horoscope and Birth Chart Services",
      "Health and Longevity Astrology",
      "Education and Children Astrology",
      "Financial and Property Astrology",
      "Muhurtham and Auspicious Timing",
      "Vedic Astrology Specialised Services",
      "Dosha Analysis and Traditional Remedies",
      "Horoscope and Child Birth Chart Services",
      "Planetary Transit Consultation",
      "Other Enquiry",
    ];
    const POPULAR_CATEGORIES = [
      "Marriage Consultation",
      "Love & Relationships",
      "Career & Business",
      "Vedic Numerology",
      "Prasanna Astrology",
      "Gemology",
      "Horoscope and Birth Chart Services",
      "Wealth & Property",
    ];
    const SERVICE_ALIASES = {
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
    const TITLES = [
      "Select Service",
      "Contact & Timing",
      "Birth Details",
      "Review & Send",
    ];

    function isCoupleService(cat) {
      return cat === "Marriage Consultation" || cat === "Love & Relationships";
    }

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

    function validate(n) {
      if (n === 1) {
        if (!state.category) return "Please select a consultation service to continue.";
        if (!state.method) return "Please choose a consultation method.";
      }
      if (n === 2) {
        if (!state.fullName.trim()) return "Please enter your full name.";
        if (!state.whatsappNumber.trim() || state.whatsappNumber.trim().length < 7)
          return "Please enter a valid WhatsApp number with country code.";
        if (state.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim()))
          return "Please enter a valid email address or leave it blank.";
        if (!state.country.trim()) return "Please enter your country.";
        if (!state.city.trim()) return "Please enter your city.";
        if (!state.preferredDate) return "Please choose a preferred date.";
        if (!state.preferredTime) return "Please choose a preferred time window.";
      }
      if (n === 3) {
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
        if (!state.question.trim()) return "Please briefly describe your question or concern.";
      }
      if (n === 4 && !state.whatsappConsent) {
        return "Please confirm consent to share your details via WhatsApp.";
      }
      return null;
    }

    function render(err, waHref) {
      const couple = isCoupleService(state.category);
      const progress = TITLES.map(function (t, i) {
        const s = i + 1;
        const active = s === step;
        const done = s < step;
        const bg = active ? "#079e69" : done ? "#006b4b" : "#ffffff";
        const fg = active || done ? "#ffffff" : "#465b54";
        const bd = active || done ? "#006b4b" : "rgba(9,47,38,0.18)";
        return (
          '<li style="display:flex;flex-direction:column;gap:6px;"' +
          (active ? ' aria-current="step"' : "") +
          ">" +
          '<div style="display:flex;align-items:center;gap:8px;">' +
          '<span style="width:30px;height:30px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-family:var(--font-display);font-size:11px;font-weight:700;background:' +
          bg +
          ";color:" +
          fg +
          ";border:1.5px solid " +
          bd +
          ';flex-shrink:0;">' +
          (done ? "✓" : s) +
          "</span>" +
          '<span style="height:2px;flex:1;background:' +
          (done ? "#079e69" : "rgba(9,47,38,0.1)") +
          ';"></span></div>' +
          '<span style="font-size:11.5px;font-weight:' +
          (active ? "700" : "500") +
          ";color:" +
          (active ? "#006b4b" : "#465b54") +
          ';">' +
          t +
          "</span></li>"
        );
      }).join("");

      const selectedBanner = state.category
        ? '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.9rem 1.25rem;background:linear-gradient(90deg,#eef8f4,#faf8f1);border-bottom:1px solid rgba(7,158,105,0.22);">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;font-size:13.5px;color:#092f26;">' +
          '<span style="display:inline-flex;align-items:center;padding:0.2rem 0.6rem;border-radius:999px;background:#079e69;color:#ffffff;font-size:10.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">Selected Service</span>' +
          '<strong style="color:#006b4b;">' +
          escapeHtml(state.category) +
          "</strong>" +
          '<span style="color:#465b54;">&bull; ' +
          escapeHtml(state.method) +
          "</span>" +
          (couple
            ? '<span style="display:inline-flex;align-items:center;padding:0.18rem 0.55rem;border-radius:999px;background:#fff7e0;border:1px solid rgba(213,173,63,0.5);color:#7a5b0c;font-size:11px;font-weight:600;">Both Partners Required</span>'
            : "") +
          "</div>" +
          (step > 1
            ? '<button type="button" id="bk-change-svc" style="background:none;border:0;padding:0.2rem 0.4rem;font-size:12.5px;font-weight:700;color:#006b4b;text-decoration:underline;cursor:pointer;">Change Service</button>'
            : "") +
          "</div>"
        : '<div style="padding:0.85rem 1.25rem;background:#fffbeb;border-bottom:1px solid rgba(213,173,63,0.35);font-size:13.5px;color:#7a5b0c;font-weight:600;">No service selected yet — please choose your consultation service below to begin.</div>';

      let fields = "";
      if (step === 1) {
        fields =
          '<h2 tabindex="-1" class="lux-heading" style="margin-top:0;">Step 01 — Choose Your Consultation Service</h2>' +
          '<p class="text-muted mt-1 mb-3">Tap a popular service below or select from all 19 specialised services, then choose how you would like to consult.</p>' +
          '<div class="space-y-4">' +
          '<div><span class="field-label">Quick Select Popular Services</span><div style="display:flex;flex-wrap:wrap;gap:0.55rem;margin-top:0.35rem;">' +
          POPULAR_CATEGORIES.map(function (c) {
            const sel = state.category === c;
            return (
              '<button type="button" data-quick-cat="' +
              escapeHtml(c) +
              '" style="padding:0.52rem 0.9rem;border-radius:999px;font-size:13px;font-weight:600;cursor:pointer;transition:all 0.2s ease;border:1.5px solid ' +
              (sel ? "#079e69" : "rgba(9,47,38,0.16)") +
              ";background:" +
              (sel ? "#079e69" : "#ffffff") +
              ";color:" +
              (sel ? "#ffffff" : "#092f26") +
              ';">' +
              escapeHtml(c) +
              "</button>"
            );
          }).join("") +
          "</div></div>" +
          '<div><label class="field-label" for="bk-cat">Or Choose from All Services *</label><select id="bk-cat" data-f="category" class="field-input" required><option value="">— Select a consultation service —</option>' +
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
          '<fieldset style="border:0;padding:0;margin:0;"><legend class="field-label">Preferred Consultation Method *</legend><div class="grid-2">' +
          METHODS.map(function (m) {
            const sel = state.method === m;
            return (
              '<label style="display:flex;align-items:flex-start;gap:10px;padding:14px 16px;border-radius:12px;border:1.5px solid ' +
              (sel ? "#079e69" : "rgba(9,47,38,0.16)") +
              ";background:" +
              (sel ? "#eef8f4" : "#ffffff") +
              ';cursor:pointer;font-size:14px;font-weight:600;color:#092f26;">' +
              '<input type="radio" name="method" data-f="method" value="' +
              escapeHtml(m) +
              '"' +
              (sel ? " checked" : "") +
              ' style="margin-top:3px;accent-color:#079e69;" />' +
              "<span>" +
              escapeHtml(m) +
              "</span></label>"
            );
          }).join("") +
          "</div></fieldset></div>";
      } else if (step === 2) {
        fields =
          '<h2 tabindex="-1" class="lux-heading" style="margin-top:0;">Step 02 — Your Contact &amp; Preferred Timing</h2>' +
          '<p class="text-muted mt-1 mb-3">Tell us how to reach you on WhatsApp and when you prefer to have your session.</p>' +
          '<div class="grid-2">' +
          '<div style="grid-column:1/-1;"><label class="field-label" for="bk-name">Full Name *</label><input id="bk-name" data-f="fullName" class="field-input" type="text" autocomplete="name" required value="' +
          escapeHtml(state.fullName) +
          '" placeholder="Enter your full name" /></div>' +
          '<div><label class="field-label" for="bk-wa">WhatsApp Number *</label><input id="bk-wa" data-f="whatsappNumber" class="field-input" type="tel" autocomplete="tel" required value="' +
          escapeHtml(state.whatsappNumber) +
          '" placeholder="+91 98765 43210" /></div>' +
          '<div><label class="field-label" for="bk-email">Email Address (Optional)</label><input id="bk-email" data-f="email" class="field-input" type="email" autocomplete="email" value="' +
          escapeHtml(state.email) +
          '" placeholder="you@example.com" /></div>' +
          '<div><label class="field-label" for="bk-country">Country *</label><input id="bk-country" data-f="country" class="field-input" type="text" autocomplete="country-name" required value="' +
          escapeHtml(state.country) +
          '" placeholder="e.g. India, UK, UAE" /></div>' +
          '<div><label class="field-label" for="bk-city">City *</label><input id="bk-city" data-f="city" class="field-input" type="text" required value="' +
          escapeHtml(state.city) +
          '" placeholder="e.g. Chennai, London, Singapore" /></div>' +
          '<div><label class="field-label" for="bk-date">Preferred Date *</label><input id="bk-date" data-f="preferredDate" class="field-input" type="date" min="' +
          todayStr +
          '" required value="' +
          escapeHtml(state.preferredDate) +
          '" /></div>' +
          '<div><label class="field-label" for="bk-slot">Preferred Time *</label><select id="bk-slot" data-f="preferredTime" class="field-input" required><option value="">— Select time window —</option>' +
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
          "</select></div></div>";
      } else if (step === 3) {
        if (couple) {
          fields =
            '<h2 tabindex="-1" class="lux-heading" style="margin-top:0;">Step 03 — Male &amp; Female Birth Details</h2>' +
            '<p class="text-muted mt-1 mb-3">For <strong>' +
            escapeHtml(state.category) +
            '</strong>, please enter the birth details of both the Male and Female persons below. Leave birth time blank if unknown.</p>' +
            '<div class="grid-2">' +
            '<div class="info-tile" style="background:#faf8f1;border-color:rgba(213,173,63,0.45);">' +
            '<h3 class="lux-card-title" style="color:#006b4b;margin-bottom:0.85rem;">Male Person Details</h3>' +
            '<div class="space-y-4">' +
            '<div><label class="field-label" for="bk-m-name">Full Name *</label><input id="bk-m-name" data-f="maleName" class="field-input" type="text" required value="' +
            escapeHtml(state.maleName) +
            '" placeholder="Male person full name" /></div>' +
            '<div><label class="field-label" for="bk-m-dob">Date of Birth *</label><input id="bk-m-dob" data-f="maleDob" class="field-input" type="date" required value="' +
            escapeHtml(state.maleDob) +
            '" /></div>' +
            '<div><label class="field-label" for="bk-m-tob">Time of Birth (Optional)</label><input id="bk-m-tob" data-f="maleTob" class="field-input" type="time" value="' +
            escapeHtml(state.maleTob) +
            '" /></div>' +
            '<div><label class="field-label" for="bk-m-pob">Place of Birth *</label><input id="bk-m-pob" data-f="malePob" class="field-input" type="text" required value="' +
            escapeHtml(state.malePob) +
            '" placeholder="City, State / Country" /></div>' +
            "</div></div>" +
            '<div class="info-tile" style="background:#eef8f4;border-color:rgba(7,158,105,0.35);">' +
            '<h3 class="lux-card-title" style="color:#006b4b;margin-bottom:0.85rem;">Female Person Details</h3>' +
            '<div class="space-y-4">' +
            '<div><label class="field-label" for="bk-f-name">Full Name *</label><input id="bk-f-name" data-f="femaleName" class="field-input" type="text" required value="' +
            escapeHtml(state.femaleName) +
            '" placeholder="Female person full name" /></div>' +
            '<div><label class="field-label" for="bk-f-dob">Date of Birth *</label><input id="bk-f-dob" data-f="femaleDob" class="field-input" type="date" required value="' +
            escapeHtml(state.femaleDob) +
            '" /></div>' +
            '<div><label class="field-label" for="bk-f-tob">Time of Birth (Optional)</label><input id="bk-f-tob" data-f="femaleTob" class="field-input" type="time" value="' +
            escapeHtml(state.femaleTob) +
            '" /></div>' +
            '<div><label class="field-label" for="bk-f-pob">Place of Birth *</label><input id="bk-f-pob" data-f="femalePob" class="field-input" type="text" required value="' +
            escapeHtml(state.femalePob) +
            '" placeholder="City, State / Country" /></div>' +
            "</div></div>" +
            '<div style="grid-column:1/-1;"><label class="field-label" for="bk-q">Relationship / Compatibility Question *</label><textarea id="bk-q" data-f="question" rows="3" class="field-input" required placeholder="Briefly share what you would like to discuss (e.g. marriage matching, compatibility, timing).">' +
            escapeHtml(state.question) +
            "</textarea></div>" +
            '<div style="grid-column:1/-1;"><label class="field-label" for="bk-add">Additional Information (Optional)</label><textarea id="bk-add" data-f="additionalInfo" rows="2" class="field-input" placeholder="Any extra context or time zone notes.">' +
            escapeHtml(state.additionalInfo) +
            "</textarea></div></div>";
        } else {
          fields =
            '<h2 tabindex="-1" class="lux-heading" style="margin-top:0;">Step 03 — Birth Details &amp; Questions</h2>' +
            '<p class="text-muted mt-1 mb-3">If your exact birth time is unknown, leave it blank—Prasanna or numerology context can still be discussed.</p>' +
            '<div class="grid-2">' +
            '<div><label class="field-label" for="bk-dob">Date of Birth *</label><input id="bk-dob" data-f="dateOfBirth" class="field-input" type="date" required value="' +
            escapeHtml(state.dateOfBirth) +
            '" /></div>' +
            '<div><label class="field-label" for="bk-tob">Time of Birth (Optional)</label><input id="bk-tob" data-f="timeOfBirth" class="field-input" type="time" value="' +
            escapeHtml(state.timeOfBirth) +
            '" /></div>' +
            '<div><label class="field-label" for="bk-pob">Place of Birth *</label><input id="bk-pob" data-f="placeOfBirth" class="field-input" type="text" required value="' +
            escapeHtml(state.placeOfBirth) +
            '" placeholder="City, State / Country" /></div>' +
            '<div><label class="field-label" for="bk-gender">Gender (Optional)</label><select id="bk-gender" data-f="gender" class="field-input"><option value="">Optional</option><option value="Male"' +
            (state.gender === "Male" ? " selected" : "") +
            '>Male</option><option value="Female"' +
            (state.gender === "Female" ? " selected" : "") +
            '>Female</option><option value="Other"' +
            (state.gender === "Other" ? " selected" : "") +
            ">Other</option></select></div>" +
            '<div style="grid-column:1/-1;"><label class="field-label" for="bk-q">Specific Question or Concern *</label><textarea id="bk-q" data-f="question" rows="4" class="field-input" required placeholder="Briefly share what you would like to discuss.">' +
            escapeHtml(state.question) +
            "</textarea></div>" +
            '<div style="grid-column:1/-1;"><label class="field-label" for="bk-add">Additional Information (Optional)</label><textarea id="bk-add" data-f="additionalInfo" rows="2" class="field-input" placeholder="Any extra context or time zone notes.">' +
            escapeHtml(state.additionalInfo) +
            "</textarea></div></div>";
        }
      } else {
        const handoff = waHref
          ? '<div class="info-tile info-tile-mint mt-4"><p style="margin:0;font-weight:700;color:#006b4b;">WhatsApp Booking Message Prepared!</p><p class="lux-card-text">Please send the message inside WhatsApp (' +
            WHATSAPP_DISPLAY +
            '). Confirmation is separate and subject to availability.</p><div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1rem;"><a class="btn-primary btn-sm" href="' +
            waHref +
            '" target="_blank" rel="noopener noreferrer">Open WhatsApp Now</a><button type="button" id="bk-copy" class="btn-secondary btn-sm">Copy Booking Message</button></div></div>'
          : "";

        const birthSummary = couple
          ? '<div><strong style="color:#006b4b;">Male Person</strong><p style="margin:4px 0 0;">' +
            escapeHtml(state.maleName) +
            "<br/>DOB: " +
            escapeHtml(state.maleDob) +
            "<br/>Time: " +
            escapeHtml(state.maleTob || "Not provided") +
            "<br/>Place: " +
            escapeHtml(state.malePob) +
            "</p></div>" +
            '<div><strong style="color:#006b4b;">Female Person</strong><p style="margin:4px 0 0;">' +
            escapeHtml(state.femaleName) +
            "<br/>DOB: " +
            escapeHtml(state.femaleDob) +
            "<br/>Time: " +
            escapeHtml(state.femaleTob || "Not provided") +
            "<br/>Place: " +
            escapeHtml(state.femalePob) +
            "</p></div>"
          : '<div><strong style="color:#006b4b;">Birth Details</strong><p style="margin:4px 0 0;">DOB: ' +
            escapeHtml(state.dateOfBirth) +
            "<br/>Time: " +
            escapeHtml(state.timeOfBirth || "Not provided") +
            "<br/>Place: " +
            escapeHtml(state.placeOfBirth) +
            "</p></div>";

        fields =
          '<h2 tabindex="-1" class="lux-heading" style="margin-top:0;">Step 04 — Review &amp; Send via WhatsApp</h2>' +
          '<p class="text-muted mt-1 mb-3">Confirm your details before opening WhatsApp (' +
          WHATSAPP_DISPLAY +
          ").</p>" +
          '<div class="info-tile" style="background:#faf8f1;"><div class="grid-2" style="font-size:14px;">' +
          '<div><strong style="color:#006b4b;">Selected Service</strong><p style="margin:4px 0 0;">' +
          escapeHtml(state.category) +
          "<br/>" +
          escapeHtml(state.method) +
          "<br/>" +
          escapeHtml(state.preferredDate + " • " + state.preferredTime) +
          "</p></div>" +
          '<div><strong style="color:#006b4b;">Contact Details</strong><p style="margin:4px 0 0;">' +
          escapeHtml(state.fullName) +
          "<br/>" +
          escapeHtml(state.whatsappNumber) +
          (state.email ? "<br/>" + escapeHtml(state.email) : "") +
          "<br/>" +
          escapeHtml(state.city + ", " + state.country) +
          "</p></div>" +
          birthSummary +
          '<div style="grid-column:1/-1;"><strong style="color:#006b4b;">Question</strong><p style="margin:4px 0 0;">' +
          escapeHtml(state.question) +
          "</p></div></div></div>" +
          '<label style="display:flex;align-items:flex-start;gap:10px;margin-top:1.25rem;padding:1rem;border-radius:12px;border:1px solid rgba(9,47,38,0.16);background:#fff;font-size:13.5px;color:#0c261f;cursor:pointer;">' +
          '<input type="checkbox" data-f="whatsappConsent"' +
          (state.whatsappConsent ? " checked" : "") +
          ' style="margin-top:3px;accent-color:#079e69;" />' +
          "<span>I consent to share these details via WhatsApp with <strong>josiyar.in®</strong> (" +
          WHATSAPP_DISPLAY +
          "). I understand opening WhatsApp does not automatically confirm an appointment—confirmation is subject to availability.</span></label>" +
          handoff;
      }

      bookingHost.innerHTML =
        '<div class="form-card" style="padding:0;overflow:hidden;">' +
        selectedBanner +
        '<nav aria-label="Booking Steps" style="padding:1.25rem 1.5rem;background:linear-gradient(90deg,#faf8f1,#eef8f4);border-bottom:1px solid rgba(213,173,63,0.35);">' +
        '<ol style="list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:0.75rem;">' +
        progress +
        "</ol></nav>" +
        '<form id="bk-form" novalidate style="padding:clamp(1.35rem,3.5vw,2.5rem);">' +
        (err
          ? '<div role="alert" style="margin-bottom:1.25rem;padding:0.85rem 1rem;border-radius:12px;background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;font-size:14px;font-weight:600;">' +
            escapeHtml(err) +
            "</div>"
          : "") +
        fields +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.85rem;margin-top:2rem;padding-top:1.25rem;border-top:1px solid rgba(9,47,38,0.1);">' +
        (step > 1
          ? '<button type="button" id="bk-prev" class="btn-secondary btn-sm">&larr; Previous Step</button>'
          : '<span style="font-size:12.5px;color:#465b54;">Confidential WhatsApp Coordination</span>') +
        (step < 4
          ? '<button type="button" id="bk-next" class="btn-primary">Continue to Step 0' +
            (step + 1) +
            " &rarr;</button>"
          : '<button type="submit" class="btn-primary">Confirm &amp; Send on WhatsApp</button>') +
        "</div></form></div>";

      bookingHost.querySelectorAll("[data-quick-cat]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.category = btn.getAttribute("data-quick-cat");
          render(null, null);
        });
      });

      const changeSvcBtn = document.getElementById("bk-change-svc");
      if (changeSvcBtn) {
        changeSvcBtn.addEventListener("click", function () {
          step = 1;
          render(null, null);
          const h = bookingHost.querySelector("h2");
          if (h) h.focus();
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
          else {
            state[key] = el.value;
            if (el.type === "radio" || key === "category") render(null, null);
          }
        });
      });

      const prevBtn = document.getElementById("bk-prev");
      if (prevBtn) {
        prevBtn.addEventListener("click", function () {
          step = Math.max(1, step - 1);
          render(null, null);
          const h = bookingHost.querySelector("h2");
          if (h) h.focus();
        });
      }

      const nextBtn = document.getElementById("bk-next");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          const eMsg = validate(step);
          if (eMsg) return render(eMsg, null);
          step = Math.min(4, step + 1);
          render(null, null);
          const h = bookingHost.querySelector("h2");
          if (h) h.focus();
        });
      }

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
          for (let i = 1; i <= 4; i += 1) {
            const eMsg = validate(i);
            if (eMsg) {
              step = i;
              return render(eMsg, null);
            }
          }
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
