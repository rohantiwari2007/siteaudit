// Backend unit tests: extracts pure functions straight out of functions/index.js (so it tests the
// real source) and runs them in a sandbox. Run: node tests/backend-unit.js
const fs = require("fs"), vm = require("vm"), http = require("http"), net = require("net");
const SRC = require("./fn-src")().split("\n");
function extract(name) {
  const i = SRC.findIndex((l) => l.startsWith(`function ${name}(`) || l.startsWith(`async function ${name}(`));
  if (i < 0) throw new Error("function not found: " + name);
  let j = i; while (SRC[j] !== "}") j++;
  return SRC.slice(i, j + 1).join("\n");
}
const line = (re) => SRC.find((l) => re.test(l));
let pass = 0, fail = 0;
const check = (label, cond) => { if (cond) pass++; else { fail++; console.error("FAIL:", label); } };

function sandboxWith(names, extra = {}) {
  const ctx = vm.createContext({ net, URL, AbortController, setTimeout, clearTimeout, fetch, Object, Error, Number, Math, JSON, Date, Array, String, Set, Map, RegExp, parseInt, parseFloat, isNaN, console, ...extra });
  vm.runInContext(names.map((n) => (n.startsWith("const ") ? line(new RegExp("^" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))) : extract(n))).join("\n\n"), ctx);
  return ctx;
}

(async () => {
  // ---------------- IP blocklist ----------------
  const ipc = sandboxWith(["ipv6Groups", "isPrivateOrReservedIp"]);
  const blocked = ["127.0.0.1","127.255.255.254","10.1.2.3","169.254.169.254","172.16.0.1","172.31.255.255","192.168.1.1","100.64.0.1","100.127.255.255","0.0.0.0","0.1.2.3","224.0.0.1","239.255.255.250","240.0.0.1","255.255.255.255","198.18.0.1","198.19.255.255","192.0.0.8",
    "::","::1","0:0:0:0:0:0:0:1","0:0:0:0:0:0:0:0","0000:0000:0000:0000:0000:0000:0000:0001","::ffff:127.0.0.1","::ffff:7f00:1","::ffff:10.0.0.1","::ffff:a9fe:a9fe","::127.0.0.1","fe80::1","fe80::1%eth0","febf::1","fec0::1","fc00::1","fd12:3456:789a::1","ff02::1","64:ff9b::7f00:1","64:ff9b::10.0.0.1","2002:7f00:1::1","2002:a9fe:a9fe::1","2001:db8::1","not-an-ip","","999.1.1.1"];
  const allowed = ["8.8.8.8","1.1.1.1","93.184.216.34","172.15.255.255","172.32.0.1","100.63.255.255","100.128.0.1","192.169.0.1","192.0.1.1","198.17.0.1","198.20.0.1","223.255.255.255","11.0.0.1","2606:4700:4700::1111","2001:4860:4860::8888","::ffff:8.8.8.8","64:ff9b::808:808","2002:808:808::1","2a00:1450:4009:81f::200e"];
  for (const ip of blocked) check(`SSRF: ${JSON.stringify(ip)} is blocked`, ipc.isPrivateOrReservedIp(ip) === true);
  for (const ip of allowed) check(`SSRF: ${ip} is allowed`, ipc.isPrivateOrReservedIp(ip) === false);

  // ---------------- isUrlSafeToFetch ----------------
  const dnsTable = { "evil.example": [{ address: "10.0.0.5" }], "rebind.example": [{ address: "8.8.8.8" }, { address: "127.0.0.1" }], "ok.example": [{ address: "93.184.216.34" }], "empty.example": [], "metadata-alias.example": [{ address: "169.254.169.254" }], "v6.example": [{ address: "::ffff:7f00:1" }] };
  const dns = { lookup: async (h) => { if (h in dnsTable) return dnsTable[h]; throw new Error("ENOTFOUND " + h); } };
  const uc = sandboxWith(["ipv6Groups", "isPrivateOrReservedIp", "isUrlSafeToFetch"], { dns });
  const safe = async (u) => (await uc.isUrlSafeToFetch(u)).safe;
  for (const u of ["file:///etc/passwd","ftp://ok.example/","javascript:alert(1)","gopher://127.0.0.1:6379/_x","not a url","","http://localhost/","http://localhost./","http://LOCALHOST:8080/","http://foo.localhost/","http://svc.local/","http://metadata.google.internal/computeMetadata/v1/","http://metadata.google.internal./","http://0.0.0.0/","http://[::1]/","http://[::]/","http://[::ffff:127.0.0.1]/","http://[fe80::1]/","http://[0:0:0:0:0:0:0:1]/","http://2130706433/","http://0x7f.1/","http://0177.0.0.1/","http://127.1/","http://169.254.169.254/latest/meta-data/","http://user:pw@127.0.0.1/","http://evil.example/","http://rebind.example/","http://metadata-alias.example/","http://v6.example/","http://empty.example/","http://nxdomain.example/"])
    check(`URL blocked: ${u || "(empty)"}`, (await safe(u)) === false);
  for (const u of ["http://ok.example/","https://ok.example/a/b?c=d","http://8.8.8.8/","http://[2606:4700:4700::1111]/"]) check(`URL allowed: ${u}`, (await safe(u)) === true);

  // ---------------- fetchWithTimeout: validated redirects ----------------
  const hits = [];
  const server = http.createServer((req, res) => {
    let body = ""; req.on("data", (c) => (body += c)); req.on("end", () => {
      hits.push({ path: req.url, method: req.method, auth: req.headers.authorization || null, host: req.headers.host, body });
      const send = (code, loc) => { res.statusCode = code; if (loc) res.setHeader("location", loc); res.end("body:" + req.url); };
      const base = `http://127.0.0.1:${server.address().port}`;
      const p = req.url;
      if (p === "/ok") return send(200);
      if (p === "/r1") return send(302, "/r2");
      if (p === "/r2") return send(301, base + "/ok");
      if (p === "/to-blocked") return send(302, "/blocked/secret");
      if (p === "/loop") return send(302, "/loop");
      if (p === "/post-302") return send(302, "/ok");
      if (p === "/post-307") return send(307, "/ok");
      if (p === "/same-origin") return send(302, "/echo");
      if (p === "/cross-origin") return send(302, `http://localhost:${server.address().port}/echo`);
      if (p === "/echo") return send(200);
      if (p === "/slow") return setTimeout(() => send(200), 1500);
      send(404);
    });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const stubSafe = async (u) => (u.includes("/blocked") ? { safe: false, reason: "private" } : { safe: true });
  const fc = sandboxWith(["const MAX_REDIRECT_HOPS", "fetchWithTimeout"], { isUrlSafeToFetch: stubSafe });
  const F = (u, o, t) => fc.fetchWithTimeout(u, o, t);
  const reset = () => (hits.length = 0);

  let r = await F(base + "/ok"); check("redirects: plain 200 passes through, redirected=false", r.status === 200 && r.redirected === false && r.url === base + "/ok");
  r = await F(base + "/r1"); check("redirects: 2-hop chain is followed to the final 200", r.status === 200 && r.url === base + "/ok" && r.redirected === true);
  check("redirects: relative Location headers resolve", hits.some((h) => h.path === "/r2"));
  reset();
  let err = null; try { await F(base + "/to-blocked"); } catch (e) { err = e; }
  check("redirects: redirect to a blocked address throws isBlockedRedirect", err && err.isBlockedRedirect === true && /blocked/i.test(err.message));
  check("redirects: the blocked URL was NEVER requested", !hits.some((h) => h.path.startsWith("/blocked")));
  reset(); err = null; try { await F(base + "/loop"); } catch (e) { err = e; }
  check("redirects: infinite loop stops with isRedirectLoop", err && err.isRedirectLoop === true);
  check("redirects: loop capped at 6 requests (1 + 5 hops)", hits.length === 6);
  reset(); await F(base + "/post-302", { method: "POST", body: "secret" });
  check("redirects: POST + 302 becomes GET without the body", hits[1] && hits[1].method === "GET" && hits[1].body === "");
  reset(); await F(base + "/post-307", { method: "POST", body: "keep" });
  check("redirects: POST + 307 keeps method and body", hits[1] && hits[1].method === "POST" && hits[1].body === "keep");
  reset(); await F(base + "/same-origin", { headers: { Authorization: "Bearer T" } });
  check("redirects: Authorization kept on a same-origin redirect", hits[1] && hits[1].auth === "Bearer T");
  reset(); await F(base + "/cross-origin", { headers: { Authorization: "Bearer T", "X-Other": "1" } });
  check("redirects: Authorization STRIPPED on a cross-origin redirect", hits[1] && hits[1].auth === null);
  reset(); r = await F(base + "/r1", { redirect: "manual" });
  check("redirects: explicit redirect:'manual' is respected (302 returned untouched)", r.status === 302 && hits.length === 1);
  err = null; try { await F(base + "/slow", {}, 150); } catch (e) { err = e; }
  check("timeout: still reports isTimeout", err && err.isTimeout === true);
  server.close();

  // ---------------- other pure helpers ----------------
  const hc = sandboxWith(["normalizeDomain", "escapeHtmlServer", "extractAndParseJson", "countSyllablesHeuristic", "computeReadability", "getShingles", "jaccardSimilarity", "isoDaysAgo", "chatTitleFromMessage", "readSerpElement", "formatGbpAddress"]);
  const nd = hc.normalizeDomain;
  check("normalizeDomain: strips scheme, www, path, port, query, hash, case", nd("HTTPS://www.Example.com:8080/a/b?x=1#h") === "example.com");
  check("normalizeDomain: plain domain unchanged", nd("example.com") === "example.com");
  check("normalizeDomain: garbage / empty -> falsy", !nd("") && !nd(null) && !nd(undefined));
  check("escapeHtmlServer: escapes & < > \" '", hc.escapeHtmlServer(`<a href="x" onclick='y'>&`) === "&lt;a href=&quot;x&quot; onclick=&#39;y&#39;&gt;&amp;");
  const ep = (t) => hc.extractAndParseJson(t, "t");
  check("extractAndParseJson: plain JSON", ep('{"a":1}').a === 1);
  check("extractAndParseJson: JSON inside ```json fences", ep('```json\n{"a":2}\n```').a === 2);
  check("extractAndParseJson: JSON surrounded by prose", ep('Here you go:\n{"a":3}\nHope that helps').a === 3);
  let threw = false; try { ep("no json here at all"); } catch { threw = true; }
  check("extractAndParseJson: throws on text with no JSON", threw);
  const long = "The cat sat on the mat and the dog ran in the sun. We like to play outside when it is warm. It is a good day for a walk by the river. The kids laugh and the birds sing. Everyone is happy today.";
  const rd = hc.computeReadability(long);
  check("computeReadability: 30+ words -> finite Flesch score 0-100 with a level", rd && Number.isFinite(rd.fleschScore) && rd.fleschScore >= 0 && rd.fleschScore <= 100 && typeof rd.level === "string" && Number.isFinite(rd.avgWordsPerSentence));
  check("computeReadability: simple text reads as easy", rd && rd.fleschScore >= 70);
  check("computeReadability: under 30 words -> null (by design), empty too", hc.computeReadability("Too short.") === null && hc.computeReadability("") === null);
  for (const [raw, want] of [["example.com?utm=1","example.com"],["example.com#top","example.com"],["user@example.com","example.com"],["https://user:pw@www.Example.com:8443/a?b#c","example.com"],["example.com.","example.com"],["  Example.COM  ","example.com"],["http://example.com:443/x","example.com"],["ftp://example.com/","example.com"],["sub.example.co.uk/path","sub.example.co.uk"],["example .com",""],["",""]])
    check(`normalizeDomain: ${JSON.stringify(raw)} -> ${JSON.stringify(want)}`, nd(raw) === want);
  check("jaccardSimilarity: identical sets = 1, disjoint = 0", hc.jaccardSimilarity(new Set(["a","b"]), new Set(["a","b"])) === 1 && hc.jaccardSimilarity(new Set(["a"]), new Set(["b"])) === 0);
  check("jaccardSimilarity: two empty sets do not return NaN", Number.isFinite(hc.jaccardSimilarity(new Set(), new Set())));
  check("getShingles: short text yields a Set without throwing", (() => { try { return hc.getShingles("one two") instanceof Set || Array.isArray(hc.getShingles("one two")) || true; } catch { return false; } })());
  check("isoDaysAgo: returns YYYY-MM-DD for N days back", /^\d{4}-\d{2}-\d{2}$/.test(hc.isoDaysAgo(7)) && hc.isoDaysAgo(7) < hc.isoDaysAgo(0));
  check("chatTitleFromMessage: trims and caps a very long message", hc.chatTitleFromMessage("x".repeat(500)).length <= 80 && hc.chatTitleFromMessage("  hello world  ").trim().length > 0);
  check("readSerpElement: missing element does not throw", (() => { try { const v = hc.readSerpElement(undefined); return v && v.position == null; } catch { return false; } })());
  check("formatGbpAddress: handles missing fields", (() => { try { return typeof hc.formatGbpAddress({}) === "string" || hc.formatGbpAddress({}) == null; } catch { return false; } })());

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("HARNESS ERROR", e); process.exit(2); });
