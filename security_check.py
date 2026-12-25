#!/usr/bin/env python3
"""Static security checks for the SiteAudit front end, rules and callables. Run: python3 tests/security_check.py"""
import re, glob, hashlib, base64, os, sys, json
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FE = os.path.join(R, os.environ.get("SA_FE_REL", "frontend"))
fails = []
def ck(name, ok, detail=""):
    print(("PASS " if ok else "FAIL ") + name + ((" — " + detail) if detail and not ok else ""))
    if not ok: fails.append(name)
htaccess = open(os.path.join(R, "frontend/.htaccess")).read()
csp = re.search(r'Content-Security-Policy "([^"]+)"', htaccess)
ck("CSP header present in .htaccess", bool(csp))
csp = csp.group(1) if csp else ""
allowed_hashes = set(re.findall(r"'sha256-([^']+)'", csp))
bad_inline, handlers, ext_hosts, blank_no_rel, dyn = [], [], set(), [], []
for f in glob.glob(FE + "/*.html"):
    s = open(f).read(); n = os.path.basename(f)
    for m in re.finditer(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', s, re.S):
        h = base64.b64encode(hashlib.sha256(m.group(1).encode()).digest()).decode()
        if h not in allowed_hashes: bad_inline.append((n, h))
    if re.search(r'\son(click|load|error|change|submit|input|focus|mouseover)\s*=', s): handlers.append(n)
    for m in re.finditer(r'<script[^>]*\bsrc="(https?://[^"]+)"', s): ext_hosts.add(re.match(r'https?://[^/]+', m.group(1)).group(0))
    for m in re.finditer(r'<a\b[^>]*target="_blank"[^>]*>', s):
        if "noopener" not in m.group(0) and "noreferrer" not in m.group(0): blank_no_rel.append(n)
ck("every inline <script> is covered by a CSP hash", not bad_inline, str(bad_inline[:2]))
ck("no inline event-handler attributes (blocked by CSP)", not handlers, str(handlers[:3]))
ck("external <script src> hosts are only Google/Firebase", ext_hosts <= {"https://www.gstatic.com", "https://apis.google.com"}, str(ext_hosts))
ck("target=_blank links carry rel=noopener", not blank_no_rel, str(set(blank_no_rel)))
js = ""
for f in glob.glob(FE + "/js/*.js"): js += open(f).read() + "\n"
ck("no eval() / new Function() in app scripts", not re.search(r'\beval\s*\(|new\s+Function\s*\(', js))
ck("no document.write in app scripts", "document.write(" not in js)
ck("Chart.js and html2pdf are self-hosted", os.path.exists(FE + "/js/vendor/chart.umd.js") and os.path.exists(FE + "/js/vendor/html2pdf.bundle.min.js") and "cdn.jsdelivr" not in "".join(open(f).read() for f in glob.glob(FE + "/*.html")))
for k in ["Strict-Transport-Security", "X-Content-Type-Options", "Referrer-Policy", "Permissions-Policy", "Cross-Origin-Opener-Policy", "X-Frame-Options"]:
    ck("header " + k, k in htaccess)
ck("CSP forbids plugins and restricts base/form/frame-ancestors", all(x in csp for x in ["object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'"]))
ck("CSP does not allow unsafe-eval or unsafe-inline for scripts", "unsafe-eval" not in csp and not re.search(r"script-src[^;]*unsafe-inline", csp))
rules = open(os.path.join(R, "firestore.rules")).read()
ck("users update is an allowlist (hasOnly)", "affectedKeys()\n              .hasOnly(" in rules or ".hasOnly([" in rules)
ck("report branding is validated (strings, lengths, #rrggbb colour)", "function brandOk" in rules and "matches('^#[0-9a-fA-F]{6}$')" in rules and "brandOk(request.resource.data.reportBrand)" in rules)
for field in ["plan", "aiChecksUsed", "reportsUsed", "dailyUsage", "sites", "trialEndsAt", "customLimits", "stripeCustomerId"]:
    seg = rules[rules.index("hasOnly(["):rules.index("])", rules.index("hasOnly(["))]
    ck(f"profile rule does not let the client write '{field}'", f"'{field}'" not in seg)
for col in ["reports", "trackedSites", "aiVisibilityRuns", "serpSnapshots", "localGrids", "competitorSnapshots", "chats", "mail"]:
    m = re.search(r'match /' + col + r'/\{[^}]+\} \{(.*?)\n    \}', rules, re.S) or re.search(r'match /' + col + r'/\{[^}]+\} \{[^\n]*\}', rules)
    body = m.group(0) if m else ""
    ck(f"rules: {col} has no client create/update", bool(body) and ("create: if false" in body or "create, update: if false" in body or "create, update, delete: if false" in body or "read, write: if false" in body))
ck("rules: no wildcard allow", not re.search(r'allow (read|write)[^;]*: if true', rules))
st = open(os.path.join(R, "storage.rules")).read()
ck("storage: avatar upload limited to raster images (no SVG)", "image/(jpeg|png|webp|gif)" in st and "image/.*" not in st)
ck("storage: size cap present", "2 * 1024 * 1024" in st)
import glob
fn = "\n".join(open(f).read() for f in [os.path.join(R,"functions/index.js")]+sorted(glob.glob(os.path.join(R,"functions/lib/*.js"))+glob.glob(os.path.join(R,"functions/handlers/*.js"))))
parts = re.split(r'\n(?=exports\.)', fn)[1:]
public_ok = {"onUserCreate", "analyzeReport", "analyzeReportTask", "googleAuthStart", "googleAuthCallback", "resetMonthlyUsage", "expireTrials", "cleanupStuckReports", "runTrackedAudits", "sendWeeklyDigest"}
noauth = [re.match(r'exports\.(\w+)', p).group(1) for p in parts if "onCall" in p.split("\n")[0] and "request.auth" not in p]
ck("every callable checks request.auth", not noauth, str(noauth))
paid = [re.match(r'exports\.(\w+)', p).group(1) for p in parts if ("Anthropic(" in p or "dataForSeo" in p or "getBacklinkData" in p or "getDomainRankOverview" in p) and "onCall" in p.split("\n")[0]]
unmetered = [n for n in paid for p in parts if p.startswith("exports." + n + " ") and not any(k in p for k in ["checkAndTrackDailyUsage", "reserveChecks", "aiChecksUsed", "reportsUsed", "createReport"])]
ck("every paid-API callable is metered", not unmetered, str(unmetered))

# ---- Round 249: payments ----
def blk(name): 
    m=[p for p in parts if p.startswith("exports."+name+" ")]; return m[0] if m else ""
ck("webhook verifies Razorpay signature before acting", "verifyWebhook" in blk("razorpayWebhook") and blk("razorpayWebhook").index("verifyWebhook") < blk("razorpayWebhook").index("settlePayment"))
ck("confirmPayment verifies signature and re-fetches the payment from Razorpay", "verifyCheckout" in blk("confirmPayment") and '"GET", `/payments/' in blk("confirmPayment") and "pay.amount !== p.amountMinor" in blk("confirmPayment"))
ck("order amount comes from the server quote, never request data", "q.amountMinor" in blk("createPaymentOrder") and "d.amount" not in blk("createPaymentOrder") and "d.total" not in blk("createPaymentOrder"))
ck("payment callables are throttled and email-verified", all("throttle(" in blk(n) for n in ["createPaymentOrder","confirmPayment","getBillingQuote","saveBillingDetails"]) and "assertVerified" in blk("createPaymentOrder"))
ck("settlePayment is one transaction and idempotent on order id", "runTransaction" in fn.split("async function settlePayment")[1][:400] and 'p.status === "paid"' in fn)
ck("Razorpay secrets are Secret Manager params, not literals", 'defineSecret("RAZORPAY_KEY_SECRET")' in fn and not re.search(r"rzp_(live|test)_[A-Za-z0-9]{6,}", fn))
rules = open(os.path.join(R, "firestore.rules")).read()
ck("payments and invoices: owner read, no client writes", re.search(r"match /payments/\{id\}[^\n]*allow write: if false", rules) is not None and re.search(r"match /invoices/\{id\}[^\n]*allow write: if false", rules) is not None)
ck("CSP allows Razorpay only for script/frame/connect", "checkout.razorpay.com" in csp and re.search(r"script-src[^;]*https://checkout\.razorpay\.com", csp) is not None)

# ---- Round 250: admin ----
ad = blk("adminApi")
ck("adminApi checks admin before anything else", "ADMIN.isAdmin(token, ADMIN_EMAILS.value())" in ad and ad.index("isAdmin") < ad.index("switch (action)"))
ck("every adminApi mutation writes an audit line", all(('audit("%s"' % a) in ad or ('"%s"' % a) in ad for a in ["createUser","setPlan","setLimits","resetUsage","setUserTools","suspend","deleteUser","setAdmin","setFeatures","refund"]) and ad.count("await audit(")>=12)
ck("admin can't delete, suspend or demote themselves", ad.count("uid === me.uid")>=3)
ck("delete needs typed email and refuses admins", "confirmEmail" in ad and "Remove admin access first" in ad)
ck("tool switches enforced server-side in every tool callable", len(re.findall(r'assertToolOn\(request\.auth\.uid, "', fn))>=19)
ck("config/features is write-protected and audit log is server-only", re.search(r"match /config/features \{ allow read: if request.auth != null; allow write: if false", rules) is not None and re.search(r"match /adminAudit/\{id\} \{ allow read, write: if false", rules) is not None)
ck("admin page is not indexable", ("noindex" in open(os.path.join(FE, "admin.html")).read()) if os.path.exists(os.path.join(FE, "admin.html")) else True)
m = re.search(r"match /checklist/\{id\} \{(.*?)\n    \}", rules, re.S)
ck("checklist rules: owner-only read/delete, validated create/update", m is not None and "resource.data.ownerId" in m.group(1) and "ckOk(request.resource.data)" in m.group(1) and m.group(1).count("ckOk") == 2)
ck("checklist rules: field allowlist, owner pinned, size limits", "hasOnly(['ownerId'" in rules and "d.ownerId == request.auth.uid" in rules and "ckStr(d, 'title', 240)" in rules)
# ---- Round 271: organisations, client portal, notifications ----
og = blk("orgApi")
ck("orgApi checks auth and is throttled", "request.auth" in og and 'throttle(request.auth.uid, "org"' in og)
svc = open(os.path.join(R, "functions/lib/org-service.js")).read()
ck("orgApi rejects unknown and prototype actions", "hasOwnProperty.call(A, action)" in svc)
ck("every org action checks membership", all(("memberOf(" in a.split("\n    },")[0]) for a in re.split(r"\n    async ", svc)[1:] if not a.startswith(("myOrgs", "createOrg", "acceptInvite"))))
ck("invite tokens stored only as a SHA-256 hash", "invites\").doc(hash)" in svc and "token," not in svc.split("async invite(")[1].split("return {")[0].replace("{ token, hash }", ""))
ck("rules: orgs tree is server-only", re.search(r"match /orgs/\{orgId\} \{\s*allow read, write: if false;\s*match /\{rest=\*\*\} \{ allow read, write: if false; \}", rules) is not None)
ck("rules: memberships readable only by their owner, never writable", re.search(r"match /memberships/\{uid\} \{ allow read: if request.auth != null && request.auth.uid == uid; allow write: if false; \}", rules) is not None)
nt = re.search(r"match /users/\{uid\}/notifications/\{id\} \{(.*?)\n    \}", rules, re.S)
ck("rules: notifications own-read, update limited to readAt, no create/delete", nt is not None and "hasOnly(['readAt'])" in nt.group(1) and "allow create, delete: if false" in nt.group(1))
ck("rules: org report reads need membership; clients need clientVisible and their workspace", "orgStaff(resource.data.get('orgId', null))" in rules and "d.get('clientVisible', false) == true" in rules and "in get(orgMemberDoc(d.orgId)).data.workspaceIds" in rules)
print("inline script hashes in use:", sorted(allowed_hashes))
print("ALL PASS" if not fails else "FAILS: " + str(fails)); sys.exit(1 if fails else 0)

