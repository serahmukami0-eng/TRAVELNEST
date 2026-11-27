/**
 * TRAVELNEST — Shared UI & Layout Utilities
 * Injects the consistent semantic navigation bar and footer across all HTML pages,
 * manages responsive mobile drawer, image fallbacks, formatting, and toast feedback.
 */

import { clearSession, getSession, normalizeRole } from "./storage.js";

/**
 * Format numeric values into Kenyan Shillings (KES).
 */
export function formatKes(amount) {
  const safeNum = Number(amount) || 0;
  return `KES ${new Intl.NumberFormat("en-KE").format(safeNum)}`;
}

/**
 * Escape HTML special characters before injecting user-provided text into DOM templates.
 */
export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Validate standard email address format.
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim());
}

/**
 * Validate phone numbers (Kenyan or international format, 9–16 digits).
 */
export function isValidPhone(phone) {
  const digitsOnly = String(phone || "").replace(/[\s\-()+]/g, "");
  return /^\d{9,15}$/.test(digitsOnly);
}

/**
 * Show a non-intrusive toast message at the bottom-right corner.
 */
export function showToast(message) {
  let toast = document.getElementById("travelnest-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "travelnest-toast";
    toast.className = "toast-banner";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(toast._hideTimer);
  toast._hideTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3600);
}

/**
 * Build resilient <img> container with fallback state if an image fails to load.
 */
export function renderMediaFrame(src, altText, fallbackTitle) {
  return `
    <div class="media-frame">
      <img src="${escapeHtml(src)}" alt="${escapeHtml(altText)}" referrerpolicy="no-referrer" loading="lazy" />
      <div class="media-fallback" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
          <path d="M3 17l6-6 4 4 8-8"></path>
          <rect x="3" y="3" width="18" height="18" rx="2"></rect>
        </svg>
        <span>${escapeHtml(fallbackTitle)}</span>
      </div>
    </div>
  `;
}

/**
 * Attach error listeners to all images inside media-frame wrappers.
 */
export function bindImageFallbacks(root = document) {
  const images = root.querySelectorAll(".media-frame img");
  images.forEach((img) => {
    if (img.dataset.fallbackBound) return;
    img.dataset.fallbackBound = "true";
    img.addEventListener("error", () => {
      const frame = img.closest(".media-frame");
      if (frame) frame.classList.add("is-broken");
    });
  });
}

/**
 * Render the 3-zone Top Navigation Bar and responsive Mobile Drawer.
 */
export function renderHeader(activePage) {
  const headerEl = document.getElementById("site-header");
  if (!headerEl) return;

  const session = getSession();
  const sessionRole = session ? normalizeRole(session.role) : null;
  const navLinks = [
    { href: "destinations.html", label: "Destinations", page: "destinations" },
    { href: "packages.html", label: "Packages", page: "packages" },
    { href: "gallery.html", label: "Gallery", page: "gallery" },
    { href: "about.html", label: "About", page: "about" },
    { href: "contact.html", label: "Contact", page: "contact" }
  ];

  const accountHref = session
    ? sessionRole === "Admin"
      ? "admin.html"
      : "customer-dashboard.html"
    : "auth.html";

  const accountLabel = session
    ? `${session.name} (${sessionRole})`
    : "Login";

  headerEl.innerHTML = `
    <div class="container header-inner">
      <a href="index.html" class="brand-mark">TRAVEL<span>NEST</span></a>

      <nav class="primary-nav" aria-label="Primary Navigation">
        ${navLinks
          .map(
            (link) =>
              `<a href="${link.href}" class="nav-link ${
                activePage === link.page ? "is-active" : ""
              }">${link.label}</a>`
          )
          .join("")}
      </nav>

      <div class="header-actions">
        <a href="${accountHref}" class="account-link ${
          activePage === "auth" || activePage === "admin" || activePage === "customer-dashboard"
            ? "is-active"
            : ""
        }" title="${session ? `${escapeHtml(session.name)} — ${escapeHtml(sessionRole)}` : "Login or Register"}">${escapeHtml(accountLabel)}</a>
        ${
          session
            ? `<button type="button" id="header-logout-btn" class="btn btn-outline btn-sm">Logout</button>`
            : ""
        }
        <a href="booking.html" class="btn btn-primary btn-sm">Book Now</a>
      </div>

      <button
        type="button"
        id="mobile-menu-toggle"
        class="mobile-menu-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded="false"
        aria-controls="mobile-drawer"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
    </div>

    <div id="mobile-drawer" class="mobile-drawer" hidden>
      ${
        session
          ? `<div style="padding: 0.5rem 0 0.75rem; border-bottom: 1px solid var(--color-border); margin-bottom: 0.5rem; font-size: 0.875rem;">
               Signed in as <strong>${escapeHtml(session.name)}</strong> (${escapeHtml(sessionRole)})
             </div>`
          : ""
      }
      <nav class="mobile-nav-list" aria-label="Mobile Navigation">
        <a href="index.html" class="mobile-nav-link ${activePage === "home" ? "is-active" : ""}">Home</a>
        ${navLinks
          .map(
            (link) =>
              `<a href="${link.href}" class="mobile-nav-link ${
                activePage === link.page ? "is-active" : ""
              }">${link.label}</a>`
          )
          .join("")}
        <a href="booking.html" class="mobile-nav-link ${activePage === "booking" ? "is-active" : ""}">Booking</a>
        <a href="auth.html" class="mobile-nav-link ${activePage === "auth" ? "is-active" : ""}">Login &amp; Register</a>
        <a href="customer-dashboard.html" class="mobile-nav-link ${activePage === "customer-dashboard" ? "is-active" : ""}">Customer Dashboard</a>
        <a href="admin.html" class="mobile-nav-link ${activePage === "admin" ? "is-active" : ""}">Admin Dashboard</a>
      </nav>
      <div class="mobile-drawer-actions">
        <a href="booking.html" class="btn btn-primary btn-sm">Book Now</a>
        ${
          session
            ? `<button type="button" id="mobile-logout-btn" class="btn btn-outline btn-sm">Logout (${escapeHtml(
                session.name
              )})</button>`
            : `<a href="auth.html" class="btn btn-outline btn-sm">Sign In</a>`
        }
      </div>
    </div>
  `;

  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("is-open");
      drawer.hidden = !isOpen;
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const handleLogout = () => {
    clearSession();
    showToast("You have been signed out.");
    window.setTimeout(() => {
      window.location.href = "index.html";
    }, 500);
  };

  document.getElementById("header-logout-btn")?.addEventListener("click", handleLogout);
  document.getElementById("mobile-logout-btn")?.addEventListener("click", handleLogout);
}

/**
 * Render the structured semantic Footer across all pages.
 */
export function renderFooter() {
  const footerEl = document.getElementById("site-footer");
  if (!footerEl) return;

  footerEl.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="footer-brand">TRAVEL<span>NEST</span></div>
          <p style="color: #94a3b8; font-size: 0.9rem; margin-bottom: 0.75rem;">
            Explore the World, Discover Yourself. Curated Kenyan safaris, Indian Ocean coastlines,
            and international journeys with transparent KES pricing.
          </p>
          <div class="social-row">
            <a href="contact.html" class="social-btn" aria-label="TravelNest Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="2" y="2" width="20" height="20" rx="5"></rect>
                <circle cx="12" cy="12" r="4"></circle>
                <circle cx="17.5" cy="6.5" r="1"></circle>
              </svg>
            </a>
            <a href="contact.html" class="social-btn" aria-label="TravelNest X">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M4 4l16 16M20 4L4 20"></path>
              </svg>
            </a>
            <a href="contact.html" class="social-btn" aria-label="TravelNest Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
          </div>
        </div>

        <div class="footer-col">
          <h3>Explore</h3>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="destinations.html">Destinations</a></li>
            <li><a href="packages.html">Tour Packages</a></li>
            <li><a href="gallery.html">Travel Gallery</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Reservations &amp; Portal</h3>
          <ul class="footer-links">
            <li><a href="booking.html">Book a Trip</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="auth.html">Login &amp; Registration</a></li>
            <li><a href="customer-dashboard.html">Customer Dashboard</a></li>
            <li><a href="admin.html">Admin Dashboard</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Nairobi Office</h3>
          <ul class="footer-links">
            <li>Westlands Commercial Centre, Waiyaki Way</li>
            <li>Nairobi, Kenya</li>
            <li><a href="mailto:hello@travelnest.co.ke">hello@travelnest.co.ke</a></li>
            <li><a href="tel:+254712345678">+254 712 345 678</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; ${new Date().getFullYear()} TRAVELNEST Tours &amp; Travel. All rights reserved.</span>
        <span>University Web Programming Project · Pure HTML5, CSS3 &amp; Vanilla JavaScript</span>
      </div>
    </div>
  `;
}
