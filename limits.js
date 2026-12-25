// Pure helpers for per-user burst limiting and usage history. No Firebase imports so they can be unit-tested.

/** Fixed-window limiter. state = { start, count } | undefined. Returns the new state and whether this call is allowed. */
function windowAllow(state, nowMs, max, windowMs) {
  const s = state && typeof state.start === "number" && nowMs - state.start < windowMs ? { start: state.start, count: state.count || 0 } : { start: nowMs, count: 0 };
  if (s.count >= max) return { ok: false, state: s, retryAfterSec: Math.max(1, Math.ceil((s.start + windowMs - nowMs) / 1000)) };
  return { ok: true, state: { start: s.start, count: s.count + 1 }, retryAfterSec: 0 };
}

/** "2026-11" for the month that has just ended when the monthly reset runs on the 1st (UTC). */
function closedMonthKey(now) {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1) - 86400000);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

/** A user must have verified their email if they signed in with a password. Google (and other) sign-ins are verified by the provider. */
function needsEmailVerification(token) {
  if (!token) return false;
  const provider = token.firebase && token.firebase.sign_in_provider;
  return provider === "password" && token.email_verified === false;
}

/** Split an array into chunks (Firestore batches are limited to 500 writes). */
function chunk(arr, n) { const out = []; for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; }

module.exports = { windowAllow, closedMonthKey, needsEmailVerification, chunk };
