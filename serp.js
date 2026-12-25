// Live SERP tracking, SERP volatility (Sensor) and local geo-grid helpers. Pure logic (no Firebase imports) so it can be
// unit-tested with fixtures shaped like DataForSEO's documented SERP responses. Network calls live in index.js.

const hostOf = (u) => { try { return new URL(/^https?:\/\//i.test(u) ? u : "https://" + u).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; } };
const sameSite = (host, domain) => !!host && !!domain && (host === domain || host.endsWith("." + domain) || domain.endsWith("." + host));
const norm = (s) => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

const FEATURE_OF = {
  featured_snippet: "Featured snippet", answer_box: "Featured snippet", people_also_ask: "People Also Ask", local_pack: "Local pack", map: "Local pack",
  ai_overview: "AI Overview", video: "Video", images: "Images", shopping: "Shopping", popular_products: "Shopping", knowledge_graph: "Knowledge panel",
  top_stories: "Top stories", discussions_and_forums: "Discussions", perspectives: "Discussions", reviews: "Reviews"
};

/** DataForSEO SERP result -> what we track. `own` is the user's bare domain. */
function parseSerp(result, own) {
  const items = result?.items || [];
  const organic = [], features = new Set(), owners = {}, owned = new Set();
  let ai = { present: false, refs: [], citesYou: false, text: "" };
  const mine = (host) => sameSite(host, own);
  for (const it of items) {
    const t = it.type, f = FEATURE_OF[t];
    if (t === "organic") { organic.push({ rank: it.rank_group ?? organic.length + 1, url: it.url || "", domain: hostOf(it.domain || it.url || ""), title: it.title || "" }); continue; }
    if (!f) continue;
    features.add(f);
    const doms = [];
    if (t === "ai_overview") {
      const refs = (it.references || []).map((r) => ({ domain: hostOf(r.domain || r.url || ""), url: r.url || "", title: r.title || "" })).filter((r) => r.domain);
      ai = { present: true, refs: [...(ai.refs || []), ...refs].slice(0, 20), citesYou: false, text: String(it.text || it.markdown || "").slice(0, 600) };
      refs.forEach((r) => doms.push(r.domain));
    } else if (t === "people_also_ask") {
      for (const q of it.items || []) for (const e of q.expanded_element || []) doms.push(hostOf(e.domain || e.url || ""));
    } else if (t === "local_pack" || t === "map" || t === "video" || t === "top_stories" || t === "discussions_and_forums") {
      doms.push(hostOf(it.domain || it.url || "")); for (const s of it.items || []) doms.push(hostOf(s.domain || s.url || ""));
    } else doms.push(hostOf(it.domain || it.url || ""));
    const clean = doms.filter(Boolean);
    if (clean.length) owners[f] = [...new Set([...(owners[f] || []), ...clean])].slice(0, 12);
    if (clean.some(mine)) owned.add(f);
  }
  ai.citesYou = ai.refs.some((r) => mine(r.domain));
  organic.sort((a, b) => a.rank - b.rank);
  const top = organic.slice(0, 10), you = top.find((o) => mine(o.domain)) || organic.find((o) => mine(o.domain)) || null;
  return { organic: top, features: [...features], owners, owned: [...owned], ai, yourRank: you ? you.rank : null, yourUrl: you ? you.url : "" };
}

/** How much the top 10 shifted between two snapshots, 0 (identical) to 100 (complete reshuffle). */
function volatility(prev, cur) {
  const a = new Map((prev || []).map((o) => [o.url.replace(/\/+$/, ""), o.rank])), b = new Map((cur || []).map((o) => [o.url.replace(/\/+$/, ""), o.rank]));
  if (!a.size || !b.size) return null;
  const urls = new Set([...a.keys(), ...b.keys()]); let sum = 0, enter = 0, leave = 0;
  for (const u of urls) { const x = a.get(u), y = b.get(u); if (x == null) { enter++; sum += 11 - y; } else if (y == null) { leave++; sum += 11 - x; } else sum += Math.abs(x - y); }
  const score = Math.round(Math.min(100, (sum / 10) * 10));
  return { score, entered: enter, left: leave, level: score >= 60 ? "high" : score >= 30 ? "elevated" : "calm" };
}

/** Changes between two parsed SERPs for the same keyword. */
function diffSerp(prev, cur) {
  if (!prev) return null;
  const f = (a, b) => b.filter((x) => !a.includes(x));
  return { featuresGained: f(prev.features, cur.features), featuresLost: f(cur.features, prev.features), ownedGained: f(prev.owned, cur.owned), ownedLost: f(cur.owned, prev.owned), rankBefore: prev.yourRank, rankNow: cur.yourRank, aiAppeared: !prev.ai.present && cur.ai.present, aiCitationGained: !prev.ai.citesYou && cur.ai.citesYou, aiCitationLost: prev.ai.citesYou && !cur.ai.citesYou };
}

/** Square grid of search points around a centre. size is odd (3,5,7); spans +-radiusKm. */
function buildGrid(lat, lng, radiusKm, size) {
  const n = Math.max(2, size), step = n === 1 ? 0 : (2 * radiusKm) / (n - 1), out = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const dy = (r - (n - 1) / 2) * step * -1, dx = (c - (n - 1) / 2) * step;
    out.push({ row: r, col: c, lat: Math.round((lat + dy / 110.574) * 1e6) / 1e6, lng: Math.round((lng + dx / (111.32 * Math.cos((lat * Math.PI) / 180))) * 1e6) / 1e6 });
  }
  return out;
}
/** Rank of a business in a Google Maps SERP result, or null if it isn't in the results. target = { domain, name, placeId } */
function parseMaps(result, target) {
  const t = { domain: target.domain || "", name: norm(target.name), placeId: target.placeId || "" };
  for (const it of result?.items || []) {
    if (it.type && it.type !== "maps_search") continue;
    const nm = norm(it.title);
    if ((t.placeId && it.place_id === t.placeId) || (t.domain && sameSite(hostOf(it.domain || it.url || ""), t.domain)) || (t.name.length >= 4 && nm && (nm === t.name || nm.includes(t.name) || t.name.includes(nm)))) return it.rank_group ?? it.rank_absolute ?? null;
  }
  return null;
}

module.exports = { hostOf, sameSite, parseSerp, volatility, diffSerp, buildGrid, parseMaps, FEATURE_OF };
