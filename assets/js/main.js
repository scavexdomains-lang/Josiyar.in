/* josiyar.in® – The Guru of Kaliyuga | Vanilla JS Progressive Enhancement */
(function () {
  "use strict";

  const WHATSAPP_E164 = "919363065266";
  const WHATSAPP_DISPLAY = "+91 93630 65266";

  function buildWhatsAppUrl(message) {
    const text =
      message ||
      "Namaste josiyar.in®, I would like to enquire about booking a private astrology consultation.";
    return "https://wa.me/" + WHATSAPP_E164 + "?text=" + encodeURIComponent(text);
  }

  /* =========================================================================
     1. DYNAMIC COPYRIGHT YEAR
  ========================================================================= */
  document.querySelectorAll("[data-current-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* =========================================================================
     2. DESKTOP SERVICES DROPDOWN
  ========================================================================= */
  const desktopDropdownWrap = document.querySelector("[data-desktop-services]");
  if (desktopDropdownWrap) {
    const triggerBtn = desktopDropdownWrap.querySelector("[data-services-toggle]");
    const panel = desktopDropdownWrap.querySelector("[data-services-panel]");
    let closeTimer = null;

    function setDropdown(open) {
      if (!panel || !triggerBtn) return;
      panel.hidden = !open;
      triggerBtn.setAttribute("aria-expanded", open ? "true" : "false");
      const icon = triggerBtn.querySelector("svg");
      if (icon) {
        icon.style.transform = open ? "rotate(180deg)" : "";
      }
    }

    desktopDropdownWrap.addEventListener("mouseenter", function () {
      if (closeTimer) clearTimeout(closeTimer);
      setDropdown(true);
    });

    desktopDropdownWrap.addEventListener("mouseleave", function () {
      closeTimer = setTimeout(function () {
        setDropdown(false);
      }, 150);
    });

    if (triggerBtn) {
      triggerBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const isOpen = triggerBtn.getAttribute("aria-expanded") === "true";
        setDropdown(!isOpen);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setDropdown(false);
    });

    document.addEventListener("click", function (e) {
      if (!desktopDropdownWrap.contains(e.target)) {
        setDropdown(false);
      }
    });
  }

  /* =========================================================================
     3. MOBILE NAVIGATION DRAWER (<dialog>)
  ========================================================================= */
  const drawer = document.getElementById("mobile-nav-drawer");
  const openDrawerBtn = document.querySelector('[aria-controls="mobile-nav-drawer"]');
  const closeDrawerBtn = drawer
    ? drawer.querySelector('[aria-label="Close navigation menu"]')
    : null;

  if (drawer && openDrawerBtn) {
    function openDrawer() {
      if (!drawer.open && typeof drawer.showModal === "function") {
        drawer.showModal();
        openDrawerBtn.setAttribute("aria-expanded", "true");
      }
    }

    function closeDrawer() {
      if (drawer.open) {
        drawer.close();
      }
      openDrawerBtn.setAttribute("aria-expanded", "false");
    }

    openDrawerBtn.addEventListener("click", openDrawer);
    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener("click", closeDrawer);
    }

    drawer.addEventListener("click", function (e) {
      if (e.target === drawer) closeDrawer();
    });

    drawer.addEventListener("close", function () {
      openDrawerBtn.setAttribute("aria-expanded", "false");
    });

    const mobileSvcBtn = drawer.querySelector("[data-mobile-services-toggle]");
    const mobileSvcList = drawer.querySelector("[data-mobile-services-list]");
    if (mobileSvcBtn && mobileSvcList) {
      mobileSvcBtn.addEventListener("click", function () {
        const expanded = mobileSvcBtn.getAttribute("aria-expanded") === "true";
        mobileSvcBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
        mobileSvcList.hidden = expanded;
        const icon = mobileSvcBtn.querySelector("svg");
        if (icon) {
          icon.style.transform = expanded ? "" : "rotate(180deg)";
        }
      });
    }
  }

  /* =========================================================================
     4. SUBTLE SCROLL REVEAL & INTERACTIVE PILLAR TABS
  ========================================================================= */
  const pillarTabHost = document.querySelector("[data-pillar-tabs]");
  if (pillarTabHost) {
    const pTabs = pillarTabHost.querySelectorAll("[data-pillar-tab]");
    const pPanels = pillarTabHost.querySelectorAll("[data-pillar-panel]");
    pTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const idx = tab.getAttribute("data-pillar-tab");
        pTabs.forEach(function (t) {
          const active = t === tab;
          t.setAttribute("aria-selected", active ? "true" : "false");
          t.className = active
            ? "px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all bg-white text-[#006B4B] border-b-2 border-[#079E69]"
            : "px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all text-[#465A53] hover:text-[#092F26]";
        });
        pPanels.forEach(function (panel) {
          const show = panel.getAttribute("data-pillar-panel") === idx;
          panel.hidden = !show;
        });
      });
    });
  }

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealEls = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach(function (el) {
      el.classList.add("reveal-pending");
      observer.observe(el);
    });
  } else {
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("is-revealed");
    });
  }

  /* =========================================================================
     5. KNOWLEDGE CENTRE CATEGORY FILTERING & SEARCH (HOME + ARCHIVE)
  ========================================================================= */
  const KNOWLEDGE_DATA = [
    {
      slug: "venus-and-rahu-in-kaliyuga-philosophy",
      title: "Venus (Sukra) and Rahu in the Philosophy of josiyar.in®",
      category: "Venus and Rahu",
      readingTime: "5 min read",
      publishedDate: "2026-11-18",
      featured: true,
      excerpt:
        "How Senthilbalaji.P frames Venus as Guru of Kaliyuga and Rahu as King of Kaliyuga to help seekers balance ambition, harmony, and prosperity.",
      image: "/images/editorial/planetary-philosophy.jpg",
      imageAlt:
        "Sculpted gold orbital rings cradling luminous pearl-gold and obsidian-emerald spheres",
    },
    {
      slug: "foundations-of-vedic-astrology",
      title: "Foundations of Vedic Astrology: Clarity for Important Decisions",
      category: "Vedic Astrology",
      readingTime: "6 min read",
      publishedDate: "2026-11-10",
      excerpt:
        "How classical Jyotisha principles frame natal charts, planetary periods, and personal reflection without fatalism.",
      image: "/images/editorial/vedic-manuscripts.jpg",
      imageAlt:
        "Traditional South Indian palm-leaf manuscripts beside a lit brass oil lamp",
    },
    {
      slug: "siddhar-bogar-heritage-and-palani-tradition",
      title: "Siddhar Bogar, Navapashana & the Sanjeevi Mantra Lineage",
      category: "Siddhar Bogar",
      readingTime: "6 min read",
      publishedDate: "2026-11-02",
      excerpt:
        "Exploring the sacred lineage of Siddhar Bogar, the 64,000-herb Palani Murugan Navapashana tradition, and reverence for Sukrachariyar.",
      image: "/images/editorial/siddhar-herbal.jpg",
      imageAlt:
        "Carved bronze ritual vessel, sandalwood, turmeric, and dried botanicals on stone",
    },
    {
      slug: "vedic-numerology-names-and-numbers",
      title: "Vedic Numerology: Exploring Name Harmony and Birth Numbers",
      category: "Vedic Numerology",
      readingTime: "4 min read",
      publishedDate: "2026-10-25",
      excerpt:
        "How traditional Vedic numerology relates birth dates and phonetic name patterns to personal and commercial reflection.",
      image: "/images/editorial/vedic-numerology.jpg",
      imageAlt:
        "Engraved brass geometric grid tablet and handmade paper on emerald leather",
    },
    {
      slug: "understanding-planetary-interpretations",
      title: "Understanding Planetary Interpretations Beyond Fear-Based Myths",
      category: "Planetary Interpretations",
      readingTime: "5 min read",
      publishedDate: "2026-10-18",
      excerpt:
        "Why responsible Vedic consultation focuses on balance, awareness, and nuance rather than alarming labels.",
      image: "/images/editorial/hero-armillary.jpg",
      imageAlt: "Antique brass armillary sphere on dark emerald velvet and star charts",
    },
    {
      slug: "marriage-compatibility-beyond-scores",
      title: "Marriage Compatibility: Looking Beyond Mechanical Point Scores",
      category: "Marriage Compatibility",
      readingTime: "5 min read",
      publishedDate: "2026-10-11",
      excerpt:
        "Why thoughtful traditional marriage matching examines emotional temperament, communication, and planetary timing—not software totals alone.",
      image: "/images/editorial/marriage-harmony.jpg",
      imageAlt:
        "Deep emerald silk with gold zari border, lit brass lamps, and jasmine",
    },
    {
      slug: "career-and-business-astrology-timing",
      title: "Career & Business Astrology: Reflecting on Transitions and Timing",
      category: "Career and Business Astrology",
      readingTime: "5 min read",
      publishedDate: "2026-10-03",
      excerpt:
        "How professionals, entrepreneurs, and public figures use traditional astrological perspective alongside strategic planning.",
      image: "/images/editorial/business-wealth.jpg",
      imageAlt:
        "Antique brass compass, dividers, and dark emerald jade seal on cream parchment",
    },
    {
      slug: "traditional-gemology-responsible-approach",
      title: "Traditional Gemology: A Measured Approach to Planetary Gemstones",
      category: "Gemology",
      readingTime: "4 min read",
      publishedDate: "2026-09-24",
      excerpt:
        "Why traditional Vedic gemology emphasises individual horoscope suitability before recommending any gemstone.",
      image: "/images/editorial/sacred-remedies.jpg",
      imageAlt:
        "Natural emerald and yellow sapphire beside rudraksha beads and brass kalasha",
    },
    {
      slug: "prasanna-astrology-when-a-question-arises",
      title: "Prasanna Astrology: Seeking Clarity When a Specific Question Arises",
      category: "Prasanna Astrology",
      readingTime: "4 min read",
      publishedDate: "2026-09-15",
      excerpt:
        "An overview of horary Prasanna consultation and why it remains invaluable when birth times are unavailable or decisions are immediate.",
      image: "/images/editorial/prasanna-oracle.jpg",
      imageAlt:
        "White cowrie shells, aged brass bowl, and sandalwood beads on emerald velvet",
    },
    {
      slug: "personalised-traditional-remedies",
      title: "Traditional Remedies: Simple, Personalised Spiritual Alignment",
      category: "Traditional Remedies",
      readingTime: "5 min read",
      publishedDate: "2026-09-06",
      excerpt:
        "How josiyar.in® frames traditional mantra disciplines, spiritual habits, and personalised guidance for everyday life.",
      image: "/images/editorial/health-vitality.jpg",
      imageAlt: "Brass mortar and pestle, copper vessel, and tulsi leaves on travertine",
    },
  ];

  // 5a. Homepage Knowledge Preview Tabs
  const homeKcTabs = document.querySelectorAll(
    '[aria-label="Filter Knowledge Centre articles by category"] button[role="tab"]'
  );
  if (homeKcTabs.length > 0) {
    const homeContainer = homeKcTabs[0].closest(".space-y-8");
    const cardsGrid = homeContainer
      ? homeContainer.querySelector(".lg\\:col-span-7")
      : null;

    function updateTabAppearance(tabs, activeBtn) {
      tabs.forEach(function (btn) {
        const isSelected = btn === activeBtn;
        btn.setAttribute("aria-selected", isSelected ? "true" : "false");
        if (isSelected) {
          btn.className =
            "rounded-full px-3.5 py-2 text-xs font-medium transition-colors min-h-[38px] bg-[#079E69] text-white shadow-sm";
        } else {
          btn.className =
            "rounded-full px-3.5 py-2 text-xs font-medium transition-colors min-h-[38px] bg-white text-[#465A53] border border-[#092F26]/12 hover:border-[#D5AD3F] hover:text-[#092F26]";
        }
      });
    }

    homeKcTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        updateTabAppearance(homeKcTabs, tab);
        const cat = tab.textContent.trim();
        if (!cardsGrid) return;
        const items =
          cat === "All"
            ? KNOWLEDGE_DATA.filter(function (a) {
                return !a.featured;
              }).slice(0, 4)
            : KNOWLEDGE_DATA.filter(function (a) {
                return a.category === cat;
              }).slice(0, 4);

        cardsGrid.innerHTML = items
          .map(function (article) {
            return (
              '<article class="card-elevated group flex flex-col justify-between rounded-2xl bg-white border border-[#092F26]/10 hover:border-[#D5AD3F] p-5 sm:p-6">' +
              "<div>" +
              '<div class="flex items-center justify-between gap-2 text-[11px] text-[#465A53]">' +
              '<span class="font-semibold uppercase tracking-[0.12em] text-[#006B4B]">' +
              article.category +
              "</span>" +
              "<span>" +
              article.readingTime +
              "</span>" +
              "</div>" +
              '<h3 class="mt-2.5 font-serif text-xl font-semibold text-[#092F26] leading-snug group-hover:text-[#006B4B] transition-colors">' +
              '<a href="/knowledge-centre/' +
              article.slug +
              '">' +
              article.title +
              "</a></h3>" +
              '<p class="mt-2.5 text-sm text-[#465A53] leading-relaxed line-clamp-3">' +
              article.excerpt +
              "</p></div>" +
              '<div class="mt-5 pt-3 border-t border-[#092F26]/10 flex items-center justify-between text-xs">' +
              '<span class="text-[#465A53]">' +
              article.publishedDate +
              "</span>" +
              '<a href="/knowledge-centre/' +
              article.slug +
              '" class="inline-flex items-center gap-1 font-semibold text-[#006B4B] group-hover:translate-x-0.5 transition-transform"><span>Read &rarr;</span></a>' +
              "</div></article>"
            );
          })
          .join("");
      });
    });
  }

  // 5b. Knowledge Centre Archive Search & Tabs
  const kcSearch = document.getElementById("kc-search");
  const kcTabs = document.querySelectorAll(
    '[aria-label="Article Categories"] button[role="tab"]'
  );
  if (kcSearch || kcTabs.length > 0) {
    const archiveRoot = (kcSearch || kcTabs[0]).closest(".space-y-12");
    const gridWrap = archiveRoot
      ? archiveRoot.querySelector(".space-y-6 .grid")
      : null;
    const countLabel = archiveRoot
      ? archiveRoot.querySelector(".space-y-6 > div:first-child span")
      : null;
    let activeCategory = "All";

    function renderArchive() {
      const q = kcSearch ? kcSearch.value.trim().toLowerCase() : "";
      const list = KNOWLEDGE_DATA.filter(function (a) {
        const catOk = activeCategory === "All" || a.category === activeCategory;
        if (!catOk) return false;
        if (!q) return true;
        return (
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
        );
      });

      if (countLabel) {
        countLabel.innerHTML =
          "Showing <strong>" +
          list.length +
          "</strong> " +
          (list.length === 1 ? "article" : "articles") +
          (activeCategory !== "All" ? " in " + activeCategory : "");
      }

      if (!gridWrap) return;
      if (list.length === 0) {
        gridWrap.innerHTML =
          '<div class="col-span-full rounded-sm bg-white border border-[#092F26]/15 p-12 text-center space-y-3">' +
          '<p class="font-serif text-2xl text-[#092F26]">No matching articles found.</p>' +
          '<p class="text-sm text-[#465A53]">Try clearing your search query or selecting another Knowledge Centre category.</p>' +
          "</div>";
        return;
      }

      gridWrap.innerHTML = list
        .map(function (article) {
          return (
            '<article class="card-elevated group rounded-2xl bg-white border border-[#092F26]/10 hover:border-[#D5AD3F] overflow-hidden flex flex-col justify-between">' +
            "<div>" +
            '<div class="relative aspect-[16/10] overflow-hidden">' +
            '<img src="' +
            article.image +
            '" alt="' +
            article.imageAlt +
            '" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />' +
            "</div>" +
            '<div class="p-6">' +
            '<div class="flex items-center justify-between gap-2 text-[11px] text-[#465A53]">' +
            '<span class="font-semibold uppercase tracking-[0.12em] text-[#006B4B]">' +
            article.category +
            "</span>" +
            "<span>" +
            article.readingTime +
            "</span></div>" +
            '<h3 class="mt-3 font-serif text-2xl font-semibold text-[#092F26] group-hover:text-[#006B4B] leading-snug transition-colors">' +
            '<a href="/knowledge-centre/' +
            article.slug +
            '">' +
            article.title +
            "</a></h3>" +
            '<p class="mt-2.5 text-sm text-[#465A53] leading-relaxed">' +
            article.excerpt +
            "</p></div></div>" +
            '<div class="px-6 py-4 border-t border-[#092F26]/10 flex items-center justify-between text-xs">' +
            '<span class="text-[#465A53]">' +
            article.publishedDate +
            "</span>" +
            '<a href="/knowledge-centre/' +
            article.slug +
            '" class="inline-flex items-center gap-1 font-semibold text-[#006B4B]">Read &rarr;</a>' +
            "</div></article>"
          );
        })
        .join("");
    }

    if (kcSearch) {
      kcSearch.addEventListener("input", renderArchive);
    }

    kcTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activeCategory = tab.textContent.trim();
        kcTabs.forEach(function (btn) {
          const isSelected = btn === tab;
          btn.setAttribute("aria-selected", isSelected ? "true" : "false");
          btn.className = isSelected
            ? "rounded-full px-3.5 py-2 text-xs font-medium transition-colors min-h-[38px] bg-[#079E69] text-white shadow-sm"
            : "rounded-full px-3.5 py-2 text-xs font-medium transition-colors min-h-[38px] bg-[#FAF8F1] text-[#465A53] border border-[#092F26]/12 hover:border-[#D5AD3F] hover:text-[#092F26]";
        });
        renderArchive();
      });
    });
  }

  /* =========================================================================
     6. ARTICLE SHARE COPY LINK BUTTON
  ========================================================================= */
  document.querySelectorAll("[data-copy-article-url]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const url = window.location.href;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () {
          const label = btn.querySelector("span");
          if (label) {
            label.textContent = "Copied";
            setTimeout(function () {
              label.textContent = "Copy Link";
            }, 2200);
          }
        });
      }
    });
  });

  /* =========================================================================
     7. 5-STEP WHATSAPP BOOKING WIZARD (book.html)
  ========================================================================= */
  const bookingHost = document.getElementById("booking-wizard-host");
  if (bookingHost) {
    const params = new URLSearchParams(window.location.search);
    const initialService = params.get("service") || "";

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
      "Other Enquiry",
    ];

    const METHODS = [
      "Online Consultation",
      "Phone Consultation",
      "WhatsApp Consultation",
      "In-Person Consultation (subject to availability)",
    ];

    const TIME_SLOTS = [
      "Morning (09:00 AM – 12:00 PM IST)",
      "Afternoon (12:00 PM – 03:30 PM IST)",
      "Evening (04:00 PM – 07:30 PM IST)",
      "Late Evening / International Time Zone (Coordinate on WhatsApp)",
    ];

    const STEP_TITLES = [
      "Personal Information",
      "Select Consultation",
      "Appointment Preferences",
      "Birth Details & Questions",
      "Review & Submit",
    ];

    const todayStr = new Date().toISOString().split("T")[0];
    let currentStep = 1;

    const state = {
      fullName: "",
      whatsappNumber: "",
      email: "",
      country: "",
      city: "",
      category: CATEGORIES.includes(initialService) ? initialService : "",
      preferredDate: "",
      preferredTime: "",
      method: "Online Consultation",
      dateOfBirth: "",
      timeOfBirth: "",
      placeOfBirth: "",
      gender: "",
      question: "",
      additionalInfo: "",
      whatsappConsent: false,
    };

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function formatWhatsAppMessage() {
      const lines = [
        "NEW CONSULTATION BOOKING – JOSIYAR.IN®",
        "",
        "Personal Details:",
        "Name: " + state.fullName.trim(),
        "WhatsApp: " + state.whatsappNumber.trim(),
        "Email: " + (state.email.trim() || "Not provided"),
        "",
        "Location:",
        "Country: " + state.country.trim(),
        "City: " + state.city.trim(),
        "",
        "Consultation:",
        "Service: " + state.category,
        "Method: " + state.method,
        "Preferred Date: " + state.preferredDate,
        "Preferred Time: " + state.preferredTime,
        "",
        "Birth Details:",
        "Date of Birth: " + state.dateOfBirth,
        "Time of Birth: " + (state.timeOfBirth.trim() || "Not provided / Unknown"),
        "Place of Birth: " + state.placeOfBirth.trim(),
      ];
      if (state.gender) lines.push("Gender: " + state.gender);
      lines.push(
        "",
        "Consultation Question:",
        state.question.trim(),
        "",
        "Additional Information:",
        state.additionalInfo.trim() || "None",
        "",
        "Source: josiyar.in®",
        "",
        "Please review this appointment request and confirm availability."
      );
      return lines.join("\n");
    }

    function validateStep(stepNum) {
      if (stepNum === 1) {
        if (!state.fullName.trim()) return "Please enter your full name.";
        if (!state.whatsappNumber.trim() || state.whatsappNumber.trim().length < 7)
          return "Please enter a valid WhatsApp number with country code.";
        if (
          state.email.trim() &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())
        )
          return "Please enter a valid email address or leave it blank.";
        if (!state.country.trim()) return "Please enter your country.";
        if (!state.city.trim()) return "Please enter your city.";
      }
      if (stepNum === 2) {
        if (!state.category) return "Please select a consultation category.";
        if (!state.method) return "Please choose a consultation method.";
      }
      if (stepNum === 3) {
        if (!state.preferredDate) return "Please choose a preferred appointment date.";
        if (!state.preferredTime) return "Please choose a preferred time window.";
      }
      if (stepNum === 4) {
        if (!state.dateOfBirth) return "Please provide your date of birth.";
        if (!state.placeOfBirth.trim()) return "Please enter your place of birth.";
        if (!state.question.trim())
          return "Please briefly describe your specific question or concern.";
      }
      if (stepNum === 5) {
        if (!state.whatsappConsent)
          return "Please confirm your consent to share these booking details through WhatsApp.";
      }
      return null;
    }

    function renderWizard(errorMsg, submittedHref) {
      const progressHtml = STEP_TITLES.map(function (title, idx) {
        const sId = idx + 1;
        const isCurrent = sId === currentStep;
        const isDone = sId < currentStep;
        const badgeCls = isCurrent
          ? "bg-[#079E69] text-white shadow-sm"
          : isDone
          ? "bg-[#006B4B] text-white"
          : "bg-white text-[#465A53] border border-[#092F26]/15";
        const textCls = isCurrent
          ? "text-[#006B4B] font-semibold"
          : isDone
          ? "text-[#092F26]"
          : "text-[#465A53]";
        const lineCls = isDone ? "bg-[#079E69]" : "bg-[#092F26]/10";

        return (
          '<li ' +
          (isCurrent ? 'aria-current="step" ' : "") +
          'class="flex flex-col items-start gap-1.5">' +
          '<div class="flex items-center gap-2 w-full">' +
          '<span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ' +
          badgeCls +
          '">' +
          (isDone ? "✓" : sId) +
          "</span>" +
          '<div class="h-px flex-1 hidden sm:block ' +
          lineCls +
          '"></div></div>' +
          '<span class="text-[11px] leading-tight hidden md:block ' +
          textCls +
          '">' +
          title +
          "</span></li>"
        );
      }).join("");

      let bodyHtml = "";
      if (currentStep === 1) {
        bodyHtml =
          '<div class="space-y-6">' +
          '<div><h2 tabindex="-1" class="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26] focus:outline-none">Step 01 — Personal Information</h2>' +
          '<p class="mt-1.5 text-sm text-[#465A53]">Enter your contact and location details so appointment coordination can account for your time zone.</p></div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-5">' +
          '<div class="sm:col-span-2"><label for="bk-fullName" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Full Name <span class="text-[#b91c1c]">*</span></label>' +
          '<input id="bk-fullName" data-field="fullName" type="text" autocomplete="name" required value="' +
          escapeHtml(state.fullName) +
          '" placeholder="Enter your full name" class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]" /></div>' +
          '<div><label for="bk-whatsapp" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">WhatsApp Number <span class="text-[#b91c1c]">*</span></label>' +
          '<input id="bk-whatsapp" data-field="whatsappNumber" type="tel" autocomplete="tel" inputmode="tel" required value="' +
          escapeHtml(state.whatsappNumber) +
          '" placeholder="e.g. +91 98765 43210" class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]" />' +
          '<p class="mt-1 text-xs text-[#465A53]">Include country code for international enquiries.</p></div>' +
          '<div><label for="bk-email" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Email Address <span class="font-normal text-[#465A53]">(Optional)</span></label>' +
          '<input id="bk-email" data-field="email" type="email" autocomplete="email" autocorrect="off" autocapitalize="none" spellcheck="false" value="' +
          escapeHtml(state.email) +
          '" placeholder="you@example.com" class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]" /></div>' +
          '<div><label for="bk-country" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Country <span class="text-[#b91c1c]">*</span></label>' +
          '<input id="bk-country" data-field="country" type="text" autocomplete="country-name" required value="' +
          escapeHtml(state.country) +
          '" placeholder="e.g. India, United Kingdom, UAE" class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]" /></div>' +
          '<div><label for="bk-city" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">City <span class="text-[#b91c1c]">*</span></label>' +
          '<input id="bk-city" data-field="city" type="text" autocomplete="address-level2" required value="' +
          escapeHtml(state.city) +
          '" placeholder="e.g. Chennai, London, Singapore" class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]" /></div>' +
          "</div></div>";
      } else if (currentStep === 2) {
        const catOptions =
          '<option value="">— Select a consultation category —</option>' +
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
          }).join("");
        const methodRadios = METHODS.map(function (m) {
          const sel = state.method === m;
          return (
            '<label class="flex items-start gap-3 rounded-sm border p-4 cursor-pointer min-h-[56px] transition-colors ' +
            (sel
              ? "border-[#006B4B] bg-[#006B4B]/5 ring-1 ring-[#006B4B]"
              : "border-[#092F26]/20 hover:border-[#D5AD3F]") +
            '">' +
            '<input type="radio" name="method" data-field="method" value="' +
            escapeHtml(m) +
            '"' +
            (sel ? " checked" : "") +
            ' class="mt-0.5 h-4 w-4 accent-[#006B4B]" />' +
            '<span class="text-sm font-medium text-[#092F26]">' +
            escapeHtml(m) +
            "</span></label>"
          );
        }).join("");

        bodyHtml =
          '<div class="space-y-6">' +
          '<div><h2 tabindex="-1" class="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26] focus:outline-none">Step 02 — Select Consultation</h2>' +
          '<p class="mt-1.5 text-sm text-[#465A53]">Choose your consultation area and preferred mode of communication.</p></div>' +
          '<div><label for="bk-category" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Consultation Category <span class="text-[#b91c1c]">*</span></label>' +
          '<select id="bk-category" data-field="category" required class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]">' +
          catOptions +
          "</select></div>" +
          '<fieldset><legend class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-3">Preferred Consultation Method <span class="text-[#b91c1c]">*</span></legend>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
          methodRadios +
          "</div></fieldset></div>";
      } else if (currentStep === 3) {
        const slotOptions =
          '<option value="">— Select preferred time window —</option>' +
          TIME_SLOTS.map(function (t) {
            return (
              '<option value="' +
              escapeHtml(t) +
              '"' +
              (state.preferredTime === t ? " selected" : "") +
              ">" +
              escapeHtml(t) +
              "</option>"
            );
          }).join("");

        bodyHtml =
          '<div class="space-y-6">' +
          '<div><h2 tabindex="-1" class="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26] focus:outline-none">Step 03 — Appointment Preferences</h2>' +
          '<p class="mt-1.5 text-sm text-[#465A53]">Select your preferred date and time window. Confirmation remains subject to schedule availability.</p></div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-6">' +
          '<div><label for="bk-date" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Preferred Date <span class="text-[#b91c1c]">*</span></label>' +
          '<input id="bk-date" data-field="preferredDate" type="date" min="' +
          todayStr +
          '" required value="' +
          escapeHtml(state.preferredDate) +
          '" class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]" /></div>' +
          '<div><label for="bk-time" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Preferred Time <span class="text-[#b91c1c]">*</span></label>' +
          '<select id="bk-time" data-field="preferredTime" required class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]">' +
          slotOptions +
          "</select></div></div>" +
          '<div class="rounded-sm bg-[#FAF8F1] border border-[#D5AD3F]/30 p-4 text-xs sm:text-sm text-[#465A53]">International clients outside India Standard Time (IST) may select the international time zone option and note their preferred local hours in Step 04.</div>' +
          "</div>";
      } else if (currentStep === 4) {
        bodyHtml =
          '<div class="space-y-6">' +
          '<div><h2 tabindex="-1" class="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26] focus:outline-none">Step 04 — Birth Details &amp; Questions</h2>' +
          '<p class="mt-1.5 text-sm text-[#465A53]">Accurate birth details support horoscope interpretation. If your exact birth time is unknown, leave Time of Birth blank—Prasanna or numerology context can still be discussed.</p></div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-5">' +
          '<div><label for="bk-dob" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Date of Birth <span class="text-[#b91c1c]">*</span></label>' +
          '<input id="bk-dob" data-field="dateOfBirth" type="date" autocomplete="bday" required value="' +
          escapeHtml(state.dateOfBirth) +
          '" class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]" /></div>' +
          '<div><label for="bk-tob" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Time of Birth <span class="font-normal text-[#465A53]">(Optional)</span></label>' +
          '<input id="bk-tob" data-field="timeOfBirth" type="time" value="' +
          escapeHtml(state.timeOfBirth) +
          '" class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]" /></div>' +
          '<div><label for="bk-pob" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Place of Birth <span class="text-[#b91c1c]">*</span></label>' +
          '<input id="bk-pob" data-field="placeOfBirth" type="text" required value="' +
          escapeHtml(state.placeOfBirth) +
          '" placeholder="City, State / Country" class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]" /></div>' +
          '<div><label for="bk-gender" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Gender <span class="font-normal text-[#465A53]">(Optional)</span></label>' +
          '<select id="bk-gender" data-field="gender" class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 min-h-[48px] text-[#0F241E]">' +
          '<option value="">Prefer not to say / Optional</option>' +
          '<option value="Male"' +
          (state.gender === "Male" ? " selected" : "") +
          ">Male</option>" +
          '<option value="Female"' +
          (state.gender === "Female" ? " selected" : "") +
          ">Female</option>" +
          '<option value="Other"' +
          (state.gender === "Other" ? " selected" : "") +
          ">Other</option></select></div>" +
          '<div class="sm:col-span-2"><label for="bk-question" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Specific Question or Concern <span class="text-[#b91c1c]">*</span></label>' +
          '<textarea id="bk-question" data-field="question" rows="4" required placeholder="Briefly share the focus of your consultation (e.g., marriage compatibility, business decision, career transition, or a specific question)." class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 text-[#0F241E]">' +
          escapeHtml(state.question) +
          "</textarea></div>" +
          '<div class="sm:col-span-2"><label for="bk-additional" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#092F26] mb-1.5">Additional Information <span class="font-normal text-[#465A53]">(Optional)</span></label>' +
          '<textarea id="bk-additional" data-field="additionalInfo" rows="2" placeholder="Optional partner birth details for matching, preferred local time zone, or context." class="form-field-input w-full rounded-sm border border-[#092F26]/25 bg-[#FAF8F1]/60 px-4 py-3 text-[#0F241E]">' +
          escapeHtml(state.additionalInfo) +
          "</textarea></div>" +
          "</div></div>";
      } else {
        const handoffBox = submittedHref
          ? '<div class="rounded-sm border border-[#079E69]/40 bg-[#079E69]/10 p-5 space-y-3">' +
            '<div class="text-[#006B4B] font-semibold text-sm">WhatsApp Booking Message Prepared — Complete Sending in WhatsApp</div>' +
            '<p class="text-xs sm:text-sm text-[#0F241E]">If WhatsApp did not open automatically, use the direct button below or copy the formatted message to send to ' +
            WHATSAPP_DISPLAY +
            ". Your appointment is confirmed only once acknowledged by our team.</p>" +
            '<div class="flex flex-wrap gap-3 pt-1">' +
            '<a href="' +
            submittedHref +
            '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-sm bg-[#006B4B] hover:bg-[#092F26] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em]">Open WhatsApp Now</a>' +
            '<button type="button" id="bk-copy-msg" class="inline-flex items-center gap-2 rounded-sm border border-[#092F26]/25 bg-white hover:bg-[#FAF8F1] text-[#092F26] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em]">Copy Booking Message</button>' +
            "</div></div>"
          : "";

        bodyHtml =
          '<div class="space-y-6">' +
          '<div><h2 tabindex="-1" class="font-serif text-2xl sm:text-3xl font-semibold text-[#092F26] focus:outline-none">Step 05 — Review &amp; Submit via WhatsApp</h2>' +
          '<p class="mt-1.5 text-sm text-[#465A53]">Review your consultation summary carefully before opening WhatsApp to send your request to ' +
          WHATSAPP_DISPLAY +
          ".</p></div>" +
          '<div class="rounded-sm bg-[#FAF8F1] border border-[#D5AD3F]/40 p-5 sm:p-6"><div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">' +
          '<div><span class="text-[11px] uppercase tracking-[0.14em] text-[#465A53] block">Personal Details</span>' +
          '<p class="font-medium text-[#092F26] mt-0.5">' +
          escapeHtml(state.fullName) +
          '</p><p class="text-[#465A53]">' +
          escapeHtml(state.whatsappNumber) +
          "</p>" +
          (state.email
            ? '<p class="text-[#465A53]">' + escapeHtml(state.email) + "</p>"
            : "") +
          '<p class="text-[#465A53]">' +
          escapeHtml(state.city) +
          ", " +
          escapeHtml(state.country) +
          "</p></div>" +
          '<div><span class="text-[11px] uppercase tracking-[0.14em] text-[#465A53] block">Consultation Request</span>' +
          '<p class="font-medium text-[#006B4B] mt-0.5">' +
          escapeHtml(state.category) +
          '</p><p class="text-[#092F26]">' +
          escapeHtml(state.method) +
          '</p><p class="text-[#465A53]">' +
          escapeHtml(state.preferredDate) +
          " • " +
          escapeHtml(state.preferredTime) +
          "</p></div>" +
          '<div><span class="text-[11px] uppercase tracking-[0.14em] text-[#465A53] block">Birth Information</span>' +
          '<p class="text-[#092F26] mt-0.5">DOB: ' +
          escapeHtml(state.dateOfBirth) +
          '</p><p class="text-[#465A53]">Time: ' +
          escapeHtml(state.timeOfBirth || "Not provided") +
          '</p><p class="text-[#465A53]">Place: ' +
          escapeHtml(state.placeOfBirth) +
          "</p>" +
          (state.gender
            ? '<p class="text-[#465A53]">Gender: ' +
              escapeHtml(state.gender) +
              "</p>"
            : "") +
          "</div>" +
          '<div><span class="text-[11px] uppercase tracking-[0.14em] text-[#465A53] block">Consultation Question</span>' +
          '<p class="text-[#092F26] mt-0.5 whitespace-pre-line">' +
          escapeHtml(state.question) +
          "</p>" +
          (state.additionalInfo
            ? '<p class="text-xs text-[#465A53] mt-2">Note: ' +
              escapeHtml(state.additionalInfo) +
              "</p>"
            : "") +
          "</div></div></div>" +
          '<div class="space-y-4">' +
          '<label class="flex items-start gap-3 rounded-sm border border-[#092F26]/20 bg-white p-4 cursor-pointer">' +
          '<input type="checkbox" data-field="whatsappConsent"' +
          (state.whatsappConsent ? " checked" : "") +
          ' class="mt-1 h-4 w-4 accent-[#006B4B] shrink-0" />' +
          '<span class="text-xs sm:text-sm text-[#0F241E] leading-relaxed">I consent to share the submitted consultation and birth details directly through WhatsApp with <strong>josiyar.in®</strong> (' +
          WHATSAPP_DISPLAY +
          '). I understand that my data is formatted locally in my browser, is not stored publicly, and that clicking &ldquo;Confirm Booking&rdquo; opens WhatsApp where I must send the message.</span></label>' +
          '<div class="rounded-sm bg-[#092F26]/5 border border-[#092F26]/15 px-4 py-3 text-xs sm:text-sm text-[#092F26]">' +
          "<strong>Important Confirmation Notice:</strong> Opening WhatsApp does not automatically confirm your appointment. Please press send inside WhatsApp; our coordination desk will review your request and confirm your consultation slot separately, subject to availability.</div>" +
          "</div>" +
          handoffBox +
          "</div>";
      }

      const prevBtn =
        currentStep > 1
          ? '<button type="button" id="bk-prev" class="inline-flex items-center justify-center gap-2 rounded-sm border border-[#092F26]/25 bg-white hover:bg-[#FAF8F1] text-[#092F26] px-5 py-3 min-h-[48px] text-xs font-semibold uppercase tracking-[0.14em]">&larr; Previous Step</button>'
          : '<div class="text-xs text-[#465A53]">Confidential WhatsApp Coordination</div>';

      const nextOrSubmitBtn =
        currentStep < 5
          ? '<button type="button" id="bk-next" class="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[#079E69] hover:bg-[#006B4B] text-white px-7 py-3 min-h-[48px] text-xs font-semibold uppercase tracking-[0.14em] shadow-sm">Continue to Step 0' +
            (currentStep + 1) +
            " &rarr;</button>"
          : '<button type="submit" class="btn-shine inline-flex items-center justify-center gap-2.5 rounded-full bg-[#079E69] hover:bg-[#006B4B] text-white px-8 py-3.5 min-h-[50px] text-xs font-semibold uppercase tracking-[0.16em] shadow-md">Confirm Booking</button>';

      bookingHost.innerHTML =
        '<div class="rounded-2xl bg-[#FFFFFF] border border-[#D5AD3F]/45 shadow-[0_20px_56px_rgba(9,47,38,0.08)] overflow-hidden">' +
        '<nav aria-label="Booking Progress" class="bg-gradient-to-r from-[#FAF8F1] to-[#F2F8F5] px-4 sm:px-8 py-5 border-b border-[#D5AD3F]/35">' +
        '<ol class="grid grid-cols-5 gap-2 sm:gap-4">' +
        progressHtml +
        "</ol>" +
        '<p class="mt-3 text-xs text-[#006B4B] md:hidden font-semibold tracking-wide">Step ' +
        currentStep +
        " of 5 — " +
        STEP_TITLES[currentStep - 1] +
        "</p></nav>" +
        '<form id="bk-form" novalidate class="p-5 sm:p-8 lg:p-10">' +
        (errorMsg
          ? '<div role="alert" class="mb-6 rounded-sm border border-[#b91c1c]/30 bg-[#fef2f2] px-4 py-3 text-sm text-[#991b1b]">' +
            escapeHtml(errorMsg) +
            "</div>"
          : "") +
        bodyHtml +
        '<div class="mt-8 pt-6 border-t border-[#092F26]/10 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">' +
        prevBtn +
        nextOrSubmitBtn +
        "</div></form></div>";

      // Wire field bindings
      bookingHost.querySelectorAll("[data-field]").forEach(function (el) {
        const key = el.getAttribute("data-field");
        const evtName =
          el.type === "checkbox" || el.type === "radio" || el.tagName === "SELECT"
            ? "change"
            : "input";
        el.addEventListener(evtName, function () {
          if (el.type === "checkbox") {
            state[key] = Boolean(el.checked);
          } else {
            state[key] = el.value;
            if (el.type === "radio") {
              renderWizard(null, null);
            }
          }
        });
      });

      const prevEl = document.getElementById("bk-prev");
      if (prevEl) {
        prevEl.addEventListener("click", function () {
          currentStep = Math.max(1, currentStep - 1);
          renderWizard(null, null);
          const h = bookingHost.querySelector("h2");
          if (h) h.focus();
        });
      }

      const nextEl = document.getElementById("bk-next");
      if (nextEl) {
        nextEl.addEventListener("click", function () {
          const err = validateStep(currentStep);
          if (err) {
            renderWizard(err, null);
            return;
          }
          currentStep = Math.min(5, currentStep + 1);
          renderWizard(null, null);
          const h = bookingHost.querySelector("h2");
          if (h) h.focus();
        });
      }

      const copyBtn = document.getElementById("bk-copy-msg");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(formatWhatsAppMessage()).then(function () {
              copyBtn.textContent = "Copied!";
              setTimeout(function () {
                copyBtn.textContent = "Copy Booking Message";
              }, 2200);
            });
          }
        });
      }

      const formEl = document.getElementById("bk-form");
      if (formEl) {
        formEl.addEventListener("submit", function (e) {
          e.preventDefault();
          for (let i = 1; i <= 5; i += 1) {
            const err = validateStep(i);
            if (err) {
              currentStep = i;
              renderWizard(err, null);
              return;
            }
          }
          const href = buildWhatsAppUrl(formatWhatsAppMessage());
          renderWizard(null, href);
          window.open(href, "_blank", "noopener,noreferrer");
        });
      }
    }

    renderWizard(null, null);
  }

  /* =========================================================================
     8. CONTACT ENQUIRY FORM (contact.html)
  ========================================================================= */
  const contactForm = document.getElementById("contact-enquiry-form");
  if (contactForm) {
    let selectedEnquiryType = "General Consultation Enquiry";
    const typeButtons = contactForm.querySelectorAll("[data-enquiry-type]");
    const alertBox = contactForm.querySelector("[data-contact-error]");
    const resultBox = contactForm.querySelector("[data-contact-result]");

    typeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedEnquiryType = btn.getAttribute("data-enquiry-type") || selectedEnquiryType;
        typeButtons.forEach(function (b) {
          const active = b === btn;
          b.className = active
            ? "rounded-sm border px-3 py-2.5 text-xs font-medium text-left transition-colors border-[#006B4B] bg-[#006B4B] text-white"
            : "rounded-sm border px-3 py-2.5 text-xs font-medium text-left transition-colors border-[#092F26]/20 bg-[#FAF8F1] text-[#092F26] hover:border-[#D5AD3F]";
        });
      });
    });

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = (document.getElementById("ct-name") || {}).value || "";
      const phone = (document.getElementById("ct-phone") || {}).value || "";
      const loc = (document.getElementById("ct-loc") || {}).value || "";
      const msg = (document.getElementById("ct-msg") || {}).value || "";
      const consent = contactForm.querySelector('input[type="checkbox"]');

      function showErr(text) {
        if (alertBox) {
          alertBox.textContent = text;
          alertBox.hidden = false;
        }
      }

      if (!name.trim()) return showErr("Please enter your name.");
      if (!phone.trim()) return showErr("Please enter your WhatsApp or contact number.");
      if (!loc.trim()) return showErr("Please enter your city and country.");
      if (!msg.trim()) return showErr("Please enter your enquiry message.");
      if (consent && !consent.checked) {
        return showErr("Please confirm consent to send this enquiry via WhatsApp.");
      }

      if (alertBox) alertBox.hidden = true;

      const formatted = [
        "CONTACT ENQUIRY – " + selectedEnquiryType.toUpperCase() + " – JOSIYAR.IN®",
        "",
        "Name: " + name.trim(),
        "WhatsApp / Contact: " + phone.trim(),
        "Location: " + loc.trim(),
        "",
        "Message:",
        msg.trim(),
        "",
        "Source: josiyar.in® Contact Page",
      ].join("\n");

      const href = buildWhatsAppUrl(formatted);
      if (resultBox) {
        resultBox.hidden = false;
        const link = resultBox.querySelector("a");
        if (link) link.href = href;
        const copyBtn = resultBox.querySelector("button");
        if (copyBtn) {
          copyBtn.onclick = function () {
            if (navigator.clipboard) {
              navigator.clipboard.writeText(formatted).then(function () {
                copyBtn.textContent = "Copied";
                setTimeout(function () {
                  copyBtn.textContent = "Copy Message";
                }, 2000);
              });
            }
          };
        }
      }
      window.open(href, "_blank", "noopener,noreferrer");
    });
  }
})();
