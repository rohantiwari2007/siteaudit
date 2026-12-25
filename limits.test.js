const assert = require("assert"), L = require("../functions/limits.js");
let fails = 0; const ck = (n, f) => { try { f(); console.log("PASS " + n); } catch (e) { fails++; console.log("FAIL " + n + " — " + e.message.split("\n")[0]); } };
ck("window allows up to max then blocks with retry time", () => {
  let st, now = 1000; const w = 60000;
  for (let i = 0; i < 6; i++) { const r = L.windowAllow(st, now + i, 6, w); assert(r.ok); st = r.state; }
  const r = L.windowAllow(st, now + 10, 6, w); assert(!r.ok); assert(r.retryAfterSec >= 59 && r.retryAfterSec <= 60);
});
ck("window resets after it expires", () => { const r = L.windowAllow({ start: 0, count: 6 }, 60001, 6, 60000); assert(r.ok && r.state.count === 1); });
ck("garbage state is treated as empty", () => { assert(L.windowAllow({ foo: 1 }, 5, 1, 1000).ok); assert(L.windowAllow(null, 5, 1, 1000).ok); });
ck("closedMonthKey handles year boundary and normal months", () => { assert.strictEqual(L.closedMonthKey(new Date(Date.UTC(2027, 0, 1))), "2026-12"); assert.strictEqual(L.closedMonthKey(new Date(Date.UTC(2026, 11, 1, 0, 0, 5))), "2026-11"); });
ck("needsEmailVerification only for unverified password sign-ins", () => {
  assert(L.needsEmailVerification({ email_verified: false, firebase: { sign_in_provider: "password" } }));
  assert(!L.needsEmailVerification({ email_verified: true, firebase: { sign_in_provider: "password" } }));
  assert(!L.needsEmailVerification({ email_verified: false, firebase: { sign_in_provider: "google.com" } }));
  assert(!L.needsEmailVerification(undefined));
});
ck("chunk splits into groups of n", () => { assert.deepStrictEqual(L.chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]); assert.deepStrictEqual(L.chunk([], 3), []); });
console.log(fails ? `FAILS: ${fails}` : "ALL PASS"); process.exit(fails ? 1 : 0);
