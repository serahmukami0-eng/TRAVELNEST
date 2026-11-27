/**
 * TRAVELNEST — Main Application Controller
 * Initializes shared layout and wires interactive logic for each page module:
 * Home, About, Destinations, Packages, Booking, Gallery, Contact, Auth, and Admin.
 */

import { DESTINATIONS, HERO_IMAGE, PACKAGES, TESTIMONIALS } from "./data.js";
import {
  clearSession,
  deleteBooking,
  ensureSeedData,
  getBookings,
  getInquiries,
  getSession,
  getUsers,
  loginUser,
  normalizeRole,
  registerUser,
  saveBooking,
  saveInquiry,
  saveNewsletterEmail,
  updateBookingStatus
} from "./storage.js";
import {
  bindImageFallbacks,
  escapeHtml,
  formatKes,
  isValidEmail,
  isValidPhone,
  renderFooter,
  renderHeader,
  renderMediaFrame,
  showToast
} from "./ui.js";

/* ==================== Shared Card Renderers ==================== */

function createDestinationCardHtml(dest) {
  return `
    <article class="card">
      ${renderMediaFrame(dest.image, `${dest.name}, ${dest.location}`, dest.name)}
      <div class="card-body">
        <div class="card-meta">
          <span>${escapeHtml(dest.location)}</span>
          <span aria-hidden="true">&middot;</span>
          <span>${escapeHtml(dest.category)}</span>
        </div>
        <h3 class="card-title">${escapeHtml(dest.name)}</h3>
        <p class="card-desc">${escapeHtml(dest.description)}</p>
        <div class="card-footer">
          <div class="price-block">
            <span class="price-label">Estimated from</span>
            <span class="price-value">${formatKes(dest.estimatedPriceKes)}</span>
          </div>
          <a href="booking.html?destination=${encodeURIComponent(dest.id)}" class="btn btn-navy btn-sm">
            Book Trip
          </a>
        </div>
      </div>
    </article>
  `;
}

function createPackageCardHtml(pkg) {
  const dest = DESTINATIONS.find((d) => d.id === pkg.destinationId);
  const imgPath = dest ? dest.image : HERO_IMAGE;

  return `
    <article class="card">
      ${renderMediaFrame(imgPath, `${pkg.name} in ${pkg.destinationName}`, pkg.destinationName)}
      <div class="card-body">
        <div class="card-meta">
          <span>${escapeHtml(pkg.destinationName)}</span>
          <span aria-hidden="true">&middot;</span>
          <span class="tabular-nums">${pkg.days} Days / ${pkg.nights} Nights</span>
          <span aria-hidden="true">&middot;</span>
          <span>${escapeHtml(pkg.category)}</span>
        </div>
        <h3 class="card-title">${escapeHtml(pkg.name)}</h3>
        <ul class="package-details-list">
          <li><strong>Activities:</strong> <span>${escapeHtml(pkg.activities)}</span></li>
          <li><strong>Stay:</strong> <span>${escapeHtml(pkg.accommodation)}</span></li>
        </ul>
        <div class="card-footer">
          <div class="price-block">
            <span class="price-label">Per Traveller</span>
            <span class="price-value">${formatKes(pkg.priceKes)}</span>
          </div>
          <a href="booking.html?package=${encodeURIComponent(pkg.id)}" class="btn btn-primary btn-sm">
            Book Now
          </a>
        </div>
      </div>
    </article>
  `;
}

/* ==================== 1. Home Page ==================== */

function initHomePage() {
  const heroBg = document.getElementById("hero-bg-image");
  if (heroBg) {
    heroBg.src = HERO_IMAGE;
  }

  // Hero destination search form redirects to destinations.html with query parameters
  const heroForm = document.getElementById("hero-search-form");
  if (heroForm) {
    heroForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = document.getElementById("hero-search-input")?.value.trim() || "";
      const category = document.getElementById("hero-category-select")?.value || "all";
      const params = new URLSearchParams();
      if (query) params.set("q", query);
      if (category && category !== "all") params.set("category", category);
      window.location.href = `destinations.html${params.toString() ? `?${params.toString()}` : ""}`;
    });
  }

  // Featured destinations (6 items)
  const featuredContainer = document.getElementById("featured-destinations-grid");
  if (featuredContainer) {
    const featured = DESTINATIONS.filter((d) => d.featured).slice(0, 6);
    featuredContainer.innerHTML = featured.map(createDestinationCardHtml).join("");
    bindImageFallbacks(featuredContainer);
  }

  // Popular packages (3 items)
  const popularContainer = document.getElementById("popular-packages-grid");
  if (popularContainer) {
    const popular = PACKAGES.filter((p) => p.popular).slice(0, 3);
    popularContainer.innerHTML = popular.map(createPackageCardHtml).join("");
    bindImageFallbacks(popularContainer);
  }

  // Customer testimonials
  const testimonialsContainer = document.getElementById("testimonials-grid");
  if (testimonialsContainer) {
    testimonialsContainer.innerHTML = TESTIMONIALS.map(
      (item) => `
      <article class="testimonial-card">
        <p class="testimonial-quote">&ldquo;${escapeHtml(item.quote)}&rdquo;</p>
        <div class="testimonial-author">
          <div class="testimonial-name">${escapeHtml(item.name)}</div>
          <div class="testimonial-trip">${escapeHtml(item.role)} &middot; ${escapeHtml(item.trip)}</div>
        </div>
      </article>
    `
    ).join("");
  }

  // Newsletter form validation and LocalStorage persistence
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterFeedback = document.getElementById("newsletter-feedback");
  if (newsletterForm && newsletterEmail && newsletterFeedback) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = newsletterEmail.value.trim();
      newsletterFeedback.className = "notice-banner";
      newsletterFeedback.hidden = false;

      if (!isValidEmail(email)) {
        newsletterEmail.classList.add("is-invalid");
        newsletterFeedback.classList.add("notice-danger");
        newsletterFeedback.textContent = "Please enter a valid email address to subscribe.";
        return;
      }

      newsletterEmail.classList.remove("is-invalid");
      const result = saveNewsletterEmail(email);
      newsletterFeedback.classList.add("notice-success");
      newsletterFeedback.textContent = result.alreadySubscribed
        ? `${email} is already subscribed to TravelNest seasonal updates.`
        : `Thank you! ${email} has been subscribed to TravelNest route updates.`;
      newsletterForm.reset();
    });
  }
}

/* ==================== 3. Destinations Page ==================== */

function initDestinationsPage() {
  const grid = document.getElementById("destinations-grid");
  const searchInput = document.getElementById("dest-search-input");
  const regionSelect = document.getElementById("dest-region-select");
  const countLabel = document.getElementById("dest-results-count");
  const filterButtons = document.querySelectorAll("[data-dest-category]");

  if (!grid) return;

  const urlParams = new URLSearchParams(window.location.search);
  let activeCategory = urlParams.get("category") || "all";
  let searchQuery = urlParams.get("q") || "";
  let activeRegion = "all";

  if (searchInput && searchQuery) {
    searchInput.value = searchQuery;
  }

  const syncButtons = () => {
    filterButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.destCategory === activeCategory);
    });
  };

  const renderList = () => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = DESTINATIONS.filter((dest) => {
      const matchesCat = activeCategory === "all" || dest.category === activeCategory;
      const matchesRegion = activeRegion === "all" || dest.region === activeRegion;
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.location.toLowerCase().includes(q) ||
        dest.description.toLowerCase().includes(q) ||
        dest.category.toLowerCase().includes(q);
      return matchesCat && matchesRegion && matchesQuery;
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${DESTINATIONS.length} destinations`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No matching destinations found</h3>
          <p>Try clearing your search keyword or switching category filters.</p>
          <button type="button" id="reset-dest-filters" class="btn btn-navy btn-sm">Reset Filters</button>
        </div>
      `;
      document.getElementById("reset-dest-filters")?.addEventListener("click", () => {
        activeCategory = "all";
        activeRegion = "all";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        if (regionSelect) regionSelect.value = "all";
        syncButtons();
        renderList();
      });
      return;
    }

    grid.innerHTML = filtered.map(createDestinationCardHtml).join("");
    bindImageFallbacks(grid);
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.destCategory || "all";
      syncButtons();
      renderList();
    });
  });

  searchInput?.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderList();
  });

  regionSelect?.addEventListener("change", (event) => {
    activeRegion = event.target.value;
    renderList();
  });

  syncButtons();
  renderList();
}

/* ==================== 4. Tour Packages Page ==================== */

function initPackagesPage() {
  const grid = document.getElementById("packages-grid");
  const filterButtons = document.querySelectorAll("[data-pkg-category]");
  const sortSelect = document.getElementById("pkg-sort-select");
  const countLabel = document.getElementById("pkg-results-count");

  if (!grid) return;

  let activeCategory = "all";
  let sortMode = "featured";

  const renderPackages = () => {
    let list = PACKAGES.filter(
      (pkg) => activeCategory === "all" || pkg.category === activeCategory
    );

    if (sortMode === "price-asc") {
      list = [...list].sort((a, b) => a.priceKes - b.priceKes);
    } else if (sortMode === "price-desc") {
      list = [...list].sort((a, b) => b.priceKes - a.priceKes);
    } else if (sortMode === "days-asc") {
      list = [...list].sort((a, b) => a.days - b.days);
    }

    if (countLabel) {
      countLabel.textContent = `Showing ${list.length} tour package${list.length === 1 ? "" : "s"}`;
    }

    grid.innerHTML = list.map(createPackageCardHtml).join("");
    bindImageFallbacks(grid);
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.pkgCategory || "all";
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPackages();
    });
  });

  sortSelect?.addEventListener("change", (event) => {
    sortMode = event.target.value;
    renderPackages();
  });

  renderPackages();
}

/* ==================== 5. Booking System Page ==================== */

function initBookingPage() {
  const form = document.getElementById("booking-form");
  if (!form) return;

  const nameInput = document.getElementById("bk-name");
  const emailInput = document.getElementById("bk-email");
  const phoneInput = document.getElementById("bk-phone");
  const destSelect = document.getElementById("bk-destination");
  const pkgSelect = document.getElementById("bk-package");
  const dateInput = document.getElementById("bk-date");
  const travellersInput = document.getElementById("bk-travellers");

  const sumDest = document.getElementById("summary-destination");
  const sumPkg = document.getElementById("summary-package");
  const sumUnit = document.getElementById("summary-unit-price");
  const sumTravellers = document.getElementById("summary-travellers");
  const sumTotal = document.getElementById("summary-total-cost");

  const formCard = document.getElementById("booking-form-card");
  const confirmCard = document.getElementById("booking-confirmation-card");
  const recentBookingsList = document.getElementById("recent-local-bookings");

  // Minimum travel date = today
  const todayStr = new Date().toISOString().split("T")[0];
  if (dateInput) {
    dateInput.min = todayStr;
    if (!dateInput.value) {
      const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0];
      dateInput.value = nextWeek;
    }
  }

  // Prefill customer name/email if logged in
  const session = getSession();
  if (session) {
    if (nameInput && !nameInput.value) nameInput.value = session.name;
    if (emailInput && !emailInput.value) emailInput.value = session.email;
  }

  // Populate Destination dropdown
  destSelect.innerHTML =
    `<option value="">Select a destination...</option>` +
    DESTINATIONS.map(
      (d) => `<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)} (${escapeHtml(d.location)})</option>`
    ).join("");

  // Populate Package dropdown (optionally filtered or sorted with matching destination first)
  const populatePackages = (selectedDestId) => {
    const sorted = [...PACKAGES].sort((a, b) => {
      if (a.destinationId === selectedDestId && b.destinationId !== selectedDestId) return -1;
      if (b.destinationId === selectedDestId && a.destinationId !== selectedDestId) return 1;
      return a.priceKes - b.priceKes;
    });

    pkgSelect.innerHTML =
      `<option value="">Select a tour package...</option>` +
      sorted
        .map(
          (p) =>
            `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} — ${escapeHtml(
              p.destinationName
            )} (${formatKes(p.priceKes)})</option>`
        )
        .join("");
  };

  populatePackages("");

  // Check URL parameters (?package=... or ?destination=...)
  const params = new URLSearchParams(window.location.search);
  const prePkgId = params.get("package");
  const preDestId = params.get("destination");

  if (prePkgId) {
    const matchedPkg = PACKAGES.find((p) => p.id === prePkgId);
    if (matchedPkg) {
      destSelect.value = matchedPkg.destinationId;
      populatePackages(matchedPkg.destinationId);
      pkgSelect.value = matchedPkg.id;
    }
  } else if (preDestId) {
    const matchedDest = DESTINATIONS.find((d) => d.id === preDestId);
    if (matchedDest) {
      destSelect.value = matchedDest.id;
      populatePackages(matchedDest.id);
      const firstPkg = PACKAGES.find((p) => p.destinationId === matchedDest.id);
      if (firstPkg) pkgSelect.value = firstPkg.id;
    }
  }

  // Recalculate and update live summary panel
  const updateCostSummary = () => {
    const selectedDest = DESTINATIONS.find((d) => d.id === destSelect.value);
    const selectedPkg = PACKAGES.find((p) => p.id === pkgSelect.value);
    const travellers = Math.max(1, parseInt(travellersInput.value, 10) || 1);
    const unitPrice = selectedPkg ? selectedPkg.priceKes : 0;
    const total = unitPrice * travellers;

    if (sumDest) sumDest.textContent = selectedDest ? selectedDest.name : "Not selected";
    if (sumPkg) sumPkg.textContent = selectedPkg ? `${selectedPkg.name} (${selectedPkg.days} Days)` : "Not selected";
    if (sumUnit) sumUnit.textContent = formatKes(unitPrice);
    if (sumTravellers) sumTravellers.textContent = `${travellers} Traveller${travellers > 1 ? "s" : ""}`;
    if (sumTotal) sumTotal.textContent = formatKes(total);
  };

  destSelect.addEventListener("change", () => {
    const destId = destSelect.value;
    const currentPkg = PACKAGES.find((p) => p.id === pkgSelect.value);
    populatePackages(destId);
    if (currentPkg && currentPkg.destinationId === destId) {
      pkgSelect.value = currentPkg.id;
    } else {
      const autoPkg = PACKAGES.find((p) => p.destinationId === destId);
      if (autoPkg) pkgSelect.value = autoPkg.id;
    }
    updateCostSummary();
  });

  pkgSelect.addEventListener("change", () => {
    const matchedPkg = PACKAGES.find((p) => p.id === pkgSelect.value);
    if (matchedPkg && destSelect.value !== matchedPkg.destinationId) {
      destSelect.value = matchedPkg.destinationId;
    }
    updateCostSummary();
  });

  travellersInput.addEventListener("input", updateCostSummary);
  updateCostSummary();

  // Helper to show/clear field errors
  const setFieldError = (inputEl, errorId, message) => {
    const errEl = document.getElementById(errorId);
    if (message) {
      inputEl.classList.add("is-invalid");
      if (errEl) {
        errEl.textContent = message;
        errEl.classList.add("is-visible");
      }
      return false;
    }
    inputEl.classList.remove("is-invalid");
    if (errEl) {
      errEl.textContent = "";
      errEl.classList.remove("is-visible");
    }
    return true;
  };

  // Render recent bookings stored in LocalStorage
  const renderRecentBookings = () => {
    if (!recentBookingsList) return;
    const bookings = getBookings().slice(0, 4);
    if (bookings.length === 0) {
      recentBookingsList.innerHTML = `<p style="margin:0;">No saved bookings yet.</p>`;
      return;
    }
    recentBookingsList.innerHTML = bookings
      .map(
        (b) => `
      <div class="summary-line" style="align-items:center;">
        <div>
          <strong class="tabular-nums">${escapeHtml(b.reference)}</strong> &middot; ${escapeHtml(
          b.destinationName
        )}<br />
          <span style="font-size:0.8125rem; color:var(--color-ink-500);">${escapeHtml(
            b.customerName
          )} &middot; ${escapeHtml(b.travelDate)}</span>
        </div>
        <div style="text-align:right;">
          <div class="tabular-nums" style="font-weight:600;">${formatKes(b.totalCostKes)}</div>
          <span class="status-tag status-${escapeHtml(b.status)}">${escapeHtml(b.status)}</span>
        </div>
      </div>
    `
      )
      .join("");
  };

  renderRecentBookings();

  // Form submission & full validation
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const phoneVal = phoneInput.value.trim();
    const destVal = destSelect.value;
    const pkgVal = pkgSelect.value;
    const dateVal = dateInput.value;
    const travellersVal = parseInt(travellersInput.value, 10);

    let valid = true;
    valid =
      setFieldError(
        nameInput,
        "err-bk-name",
        nameVal.length < 3 ? "Enter customer full name (at least 3 characters)." : ""
      ) && valid;
    valid =
      setFieldError(
        emailInput,
        "err-bk-email",
        !isValidEmail(emailVal) ? "Enter a valid email address." : ""
      ) && valid;
    valid =
      setFieldError(
        phoneInput,
        "err-bk-phone",
        !isValidPhone(phoneVal) ? "Enter a valid phone number (e.g. +254 712 345 678)." : ""
      ) && valid;
    valid =
      setFieldError(
        destSelect,
        "err-bk-destination",
        !destVal ? "Please choose a destination." : ""
      ) && valid;
    valid =
      setFieldError(
        pkgSelect,
        "err-bk-package",
        !pkgVal ? "Please choose a tour package." : ""
      ) && valid;
    valid =
      setFieldError(
        dateInput,
        "err-bk-date",
        !dateVal || dateVal < todayStr ? "Select today or a future travel date." : ""
      ) && valid;
    valid =
      setFieldError(
        travellersInput,
        "err-bk-travellers",
        Number.isNaN(travellersVal) || travellersVal < 1 || travellersVal > 20
          ? "Travellers must be between 1 and 20."
          : ""
      ) && valid;

    if (!valid) {
      showToast("Please correct the highlighted booking fields.");
      return;
    }

    const destObj = DESTINATIONS.find((d) => d.id === destVal);
    const pkgObj = PACKAGES.find((p) => p.id === pkgVal);
    const totalCostKes = pkgObj.priceKes * travellersVal;

    const saved = saveBooking({
      customerName: nameVal,
      email: emailVal,
      phone: phoneVal,
      destinationId: destObj.id,
      destinationName: destObj.name,
      packageId: pkgObj.id,
      packageName: pkgObj.name,
      travelDate: dateVal,
      travellers: travellersVal,
      unitPriceKes: pkgObj.priceKes,
      totalCostKes
    });

    if (formCard) formCard.hidden = true;
    if (confirmCard) {
      confirmCard.hidden = false;
      confirmCard.innerHTML = `
        <span class="section-kicker">Reservation Recorded</span>
        <h2>Booking Confirmed</h2>
        <p>Thank you, <strong>${escapeHtml(
          saved.customerName
        )}</strong>. Your trip request has been saved to LocalStorage and queued with our Nairobi concierge desk.</p>
        <div class="ref-box">Reference: ${escapeHtml(saved.reference)}</div>

        <div class="summary-line"><span>Destination</span><strong>${escapeHtml(
          saved.destinationName
        )}</strong></div>
        <div class="summary-line"><span>Package</span><strong>${escapeHtml(
          saved.packageName
        )}</strong></div>
        <div class="summary-line"><span>Travel Date</span><strong class="tabular-nums">${escapeHtml(
          saved.travelDate
        )}</strong></div>
        <div class="summary-line"><span>Travellers</span><strong class="tabular-nums">${
          saved.travellers
        }</strong></div>
        <div class="summary-line"><span>Contact</span><strong>${escapeHtml(
          saved.email
        )} &middot; ${escapeHtml(saved.phone)}</strong></div>
        <div class="summary-line"><span>Status</span><span class="status-tag status-${escapeHtml(
          saved.status
        )}">${escapeHtml(saved.status)}</span></div>
        <div class="summary-total">
          <span>Total Estimated Cost</span>
          <span class="tabular-nums">${formatKes(saved.totalCostKes)}</span>
        </div>

        <div class="hero-cta-row" style="margin-top: 1.5rem;">
          <button type="button" id="new-booking-btn" class="btn btn-primary">Book Another Trip</button>
          <a href="packages.html" class="btn btn-outline">Browse Packages</a>
        </div>
      `;

      document.getElementById("new-booking-btn")?.addEventListener("click", () => {
        confirmCard.hidden = true;
        formCard.hidden = false;
        form.reset();
        dateInput.value = todayStr;
        travellersInput.value = "2";
        updateCostSummary();
      });
    }

    renderRecentBookings();
    showToast(`Booking ${saved.reference} saved!`);
  });
}

/* ==================== 6. Gallery Page ==================== */

function initGalleryPage() {
  const grid = document.getElementById("gallery-grid");
  const filterButtons = document.querySelectorAll("[data-gallery-category]");
  const lightbox = document.getElementById("gallery-lightbox");
  const lbImg = document.getElementById("lightbox-image");
  const lbTitle = document.getElementById("lightbox-title");
  const lbLoc = document.getElementById("lightbox-location");
  const lbBook = document.getElementById("lightbox-book-link");
  const lbClose = document.getElementById("lightbox-close-btn");
  const lbPrev = document.getElementById("lightbox-prev-btn");
  const lbNext = document.getElementById("lightbox-next-btn");

  if (!grid) return;

  let activeCat = "all";
  let currentFiltered = [...DESTINATIONS];
  let currentIndex = 0;

  const openLightbox = (index) => {
    currentIndex = index;
    const item = currentFiltered[currentIndex];
    if (!item || !lightbox) return;

    lbImg.src = item.image;
    lbImg.alt = `${item.name}, ${item.location}`;
    lbTitle.textContent = item.name;
    lbLoc.textContent = `${item.location} · ${item.category}`;
    lbBook.href = `booking.html?destination=${encodeURIComponent(item.id)}`;
    lightbox.classList.add("is-open");
    lightbox.hidden = false;
    lbClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.hidden = true;
  };

  const renderGallery = () => {
    currentFiltered = DESTINATIONS.filter(
      (d) => activeCat === "all" || d.category === activeCat
    );

    grid.innerHTML = currentFiltered
      .map(
        (item, idx) => `
      <button type="button" class="gallery-card" data-gallery-idx="${idx}" aria-label="View ${escapeHtml(
          item.name
        )} photo">
        ${renderMediaFrame(item.image, `${item.name} in ${item.location}`, item.name)}
        <div class="gallery-caption">
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.location)} &middot; ${escapeHtml(item.category)}</p>
        </div>
      </button>
    `
      )
      .join("");

    bindImageFallbacks(grid);
    grid.querySelectorAll(".gallery-card").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(Number(card.dataset.galleryIdx));
      });
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.galleryCategory || "all";
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderGallery();
    });
  });

  lbClose?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", () => {
    const nextIdx = (currentIndex - 1 + currentFiltered.length) % currentFiltered.length;
    openLightbox(nextIdx);
  });
  lbNext?.addEventListener("click", () => {
    const nextIdx = (currentIndex + 1) % currentFiltered.length;
    openLightbox(nextIdx);
  });

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") lbPrev?.click();
    if (event.key === "ArrowRight") lbNext?.click();
  });

  renderGallery();
}

/* ==================== 7. Contact Page ==================== */

function initContactPage() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("contact-feedback");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameEl = document.getElementById("ct-name");
    const emailEl = document.getElementById("ct-email");
    const subjectEl = document.getElementById("ct-subject");
    const messageEl = document.getElementById("ct-message");

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const subject = subjectEl.value.trim();
    const message = messageEl.value.trim();

    let errors = [];
    if (name.length < 2) errors.push("Please provide your name.");
    if (!isValidEmail(email)) errors.push("Please provide a valid email address.");
    if (subject.length < 3) errors.push("Please enter a subject.");
    if (message.length < 10) errors.push("Message must be at least 10 characters.");

    feedback.hidden = false;
    feedback.className = "notice-banner";

    if (errors.length > 0) {
      feedback.classList.add("notice-danger");
      feedback.textContent = errors[0];
      return;
    }

    saveInquiry({ name, email, subject, message });
    feedback.classList.add("notice-success");
    feedback.textContent = `Thank you, ${name}. Your inquiry has been recorded and our Nairobi travel desk will reply to ${email}.`;
    form.reset();
    showToast("Message sent to TravelNest team.");
  });
}

/* ==================== 8. Auth Page (Demo Login & Registration) ==================== */

function initAuthPage() {
  const tabLogin = document.getElementById("tab-login-btn");
  const tabRegister = document.getElementById("tab-register-btn");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const authFeedback = document.getElementById("auth-feedback");
  const sessionPanel = document.getElementById("active-session-panel");
  const formsWrapper = document.getElementById("auth-forms-wrapper");

  if (!loginForm || !registerForm) return;

  const showAuthFeedback = (type, msg) => {
    if (!authFeedback) return;
    authFeedback.hidden = false;
    authFeedback.className = `notice-banner ${
      type === "error" ? "notice-danger" : "notice-success"
    }`;
    authFeedback.textContent = msg;
  };

  const renderSessionState = () => {
    const session = getSession();
    if (!session) {
      if (sessionPanel) sessionPanel.hidden = true;
      if (formsWrapper) formsWrapper.hidden = false;
      return;
    }

    if (formsWrapper) formsWrapper.hidden = true;
    if (sessionPanel) {
      sessionPanel.hidden = false;
      const roleLabel = normalizeRole(session.role);
      const dashboardHref = roleLabel === "Admin" ? "admin.html" : "customer-dashboard.html";
      const dashboardLabel = roleLabel === "Admin" ? "Open Admin Dashboard" : "Open Customer Dashboard";

      sessionPanel.innerHTML = `
        <span class="section-kicker">Active Demonstration Session</span>
        <h2>Welcome, ${escapeHtml(session.name)}</h2>
        <p>Signed in as <strong>${escapeHtml(session.email)}</strong> &middot; Role: <strong>${escapeHtml(
          roleLabel
        )}</strong></p>
        <div class="hero-cta-row" style="margin: 1.25rem 0 0;">
          <a href="${dashboardHref}" class="btn btn-primary">${dashboardLabel}</a>
          <a href="booking.html" class="btn btn-outline">Book a Trip</a>
          <button type="button" id="session-signout-btn" class="btn btn-danger-outline">Logout</button>
        </div>
      `;

      document.getElementById("session-signout-btn")?.addEventListener("click", () => {
        clearSession();
        renderHeader("auth");
        renderSessionState();
        showToast("Logged out of demo session.");
      });
    }
  };

  // Switch between Login and Register tabs
  const setTab = (mode) => {
    const isLogin = mode === "login";
    tabLogin.classList.toggle("is-active", isLogin);
    tabRegister.classList.toggle("is-active", !isLogin);
    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;
    if (authFeedback) authFeedback.hidden = true;
  };

  tabLogin?.addEventListener("click", () => setTab("login"));
  tabRegister?.addEventListener("click", () => setTab("register"));

  // One-click demo credential fillers for university presentation
  document.getElementById("fill-customer-demo")?.addEventListener("click", () => {
    setTab("login");
    document.getElementById("login-email").value = "customer@travelnest.com";
    document.getElementById("login-password").value = "Customer@123";
  });

  document.getElementById("fill-admin-demo")?.addEventListener("click", () => {
    setTab("login");
    document.getElementById("login-email").value = "admin@travelnest.com";
    document.getElementById("login-password").value = "Admin@123";
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    if (!isValidEmail(email)) {
      showAuthFeedback("error", "Please enter a valid email address.");
      return;
    }
    if (!password) {
      showAuthFeedback("error", "Please enter your password.");
      return;
    }

    const res = loginUser(email, password);
    if (!res.ok) {
      showAuthFeedback("error", res.message);
      return;
    }

    const role = normalizeRole(res.user.role);
    showAuthFeedback(
      "success",
      `Signed in as ${res.user.name} (${role}). Redirecting to your dashboard...`
    );

    window.setTimeout(() => {
      window.location.href = role === "Admin" ? "admin.html" : "customer-dashboard.html";
    }, 350);
  });

  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const role = document.getElementById("reg-role").value;
    const password = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-confirm").value;

    if (name.length < 3) {
      showAuthFeedback("error", "Full name must be at least 3 characters.");
      return;
    }
    if (!isValidEmail(email)) {
      showAuthFeedback("error", "Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      showAuthFeedback("error", "Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      showAuthFeedback("error", "Passwords do not match.");
      return;
    }

    const res = registerUser({ name, email, password, role });
    if (!res.ok) {
      showAuthFeedback("error", res.message);
      return;
    }

    const assignedRole = normalizeRole(res.user.role);
    showAuthFeedback(
      "success",
      `Demo account created for ${res.user.name} (${assignedRole}). Redirecting...`
    );

    window.setTimeout(() => {
      window.location.href =
        assignedRole === "Admin" ? "admin.html" : "customer-dashboard.html";
    }, 350);
  });

  renderSessionState();
}

/* ==================== 9. Admin Dashboard Page ==================== */

function initAdminPage() {
  const guardPanel = document.getElementById("admin-guard-panel");
  const dashboardContent = document.getElementById("admin-dashboard-content");
  if (!guardPanel || !dashboardContent) return;

  const checkAccessAndRender = () => {
    const session = getSession();
    const role = session ? normalizeRole(session.role) : null;

    if (!session || role !== "Admin") {
      guardPanel.hidden = false;
      dashboardContent.hidden = true;

      const guardTitle = document.getElementById("admin-guard-title");
      const guardMessage = document.getElementById("admin-guard-message");
      const guardCustomerLink = document.getElementById("admin-guard-customer-link");

      if (session && role === "Customer") {
        if (guardTitle) guardTitle.textContent = "Access Denied — Admin Role Required";
        if (guardMessage) {
          guardMessage.innerHTML = `You are currently signed in as <strong>${escapeHtml(
            session.name
          )}</strong> (<strong>Customer</strong>). Only accounts with the <strong>Admin</strong> role can access the Admin Dashboard.`;
        }
        if (guardCustomerLink) guardCustomerLink.hidden = false;
      } else {
        if (guardTitle) guardTitle.textContent = "Sign In Required";
        if (guardMessage) {
          guardMessage.textContent =
            "This Admin Dashboard is protected by JavaScript role checks. Please sign in with an Admin account to view bookings and statistics.";
        }
        if (guardCustomerLink) guardCustomerLink.hidden = true;
      }
      return;
    }

    guardPanel.hidden = true;
    dashboardContent.hidden = false;

    const nameEl = document.getElementById("admin-user-name");
    const roleEl = document.getElementById("admin-user-role");
    const emailEl = document.getElementById("admin-user-email");
    if (nameEl) nameEl.textContent = session.name;
    if (roleEl) roleEl.textContent = role;
    if (emailEl) emailEl.textContent = session.email;

    renderDashboardData();
  };

  document.getElementById("admin-logout-btn")?.addEventListener("click", () => {
    clearSession();
    showToast("Logged out of Admin session.");
    window.location.href = "auth.html";
  });

  let statusFilter = "All";
  let searchQuery = "";
  let pendingDeleteRef = null;

  const deleteModal = document.getElementById("delete-confirm-modal");
  const deleteRefLabel = document.getElementById("delete-ref-label");
  const confirmDeleteBtn = document.getElementById("confirm-delete-btn");
  const cancelDeleteBtn = document.getElementById("cancel-delete-btn");

  const closeDeleteModal = () => {
    pendingDeleteRef = null;
    if (deleteModal) {
      deleteModal.classList.remove("is-open");
      deleteModal.hidden = true;
    }
  };

  cancelDeleteBtn?.addEventListener("click", closeDeleteModal);
  deleteModal?.addEventListener("click", (e) => {
    if (e.target === deleteModal) closeDeleteModal();
  });

  confirmDeleteBtn?.addEventListener("click", () => {
    if (!pendingDeleteRef) return;
    deleteBooking(pendingDeleteRef);
    showToast(`Booking ${pendingDeleteRef} deleted.`);
    closeDeleteModal();
    renderDashboardData();
  });

  const renderDashboardData = () => {
    const bookings = getBookings();
    const users = getUsers();
    const inquiries = getInquiries();

    const totalBookings = bookings.length;
    const confirmedRevenue = bookings
      .filter((b) => b.status === "Confirmed" || b.status === "Completed")
      .reduce((sum, b) => sum + (Number(b.totalCostKes) || 0), 0);

    // KPI strip
    document.getElementById("kpi-total-bookings").textContent = String(totalBookings);
    document.getElementById("kpi-total-users").textContent = String(users.length);
    document.getElementById("kpi-total-destinations").textContent = String(DESTINATIONS.length);
    document.getElementById("kpi-confirmed-revenue").textContent = formatKes(confirmedRevenue);

    // Booking status breakdown bars
    const statsContainer = document.getElementById("booking-stats-bars");
    if (statsContainer) {
      const statuses = ["Confirmed", "Pending", "Completed", "Cancelled"];
      statsContainer.innerHTML = statuses
        .map((st) => {
          const count = bookings.filter((b) => b.status === st).length;
          const pct = totalBookings > 0 ? Math.round((count / totalBookings) * 100) : 0;
          return `
            <div class="stats-bar-row">
              <div class="stats-bar-meta">
                <span><strong>${st}</strong></span>
                <span class="tabular-nums">${count} (${pct}%)</span>
              </div>
              <div class="stats-track">
                <div class="stats-fill is-${st.toLowerCase()}" style="width: ${pct}%"></div>
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Top destinations stats
    const topDestContainer = document.getElementById("top-destinations-stats");
    if (topDestContainer) {
      const counts = {};
      bookings.forEach((b) => {
        counts[b.destinationName] = (counts[b.destinationName] || 0) + 1;
      });
      const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4);

      topDestContainer.innerHTML =
        sorted.length === 0
          ? `<p style="margin:0;">No destination activity recorded yet.</p>`
          : sorted
              .map(
                ([destName, count]) => `
            <div class="summary-line">
              <span>${escapeHtml(destName)}</span>
              <strong class="tabular-nums">${count} booking${count === 1 ? "" : "s"}</strong>
            </div>
          `
              )
              .join("");
    }

    // Filtered bookings table
    const tbody = document.getElementById("admin-bookings-tbody");
    if (tbody) {
      const q = searchQuery.trim().toLowerCase();
      const filtered = bookings.filter((b) => {
        const matchesStatus = statusFilter === "All" || b.status === statusFilter;
        const matchesQ =
          !q ||
          b.reference.toLowerCase().includes(q) ||
          b.customerName.toLowerCase().includes(q) ||
          b.destinationName.toLowerCase().includes(q) ||
          b.email.toLowerCase().includes(q);
        return matchesStatus && matchesQ;
      });

      if (filtered.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="8" style="text-align:center; padding: 2rem; color: var(--color-ink-500);">
              No bookings match the current filter.
            </td>
          </tr>
        `;
      } else {
        tbody.innerHTML = filtered
          .map(
            (b) => `
          <tr>
            <td class="tabular-nums"><strong>${escapeHtml(b.reference)}</strong></td>
            <td>
              <div><strong>${escapeHtml(b.customerName)}</strong></div>
              <div style="font-size:0.75rem; color:var(--color-ink-500);">${escapeHtml(b.email)}</div>
            </td>
            <td>
              <div>${escapeHtml(b.destinationName)}</div>
              <div style="font-size:0.75rem; color:var(--color-ink-500);">${escapeHtml(b.packageName)}</div>
            </td>
            <td class="tabular-nums">${escapeHtml(b.travelDate)}</td>
            <td class="tabular-nums">${b.travellers}</td>
            <td class="tabular-nums"><strong>${formatKes(b.totalCostKes)}</strong></td>
            <td>
              <select
                class="status-select"
                aria-label="Update status for ${escapeHtml(b.reference)}"
                data-status-ref="${escapeHtml(b.reference)}"
              >
                ${["Pending", "Confirmed", "Completed", "Cancelled"]
                  .map(
                    (opt) =>
                      `<option value="${opt}" ${b.status === opt ? "selected" : ""}>${opt}</option>`
                  )
                  .join("")}
              </select>
            </td>
            <td>
              <button
                type="button"
                class="btn btn-danger-outline"
                data-delete-ref="${escapeHtml(b.reference)}"
              >
                Delete
              </button>
            </td>
          </tr>
        `
          )
          .join("");

        tbody.querySelectorAll("[data-status-ref]").forEach((select) => {
          select.addEventListener("change", (event) => {
            const ref = select.dataset.statusRef;
            const nextStatus = event.target.value;
            if (updateBookingStatus(ref, nextStatus)) {
              showToast(`Updated ${ref} to ${nextStatus}`);
              renderDashboardData();
            }
          });
        });

        tbody.querySelectorAll("[data-delete-ref]").forEach((btn) => {
          btn.addEventListener("click", () => {
            pendingDeleteRef = btn.dataset.deleteRef;
            if (deleteRefLabel) deleteRefLabel.textContent = pendingDeleteRef;
            if (deleteModal) {
              deleteModal.hidden = false;
              deleteModal.classList.add("is-open");
              confirmDeleteBtn?.focus();
            }
          });
        });
      }
    }

    // Registered users & inquiries tables
    const usersBody = document.getElementById("admin-users-tbody");
    if (usersBody) {
      usersBody.innerHTML = users
        .map((u) => {
          const userRole = normalizeRole(u.role);
          return `
        <tr>
          <td><strong>${escapeHtml(u.name)}</strong></td>
          <td>${escapeHtml(u.email)}</td>
          <td><span class="status-tag ${
            userRole === "Admin" ? "status-Completed" : "status-Confirmed"
          }">${escapeHtml(userRole)}</span></td>
        </tr>
      `;
        })
        .join("");
    }

    const inquiriesBody = document.getElementById("admin-inquiries-list");
    if (inquiriesBody) {
      inquiriesBody.innerHTML =
        inquiries.length === 0
          ? `<p style="margin:0;">No contact inquiries submitted yet.</p>`
          : inquiries
              .slice(0, 5)
              .map(
                (inq) => `
            <div class="summary-line" style="flex-direction:column; align-items:flex-start; gap:0.25rem;">
              <strong>${escapeHtml(inq.subject)} &middot; ${escapeHtml(inq.name)} (${escapeHtml(
                  inq.email
                )})</strong>
              <span style="font-size:0.875rem; color:var(--color-ink-600);">${escapeHtml(
                inq.message
              )}</span>
            </div>
          `
              )
              .join("");
    }
  };

  document.getElementById("admin-search-input")?.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderDashboardData();
  });

  document.querySelectorAll("[data-admin-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      statusFilter = btn.dataset.adminStatus || "All";
      document
        .querySelectorAll("[data-admin-status]")
        .forEach((b) => b.classList.toggle("is-active", b === btn));
      renderDashboardData();
    });
  });

  checkAccessAndRender();
}

/* ==================== 10. Customer Dashboard Page ==================== */

function initCustomerDashboardPage() {
  const guardPanel = document.getElementById("customer-guard-panel");
  const dashboardContent = document.getElementById("customer-dashboard-content");
  if (!guardPanel || !dashboardContent) return;

  const session = getSession();
  const role = session ? normalizeRole(session.role) : null;

  if (!session || role !== "Customer") {
    guardPanel.hidden = false;
    dashboardContent.hidden = true;

    const guardTitle = document.getElementById("customer-guard-title");
    const guardMessage = document.getElementById("customer-guard-message");
    const guardAdminLink = document.getElementById("customer-guard-admin-link");

    if (session && role === "Admin") {
      if (guardTitle) guardTitle.textContent = "Access Denied — Customer Role Required";
      if (guardMessage) {
        guardMessage.innerHTML = `You are currently signed in as <strong>${escapeHtml(
          session.name
        )}</strong> (<strong>Admin</strong>). Switch to a Customer account or open the Admin Dashboard.`;
      }
      if (guardAdminLink) guardAdminLink.hidden = false;
    } else {
      if (guardTitle) guardTitle.textContent = "Sign In Required";
      if (guardMessage) {
        guardMessage.textContent =
          "This Customer Dashboard is protected by JavaScript role checks. Please sign in with a Customer account to view your reservations.";
      }
      if (guardAdminLink) guardAdminLink.hidden = true;
    }
    return;
  }

  guardPanel.hidden = true;
  dashboardContent.hidden = false;

  document.getElementById("customer-user-name").textContent = session.name;
  document.getElementById("customer-user-role").textContent = role;
  document.getElementById("customer-user-email").textContent = session.email;

  document.getElementById("customer-logout-btn")?.addEventListener("click", () => {
    clearSession();
    showToast("Logged out of Customer session.");
    window.location.href = "auth.html";
  });

  const allBookings = getBookings();
  const myBookings = allBookings.filter(
    (b) => b.email.toLowerCase() === session.email.toLowerCase()
  );

  const confirmedCount = myBookings.filter((b) => b.status === "Confirmed").length;
  const pendingCount = myBookings.filter((b) => b.status === "Pending").length;
  const totalSpend = myBookings
    .filter((b) => b.status !== "Cancelled")
    .reduce((sum, b) => sum + (Number(b.totalCostKes) || 0), 0);

  document.getElementById("cust-kpi-total").textContent = String(myBookings.length);
  document.getElementById("cust-kpi-confirmed").textContent = String(confirmedCount);
  document.getElementById("cust-kpi-pending").textContent = String(pendingCount);
  document.getElementById("cust-kpi-spend").textContent = formatKes(totalSpend);

  const tbody = document.getElementById("customer-bookings-tbody");
  const emptyBox = document.getElementById("customer-empty-bookings");
  const tableWrap = document.getElementById("customer-bookings-table-wrap");

  if (myBookings.length === 0) {
    if (tableWrap) tableWrap.hidden = true;
    if (emptyBox) emptyBox.hidden = false;
  } else {
    if (tableWrap) tableWrap.hidden = false;
    if (emptyBox) emptyBox.hidden = true;
    if (tbody) {
      tbody.innerHTML = myBookings
        .map(
          (b) => `
        <tr>
          <td class="tabular-nums"><strong>${escapeHtml(b.reference)}</strong></td>
          <td>${escapeHtml(b.destinationName)}</td>
          <td>${escapeHtml(b.packageName)}</td>
          <td class="tabular-nums">${escapeHtml(b.travelDate)}</td>
          <td class="tabular-nums">${b.travellers}</td>
          <td class="tabular-nums"><strong>${formatKes(b.totalCostKes)}</strong></td>
          <td><span class="status-tag status-${escapeHtml(b.status)}">${escapeHtml(
            b.status
          )}</span></td>
        </tr>
      `
        )
        .join("");
    }
  }
}

/* ==================== Bootstrap ==================== */

document.addEventListener("DOMContentLoaded", () => {
  ensureSeedData();
  const activePage = document.body.dataset.page || "home";
  renderHeader(activePage);
  renderFooter();

  switch (activePage) {
    case "home":
      initHomePage();
      break;
    case "destinations":
      initDestinationsPage();
      break;
    case "packages":
      initPackagesPage();
      break;
    case "booking":
      initBookingPage();
      break;
    case "gallery":
      initGalleryPage();
      break;
    case "contact":
      initContactPage();
      break;
    case "auth":
      initAuthPage();
      break;
    case "admin":
      initAdminPage();
      break;
    case "customer-dashboard":
      initCustomerDashboardPage();
      break;
    default:
      break;
  }
});
