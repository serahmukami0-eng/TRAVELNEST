# TRAVELNEST — Travel Agency Website

> **Tagline:** *Explore the World, Discover Yourself.*

**TRAVELNEST** is a responsive, multi-page travel agency web application built for a university Web Programming project using strictly **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6 Modules)** with browser `localStorage` for client-side persistence.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Objectives](#2-project-objectives)
3. [Technologies Used](#3-technologies-used)
4. [Website Features](#4-website-features)
5. [Project Folder Structure](#5-project-folder-structure)
6. [Installation & Setup Instructions](#6-installation--setup-instructions)
7. [Running the Website Locally](#7-running-the-website-locally)
8. [Demonstration Login Credentials](#8-demonstration-login-credentials)
9. [LocalStorage Implementation](#9-localstorage-implementation)
10. [Database & Security Limitations](#10-database--security-limitations)
11. [Screenshots](#11-screenshots)
12. [Future Enhancements](#12-future-enhancements)
13. [Author Information](#13-author-information)

---

## 1. Project Overview

TRAVELNEST simulates a Nairobi-based full-service travel agency offering curated Kenyan safari circuits, coastal beach retreats, highland treks, and international holiday packages priced transparently in **Kenyan Shillings (KES)**.

The application demonstrates core frontend web engineering concepts without relying on React, Angular, Vue, TypeScript application code, PHP, Node.js APIs, or relational databases:

- Semantic multi-page **HTML5** document architecture
- Modular **CSS3** design system using custom properties, Flexbox, CSS Grid, and responsive media queries
- Pure **Vanilla JavaScript** DOM manipulation, form validation, client-side filtering, cost calculation, role-guarded dashboards, and `localStorage` CRUD operations

---

## 2. Project Objectives

- Build an accessible, responsive travel website across mobile, tablet, and desktop viewports using Navy Blue (`#0B1F3A`), Sky Blue (`#0284C7`), White (`#FFFFFF`), and Orange (`#D9480F`) accents.
- Showcase 12 curated Kenyan and international destinations with live search and category/region filtering.
- Provide an interactive tour package catalog and booking system with automatic KES cost calculation and unique booking reference generation.
- Implement demonstration authentication and role-protected **Customer** and **Administrator** dashboards backed by browser `localStorage`.
- Maintain clean separation of structure (HTML), presentation (CSS), and behavior (JavaScript).

---

## 3. Technologies Used

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Structure** | HTML5 | Semantic page landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), accessible forms, and data tables |
| **Styling** | CSS3 | Custom CSS variables, Flexbox & CSS Grid layouts, responsive breakpoints, tabular numerals, and accessible focus/reduced-motion rules |
| **Interactivity** | Vanilla JavaScript (ES6 Modules) | Destination search & filtering, package sorting, live KES booking calculator, form validation, lightbox gallery, role guards, and `localStorage` management |
| **Persistence** | Web Storage API (`localStorage`) | Storing bookings, demonstration user accounts, active login session, newsletter signups, and contact inquiries |
| **Dev & Build Tool** | Vite (dev server & static bundler) | Serves multi-page HTML/CSS/JS locally on port `3000` and bundles static assets for deployment |

---

## 4. Website Features

### Home Page (`index.html`)
- Sticky three-zone navigation bar with responsive mobile drawer toggle
- Full-width hero banner (`Your Journey Begins Here.`) with an interactive destination search bar that forwards query and style filters to `destinations.html`
- Featured Destinations section, Popular Travel Packages section, numbered Why Choose TravelNest overview (`01.`–`04.`), Customer Testimonials, and a validated Newsletter subscription form saved to `localStorage`

### About Us (`about.html`)
- Company background and operational footprint summary
- Mission and Vision statements
- Four numbered company objectives (`01.`–`04.`) and call-to-action links

### Destinations (`destinations.html`)
- Displays all **12 required destinations**: Maasai Mara, Diani Beach, Amboseli, Lake Nakuru, Mount Kenya, Watamu, Naivasha, Dubai, Paris, Maldives, Zanzibar, and Cape Town
- Each card includes a destination photograph (with fallback container), location, category, description, estimated starting price in KES, and direct `Book Trip` link
- Live keyword search, category filter buttons (`All`, `Safari & Wildlife`, `Beach & Island`, `Mountains & Lakes`, `International Cities`), region dropdown (`Kenya`, `International`), and empty-state filter reset

### Tour Packages (`packages.html`)
- Lists 12 curated packages with destination, duration (days/nights), included activities, accommodation details, and per-traveller price in KES
- Category tabs (`All Packages`, `Safari`, `Beach`, `Adventure`, `International`) and sorting (`Featured`, `Price: Low to High`, `Price: High to Low`, `Duration: Shortest First`)
- `Book Now` buttons pass `?package=<id>` to pre-populate the booking form

### Booking System (`booking.html`)
- Validated booking form: customer full name, email address, phone number, destination, tour package, travel date (minimum today), and number of travellers (`1`–`20`)
- Automatic synchronization between destination and package dropdowns
- Real-time **Estimated Trip Summary** calculating `unitPriceKes * travellers`
- Generates a unique booking reference (`TN-YYYY-XXXX`), saves the booking to `localStorage` with initial status `Pending`, and renders a confirmation receipt view alongside a list of recent saved bookings

### Travel Gallery (`gallery.html`)
- Responsive photo gallery showcasing all 12 destinations with category filters
- Accessible lightbox modal supporting Previous/Next navigation, `Escape` / arrow keyboard shortcuts, and a direct `Book This Trip` link

### Contact Us (`contact.html`)
- Validated inquiry form (name, email, subject, message) saved into `localStorage` for Admin review
- Displays Nairobi office location, email (`hello@travelnest.co.ke`), phone (`+254 712 345 678`), working hours, and links to gallery/routes

### Login & Registration (`auth.html`)
- Tabbed Sign In and Create Account forms with field validation and error messages for unknown emails or incorrect passwords
- Clear non-production academic demonstration notice
- One-click credential filler buttons for rapid presentation testing
- Role-based redirect after login or registration (`Admin` -> `admin.html`, `Customer` -> `customer-dashboard.html`)

### Customer Dashboard (`customer-dashboard.html`)
- Protected by JavaScript role check (`role === "Customer"`); displays access notice if unauthenticated or signed in as `Admin`
- Displays logged-in user's full name, email, role, and a working **Logout** button
- Summary KPIs (`My Bookings`, `Confirmed Trips`, `Pending Review`, `Total Estimated Spend` in KES) and a table of bookings matching the customer's email

### Admin Dashboard (`admin.html`)
- Protected by JavaScript role check (`role === "Admin"`); restricts unauthorized visitors and Customer sessions
- Displays logged-in administrator's name, email, role, and a **Logout** button
- Live KPI strip: **Total Bookings**, **Registered Users**, **Available Destinations (`12`)**, and **Confirmed Revenue (KES)**
- Visual status breakdown bars (`Confirmed`, `Pending`, `Completed`, `Cancelled`) and Top Booked Destinations overview
- Searchable, status-filterable bookings management table with inline status updates and an accessible modal-confirmed **Delete** action
- Registered Demo Users table and Recent Contact Inquiries feed

---

## 5. Project Folder Structure

```text
travelnest/
├── .env.example
├── .gitignore
├── README.md
├── index.html                   # Home page
├── about.html                   # About Us page
├── destinations.html            # 12 destinations explorer with search & filters
├── packages.html                # Curated tour packages in KES
├── booking.html                 # Interactive booking form & live KES calculator
├── gallery.html                 # Filterable photo gallery & lightbox modal
├── contact.html                 # Contact form & Nairobi office details
├── auth.html                    # Demo Login & Registration portal
├── customer-dashboard.html      # Role-protected Customer Dashboard
├── admin.html                   # Role-protected Admin Dashboard
├── css/
│   └── styles.css               # Complete external CSS3 stylesheet
├── js/
│   ├── data.js                  # 12 destinations, packages & testimonials catalog
│   ├── seed.js                  # Initial demo accounts, starter bookings & LocalStorage seeder
│   ├── storage.js               # LocalStorage CRUD, session & auth helpers
│   ├── ui.js                    # Shared header, footer, mobile drawer & formatters
│   └── main.js                  # Page initialization & interactive event handlers
├── src/
│   └── assets/
│       └── images/              # Local destination and hero JPEG assets (13 files)
├── metadata.json                # Applet metadata
├── package.json                 # Vite dev/build scripts
├── tsconfig.json                # TypeScript config for Vite tooling check
└── vite.config.ts               # Multi-page HTML build configuration
```

---

## 6. Installation & Setup Instructions

### Prerequisites
- A modern web browser (Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari)
- **Node.js (v18+)** and **npm** (used only to run the Vite local development server and multi-page static build), *or* any static HTTP server such as VS Code Live Server or Python's built-in HTTP server

### Setup
1. Clone or download the project repository to your local machine.
2. Navigate into the project root directory:
   ```bash
   cd travelnest
   ```
3. Install development server dependencies (optional if using another static HTTP server):
   ```bash
   npm install
   ```

---

## 7. Running the Website Locally

> **Note:** Because the JavaScript files use standard ES6 Modules (`<script type="module" src="/js/main.js">`), the website must be served over HTTP (`http://localhost:...`) rather than opened directly via `file://`.

### Option A: Using Vite Dev Server (Recommended)
```bash
npm run dev
```
Then open your browser to:
```text
http://localhost:3000
```

### Option B: Building & Previewing Production Static Files
```bash
npm run build
npm run preview
```

### Option C: Using Python Static HTTP Server
```bash
python3 -m http.server 3000
```
Then visit `http://localhost:3000/index.html`.

---

## 8. Demonstration Login Credentials

> **Academic Notice:** These credentials are hardcoded demonstration seed accounts created strictly for university project presentation. They are **not** secure production credentials.

Two demonstration accounts are automatically initialized in `localStorage` when the website loads (`ensureSeedData()` in `js/seed.js`):

| Role | Email | Password | Post-Login Redirect |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@travelnest.com` | `Admin@123` | `admin.html` (Admin Dashboard) |
| **Customer** | `customer@travelnest.com` | `Customer@123` | `customer-dashboard.html` (Customer Dashboard) |

You can either enter these credentials on `auth.html` or click **Fill Customer Credentials** / **Fill Admin Credentials** on the Login page. You can also register new demonstration users under either role.

---

## 9. LocalStorage Implementation

All dynamic application state is coordinated between `js/seed.js` (initial demonstration seeding) and `js/storage.js` (CRUD and session operations) using browser `window.localStorage`. Data is serialized with `JSON.stringify()` on write and deserialized with `JSON.parse()` inside safe `try/catch` blocks on read.

| LocalStorage Key | Stored Data | Used By |
| :--- | :--- | :--- |
| `travelnest_users` | Array of registered customer and admin demonstration accounts | `auth.html`, `admin.html` |
| `travelnest_session` | Active signed-in user object (`id`, `name`, `email`, `role`, `loggedInAt`) | Header navigation, `auth.html`, `customer-dashboard.html`, `admin.html` |
| `travelnest_bookings` | Array of trip reservations with reference `TN-YYYY-XXXX`, cost in KES, and status | `booking.html`, `customer-dashboard.html`, `admin.html` |
| `travelnest_newsletter` | Array of subscribed email addresses | `index.html` |
| `travelnest_inquiries` | Array of contact form submissions | `contact.html`, `admin.html` |

### Key Persistence Flows
1. **First-Load Seeding (`ensureSeedData`)**: Ensures `admin@travelnest.com`, `customer@travelnest.com`, and starter bookings exist on initial load so dashboards display immediate data.
2. **Booking Creation (`saveBooking`)**: Validates inputs, generates a collision-checked `TN-YYYY-XXXX` reference, assigns status `Pending`, prepends to `travelnest_bookings`, and persists immediately.
3. **Admin Management (`updateBookingStatus`, `deleteBooking`)**: Updates booking status or removes records from `travelnest_bookings` and recalculates KPIs and statistics bars on the fly.

---

## 10. Database & Security Limitations

Because this project is strictly frontend-only (`HTML5 + CSS3 + Vanilla JavaScript` with `localStorage`), it carries important architectural limitations compared to a production travel platform:

1. **No Central Database**: Data stored in `localStorage` exists only inside the current browser profile on the user's device. Bookings or accounts created on one browser or device do not synchronize to another device, and clearing browser site data resets all records back to seed defaults.
2. **Storage Capacity Limit**: Browser `localStorage` is typically capped around ~5 MB per origin and is synchronous, making it unsuitable for large-scale reservation histories.
3. **Plaintext Demonstration Passwords**: Demonstration passwords are stored directly in client-side JavaScript (`js/data.js`) and `localStorage` without cryptographic hashing (such as bcrypt or Argon2).
4. **Client-Side Role Guards Only**: JavaScript role checks on `admin.html` and `customer-dashboard.html` protect the UI workflow for demonstration purposes, but anyone inspecting browser DevTools can modify `localStorage` directly. Production systems require server-side authentication, encrypted HTTP-only session cookies or signed tokens, and backend authorization checks.
5. **No Real Payment Processing**: Total costs in KES are calculated client-side for reservation estimation; no live M-Pesa, card gateway, or airline/hotel GDS integration is connected.

---

## 11. Screenshots

> Replace the placeholder paths below with captured screenshots before submitting your project report.

| Module | Preview Placeholder |
| :--- | :--- |
| **Home Page & Hero Search** | `![TRAVELNEST Home Page](screenshots/home-page.png)` |
| **Destinations Explorer (12 Destinations)** | `![Destinations Page](screenshots/destinations-page.png)` |
| **Booking System & KES Calculator** | `![Booking System](screenshots/booking-page.png)` |
| **Customer Dashboard** | `![Customer Dashboard](screenshots/customer-dashboard.png)` |
| **Admin Dashboard & Statistics** | `![Admin Dashboard](screenshots/admin-dashboard.png)` |

---

## 12. Future Enhancements

- **Backend REST API & Relational Database**: Migrate `localStorage` storage to Node.js/Express or PHP with PostgreSQL/MySQL for multi-device data persistence.
- **Secure Server-Side Authentication**: Replace demonstration auth with hashed passwords, server-issued HTTP-only session cookies, and backend role-based access control (RBAC).
- **Payment Gateway Integration**: Add M-Pesa STK Push and card checkout support for real-time KES deposits.
- **Automated Email & PDF Vouchers**: Send booking confirmation emails and downloadable PDF itineraries upon reservation approval.
- **Multi-Currency Toggle**: Allow international visitors to preview KES package rates alongside USD or EUR equivalents.

---

## 13. Author Information

| Field | Details |
| :--- | :--- |
| **Student Name** | `[Your Full Name]` |
| **Registration / Student ID** | `[Your Student Registration Number]` |
| **Course / Unit** | `[Web Programming / BSc Computer Science or IT]` |
| **Institution** | `[Your University Name]` |
| **Academic Year** | `2026` |
| **Contact Email** | `[your.email@university.ac.ke]` |
