// Parity + economics checks for the pricing model. Run: node tests/pricing.test.js
const fs = require("fs"), path = require("path"), assert = require("assert");
const root = path.join(__dirname, "..");
const P = require(path.join(root, "functions/plans.js"));
const json = JSON.parse(fs.readFileSync(path.join(root, "pricing/plans.json"), "utf8"));
let fails = 0; const ck = (n, f) => { try { f(); console.log("PASS " + n); } catch (e) { fails++; console.log("FAIL " + n + " — " + e.message); } };

ck("functions/plans.js matches pricing/plans.json", () => assert.deepStrictEqual(P.PLAN_DATA.plans, json.plans));
ck("frontend pricing-config.js is the same generated module", () => {
  const a = fs.readFileSync(path.join(root, "functions/plans.js"), "utf8").split("\nmodule.exports")[0];
  const b = fs.readFileSync(path.join(root, "frontend/js/pricing-config.js"), "utf8").split("\nexport {")[0];
  assert.strictEqual(a, b);
});
ck("prices are exactly the brief", () => {
  const p = P.PLAN_DATA.plans;
  assert.deepStrictEqual([p.starter.monthly, p.starter.annualPerMonth, p.starter.websites], [149, 129, 1]);
  assert.deepStrictEqual([p.growth.monthly, p.growth.annualPerMonth, p.growth.websites], [320, 299, 6]);
  assert.strictEqual(p.enterprise.monthly, null);
  assert.deepStrictEqual([P.PLAN_DATA.trial.price, P.PLAN_DATA.trial.days], [5, 7]);
});
const floor = json.targets.worstCaseMarginMin;
for (const plan of ["starter", "growth"]) for (const b of ["annual", "monthly"]) {
  ck(`${plan} ${b}: >= ${floor * 100}% margin even at 100% use of every limit`, () => assert(P.marginFor(plan, b, 1, "worst").margin >= floor, (P.marginFor(plan, b, 1, "worst").margin * 100).toFixed(1) + "%"));
  ck(`${plan} ${b}: profitable (>=85%) at typical 25% use`, () => assert(P.marginFor(plan, b, json.targets.typicalUtilisation, "typical").margin >= 0.85));
}
ck("trial never loses money in the worst case", () => assert(P.trialEconomics("starter", "worst").profit >= 0, String(P.trialEconomics("starter", "worst").profit)));
ck("free preview worst-case cost stays under $9/mo", () => {
  const f = P.PLAN_DATA.plans.free, c = P.PLAN_DATA.costs;
  const cost = f.reports * c.report.worst + f.toolCallsPerDay * 30 * c.tool.worst + f.aiChatMessagesPerDay * 30 * c.chat.worst + f.aiChecksPerMonth * c.aiCheck.worst;
  assert(cost < 9, cost.toFixed(2));
});
ck("enterprise quote never below Growth and keeps >=60% margin on each extra site", () => {
  const q = json.enterpriseQuote, c = json.costs;
  assert(P.enterpriseQuote(7, "annual").perMonth > 299);
  const cost = q.reportsPerExtraSite * c.report.worst + q.toolCallsPerDayPerExtraSite * 30 * c.tool.worst + q.aiChatPerDayPerExtraSite * 30 * c.chat.worst + q.aiChecksPerExtraSite * c.aiCheck.worst + q.perExtraSiteAnnual * c.feePct;
  assert((q.perExtraSiteAnnual - cost) / q.perExtraSiteAnnual >= 0.6, ((q.perExtraSiteAnnual - cost) / q.perExtraSiteAnnual).toFixed(2));
});
ck("limits grow with the plan and legacy names can't be unlimited", () => {
  const e = (plan) => P.effectiveLimits({ plan });
  assert(e("growth").reports > e("starter").reports && e("starter").reports > e("free").reports);
  for (const k of ["agency", "pro", "enterprise", "nonsense", undefined]) assert(e(k).reports < 1000, String(k));
});
ck("active trial uses trial caps; an expired trial does not", () => {
  const now = Date.now();
  const t = P.effectiveLimits({ plan: "growth", subscriptionStatus: "trialing", trialEndsAt: now + 86400000 }, now);
  assert(t.inTrial && t.reports === 3 && t.toolCallsPerDay === 7 && t.websites === 2 && !t.whiteLabel);
  const x = P.effectiveLimits({ plan: "growth", subscriptionStatus: "trialing", trialEndsAt: now - 1 }, now);
  assert(!x.inTrial);
});
ck("enterprise custom limits apply only to enterprise", () => {
  assert.strictEqual(P.effectiveLimits({ plan: "enterprise", customLimits: { websites: 12, reports: 90 } }).websites, 12);
  assert.strictEqual(P.effectiveLimits({ plan: "starter", customLimits: { websites: 12 } }).websites, 1);
});
ck("siteKey normalises hosts", () => { assert.strictEqual(P.siteKey("https://WWW.Example.com/x?y"), "example.com"); assert.strictEqual(P.siteKey("example.com"), "example.com"); assert.strictEqual(P.siteKey("::"), ""); });
ck("server wiring: enforcement on, sites + trial + scheduled-audit checks present", () => {
  const s = require("./fn-src")();
  for (const needle of ["ENFORCE_PLAN_LIMITS = true", "Over sites:", "exports.expireTrials", "exports.removeSite", "eff.scheduledAudits", "Plans.effectiveLimits(user)"]) assert(s.includes(needle), needle);
});
ck("firestore.rules: profile update is an allowlist that excludes every server-only field", () => {
  const r = fs.readFileSync(path.join(root, "firestore.rules"), "utf8");
  const i = r.indexOf("hasOnly(["), seg = r.slice(i, r.indexOf("])", i));
  assert(i > 0, "hasOnly allowlist missing");
  for (const k of ["'sites'", "'trialEndsAt'", "'customLimits'", "'limitOverride'", "'trialUsed'", "'plan'", "'aiChecksUsed'", "'reportsUsed'", "'dailyUsage'"]) assert(!seg.includes(k), "client could write " + k);
});
console.log(fails ? `FAILS: ${fails}` : "ALL PASS"); process.exit(fails ? 1 : 0);
