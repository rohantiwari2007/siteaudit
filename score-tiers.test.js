// Round 275: one set of Site Audit score tiers everywhere (Good 80+, Needs work 50-79, Critical under 50).
// Before R275 the same score could be "good" on one page and "needs work" on another (cut-offs of 55, 60, 70
// and 90 were scattered across files). This pins every score-tier rule a page uses to the canonical one in
// frontend/js/report/gauges.js (scoreTier) and checks the reports-list histogram uses the same bins.
const fs = require("fs"), assert = require("assert");
const FE = __dirname + "/../frontend/js/";
const read = (f) => fs.readFileSync(FE + f, "utf8");
let pass = 0, fail = 0;
const ck = (n, fn) => { try { fn(); pass++; } catch (e) { fail++; console.error("FAIL:", n, "-", e.message); } };

// Each entry: file, a regex that captures the two cut-offs of that file's tier rule.
const RULES = [
  ["report/gauges.js", /score >= (\d+)\) return "good";\s*if \(score >= (\d+)\) return "mid"/],
  ["reports/format.js", /score >= (\d+)\) return "status-score-good";\s*if \(score >= (\d+)\) return "status-score-mid"/],
  ["reports/format.js", /const col = \(v\) => \(v >= (\d+) \? "var\(--pass\)" : v >= (\d+) \?/],
  ["chart-helpers.js", /return value >= (\d+) \? p\.pass : value >= (\d+) \? p\.amberDeep/],
  ["report/sidebar.js", /score >= (\d+) \? "good" : score >= (\d+) \? "mid"/],
  ["dashboard.js", /sc >= (\d+) \? "good" : sc >= (\d+) \? "mid"/],
  ["dashboard.js", /sc >= (\d+) \? "var\(--pass\)" : sc >= (\d+) \?/],
  ["websites.js", /n >= (\d+) \? "is-good" : n >= (\d+) \? "is-mid"/],
  ["agency.js", /s >= (\d+) \? "ok" : s >= (\d+) \? "med"/],
  ["workspace.js", /s >= (\d+) \? "ok" : s >= (\d+) \? "med"/],
  ["viz.js", /score >= (\d+) \? "ok" : score >= (\d+) \? "med"/],
];
for (const [f, re] of RULES) {
  ck(`${f} uses the 80 / 50 tiers`, () => {
    const m = read(f).match(re);
    assert.ok(m, "tier rule not found (was it rewritten? update this test with the new shape)");
    assert.deepStrictEqual([Number(m[1]), Number(m[2])], [80, 50]);
  });
}
ck("reports histogram bins are the same tiers", () => {
  const s = read("reports/overview.js");
  for (const bin of ['min: 80, max: 100', 'min: 50, max: 79', 'min: 0, max: 49']) assert.ok(s.includes(bin), bin);
  assert.ok(!/min: (90|70), max:/.test(s), "old 90/70 bins are back");
});
(async () => {
  const src = read("report/gauges.js");
  const fn = new Function(src.slice(src.indexOf("export function scoreTier"), src.indexOf("}", src.indexOf("export function scoreTier")) + 1).replace("export ", "") + "; return scoreTier;")();
  ck("scoreTier(80) is good, 79 needs work, 50 needs work, 49 critical", () => assert.deepStrictEqual([80, 79, 50, 49].map(fn), ["good", "mid", "mid", "bad"]));
  console.log(fail ? `${fail} FAILED, ${pass} passed` : `ALL PASS (${pass})`);
  process.exit(fail ? 1 : 0);
})();
