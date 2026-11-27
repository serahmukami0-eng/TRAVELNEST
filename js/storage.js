/**
 * TRAVELNEST — LocalStorage Persistence Layer
 * Manages bookings, demo user accounts, active session, newsletter signups,
 * and contact inquiries in browser LocalStorage.
 */

import { STORAGE_KEYS as KEYS, ensureSeedData } from "./seed.js";

export { ensureSeedData };

/**
 * Safely parse JSON from LocalStorage with a fallback value.
 */
function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * Safely serialize and store JSON into LocalStorage.
 */
function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/* ==================== Bookings CRUD ==================== */

export function getBookings() {
  ensureSeedData();
  const list = readJson(KEYS.BOOKINGS, []);
  return Array.isArray(list) ? list : [];
}

export function generateBookingReference() {
  const year = new Date().getFullYear();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const existing = new Set(getBookings().map((b) => b.reference));
  let ref = `TN-${year}-${randomDigits}`;
  while (existing.has(ref)) {
    ref = `TN-${year}-${Math.floor(1000 + Math.random() * 9000)}`;
  }
  return ref;
}

export function saveBooking(bookingPayload) {
  const bookings = getBookings();
  const record = {
    reference: generateBookingReference(),
    ...bookingPayload,
    status: "Pending",
    createdAt: new Date().toISOString()
  };
  bookings.unshift(record);
  writeJson(KEYS.BOOKINGS, bookings);
  return record;
}

export function updateBookingStatus(reference, nextStatus) {
  const allowed = ["Pending", "Confirmed", "Completed", "Cancelled"];
  if (!allowed.includes(nextStatus)) return false;

  const bookings = getBookings();
  let updated = false;
  const nextList = bookings.map((item) => {
    if (item.reference === reference) {
      updated = true;
      return { ...item, status: nextStatus };
    }
    return item;
  });

  if (updated) {
    writeJson(KEYS.BOOKINGS, nextList);
  }
  return updated;
}

export function deleteBooking(reference) {
  const bookings = getBookings();
  const filtered = bookings.filter((item) => item.reference !== reference);
  if (filtered.length === bookings.length) return false;
  writeJson(KEYS.BOOKINGS, filtered);
  return true;
}

/* ==================== Users & Demo Auth ==================== */

export function normalizeRole(role) {
  return String(role || "").toLowerCase() === "admin" ? "Admin" : "Customer";
}

export function getUsers() {
  ensureSeedData();
  const list = readJson(KEYS.USERS, []);
  return Array.isArray(list) ? list : [];
}

export function registerUser({ name, email, password, role }) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getUsers();

  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    return { ok: false, message: "An account with this email address already exists." };
  }

  const newUser = {
    id: `usr-${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    password,
    role: normalizeRole(role),
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  writeJson(KEYS.USERS, users);
  setSession(newUser);
  return { ok: true, user: newUser };
}

export function loginUser(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = getUsers();
  const account = users.find((u) => u.email.toLowerCase() === normalizedEmail);

  if (!account) {
    return {
      ok: false,
      message: "No demonstration account was found with that email address."
    };
  }

  if (account.password !== password) {
    return {
      ok: false,
      message: "Incorrect password for this account. Please verify your credentials and try again."
    };
  }

  setSession(account);
  return { ok: true, user: account };
}

export function setSession(user) {
  if (!user) return;
  const sessionData = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: normalizeRole(user.role),
    loggedInAt: new Date().toISOString()
  };
  writeJson(KEYS.SESSION, sessionData);
}

export function getSession() {
  return readJson(KEYS.SESSION, null);
}

export function clearSession() {
  window.localStorage.removeItem(KEYS.SESSION);
}

/* ==================== Newsletter & Inquiries ==================== */

export function saveNewsletterEmail(email) {
  const list = readJson(KEYS.NEWSLETTER, []);
  const normalized = email.trim().toLowerCase();
  if (list.some((item) => item.email === normalized)) {
    return { ok: true, alreadySubscribed: true };
  }
  list.unshift({ email: normalized, subscribedAt: new Date().toISOString() });
  writeJson(KEYS.NEWSLETTER, list);
  return { ok: true, alreadySubscribed: false };
}

export function getInquiries() {
  ensureSeedData();
  const list = readJson(KEYS.INQUIRIES, []);
  return Array.isArray(list) ? list : [];
}

export function saveInquiry(inquiry) {
  const list = getInquiries();
  const record = {
    id: `inq-${Date.now()}`,
    ...inquiry,
    submittedAt: new Date().toISOString()
  };
  list.unshift(record);
  writeJson(KEYS.INQUIRIES, list);
  return record;
}
