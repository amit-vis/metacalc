// Frontend-only helpers for the auth pages. No backend calls here.

export type OtpFlow = "signin" | "signup";
export type IdentifierType = "phone" | "email";

export const PHONE_RE = /^[6-9]\d{9}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PINCODE_RE = /^[1-9]\d{5}$/;

/* ---------- Validation ---------- */

export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  return PHONE_RE.test(digits) ? digits : null;
}

export function parseIdentifier(raw: string): { type: IdentifierType; value: string } | null {
  const v = raw.trim();
  if (v.includes("@")) {
    const email = v.toLowerCase();
    return EMAIL_RE.test(email) ? { type: "email", value: email } : null;
  }
  const phone = normalizePhone(v);
  return phone ? { type: "phone", value: phone } : null;
}

/* ---------- Pincode → city/state (India Post public API, only used to fill the disabled fields) ---------- */

export async function lookupPincode(pin: string, signal?: AbortSignal) {
  const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`, { signal });
  if (!res.ok) throw new Error("Pincode lookup failed");
  const data = await res.json();
  const office = data?.[0]?.PostOffice?.[0];
  if (data?.[0]?.Status !== "Success" || !office) return null;
  return { city: office.District as string, state: office.State as string };
}

/* ---------- Carries phone/email from signin/signup to the OTP page ---------- */

export type PendingOtp = { identifier: string; type: IdentifierType; flow: OtpFlow };
const PENDING_KEY = "metacalc_pending_otp";

export function savePending(p: PendingOtp) {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(p));
  } catch {}
}

export function readPending(): PendingOtp | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    return raw ? (JSON.parse(raw) as PendingOtp) : null;
  } catch {
    return null;
  }
}

export function clearPending() {
  try {
    sessionStorage.removeItem(PENDING_KEY);
  } catch {}
}

export function maskIdentifier({ identifier, type }: PendingOtp): string {
  if (type === "phone") return `+91 ${identifier.slice(0, 2)}••••••${identifier.slice(-2)}`;
  const [name, domain] = identifier.split("@");
  return `${name.slice(0, 2)}•••@${domain}`;
}

export const errorMessage = (err: unknown, fallback: string) =>
  err instanceof Error && err.message ? err.message : fallback;