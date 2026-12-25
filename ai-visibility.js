// AI Visibility Tracker — pure logic (no Firebase imports) so it can be unit-tested with fixtures.
//
// Flow for one prompt:  ask ChatGPT, Claude and Gemini the same plain question (each with its own web
// search turned on, so the answers include real citations)  ->  one cheap Claude call lists the brands each
// answer recommends, in order  ->  analyse() works out whether YOUR brand / site and each competitor was
// mentioned, at what position, and whether your domain was cited as a source.

const PLATFORMS = {
  chatgpt: { label: "ChatGPT", model: "gpt-4o-mini" },
  claude: { label: "Claude", model: null /* uses the app's MODEL */ },
  gemini: { label: "Gemini", model: "gemini-2.5-flash" },
  perplexity: { label: "Perplexity", model: "sonar" }
};
const PLATFORM_IDS = Object.keys(PLATFORMS);
const MAX_ANSWER_CHARS = 2500;

// ---------- helpers ----------
const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Hostname without www, from a URL or bare domain. "" if it can't be parsed. */
function hostOf(u) {
  try { return new URL(/^https?:\/\//i.test(u) ? u : "https://" + u).hostname.toLowerCase().replace(/^www\./, ""); } catch { return ""; }
}
/** true when `host` is `domain` or one of its subdomains. */
function sameSite(host, domain) {
  if (!host || !domain) return false;
  return host === domain || host.endsWith("." + domain);
}
/** Word-boundary, case-insensitive search for a name inside text. Names under 3 chars are ignored. */
function mentions(text, name) {
  const n = String(name || "").trim();
  if (n.length < 3) return false;
  return new RegExp("(^|[^\\p{L}\\p{N}])" + esc(n).replace(/\s+/g, "\\s+") + "($|[^\\p{L}\\p{N}])", "iu").test(text);
}
/** All the ways our brand (or a competitor) might appear: name, aliases, domain, domain without TLD. */
function namesFor(entity) {
  const set = new Set();
  const add = (x) => { x = String(x || "").trim(); if (x.length >= 3) set.add(x.toLowerCase()); };
  add(entity.name);
  (entity.aliases || []).forEach(add);
  if (entity.domain) { add(entity.domain); const stem = entity.domain.split(".")[0]; if (stem.length >= 4) add(stem); }
  return [...set];
}
const norm = (s) => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
/** Does an extracted brand (name + optional domain) refer to this entity? Same site, same name, or "Acme" vs "Acme Inc". */
function matchesBrandRef(ent, name, domain) {
  if (domain && ent.domain && (sameSite(domain, ent.domain) || sameSite(ent.domain, domain))) return true;
  const n = norm(name); if (!n) return false;
  return namesFor(ent).some((x) => { const e = norm(x); return e === n || (e.length >= 4 && n.length >= 4 && (n.startsWith(e + " ") || e.startsWith(n + " ") || n.endsWith(" " + e))); });
}

// ---------- provider response parsers (shapes follow each vendor's documented API) ----------
/** OpenAI Responses API (with the web_search tool). */
function parseOpenAI(json) {
  let text = ""; const sources = [], searches = [];
  for (const item of json?.output || []) {
    if (item.type === "web_search_call") { const q = item.action?.query || (item.action?.queries || [])[0]; if (q) searches.push(String(q)); continue; }
    if (item.type !== "message") continue;
    for (const c of item.content || []) {
      if (c.type === "output_text") {
        text += (text ? "\n" : "") + (c.text || "");
        for (const a of c.annotations || []) if (a.type === "url_citation" && a.url) sources.push({ url: a.url.replace(/[?&]utm_source=openai$/, ""), title: a.title || "" });
      }
    }
  }
  return { text: text.trim(), sources: dedupeSources(sources), searches: uniq(searches) };
}
/** Anthropic Messages API with the web_search tool. */
function parseClaude(message) {
  let text = ""; const sources = [], searches = [];
  for (const b of message?.content || []) {
    if (b.type === "server_tool_use" && b.name === "web_search" && b.input?.query) searches.push(String(b.input.query));
    if (b.type === "text") {
      text += b.text || "";
      for (const c of b.citations || []) if (c.url) sources.push({ url: c.url, title: c.title || "" });
    } else if (b.type === "web_search_tool_result" && Array.isArray(b.content)) {
      for (const r of b.content) if (r.url) sources.push({ url: r.url, title: r.title || "" });
    }
  }
  return { text: text.trim(), sources: dedupeSources(sources), searches: uniq(searches) };
}
/** Gemini generateContent with Google Search grounding. Grounding links are vertexaisearch redirects, so the
 *  site comes from the chunk title (which Google sets to the site's domain). */
function parseGemini(json) {
  const cand = json?.candidates?.[0]; if (!cand) return { text: "", sources: [] };
  const text = (cand.content?.parts || []).map((p) => p.text || "").join("").trim();
  const sources = [];
  for (const ch of cand.groundingMetadata?.groundingChunks || []) {
    const w = ch.web; if (!w) continue;
    let host = hostOf(w.uri || "");
    if (!host || /vertexaisearch|googleusercontent/.test(host)) {
      const t = String(w.title || "").trim().toLowerCase();
      host = /^[a-z0-9.-]+\.[a-z]{2,}$/.test(t) ? t.replace(/^www\./, "") : host;
    }
    sources.push({ url: w.uri || "", title: w.title || "", host });
  }
  return { text, sources: dedupeSources(sources), searches: uniq(cand.groundingMetadata?.webSearchQueries || []) };
}
/** Perplexity Sonar (chat completions). Citations arrive as `search_results` (title+url) and/or a plain `citations` URL list. */
function parsePerplexity(json) {
  const text = String(json?.choices?.[0]?.message?.content || "").trim();
  const sources = [];
  for (const r of json?.search_results || []) if (r.url) sources.push({ url: r.url, title: r.title || "" });
  for (const u of json?.citations || []) if (typeof u === "string") sources.push({ url: u, title: "" });
  return { text, sources: dedupeSources(sources), searches: [] };
}
function uniq(a) { return [...new Set((a || []).map((x) => String(x).trim()).filter(Boolean))].slice(0, 12); }
function dedupeSources(list) {
  const seen = new Set(), out = [];
  for (const s of list) { const k = s.url || s.title; if (!k || seen.has(k)) continue; seen.add(k); out.push({ url: s.url, title: s.title, host: s.host || hostOf(s.url) }); }
  return out.slice(0, 15);
}

// ---------- API calls ----------
async function callJson(url, options, timeoutMs) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), timeoutMs || 90000);
  try {
    const res = await fetch(url, { ...options, signal: ctl.signal });
    const body = await res.text();
    if (!res.ok) throw new Error(`${res.status} ${body.slice(0, 200)}`);
    return JSON.parse(body);
  } finally { clearTimeout(t); }
}
async function askChatGPT(key, query) {
  const json = await callJson("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: PLATFORMS.chatgpt.model, input: query, tools: [{ type: "web_search_preview" }], max_output_tokens: 900 })
  });
  return parseOpenAI(json);
}
async function askGemini(key, query) {
  const json = await callJson(`https://generativelanguage.googleapis.com/v1beta/models/${PLATFORMS.gemini.model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: query }] }], tools: [{ google_search: {} }], generationConfig: { maxOutputTokens: 900 } })
  });
  return parseGemini(json);
}
async function askPerplexity(key, query) {
  const json = await callJson("https://api.perplexity.ai/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: PLATFORMS.perplexity.model, messages: [{ role: "user", content: query }], max_tokens: 900 })
  });
  return parsePerplexity(json);
}
async function askClaude(client, model, query) {
  const message = await client.messages.create({
    model, max_tokens: 900, messages: [{ role: "user", content: query }],
    tools: [{ type: "web_search_20250305", name: "web_search", max_uses: 2 }]
  });
  return parseClaude(message);
}

// ---------- brand extraction (one Claude call per prompt covering all answers) ----------
function extractionPrompt(query, answers) {
  const ids = Object.keys(answers);
  const blocks = ids.map((p) => `=== ${PLATFORMS[p].label} ===\n${(answers[p].text || "(no answer)").slice(0, 1800)}`).join("\n\n");
  return `Several AI assistants answered the same question. List the brands, companies, products or websites each answer RECOMMENDS or names as an answer to the question, in the order they appear. If an answer is a ranked or numbered list, keep that order. Ignore generic words and the assistants themselves. At most 12 per assistant.
For each brand also give the answer's stance toward it: "positive" (recommended, praised, top pick), "neutral" (just listed or described factually) or "negative" (criticised, warned against, called worse), plus a note of at most 12 words quoting or paraphrasing why.

Question: "${query}"

${blocks}

Reply with ONLY JSON in this shape, using only the assistants shown above: {${ids.map((p) => `"${p}":[{"name":"Brand","domain":"brand.com or null","sentiment":"positive|neutral|negative","note":"why"}]`).join(",")}}`;
}
const SENT = new Set(["positive", "neutral", "negative"]);
function parseExtraction(obj) {
  const out = {};
  for (const p of PLATFORM_IDS) {
    const arr = Array.isArray(obj?.[p]) ? obj[p] : [];
    out[p] = arr.slice(0, 12).map((b, i) => ({ name: String(b?.name || "").trim().slice(0, 80), domain: b?.domain ? hostOf(String(b.domain)) : "", rank: i + 1, sentiment: SENT.has(String(b?.sentiment).toLowerCase()) ? String(b.sentiment).toLowerCase() : null, note: String(b?.note || "").trim().slice(0, 120) })).filter((b) => b.name);
  }
  return out;
}

// ---------- analysis ----------
/** One platform's answer -> what it means for us and for each competitor. */
function analyseAnswer(ctx, raw, extracted) {
  const text = raw.text || "", sources = raw.sources || [];
  const brand = { name: ctx.brand, domain: ctx.domain, aliases: ctx.aliases || [] };
  const ex = extracted || [];
  // tracked entities in order of first appearance, so a position exists even if extraction fails
  const tracked = [{ key: "__you", ent: brand }, ...ctx.competitors.map((c, i) => ({ key: "c" + i, ent: c }))];
  const idxIn = (ent) => ex.findIndex((b) => matchesBrandRef(ent, b.name, b.domain));
  const firstPos = (ent) => { let best = Infinity; for (const n of namesFor(ent)) { const m = new RegExp("(^|[^\\p{L}\\p{N}])" + esc(n).replace(/\s+/g, "\\s+") + "($|[^\\p{L}\\p{N}])", "iu").exec(text); if (m) best = Math.min(best, m.index); } return best; };
  const order = tracked.map((t) => ({ key: t.key, at: firstPos(t.ent) })).filter((x) => isFinite(x.at)).sort((a, b) => a.at - b.at).map((x) => x.key);
  const one = (key, ent) => {
    const i = idxIn(ent), inText = namesFor(ent).some((n) => mentions(text, n));
    const mentioned = i >= 0 || inText;
    const citedUrls = sources.filter((s) => sameSite(s.host, ent.domain)).map((s) => s.url).filter(Boolean);
    const citedSite = sources.some((s) => sameSite(s.host, ent.domain));
    const position = mentioned ? (i >= 0 ? i + 1 : (ex.length ? ex.length + 1 : order.indexOf(key) + 1)) : null;
    const hit = i >= 0 ? ex[i] : null;
    return { mentioned, position, positionApprox: mentioned && i < 0, cited: citedSite, citedUrls: citedUrls.slice(0, 3), sentiment: mentioned ? (hit?.sentiment || null) : null, note: hit?.note || "" };
  };
  const you = one("__you", brand);
  const competitors = ctx.competitors.map((c, i) => ({ name: c.name, domain: c.domain || "", ...one("c" + i, c) }));
  return { ok: true, you, competitors, brands: ex, sources: sources.map((s) => ({ url: s.url, title: (s.title || "").slice(0, 120), host: s.host })), answer: text.slice(0, MAX_ANSWER_CHARS), searches: (raw.searches || []).slice(0, 12) };
}

/** Counts and a -100..+100 score (positive minus negative, over answers where the sentiment is known). */
function sentimentOf(list) {
  const c = { positive: 0, neutral: 0, negative: 0, unknown: 0 };
  for (const x of list) c[x && SENT.has(x) ? x : "unknown"]++;
  const known = c.positive + c.neutral + c.negative;
  return { ...c, score: known ? Math.round(((c.positive - c.negative) / known) * 100) : null };
}
const avg = (a) => (a.length ? Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 10) / 10 : null);
const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);

/** results = [{ query, platforms: { chatgpt: analyseAnswer(...) | { ok:false, error } } }] */
function summarise(ctx, results) {
  const platformIds = ctx.platforms;
  const per = {}; const all = [];
  for (const p of platformIds) {
    const items = results.map((r) => ({ q: r.query, a: r.platforms[p] })).filter((x) => x.a && x.a.ok);
    const mentioned = items.filter((x) => x.a.you.mentioned), cited = items.filter((x) => x.a.you.cited);
    per[p] = {
      label: PLATFORMS[p].label, answered: items.length, failed: results.length - items.length,
      visibility: pct(mentioned.length, items.length), mentions: mentioned.length,
      avgPosition: avg(mentioned.map((x) => x.a.you.position).filter(Boolean)),
      top3: pct(mentioned.filter((x) => x.a.you.position && x.a.you.position <= 3).length, items.length),
      citationRate: pct(cited.length, items.length), citations: cited.length,
      sentiment: sentimentOf(mentioned.map((x) => x.a.you.sentiment))
    };
    all.push(...items.map((x) => ({ p, ...x })));
  }
  const m = all.filter((x) => x.a.you.mentioned), c = all.filter((x) => x.a.you.cited);
  const overall = {
    answers: all.length, visibility: pct(m.length, all.length), mentions: m.length,
    avgPosition: avg(m.map((x) => x.a.you.position).filter(Boolean)),
    top3: pct(m.filter((x) => x.a.you.position && x.a.you.position <= 3).length, all.length),
    citationRate: pct(c.length, all.length), citations: c.length,
    sentiment: sentimentOf(m.map((x) => x.a.you.sentiment))
  };
  // competitors
  const comps = ctx.competitors.map((comp, i) => {
    const hits = all.filter((x) => x.a.competitors[i]?.mentioned), cit = all.filter((x) => x.a.competitors[i]?.cited);
    return { name: comp.name, domain: comp.domain || "", mentions: hits.length, visibility: pct(hits.length, all.length), avgPosition: avg(hits.map((x) => x.a.competitors[i].position).filter(Boolean)), citations: cit.length, sentiment: sentimentOf(hits.map((x) => x.a.competitors[i].sentiment)) };
  }).sort((a, b) => b.mentions - a.mentions);
  const sovDen = overall.mentions + comps.reduce((s, x) => s + x.mentions, 0);
  overall.shareOfVoice = pct(overall.mentions, sovDen);
  // leaderboard of every brand the AIs named
  const board = new Map();
  for (const x of all) for (const b of x.a.brands || []) {
    const key = (b.domain || b.name).toLowerCase();
    const e = board.get(key) || { name: b.name, domain: b.domain || "", mentions: 0, ranks: [], platforms: new Set() };
    e.mentions++; e.ranks.push(b.rank); e.platforms.add(x.p); board.set(key, e);
  }
  const youEnt = { name: ctx.brand, domain: ctx.domain, aliases: ctx.aliases || [] };
  const brands = [...board.values()].map((e) => ({
    name: e.name, domain: e.domain, mentions: e.mentions, avgRank: avg(e.ranks), platforms: [...e.platforms],
    isYou: matchesBrandRef(youEnt, e.name, e.domain), isCompetitor: ctx.competitors.some((cc) => matchesBrandRef(cc, e.name, e.domain))
  })).sort((a, b) => b.mentions - a.mentions || (a.avgRank || 99) - (b.avgRank || 99)).slice(0, 15);
  // most-cited sources
  const src = new Map();
  for (const x of all) for (const s of x.a.sources || []) {
    if (!s.host) continue;
    const e = src.get(s.host) || { domain: s.host, count: 0, platforms: new Set(), urls: [], missing: 0 };
    e.count++; e.platforms.add(x.p); if (s.url && e.urls.length < 3 && !e.urls.includes(s.url)) e.urls.push(s.url);
    if (!x.a.you.mentioned) e.missing++;
    src.set(s.host, e);
  }
  const sources = [...src.values()].map((e) => ({
    domain: e.domain, count: e.count, platforms: [...e.platforms], urls: e.urls, citedWhileMissing: e.missing,
    isYou: sameSite(e.domain, ctx.domain), isCompetitor: ctx.competitors.some((cc) => cc.domain && sameSite(e.domain, cc.domain))
  })).sort((a, b) => b.count - a.count).slice(0, 15);
  // gaps: prompts where a competitor shows up and we don't
  const gaps = results.map((r) => {
    const miss = [], rivals = new Set();
    for (const p of platformIds) {
      const a = r.platforms[p]; if (!a || !a.ok || a.you.mentioned) continue;
      miss.push(PLATFORMS[p].label);
      a.competitors.forEach((cc) => { if (cc.mentioned) rivals.add(cc.name); });
    }
    return { query: r.query, missingOn: miss, competitors: [...rivals] };
  }).filter((g) => g.missingOn.length);
  // the searches the AI engines actually ran behind the scenes (query fan-out), most common first
  const fan = new Map();
  for (const x of all) for (const q of x.a.searches || []) { const k = q.toLowerCase(); const e = fan.get(k) || { query: q, count: 0, platforms: new Set(), prompts: new Set() }; e.count++; e.platforms.add(x.p); e.prompts.add(x.q); fan.set(k, e); }
  const fanOut = [...fan.values()].map((e) => ({ query: e.query, count: e.count, platforms: [...e.platforms], prompts: [...e.prompts] })).sort((a, b) => b.count - a.count).slice(0, 20);
  // how the AIs describe us, in their own framing
  const quotes = all.filter((x) => x.a.you.mentioned && x.a.you.note).map((x) => ({ platform: x.p, query: x.q, sentiment: x.a.you.sentiment, note: x.a.you.note })).slice(0, 8);
  return { overall, platforms: per, competitors: comps, brands, sources, gaps, fanOut, quotes };
}

module.exports = { PLATFORMS, PLATFORM_IDS, MAX_ANSWER_CHARS, hostOf, sameSite, mentions, namesFor, matchesBrandRef,
  parseOpenAI, parseClaude, parseGemini, parsePerplexity, dedupeSources, askChatGPT, askGemini, askClaude, askPerplexity, sentimentOf,
  extractionPrompt, parseExtraction, analyseAnswer, summarise };
