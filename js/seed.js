/**
 * TRAVELNEST — LocalStorage Seed Module
 * Automatically initializes default demonstration accounts (Admin & Customer)
 * and starter booking records in browser LocalStorage when the website loads.
 *
 * NOTE: These are academic demonstration credentials, not secure production auth.
 */

export const STORAGE_KEYS = {
  BOOKINGS: "travelnest_bookings",
  USERS: "travelnest_users",
  SESSION: "travelnest_session",
  NEWSLETTER: "travelnest_newsletter",
  INQUIRIES: "travelnest_inquiries"
};

export const INITIAL_USERS = [
  {
    id: "usr-admin-01",
    name: "Grace Mutua",
    email: "admin@travelnest.com",
    password: "Admin@123",
    role: "Admin",
    createdAt: "2026-09-12T08:30:00.000Z"
  },
  {
    id: "usr-cust-01",
    name: "Brian Kamau",
    email: "customer@travelnest.com",
    password: "Customer@123",
    role: "Customer",
    createdAt: "2026-10-04T11:15:00.000Z"
  }
];

export const INITIAL_BOOKINGS = [
  {
    reference: "TN-2026-1042",
    customerName: "Brian Kamau",
    email: "customer@travelnest.com",
    phone: "+254 712 489 210",
    destinationId: "maasai-mara",
    destinationName: "Maasai Mara",
    packageId: "pkg-mara-classic",
    packageName: "Mara Great Savannah Expedition",
    travelDate: "2026-12-14",
    travellers: 2,
    unitPriceKes: 48500,
    totalCostKes: 97000,
    status: "Confirmed",
    createdAt: "2026-11-18T09:20:00.000Z"
  },
  {
    reference: "TN-2026-1087",
    customerName: "Brian Kamau",
    email: "customer@travelnest.com",
    phone: "+254 712 489 210",
    destinationId: "diani-beach",
    destinationName: "Diani Beach",
    packageId: "pkg-diani-retreat",
    packageName: "Diani Coastal Sun & Reef Escape",
    travelDate: "2026-12-22",
    travellers: 3,
    unitPriceKes: 44000,
    totalCostKes: 132000,
    status: "Pending",
    createdAt: "2026-11-22T15:05:00.000Z"
  },
  {
    reference: "TN-2026-1104",
    customerName: "Samuel Njoroge",
    email: "s.njoroge@example.com",
    phone: "+254 733 614 820",
    destinationId: "zanzibar",
    destinationName: "Zanzibar",
    packageId: "pkg-zanzibar-spice",
    packageName: "Zanzibar Stone Town & Nungwi Bliss",
    travelDate: "2026-12-08",
    travellers: 2,
    unitPriceKes: 86000,
    totalCostKes: 172000,
    status: "Completed",
    createdAt: "2026-11-05T10:45:00.000Z"
  },
  {
    reference: "TN-2026-1139",
    customerName: "Esther Mwangi",
    email: "esther.mwangi@example.com",
    phone: "+254 701 334 912",
    destinationId: "dubai",
    destinationName: "Dubai",
    packageId: "pkg-dubai-skyline",
    packageName: "Dubai Skyline & Desert Safari Week",
    travelDate: "2027-01-11",
    travellers: 4,
    unitPriceKes: 152000,
    totalCostKes: 608000,
    status: "Confirmed",
    createdAt: "2026-11-25T16:12:00.000Z"
  }
];

/**
 * Populate LocalStorage with default demonstration accounts and starter records
 * if not yet present, while ensuring both default demo accounts always exist.
 */
export function ensureSeedData() {
  if (typeof window === "undefined" || !window.localStorage) return;

  try {
    const rawUsers = window.localStorage.getItem(STORAGE_KEYS.USERS);
    const existingUsers = rawUsers ? JSON.parse(rawUsers) : null;

    if (!Array.isArray(existingUsers)) {
      window.localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    } else {
      let changed = false;
      const mergedUsers = [...existingUsers];
      INITIAL_USERS.forEach((seedUser) => {
        const exists = mergedUsers.some(
          (u) => u.email.toLowerCase() === seedUser.email.toLowerCase()
        );
        if (!exists) {
          mergedUsers.push(seedUser);
          changed = true;
        }
      });
      if (changed) {
        window.localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(mergedUsers));
      }
    }

    if (!window.localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
      window.localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(INITIAL_BOOKINGS));
    }
    if (!window.localStorage.getItem(STORAGE_KEYS.NEWSLETTER)) {
      window.localStorage.setItem(STORAGE_KEYS.NEWSLETTER, JSON.stringify([]));
    }
    if (!window.localStorage.getItem(STORAGE_KEYS.INQUIRIES)) {
      window.localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify([]));
    }
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

// Auto-seed immediately when seed.js is loaded in the browser
ensureSeedData();
