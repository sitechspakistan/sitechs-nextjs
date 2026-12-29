// Server-side checks shared by the form API routes.

const LIMIT = 5; // submissions
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map();

// Simple per-visitor limit, so the forms cannot be used to flood inboxes.
// Memory only: each server instance counts on its own.
export function tooManyRequests(req) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  if (hits.size > 5000) hits.clear();
  return false;
}

// Trimmed single-line text with a maximum length.
export const line = (value, max = 120) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

// Trimmed multi-line text with a maximum length.
export const block = (value, max = 5000) => (typeof value === "string" ? value.trim().slice(0, max) : "");

// One address only: no commas, brackets or quotes that could add recipients.
export const validEmail = (value) =>
  value.length <= 200 && /^[^\s@,;:<>()[\]"\\]+@[^\s@,;:<>()[\]"\\]+\.[^\s@,;:<>()[\]"\\]+$/.test(value);

// A phone or WhatsApp number, with or without spaces, dashes and brackets.
export const validPhone = (value) => /^\+?[\d\s().-]{7,30}$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""));

// First name for "Hi ...". Anything that is not plainly a name (a link, an
// advert) is dropped, since the auto-reply goes to an unverified address.
export function greetingName(name) {
  const first = name.split(" ")[0];
  return /^[\p{L}\p{M}'’-]{1,30}$/u.test(first) ? first : "there";
}

export const fail = (error, status = 400) => Response.json({ success: false, error }, { status });
