"use strict";
// Pure billing logic: quotes, proration, coupons, tax, Razorpay signatures, invoice numbers. No I/O, so it is unit-tested in
// tests/billing.test.js. The server (index.js) is the only place that turns a quote into a Razorpay order.
const crypto = require("crypto");
const DAY = 864e5;
const r2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
const toMinor = (major) => Math.round(Number(major) * 100);
const toMs = (t) => t == null ? null : typeof t === "number" ? t : t.toMillis ? t.toMillis() : t instanceof Date ? t.getTime() : null;

/** Period price in major units for a paid plan. Annual is billed up front: 12 × the discounted monthly rate. */
function listPrice(PD, plan, billing) {
  const p = PD.plans[plan];
  if (!p || (plan !== "starter" && plan !== "growth")) return null;
  return billing === "annual" ? r2(p.annualPerMonth * 12) : r2(p.monthly);
}
const periodDays = (PD, billing) => billing === "annual" ? PD.billing.annualDays : PD.billing.monthlyDays;

/** Unused value of the current paid period, used as credit when moving to a higher plan. */
function proration(cur, nowMs) {
  const s = toMs(cur.planStartedAt), e = toMs(cur.planExpiresAt), paid = Number(cur.planPeriodPaid) || 0;
  if (!s || !e || e <= nowMs || e <= s || paid <= 0) return 0;
  return r2(paid * Math.min(1, (e - nowMs) / (e - s)));
}

function checkCoupon(PD, code, nowMs, user) {
  if (!code) return { ok: true, none: true };
  const c = (PD.billing.coupons || {})[String(code).trim().toUpperCase()];
  if (!c || c.disabled || !(c.pct > 0)) return { ok: false, reason: "That coupon code isn't valid." };
  if (c.maxUses > 0 && (c.uses || 0) >= c.maxUses) return { ok: false, reason: "That coupon has been fully redeemed." };
  if (c.expires && Date.parse(c.expires + "T23:59:59Z") < nowMs) return { ok: false, reason: "That coupon has expired." };
  if (c.firstOnly && user && user.lastPaymentAt) return { ok: false, reason: "That coupon is for first purchases only." };
  return { ok: true, code: String(code).trim().toUpperCase(), pct: c.pct, label: c.label };
}

/**
 * Everything the checkout needs, computed from the stored profile only (never from client-sent amounts).
 * user: stored profile; req: { plan, billing, trial, coupon }. Throws {code,message} for refusals.
 */
function quote(PD, user, req, nowMs) {
  user = user || {}; nowMs = nowMs || Date.now();
  const fail = (message) => { const e = new Error(message); e.refusal = true; throw e; };
  const plan = String(req.plan || ""), billing = req.billing === "monthly" ? "monthly" : "annual", B = PD.billing;
  if (plan !== "starter" && plan !== "growth") fail("Choose the Starter or Growth plan. Enterprise is quoted by our team.");
  const curPlan = PD.plans[user.plan] && user.plan !== "free" ? user.plan : null;
  const exMs = toMs(user.planExpiresAt), active = !!curPlan && user.subscriptionStatus === "active" && exMs != null && exMs > nowMs;
  const lines = []; let subtotal;
  if (req.trial) {
    if (user.trialUsedAt || user.subscriptionStatus === "trialing") fail("The trial has already been used on this account.");
    if (active) fail("You already have an active paid plan.");
    subtotal = r2(PD.trial.price);
    lines.push({ label: `${PD.plans[plan].name} ${PD.trial.days}-day trial`, amount: subtotal });
    return finish({ kind: "trial", plan, billing: "monthly", days: PD.trial.days, subtotal, lines, credit: 0, discount: 0 });
  }
  const price = listPrice(PD, plan, billing);
  let days = periodDays(PD, billing), start = nowMs, credit = 0;
  lines.push({ label: `${PD.plans[plan].name} plan, ${billing === "annual" ? "12 months" : "1 month"}`, amount: price });
  subtotal = price;
  if (active && curPlan === plan) {
    start = exMs; // renewing early: the new period starts when the current one ends, nothing is lost
  } else if (active && curPlan !== plan) {
    const rank = { starter: 1, growth: 2 };
    if (rank[plan] < rank[curPlan]) fail(`You're on ${PD.plans[curPlan].name} until ${new Date(exMs).toISOString().slice(0, 10)}. You can switch down once this period ends.`);
    credit = Math.min(proration(user, nowMs), price);
    if (credit > 0) lines.push({ label: `Credit for unused ${PD.plans[curPlan].name} time`, amount: -credit });
  }
  const cp = checkCoupon(PD, req.coupon, nowMs, user);
  if (!cp.ok) fail(cp.reason);
  let discount = 0;
  if (!cp.none) { discount = r2(price * cp.pct / 100); lines.push({ label: cp.label || `Coupon ${cp.code}`, amount: -discount }); }
  return finish({ kind: "plan", plan, billing, days, subtotal: r2(price), lines, credit, discount, coupon: cp.none ? null : cp.code, startMs: start });

  function finish(q) {
    const net = Math.max(0, r2(q.subtotal - q.credit - q.discount));
    const floor = net > 0 ? Math.max(net, B.minChargeMajor) : B.minChargeMajor; // Razorpay can't take zero; a tiny remainder is rounded up to the minimum
    const tax = r2(floor * (B.taxRatePct || 0) / 100), total = r2(floor + tax);
    return { ...q, startMs: q.startMs || nowMs, net: floor, tax, taxLabel: B.taxLabel, taxRatePct: B.taxRatePct || 0, total, currency: B.currency, amountMinor: toMinor(total) };
  }
}

/** New expiry for a settled payment. */
function newPeriod(q, nowMs) { const start = Math.max(q.startMs || nowMs, nowMs); return { startMs: start, endMs: start + q.days * DAY }; }

const hmac = (secret, data) => crypto.createHmac("sha256", String(secret)).update(data).digest("hex");
function safeEqual(a, b) { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); }
/** Checkout success callback signature: HMAC_SHA256(order_id|payment_id, key_secret). */
const signCheckout = (secret, orderId, paymentId) => hmac(secret, `${orderId}|${paymentId}`);
const verifyCheckout = (secret, orderId, paymentId, sig) => !!(secret && orderId && paymentId && sig) && safeEqual(signCheckout(secret, orderId, paymentId), sig);
/** Webhook signature: HMAC_SHA256(raw body, webhook secret) in X-Razorpay-Signature. */
const verifyWebhook = (secret, rawBody, sig) => !!(secret && rawBody && sig) && safeEqual(hmac(secret, rawBody), sig);

const invoiceNumber = (year, seq) => `SA-${year}-${String(seq).padStart(6, "0")}`;
const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
/** Cleans billing details from the client. Returns {ok, value|error}. */
function cleanBillingDetails(d) {
  d = d || {}; const s = (k, n = 160) => String(d[k] ?? "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
  const v = { name: s("name", 100), company: s("company", 120), address: s("address", 300), city: s("city", 80), state: s("state", 80), postal: s("postal", 20), country: s("country", 60), gstin: s("gstin", 15).toUpperCase(), phone: s("phone", 24) };
  if (!v.name) return { ok: false, error: "Enter the name to put on your invoices." };
  if (!v.country) return { ok: false, error: "Choose your country." };
  if (v.gstin && !GSTIN.test(v.gstin)) return { ok: false, error: "That GSTIN doesn't look valid. It has 15 characters, for example 22AAAAA0000A1Z5." };
  return { ok: true, value: v };
}

module.exports = { r2, toMinor, listPrice, periodDays, proration, checkCoupon, quote, newPeriod, signCheckout, verifyCheckout, verifyWebhook, invoiceNumber, cleanBillingDetails, toMs, DAY };
