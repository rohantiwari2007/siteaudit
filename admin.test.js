const assert = require("assert"); const A = require("../functions/admin.js"); const P = require("../functions/plans.js"); const PD = P.PLAN_DATA;
let f = 0; const ck = (n, fn) => { try { fn(); console.log("PASS " + n); } catch (e) { f++; console.log("FAIL " + n + " — " + e.message.split("\n")[0]); } };
const NOW = Date.UTC(2026, 11, 5), D = 864e5;
ck("admin: claim wins; bootstrap list needs a verified email", () => {
  assert(A.isAdmin({ admin: true }, "")); assert(!A.isAdmin({ admin: "true" }, "")); assert(!A.isAdmin(null, "a@b.com")); assert(!A.isAdmin({}, ""));
  assert(A.isAdmin({ email: "Boss@Acme.com", email_verified: true }, " other@x.com, boss@acme.com "));
  assert(!A.isAdmin({ email: "boss@acme.com", email_verified: false }, "boss@acme.com")); assert(!A.isAdmin({ email: "x@y.com", email_verified: true }, "boss@acme.com"));
});
ck("tools: every callable is mapped once", () => { const seen = {}; for (const [id, t] of Object.entries(A.TOOLS)) for (const fn of t.fns) { assert(!seen[fn], fn + " mapped twice"); seen[fn] = id; } assert(seen.runAiVisibility === "ai_visibility" && seen.getDomainOverview === "seo_research"); });
ck("tools: cleanToolList drops unknown and duplicates", () => assert.deepStrictEqual(A.cleanToolList(["chat", "chat", "bogus", 5, "reports"]), ["chat", "reports"]));
ck("toolState: global, account, suspended precedence", () => {
  assert(!A.toolState("chat", {}, {}).off);
  assert.strictEqual(A.toolState("chat", { disabledTools: ["chat"], disabledMessage: "Down for maintenance" }, {}).message, "Down for maintenance");
  assert.strictEqual(A.toolState("chat", {}, { toolsDisabled: ["chat"] }).why, "account"); assert(!A.toolState("reports", {}, { toolsDisabled: ["chat"] }).off);
  assert.strictEqual(A.toolState("chat", { disabledTools: [] }, { suspended: true }).why, "suspended");
});
ck("cleanLimits: accepts whole numbers 0..UNLIMITED, skips blanks, rejects junk", () => {
  const k = P.OVERRIDE_KEYS, U = P.UNLIMITED;
  assert.deepStrictEqual(A.cleanLimits({ reports: "60", aiChecks: 0, websites: "", chat: 5 }, U, k).value, { reports: 60, aiChecks: 0 });
  for (const bad of [-1, 1.5, "abc", U + 1, NaN]) assert(!A.cleanLimits({ reports: bad }, U, k).ok);
});
ck("effectiveLimits: overrides apply on any plan (raise, zero, unlimited), junk ignored", () => {
  const e = P.effectiveLimits({ plan: "starter", limitOverrides: { reports: 99, aiChecks: 0, websites: 100000, toolCallsPerDay: -4, scheduledAudits: "x" } }, NOW);
  assert.strictEqual(e.reports, 99); assert.strictEqual(e.aiChecks, 0); assert.strictEqual(e.websites, P.UNLIMITED); assert.strictEqual(e.toolCallsPerDay, PD.plans.starter.toolCallsPerDay); assert(e.overridden);
  assert(!P.effectiveLimits({ plan: "starter" }, NOW).overridden);
  const ex = P.effectiveLimits({ plan: "growth", subscriptionStatus: "active", planExpiresAt: NOW - 1, limitOverrides: { reports: 7 } }, NOW); assert(ex.expired && ex.reports === 7);
});
ck("planGrant: paid, trial, free, enterprise and bad input", () => {
  const g = A.planGrant(PD, { plan: "growth", days: 30, billing: "monthly" }, NOW); assert(g.ok && g.set.planExpiresAt === NOW + 30 * D && g.set.subscriptionStatus === "active" && g.set.planPeriodPaid === 0);
  const t = A.planGrant(PD, { plan: "starter", mode: "trial", days: 14 }, NOW); assert(t.ok && t.set.subscriptionStatus === "trialing" && t.set.trialEndsAt === NOW + 14 * D);
  assert(A.planGrant(PD, { plan: "free" }, NOW).set.plan === "free");
  assert(A.planGrant(PD, { plan: "enterprise" }, NOW).set.planExpiresAt === null);
  for (const bad of [{ plan: "gold", days: 5 }, { plan: "growth", days: 0 }, { plan: "growth", days: 99999 }, { plan: "enterprise", mode: "trial", days: 5 }, { plan: "starter", mode: "trial", days: 200 }]) assert(!A.planGrant(PD, bad, NOW).ok);
});
ck("planGrant result drives effectiveLimits correctly", () => { const g = A.planGrant(PD, { plan: "growth", days: 10 }, NOW); const e = P.effectiveLimits({ plan: "growth", subscriptionStatus: g.set.subscriptionStatus, planExpiresAt: g.set.planExpiresAt }, NOW); assert(!e.expired && e.reports === PD.plans.growth.reports); const e2 = P.effectiveLimits({ plan: "growth", subscriptionStatus: "active", planExpiresAt: g.set.planExpiresAt }, NOW + 11 * D); assert(e2.expired); });
ck("monthlyRevenue buckets paid invoices, skips refunded and old", () => {
  const r = A.monthlyRevenue([{ status: "paid", total: 100, atMs: Date.UTC(2026, 11, 2) }, { status: "paid", total: 50.5, atMs: Date.UTC(2026, 11, 4) }, { status: "refunded", total: 999, atMs: Date.UTC(2026, 11, 3) }, { status: "paid", total: 70, atMs: Date.UTC(2026, 9, 9) }, { status: "paid", total: 5, atMs: Date.UTC(2025, 0, 1) }], NOW, 6);
  assert.strictEqual(r.length, 6); assert.strictEqual(r[5].month, "2026-12"); assert.strictEqual(r[5].revenue, 150.5); assert.strictEqual(r[5].count, 2); assert.strictEqual(r.find((x) => x.month === "2026-10").revenue, 70); assert.strictEqual(r[0].month, "2026-07");
});
ck("userRow exposes no secrets and flags state", () => { const row = A.userRow("u1", { email: "a@b.com", plan: "growth", suspended: true, toolsDisabled: ["chat", "zzz"], limitOverrides: { reports: 5 }, googleTokens: "SECRET", refreshToken: "SECRET" }, PD, P.effectiveLimits({ plan: "growth" }, NOW)); assert(!JSON.stringify(row).includes("SECRET")); assert(row.suspended && row.overridden && row.toolsDisabled.length === 1 && row.limits.reports === PD.plans.growth.reports); });
ck("cleanText strips markup and control characters", () => { const c = A.cleanText("  <b>Hi</b>\n\tthere "); assert(!/[<>\n\t]/.test(c) && c.includes("Hi") && c.includes("there")); });

// ---- roles, MFA and fresh-sign-in rules ----
{
  const A = require("../functions/admin");
  const t = (n, f) => { try { f(); console.log("PASS " + n); } catch (e) { console.log("FAIL " + n + ": " + e.message); process.exitCode = 1; } };
  const assert = require("assert");
  t("legacy claim-only admins are owners; unknown roles fall back to owner only via missing claim", () => { assert.strictEqual(A.roleOf({ admin: true }), "owner"); assert.strictEqual(A.roleOf({ admin: true, adminRole: "support" }), "support"); assert.strictEqual(A.roleOf({ admin: true, adminRole: "god" }), "owner"); });
  t("every admin action has an owner permission; owner can do all", () => { for (const a of Object.keys(A.ACTION_ROLES)) assert.ok(A.can("owner", a), a); });
  t("viewer is read-only", () => { for (const a of ["setPlan", "deleteUser", "suspend", "setLimits", "refund", "setFeatures", "addAdmin", "bulk", "saveCoupon"]) assert.ok(!A.can("viewer", a), a); assert.ok(A.can("viewer", "users")); assert.ok(!A.can("viewer", "audit")); assert.ok(!A.can("viewer", "admins")); });
  t("support cannot touch money, admins or global switches", () => { for (const a of ["setPlan", "refund", "saveCoupon", "deleteUser", "setFeatures", "addAdmin", "setAdmin", "setAdminRole", "audit"]) assert.ok(!A.can("support", a), a); assert.ok(A.can("support", "setLimits")); assert.ok(A.can("support", "resetLink")); });
  t("billing cannot manage accounts or admins", () => { for (const a of ["suspend", "deleteUser", "setLimits", "setUserTools", "addAdmin", "resetMfa"]) assert.ok(!A.can("billing", a), a); assert.ok(A.can("billing", "refund")); assert.ok(A.can("billing", "setPlan")); });
  t("bulk is checked per operation", () => { assert.ok(A.can("billing", "bulk", { op: "setPlan" })); assert.ok(!A.can("billing", "bulk", { op: "suspend" })); assert.ok(A.can("support", "bulk", { op: "suspend" })); assert.ok(!A.can("support", "bulk", { op: "setPlan" })); assert.ok(!A.can("viewer", "bulk", { op: "resetUsage" })); assert.ok(!A.can("owner", "nope")); });
  t("unknown action is denied for everyone", () => { assert.ok(!A.can("owner", "dropDatabase")); });
  const now = Date.UTC(2026, 11, 5, 12), tk = (o) => ({ auth_time: Math.floor((now - o.ageMin * 60000) / 1000), firebase: o.mfa ? { sign_in_second_factor: "totp" } : {} });
  t("MFA required: blocked without second factor, whoami still answers", () => { assert.strictEqual(A.sessionProblem("users", {}, tk({ ageMin: 1 }), now, true).code, "MFA_REQUIRED"); assert.strictEqual(A.sessionProblem("whoami", {}, tk({ ageMin: 1 }), now, true), null); assert.strictEqual(A.sessionProblem("users", {}, tk({ ageMin: 1, mfa: true }), now, true), null); assert.strictEqual(A.sessionProblem("users", {}, tk({ ageMin: 1 }), now, false), null); });
  t("sensitive actions need a sign-in from the last 15 minutes", () => { assert.strictEqual(A.sessionProblem("deleteUser", {}, tk({ ageMin: 30, mfa: true }), now, true).code, "REAUTH"); assert.strictEqual(A.sessionProblem("deleteUser", {}, tk({ ageMin: 5, mfa: true }), now, true), null); assert.strictEqual(A.sessionProblem("users", {}, tk({ ageMin: 300, mfa: true }), now, true), null); });
  t("sessions older than 12 hours must sign in again, missing auth_time too", () => { assert.strictEqual(A.sessionProblem("users", {}, tk({ ageMin: 13 * 60, mfa: true }), now, true).code, "REAUTH"); assert.strictEqual(A.sessionProblem("users", {}, { firebase: { sign_in_second_factor: "totp" } }, now, true).code, "REAUTH"); });
  t("low-risk bulk ops don't force a fresh sign-in, setPlan/suspend do", () => { assert.strictEqual(A.sessionProblem("bulk", { op: "resetUsage" }, tk({ ageMin: 60, mfa: true }), now, true), null); assert.strictEqual(A.sessionProblem("bulk", { op: "setPlan" }, tk({ ageMin: 60, mfa: true }), now, true).code, "REAUTH"); });
}
console.log(f || process.exitCode ? "FAILS" : "ALL PASS"); process.exit(f || process.exitCode ? 1 : 0);
