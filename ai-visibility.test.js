// Fixture tests for the AI Visibility Tracker logic. Run: node tests/ai-visibility.test.js
const assert = require("assert"), path = require("path");
const A = require(path.join(__dirname, "../functions/ai-visibility.js"));
let fails = 0; const ck = (n, f) => { try { f(); console.log("PASS " + n); } catch (e) { fails++; console.log("FAIL " + n + " — " + e.message); } };

// --- fixtures shaped like each vendor's documented response ---
const openai = { output: [{ type: "web_search_call", action: { type: "search", query: "best crm for small teams 2026" } }, { type: "message", content: [{ type: "output_text",
  text: "For small teams, top picks are: 1. HubSpot CRM, 2. Zoho CRM, 3. Acme CRM for simple pipelines.",
  annotations: [{ type: "url_citation", url: "https://www.hubspot.com/products/crm?utm_source=openai", title: "HubSpot" }, { type: "url_citation", url: "https://acme-crm.com/pricing", title: "Acme pricing" }, { type: "url_citation", url: "https://acme-crm.com/pricing", title: "dup" }] }] }] };
const claude = { content: [{ type: "text", text: "I'll search." }, { type: "server_tool_use", name: "web_search", input: { query: "crm small business comparison" } }, { type: "web_search_tool_result", content: [{ url: "https://www.g2.com/categories/crm", title: "Best CRM | G2" }, { url: "https://zoho.com/crm", title: "Zoho" }] }, { type: "text", text: "Popular options: Zoho CRM and Pipedrive. ", citations: [{ url: "https://www.techradar.com/best/crm", title: "TechRadar" }] }] };
const gemini = { candidates: [{ content: { parts: [{ text: "Consider HubSpot and Salesforce." }] }, groundingMetadata: { webSearchQueries: ["hubspot vs zoho", "best crm small business"], groundingChunks: [{ web: { uri: "https://vertexaisearch.cloud.google.com/grounding-api-redirect/abc", title: "hubspot.com" } }, { web: { uri: "https://www.forbes.com/advisor/crm", title: "Forbes" } }] } }] };

ck("parseOpenAI: text, deduped citations, utm stripped", () => {
  const r = A.parseOpenAI(openai); assert(/Acme CRM/.test(r.text)); assert.strictEqual(r.sources.length, 2);
  assert.strictEqual(r.sources[0].host, "hubspot.com"); assert(!/utm_source/.test(r.sources[0].url));
});
ck("parseClaude: joins text, reads search results + inline citations", () => {
  const r = A.parseClaude(claude); assert(/Zoho CRM and Pipedrive/.test(r.text));
  assert.deepStrictEqual(r.sources.map((s) => s.host).sort(), ["g2.com", "techradar.com", "zoho.com"]);
});
ck("parseGemini: redirect links resolved via title domain", () => {
  const r = A.parseGemini(gemini); assert.strictEqual(r.sources[0].host, "hubspot.com"); assert.strictEqual(r.sources[1].host, "forbes.com");
});
ck("parsers survive empty / malformed input", () => { assert.strictEqual(A.parseOpenAI({}).text, ""); assert.deepStrictEqual(A.parseGemini({}), { text: "", sources: [] }); assert.deepStrictEqual(A.parsePerplexity({}), { text: "", sources: [], searches: [] }); assert.strictEqual(A.parseClaude(null).sources.length, 0); });
ck("hostOf / sameSite", () => { assert.strictEqual(A.hostOf("https://WWW.Acme-crm.com/x"), "acme-crm.com"); assert(A.sameSite("blog.acme-crm.com", "acme-crm.com")); assert(!A.sameSite("notacme-crm.com", "acme-crm.com")); });
ck("mentions uses word boundaries", () => { assert(A.mentions("Try Acme CRM today", "Acme CRM")); assert(!A.mentions("Pacmeting", "acme")); assert(!A.mentions("x", "ab")); });
ck("parseExtraction normalises and caps", () => {
  const e = A.parseExtraction({ chatgpt: [{ name: "HubSpot", domain: "https://www.hubspot.com", sentiment: "Positive", note: " top pick " }, { name: "" }], claude: "nope" });
  assert.deepStrictEqual(e.chatgpt, [{ name: "HubSpot", domain: "hubspot.com", rank: 1, sentiment: "positive", note: "top pick" }]); assert.deepStrictEqual(e.claude, []);
});

ck("real searches (query fan-out) are captured from each engine", () => {
  assert.deepStrictEqual(A.parseOpenAI(openai).searches, ["best crm for small teams 2026"]);
  assert.deepStrictEqual(A.parseClaude(claude).searches, ["crm small business comparison"]);
  assert.deepStrictEqual(A.parseGemini(gemini).searches, ["hubspot vs zoho", "best crm small business"]);
});
ck("parsePerplexity: answer, search_results and bare citation URLs", () => {
  const r = A.parsePerplexity({ choices: [{ message: { content: "Acme CRM is a solid pick." } }], search_results: [{ title: "G2", url: "https://www.g2.com/x" }], citations: ["https://www.g2.com/x", "https://acme-crm.com/pricing"] });
  assert.strictEqual(r.text, "Acme CRM is a solid pick."); assert.deepStrictEqual(r.sources.map((x) => x.host), ["g2.com", "acme-crm.com"]);
});
ck("sentimentOf: counts and net score ignore unknowns", () => {
  const s = A.sentimentOf(["positive", "positive", "negative", null, "neutral"]);
  assert.deepStrictEqual([s.positive, s.neutral, s.negative, s.unknown, s.score], [2, 1, 1, 1, 25]);
  assert.strictEqual(A.sentimentOf([]).score, null);
});
ck("extraction prompt asks for sentiment and lists exactly the answered platforms", () => {
  const p = A.extractionPrompt("best crm", { perplexity: { text: "x" } });
  assert(/sentiment/.test(p) && /"perplexity":\[/.test(p) && !/"chatgpt":\[/.test(p));
});

const ctx = { brand: "Acme CRM", domain: "acme-crm.com", aliases: [], competitors: [{ name: "HubSpot", domain: "hubspot.com" }, { name: "Zoho", domain: "zoho.com" }], platforms: ["chatgpt", "claude", "gemini"] };
const oa = A.parseOpenAI(openai), cl = A.parseClaude(claude), ge = A.parseGemini(gemini);
const ex = A.parseExtraction({ chatgpt: [{ name: "HubSpot CRM", domain: "hubspot.com" }, { name: "Zoho CRM" }, { name: "Acme CRM", domain: "acme-crm.com" }], claude: [{ name: "Zoho CRM" }, { name: "Pipedrive" }], gemini: [{ name: "HubSpot" }, { name: "Salesforce" }] });
const a1 = A.analyseAnswer(ctx, oa, ex.chatgpt), a2 = A.analyseAnswer(ctx, cl, ex.claude), a3 = A.analyseAnswer(ctx, ge, ex.gemini);

ck("ChatGPT: we are #3, cited, HubSpot #1 + cited, Zoho #2", () => {
  assert(a1.you.mentioned && a1.you.position === 3 && a1.you.cited); assert.strictEqual(a1.you.citedUrls[0], "https://acme-crm.com/pricing");
  assert(a1.competitors[0].mentioned && a1.competitors[0].position === 1 && a1.competitors[0].cited); assert.strictEqual(a1.competitors[1].position, 2);
});
ck("Claude: we are not mentioned or cited; Zoho is", () => { assert(!a2.you.mentioned && a2.you.position === null && !a2.you.cited); assert(a2.competitors[1].mentioned && a2.competitors[1].cited); });
ck("Gemini: not mentioned; HubSpot cited via grounding", () => { assert(!a3.you.mentioned); assert(a3.competitors[0].mentioned && a3.competitors[0].cited); });
ck("extraction failure falls back to text order (approx position)", () => {
  const r = A.analyseAnswer(ctx, oa, []); assert(r.you.mentioned && r.you.positionApprox && r.you.position === 3);
});
ck("brand alias and domain-only mention both count", () => {
  const c2 = { ...ctx, aliases: ["Acme"] }; assert(A.analyseAnswer(c2, { text: "Use Acme for pipelines", sources: [] }, []).you.mentioned);
  assert(A.analyseAnswer(ctx, { text: "See acme-crm.com for details", sources: [] }, []).you.mentioned);
});
ck("a different brand sharing a word is not us", () => { assert(!A.analyseAnswer(ctx, { text: "Try Acme Plumbing", sources: [] }, [{ name: "Acme Plumbing", rank: 1, domain: "" }]).you.mentioned); });

const results = [{ query: "best crm for small business", platforms: { chatgpt: a1, claude: a2, gemini: a3 } },
  { query: "crm with free plan", platforms: { chatgpt: { ok: false, error: "x" }, claude: a2, gemini: a3 } }];
const sm = A.summarise(ctx, results);
ck("summary: visibility, position, citations, share of voice", () => {
  assert.strictEqual(sm.platforms.chatgpt.answered, 1); assert.strictEqual(sm.platforms.chatgpt.failed, 1);
  assert.strictEqual(sm.platforms.chatgpt.visibility, 100); assert.strictEqual(sm.platforms.chatgpt.avgPosition, 3); assert.strictEqual(sm.platforms.claude.visibility, 0);
  assert.strictEqual(sm.overall.answers, 5); assert.strictEqual(sm.overall.mentions, 1); assert.strictEqual(sm.overall.visibility, 20); assert.strictEqual(sm.overall.citations, 1);
  assert(sm.overall.shareOfVoice > 0 && sm.overall.shareOfVoice < 100);
});
ck("summary: competitors ranked, leaderboard flags us, sources + gaps", () => {
  assert.strictEqual(sm.competitors[0].mentions, 3); assert(sm.competitors.every((c, i, a) => !i || a[i - 1].mentions >= c.mentions));
  assert(sm.brands.some((b) => b.isYou) && sm.brands.some((b) => b.isCompetitor));
  assert(sm.sources.some((s) => s.isYou && s.domain === "acme-crm.com") && sm.sources.some((s) => s.isCompetitor));
  assert(sm.gaps.length === 2 && sm.gaps[0].missingOn.includes("Claude") && sm.gaps[0].competitors.includes("Zoho"));
  assert(sm.sources.find((s) => s.domain === "forbes.com").citedWhileMissing >= 1);
});
ck("extraction prompt carries the question and only answered platforms", () => {
  const p = A.extractionPrompt("best crm", { chatgpt: { text: "A" }, gemini: { text: "B" } }); assert(/best crm/.test(p) && /ChatGPT/.test(p) && /Gemini/.test(p) && !/=== Claude/.test(p));
});
ck("callable is wired: secrets, limits, refund, storage", () => {
  const s = require("./fn-src")();
  for (const n of ["exports.runAiVisibility", "OPENAI_API_KEY", "GEMINI_API_KEY", "aiChecksUsed", "refundChecks(userRef, failed)", "aiVisibilityRuns", "eff.aiChecks"]) assert(s.includes(n), n);
});
ck("summary: sentiment, fan-out and quotes flow through", () => {
  const exS = A.parseExtraction({ chatgpt: [{ name: "HubSpot CRM", domain: "hubspot.com", sentiment: "positive" }, { name: "Acme CRM", domain: "acme-crm.com", sentiment: "negative", note: "pricey for small teams" }], gemini: [{ name: "Acme CRM", domain: "acme-crm.com", sentiment: "positive", note: "simple pipelines" }] });
  const r1 = A.analyseAnswer(ctx, oa, exS.chatgpt), r2 = A.analyseAnswer(ctx, ge, exS.gemini);
  assert.strictEqual(r1.you.sentiment, "negative"); assert.strictEqual(r1.you.note, "pricey for small teams");
  const sum = A.summarise({ ...ctx, platforms: ["chatgpt", "gemini"] }, [{ query: "best crm", platforms: { chatgpt: r1, gemini: r2 } }]);
  assert.deepStrictEqual([sum.overall.sentiment.positive, sum.overall.sentiment.negative, sum.overall.sentiment.score], [1, 1, 0]);
  assert.strictEqual(sum.competitors[0].sentiment.positive, 1);
  assert(sum.fanOut.some((f) => f.query === "hubspot vs zoho") && sum.fanOut[0].count >= 1);
  assert.strictEqual(sum.quotes.length, 2);
});

console.log(fails ? `FAILS: ${fails}` : "ALL PASS"); process.exit(fails ? 1 : 0);
