// Fixture tests for functions/serp.js. Run: node tests/serp.test.js
const assert = require("assert"), path = require("path");
const S = require(path.join(__dirname, "../functions/serp.js"));
let fails = 0; const ck = (n, f) => { try { f(); console.log("PASS " + n); } catch (e) { fails++; console.log("FAIL " + n + " — " + e.message.split("\n")[0]); } };
const org = (r, u) => ({ type: "organic", rank_group: r, url: u, domain: new URL(u).hostname, title: "t" + r });
const serp = { items: [
  { type: "ai_overview", text: "A CRM is…", references: [{ domain: "hubspot.com", url: "https://hubspot.com/crm", title: "HubSpot" }, { domain: "www.acme.com", url: "https://www.acme.com/crm", title: "Acme" }] },
  { type: "featured_snippet", domain: "g2.com", url: "https://g2.com/x" },
  { type: "people_also_ask", items: [{ expanded_element: [{ domain: "acme.com", url: "https://acme.com/faq" }] }, { expanded_element: [{ domain: "zoho.com" }] }] },
  org(1, "https://hubspot.com/crm"), org(2, "https://www.acme.com/crm"), org(3, "https://zoho.com/crm"),
  { type: "local_pack", items: [{ domain: "bob.com" }] }, { type: "related_searches" }
] };
ck("parseSerp: organic, features, ownership, AI citations", () => {
  const p = S.parseSerp(serp, "acme.com");
  assert.deepStrictEqual(p.organic.map((o) => o.rank), [1, 2, 3]); assert.strictEqual(p.yourRank, 2); assert.strictEqual(p.yourUrl, "https://www.acme.com/crm");
  assert.deepStrictEqual(p.features.sort(), ["AI Overview", "Featured snippet", "Local pack", "People Also Ask"]);
  assert.deepStrictEqual(p.owned.sort(), ["AI Overview", "People Also Ask"]);
  assert(p.ai.present && p.ai.citesYou && p.ai.refs.length === 2); assert.deepStrictEqual(p.owners["Featured snippet"], ["g2.com"]);
});
ck("parseSerp: empty / malformed input is safe", () => { const p = S.parseSerp({}, "acme.com"); assert(!p.ai.present && p.organic.length === 0 && p.yourRank === null); S.parseSerp(null, "x.com"); });
ck("volatility: identical = 0, reshuffle high, entrants counted", () => {
  const a = [1, 2, 3, 4, 5].map((r) => ({ rank: r, url: "https://s" + r + ".com/" }));
  assert.strictEqual(S.volatility(a, a).score, 0);
  const b = [5, 4, 3, 2, 1].map((u, i) => ({ rank: i + 1, url: "https://s" + u + ".com/" }));
  assert(S.volatility(a, b).score > 0);
  const c = [6, 7, 8, 9, 10].map((u, i) => ({ rank: i + 1, url: "https://s" + u + ".com/" })), v = S.volatility(a, c);
  assert.strictEqual(v.entered, 5); assert.strictEqual(v.left, 5); assert.strictEqual(v.level, "high");
  assert.strictEqual(S.volatility([], a), null);
});
ck("diffSerp: lost ownership, new AI overview, rank change", () => {
  const prev = S.parseSerp({ items: [org(1, "https://acme.com/a"), { type: "featured_snippet", domain: "acme.com", url: "https://acme.com/a" }] }, "acme.com");
  const cur = S.parseSerp(serp, "acme.com"), d = S.diffSerp(prev, cur);
  assert(d.aiAppeared && d.aiCitationGained); assert.deepStrictEqual(d.ownedLost, ["Featured snippet"]); assert.strictEqual(d.rankBefore, 1); assert.strictEqual(d.rankNow, 2);
  assert.strictEqual(S.diffSerp(null, cur), null);
});
ck("buildGrid: size, centre point and spacing", () => {
  const g = S.buildGrid(30.2672, -97.7431, 5, 5); assert.strictEqual(g.length, 25);
  const c = g[12]; assert(Math.abs(c.lat - 30.2672) < 1e-6 && Math.abs(c.lng + 97.7431) < 1e-6);
  const north = g[2], south = g[22]; assert(north.lat > c.lat && south.lat < c.lat);
  assert(Math.abs((north.lat - south.lat) * 110.574 - 10) < 0.05);
  const east = g[14], west = g[10]; assert(east.lng > west.lng);
});
ck("parseMaps: matches by domain, by name and by place id; null when absent", () => {
  const r = { items: [{ type: "maps_search", rank_group: 1, title: "Roto-Rooter Plumbing", domain: "rotorooter.com" }, { type: "maps_search", rank_group: 2, title: "Acme Plumbing Austin", domain: "acme.com", place_id: "P1" }, { type: "maps_search", rank_group: 3, title: "Other Co" }] };
  assert.strictEqual(S.parseMaps(r, { domain: "acme.com" }), 2); assert.strictEqual(S.parseMaps(r, { name: "Acme Plumbing" }), 2); assert.strictEqual(S.parseMaps(r, { placeId: "P1" }), 2);
  assert.strictEqual(S.parseMaps(r, { domain: "nobody.com", name: "Nobody" }), null);
});
console.log(fails ? `FAILS: ${fails}` : "ALL PASS"); process.exit(fails ? 1 : 0);
