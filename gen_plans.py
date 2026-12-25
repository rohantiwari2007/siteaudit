#!/usr/bin/env python3
"""Generates functions/plans.js (CommonJS) and frontend/js/pricing-config.js (ES module)
from pricing/plans.json so the server and the pricing pages can never disagree."""
import json, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = json.load(open(os.path.join(root, "pricing/plans.json")))
body = r'''
const PLAN_DATA = __DATA__;
const UNLIMITED = 100000;
/** One "AI token" is the user-facing unit for AI & SERP checks: 1 check = 10 tokens (the server keeps counting checks). */
const TOKENS_PER_CHECK = 10;
const toMs = (t) => t == null ? null : typeof t === "number" ? t : t.toMillis ? t.toMillis() : t instanceof Date ? t.getTime() : null;

/** Maps legacy plan names (pro/agency) and unknown values onto a real plan id. */
function canonicalPlan(id) {
  const k = String(id || "free").toLowerCase();
  if (PLAN_DATA.plans[k]) return k;
  return PLAN_DATA.legacyAliases[k] || "free";
}

/** The limits that actually apply to an account RIGHT NOW.
 *  user = { plan, subscriptionStatus, trialEndsAt (ms number | Date | Firestore Timestamp), customLimits }.
 *  - Active trial  -> the trial caps (3 reports, 8 lookups/day, 10 chat/day, 1-2 sites) whatever the plan.
 *  - Enterprise    -> user.customLimits (set by sales), falling back to Growth limits until sales has set them,
 *                     so an Enterprise label can never mean "unlimited" by accident.
 *  - Otherwise     -> the plan's own limits. */
function baseLimits(user, nowMs) {
  user = user || {};
  nowMs = nowMs || Date.now();
  let plan = canonicalPlan(user.plan);
  // A paid plan bought through checkout has a planExpiresAt. Past it, access drops to the Free preview immediately
  // (the nightly job just tidies the profile), so nobody keeps paid limits after their period ends.
  const exMs = toMs(user.planExpiresAt);
  const trEnd = toMs(user.trialEndsAt);
  const trialOver = user.subscriptionStatus === "trialing" && trEnd != null && trEnd <= nowMs && user.trialConverted !== true;
  if ((plan === "starter" || plan === "growth") && ((exMs != null && exMs <= nowMs && user.subscriptionStatus !== "trialing") || trialOver)) {
    const f = PLAN_DATA.plans.free;
    return { plan: "free", inTrial: false, expired: true, lapsedPlan: plan, reports: f.reports, toolCallsPerDay: f.toolCallsPerDay, aiChatMessagesPerDay: f.aiChatMessagesPerDay,
      websites: f.websites, whiteLabel: false, scheduledAudits: f.scheduledAudits, aiChecks: f.aiChecksPerMonth };
  }
  const te = user.trialEndsAt;
  const endMs = te == null ? null : typeof te === "number" ? te : te.toMillis ? te.toMillis() : te instanceof Date ? te.getTime() : null;
  const inTrial = user.subscriptionStatus === "trialing" && endMs != null && endMs > nowMs && (plan === "starter" || plan === "growth");
  if (inTrial) {
    const t = PLAN_DATA.trial;
    return { plan, inTrial: true, reports: t.reports, toolCallsPerDay: t.toolCallsPerDay, aiChatMessagesPerDay: t.aiChatMessagesPerDay,
      websites: t.websites[plan], whiteLabel: false, scheduledAudits: 0, aiChecks: t.aiChecks };
  }
  const p = PLAN_DATA.plans[plan === "enterprise" ? "growth" : plan];
  const out = { plan, inTrial: false, reports: p.reports, toolCallsPerDay: p.toolCallsPerDay, aiChatMessagesPerDay: p.aiChatMessagesPerDay,
    websites: p.websites, whiteLabel: PLAN_DATA.plans[plan].whiteLabel, scheduledAudits: p.scheduledAudits, aiChecks: p.aiChecksPerMonth };
  if (plan === "enterprise" && user.customLimits) {
    for (const k of ["reports", "toolCallsPerDay", "aiChatMessagesPerDay", "websites", "scheduledAudits", "aiChecks"]) {
      const v = Number(user.customLimits[k]);
      if (isFinite(v) && v > 0) out[k] = v;
    }
  }
  return out;
}

const OVERRIDE_KEYS = ["reports", "toolCallsPerDay", "aiChatMessagesPerDay", "websites", "scheduledAudits", "aiChecks"];
/** Limits for an account right now: the plan's (or trial's) limits, then any per-account overrides an admin has set
 *  (user.limitOverrides). An override of 0 switches that allowance off; UNLIMITED lifts it. */
function effectiveLimits(user, nowMs) {
  const out = baseLimits(user, nowMs), ov = user && user.limitOverrides;
  if (ov && typeof ov === "object") {
    for (const k of OVERRIDE_KEYS) { const v = ov[k]; if (typeof v === "number" && isFinite(v) && v >= 0) { out[k] = Math.min(v, UNLIMITED); out.overridden = true; } }
  }
  return out;
}

/** Estimated monthly cost + margin for a plan.
 *  billing: "annual" | "monthly";  utilisation: 0..1 share of every limit used;  col: "worst" | "typical" unit costs. */
function marginFor(planId, billing, utilisation, col) {
  const p = PLAN_DATA.plans[planId], c = PLAN_DATA.costs;
  const price = billing === "annual" ? p.annualPerMonth : p.monthly;
  if (!price) return null;
  col = col || "worst"; utilisation = utilisation == null ? 1 : utilisation;
  const reports = p.reports * utilisation * c.report[col];
  const tools = p.toolCallsPerDay * 30 * utilisation * c.tool[col];
  const chat = p.aiChatMessagesPerDay * 30 * utilisation * c.chat[col];
  const ai = p.aiChecksPerMonth * utilisation * c.aiCheck[col];
  const fee = price * c.feePct + (billing === "annual" ? c.feeFixed / 12 : c.feeFixed);
  const cost = reports + tools + chat + ai + fee + c.overheadPerMonth;
  return { price, reports, tools, chat, ai, fee, overhead: c.overheadPerMonth, cost, profit: price - cost, margin: (price - cost) / price };
}

/** Trial economics: $5 in, capped usage out. */
function trialEconomics(planId, col, utilisation) {
  const t = PLAN_DATA.trial, c = PLAN_DATA.costs; col = col || "worst"; utilisation = utilisation == null ? 1 : utilisation;
  const use = (t.reports * c.report[col] + t.toolCallsPerDay * t.days * c.tool[col] + t.aiChatMessagesPerDay * t.days * c.chat[col] + t.aiChecks * c.aiCheck[col]) * utilisation;
  const fee = t.price * c.feePct + c.feeFixed;
  return { price: t.price, usage: use, fee, profit: t.price - use - fee };
}

/** Floor quote for Enterprise (>6 websites). Never goes below Growth. */
function enterpriseQuote(sites, billing) {
  const q = PLAN_DATA.enterpriseQuote, extra = Math.max(0, Math.ceil(sites) - q.includedSites);
  const base = billing === "monthly" ? PLAN_DATA.plans.growth.monthly : q.baseAnnualPerMonth;
  const per = billing === "monthly" ? q.perExtraSiteMonthly : q.perExtraSiteAnnual;
  return { sites: Math.ceil(sites), perMonth: base + extra * per, extraSites: extra,
    reports: PLAN_DATA.plans.growth.reports + extra * q.reportsPerExtraSite,
    toolCallsPerDay: PLAN_DATA.plans.growth.toolCallsPerDay + extra * q.toolCallsPerDayPerExtraSite,
    aiChatMessagesPerDay: PLAN_DATA.plans.growth.aiChatMessagesPerDay + extra * q.aiChatPerDayPerExtraSite,
    aiChecks: PLAN_DATA.plans.growth.aiChecksPerMonth + extra * q.aiChecksPerExtraSite };
}

/** Hostname used to count "websites": lower-cased, no www. */
function siteKey(url) {
  try { return new URL(/^https?:\/\//i.test(url) ? url : "https://" + url).hostname.toLowerCase().replace(/^www\./, ""); }
  catch { return ""; }
}
'''
body = body.replace("__DATA__", json.dumps({k: v for k, v in data.items() if k != "_note"}, indent=2))
hdr = "// AUTO-GENERATED by tools-src/gen_plans.py from pricing/plans.json — do not edit by hand.\n"
exports = "PLAN_DATA, UNLIMITED, TOKENS_PER_CHECK, OVERRIDE_KEYS, canonicalPlan, effectiveLimits, marginFor, trialEconomics, enterpriseQuote, siteKey"
open(os.path.join(root, "functions/plans.js"), "w").write(hdr + body + "\nmodule.exports = { " + exports + " };\n")
open(os.path.join(root, "frontend/js/pricing-config.js"), "w").write(hdr + body + "\nexport { " + exports + " };\n")
print("ok")
