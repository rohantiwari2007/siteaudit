// Round 274: Site Audit score consistency (Issue A). The report page repeats the overall score and the
// error/warning counts in several places; they must all come from the same canonical values.
//  - functions/lib/overall-score.js is the server rule that sets overallScore on every saved audit.
//  - frontend/js/report/score-facts.js is what the ring, "How this score was built", hero mix, insight
//    line, sidebar and sticky bar read.
const fs = require("fs"), assert = require("assert");
const { canonicalOverallScore, scoredCategoriesOf } = require("../functions/lib/overall-score.js");
const load = async (f) => import("data:text/javascript;base64," + Buffer.from(fs.readFileSync(__dirname + "/../frontend/js/" + f, "utf8")).toString("base64"));
let pass = 0, fail = 0;
const ck = (n, fn) => { try { fn(); pass++; } catch (e) { fail++; console.error("FAIL:", n, "-", e.message); } };
const F = (st, n) => Array.from({ length: n }, () => ({ status: st }));
const cats = [
  { name: "On-Page", score: 78, findings: [...F("fail", 2), ...F("warn", 3), ...F("pass", 1)] },
  { name: "Technical", score: 64, findings: [...F("fail", 3), ...F("warn", 2)] },
  { name: "Content", score: 71, findings: [...F("fail", 1), ...F("warn", 2), ...F("pass", 2)] },
  { name: "GEO", score: 58, findings: [...F("fail", 1), ...F("warn", 2), ...F("pass", 1)] },
  { name: "Backlinks", score: null, needsMoreData: true, findings: [...F("fail", 3), ...F("warn", 3)] },
  { name: "Performance", score: 90, needsMoreData: true, findings: [] },
];
(async () => {
  const S = await load("report/score-facts.js");
  ck("server rule: rounded mean of scored categories only", () => assert.strictEqual(canonicalOverallScore(cats), 68));
  ck("server rule: needsMoreData and non-numeric scores are skipped", () => assert.strictEqual(scoredCategoriesOf(cats).length, 4));
  ck("server rule: nothing scored -> null (caller keeps model value)", () => assert.strictEqual(canonicalOverallScore([{ score: 50, needsMoreData: true }]), null));
  ck("server rule: rounding is Math.round of the mean", () => assert.strictEqual(canonicalOverallScore([{ score: 70 }, { score: 71 }]), 71));

  const real = { overallScore: canonicalOverallScore(cats), categories: cats };
  const f = S.scoreFacts(real);
  ck("facts: score is the saved overallScore, rounded", () => assert.strictEqual(f.score, 68));
  ck("facts: a server-saved report is the mean of its categories", () => assert.strictEqual(f.isMeanOfCategories, true));
  ck("facts: frontend and server agree on which categories are scored", () => assert.strictEqual(f.cats.length, scoredCategoriesOf(cats).length));
  ck("facts: counts cover scored categories only (sidebar = hero = flow)", () => assert.deepStrictEqual([f.fail, f.warn, f.pass, f.total], [7, 9, 4, 20]));
  ck("facts: never re-scores (fractional saved score is only rounded)", () => assert.strictEqual(S.scoreFacts({ overallScore: 70.6, categories: cats }).score, 71));
  // The harness fixture: overallScore 71 saved next to categories whose mean is 68. A server-saved audit can't
  // look like this; the page must still show 71 everywhere and must not claim it is the category average.
  const fixture = S.scoreFacts({ overallScore: 71, categories: cats });
  ck("legacy/fixture mismatch: score still shown as saved", () => assert.strictEqual(fixture.score, 71));
  ck("legacy/fixture mismatch: flagged so the page doesn't say 'average'", () => assert.strictEqual(fixture.isMeanOfCategories, false));
  ck("no score -> null, not 0", () => assert.strictEqual(S.scoreFacts({ categories: cats }).score, null));

  // The page code must take these numbers from score-facts.js, and must not count numbers up.
  const ov = fs.readFileSync(__dirname + "/../frontend/js/report/overview.js", "utf8");
  const sb = fs.readFileSync(__dirname + "/../frontend/js/report/sidebar.js", "utf8");
  const gg = fs.readFileSync(__dirname + "/../frontend/js/report/gauges.js", "utf8");
  ck("overview uses scoreFacts", () => assert.ok((ov.match(/scoreFacts\(report\)/g) || []).length >= 3));
  ck("sidebar uses scoreFacts", () => assert.ok(/scoreFacts\(report\)/.test(sb)));
  ck("flow count-up is off", () => assert.ok(/export function initCountUp\(\) \{\}/.test(ov)));
  ck("gauge number is never an intermediate value", () => assert.ok(!/eased \* score/.test(gg)));

  console.log(fail ? `${fail} FAILED, ${pass} passed` : `ALL PASS (${pass})`);
  process.exit(fail ? 1 : 0);
})();
