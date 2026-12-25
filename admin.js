"use strict";
// Pure admin helpers (no I/O): who is an admin, which tools exist, cleaning limits, building plan grants, revenue roll-ups.
// The adminApi callable in index.js does the Firestore/Auth work; this file is unit-tested in tests/admin.test.js.
const DAY = 864e5;

/** Every switchable tool and the server callables it controls. */
const TOOLS = {
  reports: { label: "Site reports", fns: ["createReport", "retryReport"] },
  ai_visibility: { label: "AI Visibility Tracker", fns: ["runAiVisibility"] },
  ai_explorer: { label: "Prompt Explorer", fns: ["exploreAiPrompts"] },
  citations: { label: "AI citation checks", fns: ["checkAiCitations"] },
  serp_tracker: { label: "SERP Feature Tracker", fns: ["runSerpTracker"] },
  local_grid: { label: "Local Rank Grid", fns: ["runLocalGrid"] },
  competitor: { label: "Competitor tracking", fns: ["snapshotCompetitors"] },
  seo_research: { label: "SEO research tools", fns: ["getDomainOverview", "getKeywordGap", "getBacklinkGap", "compareDomains", "getReferringDomains", "getTopPages", "getKeywordOverview", "getKeywordIdeas", "getBacklinkAudit", "getOrganicRankings", "getTopicResearch", "getAdResearch"] },
  content: { label: "Content analysis", fns: ["analyzeContent"] },
  chat: { label: "AI chat assistant", fns: ["sendChatMessage"] }
};
const toolIds = () => Object.keys(TOOLS);
const cleanToolList = (arr) => [...new Set((Array.isArray(arr) ? arr : []).map(String).filter((t) => TOOLS[t]))];

/** Admin = custom claim `admin: true`, or (to bootstrap the first admin) a verified email on the ADMIN_EMAILS list. */
function isAdmin(token, bootList) {
  if (!token) return false;
  if (token.admin === true) return true;
  const list = String(bootList || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  return !!(token.email && token.email_verified === true && list.includes(String(token.email).toLowerCase()));
}

/** Is this tool switched off for this account? global = config/features doc data; user = users/{uid} data. */
function toolState(toolId, global, user) {
  user = user || {}; global = global || {};
  if (user.suspended === true) return { off: true, why: "suspended", message: "This account is suspended. Contact support." };
  if (cleanToolList(global.disabledTools).includes(toolId)) return { off: true, why: "global", message: global.disabledMessage || `${TOOLS[toolId].label} is temporarily switched off. Please try again later.` };
  if (cleanToolList(user.toolsDisabled).includes(toolId)) return { off: true, why: "account", message: `${TOOLS[toolId].label} isn't enabled on your account. Contact support to switch it on.` };
  return { off: false };
}

/** Per-account limit overrides from the admin form. null/"" for a key removes it; returns {ok, value|error}. */
function cleanLimits(input, UNLIMITED, keys) {
  const out = {};
  for (const k of keys) {
    const v = input && input[k];
    if (v === undefined || v === null || v === "") continue;
    const n = Number(v);
    if (!isFinite(n) || n < 0 || n > UNLIMITED || Math.floor(n) !== n) return { ok: false, error: `${k} must be a whole number between 0 and ${UNLIMITED}.` };
    out[k] = n;
  }
  return { ok: true, value: out };
}

/** The profile fields to write when an admin sets a plan. mode: "paid" (complimentary period) | "trial" | "free". */
function planGrant(PD, req, nowMs) {
  const plan = String(req.plan || "");
  if (plan === "free" || req.mode === "free") return { ok: true, set: { plan: "free", subscriptionStatus: "none", planExpiresAt: null, planStartedAt: null, planPeriodPaid: 0, lapsedPlan: null, trialEndsAt: null }, summary: "Moved to Free preview" };
  if (!PD.plans[plan] || (plan !== "starter" && plan !== "growth" && plan !== "enterprise")) return { ok: false, error: "Unknown plan." };
  const days = Math.floor(Number(req.days));
  if (req.mode === "trial") {
    if (plan === "enterprise") return { ok: false, error: "Enterprise has no trial." };
    if (!(days >= 1 && days <= 90)) return { ok: false, error: "Trial length must be 1 to 90 days." };
    return { ok: true, set: { plan, subscriptionStatus: "trialing", trialEndsAt: nowMs + days * DAY, planExpiresAt: null, trialConverted: false }, summary: `${PD.plans[plan].name} trial for ${days} days` };
  }
  if (plan === "enterprise") return { ok: true, set: { plan, subscriptionStatus: "active", planExpiresAt: null, planStartedAt: null, trialEndsAt: null, lapsedPlan: null }, summary: "Enterprise (managed, no expiry)" };
  if (!(days >= 1 && days <= 3660)) return { ok: false, error: "Days must be 1 to 3660." };
  return { ok: true, set: { plan, subscriptionStatus: "active", planBilling: req.billing === "monthly" ? "monthly" : "annual", planStartedAt: nowMs, planExpiresAt: nowMs + days * DAY, planPeriodPaid: 0, trialConverted: true, trialEndsAt: null, lapsedPlan: null }, summary: `${PD.plans[plan].name} for ${days} days (complimentary)` };
}

/** Sum of paid invoice totals per UTC month for the last `months` months (oldest first). */
function monthlyRevenue(invoices, nowMs, months) {
  const keys = []; const d = new Date(nowMs);
  for (let i = months - 1; i >= 0; i--) { const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - i, 1)); keys.push(x.getUTCFullYear() + "-" + String(x.getUTCMonth() + 1).padStart(2, "0")); }
  const map = Object.fromEntries(keys.map((k) => [k, { revenue: 0, count: 0 }]));
  for (const i of invoices || []) {
    if (i.status !== "paid") continue;
    const t = new Date(i.atMs), k = t.getUTCFullYear() + "-" + String(t.getUTCMonth() + 1).padStart(2, "0");
    if (map[k]) { map[k].revenue += Number(i.total) || 0; map[k].count += 1; }
  }
  return keys.map((k) => ({ month: k, revenue: Math.round(map[k].revenue * 100) / 100, count: map[k].count }));
}

/** What the admin table needs from a profile, and nothing secret. */
function userRow(id, u, PD, eff) {
  u = u || {}; const ms = (t) => t && t.toMillis ? t.toMillis() : typeof t === "number" ? t : null;
  return { uid: id, email: u.email || "", name: u.displayName || "", company: u.company || "", plan: u.plan || "free", status: u.subscriptionStatus || "none", suspended: u.suspended === true,
    expiresAtMs: ms(u.planExpiresAt), trialEndsAtMs: ms(u.trialEndsAt), createdAtMs: ms(u.createdAt), lastPaymentMs: ms(u.lastPaymentAt),
    reportsUsed: u.reportsUsed || 0, aiChecksUsed: u.aiChecksUsed || 0, sites: Array.isArray(u.sites) ? u.sites.length : 0,
    toolsDisabled: cleanToolList(u.toolsDisabled), overridden: !!(u.limitOverrides && Object.keys(u.limitOverrides).length),
    limits: eff ? { reports: eff.reports, aiChecks: eff.aiChecks, toolCallsPerDay: eff.toolCallsPerDay, aiChatMessagesPerDay: eff.aiChatMessagesPerDay, websites: eff.websites, scheduledAudits: eff.scheduledAudits, expired: !!eff.expired } : null };
}

const cleanText = (s, n = 200) => String(s ?? "").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

// ---- roles ----
// owner: everything. billing: plans, invoices, refunds, coupons. support: accounts, limits, tools, passwords. viewer: read-only.
const ROLES = {
  owner: { label: "Owner", desc: "Everything, including admins, global switches and deleting accounts." },
  billing: { label: "Billing", desc: "Plans, invoices, refunds and coupons. Can see accounts." },
  support: { label: "Support", desc: "Create and manage accounts, limits, tools, password resets. No money or admin settings." },
  viewer: { label: "Viewer", desc: "Read-only access to everything except the audit log and admins." }
};
const ALL = ["owner", "billing", "support", "viewer"];
const ACTION_ROLES = {
  whoami: ALL, overview: ALL, users: ALL, user: ALL, analytics: ALL, reports: ALL, features: ALL,
  invoices: ["owner", "billing", "viewer"], coupons: ["owner", "billing", "viewer"], saveCoupon: ["owner", "billing"], deleteCoupon: ["owner", "billing"],
  refund: ["owner", "billing"], setPlan: ["owner", "billing"], extendPlan: ["owner", "billing"],
  createUser: ["owner", "support"], setLimits: ["owner", "support"], resetUsage: ["owner", "support"], setUserTools: ["owner", "support"], suspend: ["owner", "support"],
  revokeSessions: ["owner", "support"], resetLink: ["owner", "support"], setNote: ["owner", "support"], setEmail: ["owner", "support"], markVerified: ["owner", "support"],
  resetMfa: ["owner", "support"], exportUser: ["owner", "support"], bulk: ["owner", "support", "billing"],
  deleteUser: ["owner"], setFeatures: ["owner"], audit: ["owner"], admins: ["owner"], addAdmin: ["owner"], setAdmin: ["owner"], setAdminRole: ["owner"]
};
const BULK_ACTION = { setPlan: "setPlan", setTools: "setUserTools", suspend: "suspend", resetUsage: "resetUsage" };
// Re-confirm sign-in (password + second step) within the last 15 minutes before these.
const SENSITIVE = new Set(["deleteUser", "setAdmin", "addAdmin", "setAdminRole", "refund", "setFeatures", "resetMfa", "setEmail", "exportUser", "bulk", "setPlan"]);
const FRESH_MS = 15 * 60 * 1000, SESSION_MS = 12 * 3600 * 1000;
const isRole = (r) => Object.prototype.hasOwnProperty.call(ROLES, r);
/** Claim `adminRole`; admins created before roles existed (claim only, or bootstrap email) are owners. */
const roleOf = (token) => (token && isRole(token.adminRole) ? token.adminRole : "owner");
const can = (role, action, args) => {
  if (action === "bulk" && args && BULK_ACTION[args.op]) action = BULK_ACTION[args.op];
  const r = ACTION_ROLES[action]; return !!r && r.includes(role);
};
const allowedActions = (role) => Object.keys(ACTION_ROLES).filter((a) => ACTION_ROLES[a].includes(role));
const secondFactorDone = (token) => !!(token && token.firebase && token.firebase.sign_in_second_factor);
/** Returns null when fine, else {code, message}. authTimeMs from the token's auth_time. */
function sessionProblem(action, args, token, nowMs, requireMfa) {
  const at = Number(token && token.auth_time || 0) * 1000;
  if (requireMfa && action !== "whoami" && !secondFactorDone(token)) return { code: "MFA_REQUIRED", message: "MFA_REQUIRED: Turn on two-step verification and sign in with your code to use the admin console." };
  if (action !== "whoami") {
    if (!at || nowMs - at > SESSION_MS) return { code: "REAUTH", message: "REAUTH: Your admin session has expired. Sign in again." };
    if ((SENSITIVE.has(action) && !(action === "bulk" && args && args.op !== "setPlan" && args.op !== "suspend")) && nowMs - at > FRESH_MS) return { code: "REAUTH", message: "REAUTH: Confirm it's you to continue." };
  }
  return null;
}

module.exports = { ROLES, ACTION_ROLES, SENSITIVE, FRESH_MS, SESSION_MS, isRole, roleOf, can, allowedActions, secondFactorDone, sessionProblem, TOOLS, toolIds, cleanToolList, isAdmin, toolState, cleanLimits, planGrant, monthlyRevenue, userRow, cleanText, EMAIL, DAY };
