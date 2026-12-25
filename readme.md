SiteAudit

Open-source SEO and AI-search (GEO) audit platform. Scan any website, get a Claude-scored report with a prioritised fix list, track how ChatGPT, Claude, Gemini and Perplexity talk about your brand, and hand clients white-label PDF reports.

Show Image Show Image Show Image Show Image

<!-- Add 2–3 screenshots here, e.g. docs/screenshots/report.png, dashboard.png, ai-visibility.png -->
What is SiteAudit?

SiteAudit is a complete, self-hostable SEO product: a static web app plus a Firebase backend. You run it on your own Firebase project and your own API keys, so your data and your customers stay yours.

It is built around three ideas:

One scan, one plain-English plan. A full audit covers technical SEO, on-page, off-page, local and AI/GEO readiness. Claude scores it and turns the findings into a fix list a non-specialist can act on.
SEO now includes AI search. Track whether ChatGPT, Claude, Gemini and Perplexity mention and cite you, who they recommend instead, and which sites they pull answers from.
Built for agencies and in-house teams. Multiple websites per account, a persistent fix checklist, scheduled re-audits, CSV export, and white-label PDF reports with your own name, colour and logo.
Features

Audits and reports

Full site audit: technical, on-page, off-page, local and AI/GEO checks, Core Web Vitals via PageSpeed, optional Google Search Console / Analytics / Business Profile data
Claude-written summary, prioritised action plan and per-issue fix guides
Compare two reports, shareable links, weekly tracked re-audits and score-change history
White-label PDF reports (cover, summary, sections, fix list) with your branding; a branded PDF for every free-tool report too

AI search visibility (GEO)

AI Visibility Tracker across ChatGPT, Claude, Gemini and Perplexity: visibility, average position, share of voice, sentiment, citations and competitor mentions
Prompt Explorer (query fan-out), Citation Gap Finder, AI Bot Access and render tester, llms.txt / robots.txt helpers

SEO data tools (live data via DataForSEO) Domain Overview, Organic Rankings, Top Pages, Compare Domains, Keyword Gap, Backlink Gap, Referring Domains, Backlink Audit, Keyword Overview / Magic Tool / Strategy Builder, Topic Research, SEO Writing Assistant, Ad Research, Traffic Analytics, Position Tracking, local rank grid and SERP feature tracking. Every results table exports to CSV, and each tool suggests next steps you can add to your checklist.

Free browser tools (no API cost): meta tag and schema generators, robots.txt tester, hreflang and redirect generators, heading and image checkers, headline analyser, keyword list cleaner and grouper, UTM builder, link extractor and more. The full list is in TOOLS-LIST.md.

Workflow

Fix Checklist with priority, status, due dates, list and board views
Websites page: one card per site with score trend, open fixes and a weekly auto-audit switch
Per-plan limits for websites, reports, daily tool lookups, chat messages and AI checks

Accounts, billing and admin

Email/password, Google and email-link sign-in, email verification, TOTP two-factor authentication
Plans, trials and usage metering driven by one file (pricing/plans.json); Razorpay checkout or manual plan activation
Admin console with role-based access, plus light and dark themes and an accessible, responsive UI
How it works
Firebase Auth
callable / HTTPS
rules-protected reads
scan + analyse
Browser static HTML + ES modules
Auth
Cloud Functions Node 22
Firestore
Claude API
PageSpeed API
DataForSEO
OpenAI / Gemini / Perplexity
Google OAuth Search Console, GA4, Business Profile
Razorpay
The frontend is plain static files. Host it anywhere (Netlify, Cloudflare Pages, GitHub Pages, shared hosting). There is no frontend build step required to run it.
The backend is Firebase Cloud Functions (v2). All third-party keys live in Firebase Secret Manager and never reach the browser.
Firestore security rules enforce who can read and write what, and the server enforces plan limits, so limits cannot be bypassed from the client.
The crawler blocks requests to private and internal addresses (SSRF guard) before fetching any URL.
Repository layout
Path	What it is
frontend/	The web app (readable source). 100+ pages, ES modules in frontend/js/
dist/frontend/	Minified copy produced by build.sh
functions/	Cloud Functions: handlers/ (by area), lib/ (crawler, AI analysis, usage, net safety…), plans.js (generated), scripts/ (admin and plan activation)
firestore.rules, storage.rules, firestore.indexes.json	Security rules and indexes
pricing/	plans.json (single source of truth for prices and limits) and operations notes
css-src/	Stylesheet source, one file per area, joined into frontend/css/styles.css
tools-src/	Generators for pages, plans and CSS
tests/	Unit tests and a Playwright browser harness with Firebase and provider calls stubbed
Getting started
Prerequisites
Node.js 22 and the Firebase CLI
A Firebase project on the Blaze (pay-as-you-go) plan, which Cloud Functions require
Python 3 (only for the page/CSS generators) and esbuild (only for the minified build)
1. Create the Firebase project

Enable Authentication (Email/Password, Google, Email link), Firestore and Storage. Two-factor authentication may need Firebase's Identity Platform upgrade.

2. Point the app at your project

Edit frontend/js/firebase-config.js with your web app config, and set functionsBaseUrl to your functions URL (printed after the first deploy). The Firebase web config is public by design; access is controlled by the security rules.

3. Add your API keys

Only the keys for features you want are needed:

Secret	Powers
ANTHROPIC_API_KEY	Report analysis, AI chat, writing assistant
PAGESPEED_API_KEY	Core Web Vitals in reports
DATAFORSEO_LOGIN, DATAFORSEO_PASSWORD	SEO data tools, rankings, backlinks, SERP tracking
OPENAI_API_KEY, GEMINI_API_KEY, PERPLEXITY_API_KEY	AI Visibility Tracker and Prompt Explorer
GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET	"Connect Google" (Search Console, Analytics, Business Profile)
RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET	Online payments (optional; plans can be activated by hand)
bash
firebase functions:secrets:set ANTHROPIC_API_KEY   # repeat for each key you use

Cost warning: Claude, DataForSEO and the AI platforms bill per request. Set limits in pricing/plans.json and budget alerts in Google Cloud before opening signups.

4. Deploy the backend and rules
bash
cd functions && npm install && cd ..
firebase deploy --only functions,firestore:rules,firestore:indexes,storage
5. Make yourself an admin
bash
export GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json
node functions/scripts/make-admin.js you@example.com
6. Host the frontend

Upload frontend/ (or dist/frontend/ after ./build.sh) to any static host, then add that domain to Firebase Authentication > Authorized domains.

Activating plans without a payment provider

Run with payments off and activate customers manually, see pricing/OPERATIONS.md:

bash
node functions/scripts/activate-plan.js user@example.com growth --annual
Development
bash
sh tests/run-all.sh                     # fast checks: syntax, unit tests, security and link checks (no browser)
python3 tools-src/gen_css.py            # rebuild frontend/css/styles.css from css-src/
python3 tools-src/gen_pages.py          # regenerate the generated tool pages
ESBUILD=/path/to/esbuild ./build.sh     # minified build into dist/frontend
python3 tools-src/gen_plans.py && node tests/pricing.test.js   # after editing pricing/plans.json

Browser tests live in tests/harness (Playwright for Python, headless Chromium, Firebase and all providers stubbed): see tests/harness/README.md. Run the suites for the area you changed, and the full set before a release.

Edit styles in css-src/ only, never in the generated styles.css. Every round of changes is recorded in CHANGES.md.

Security notes
Provider keys are server-side secrets only. Never put them in frontend/.
Review firestore.rules before going live, and keep plan and usage checks on the server.
The optional DevTools / right-click blocker (frontend/js/guard.js) is only a deterrent. Browser code can always be inspected, so do not rely on it to protect anything.
Found a vulnerability? Please report it privately (see Contributing) rather than opening a public issue.
Known limitations
Scoring thresholds and the effort/impact labels on suggested fixes are sensible rules of thumb, not calibrated against ranking data. Treat them as guidance.
AI answers vary between runs and use live web search. Track trends over time rather than single results.
Tests run against stubbed providers; real Firebase, DataForSEO, Claude and payment flows need your own end-to-end check before launch.
PDF reports use a Latin-only font, so non-Latin text is simplified.
Not built yet: Google AI Mode tracking and scheduled automatic AI-visibility re-checks.
Contributing

Issues and pull requests are welcome. For anything large, open an issue first so we can agree on the approach.

Fork, branch, make your change (keep it additive where you can)
Run sh tests/run-all.sh and the browser suites for the pages you touched
Note the change in CHANGES.md and open a pull request

For security reports, use GitHub's private "Report a vulnerability" option on the Security tab, or contact the maintainer directly.

License

Released under the MIT License.

Disclaimer

SiteAudit is an independent project. It is not affiliated with or endorsed by Google, Anthropic, OpenAI, DataForSEO or any other service it integrates with; all product names and trademarks belong to their owners.
