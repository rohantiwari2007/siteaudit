# Round 268 progress — tool enhancement & report redesign

Working notes for a multi-batch round. Updated as each batch lands.

## Shared infrastructure (done)
- `frontend/js/diag-report.js` — diagnostic report: KPIs, severity distribution, executive summary,
  filters (severity / category / search), finding cards (what, why, evidence table, fix steps,
  before/after code, alternative, verify), mark-as-fixed tracking, resolved list, passed checks,
  coverage + limitations, action plan, exports (Markdown, HTML, CSV, JSON; Print/PDF via ft-common).
- `frontend/js/ft-src.js` — exact source tags + line numbers from pasted HTML; before/after snippets
  built from the user's own elements. Line numbers are hidden when tags can't be matched 1:1.
- `frontend/js/ft-common.js` — every free tool now renders through diag-report; findings default
  their category to the report section they sit in.
- `css-src/23-r268-diagnostics.css` — all dx-* styles; older rp-group rules in 15 scoped to direct
  children so they no longer leak into finding cards.

## Free tools with hand-written rich findings
| Tool | Status |
|---|---|
| Link Extractor & Auditor (reference) | done |
| Heading Structure Checker | done |
| Image SEO Checker | done |
| On-Page Checker | done |
| JSON-LD Validator, Robots Tester, Redirect Map, Hreflang, Indexability | done |
| Remaining free tools | use the shared report (severity, fix, why, plan, exports) |

## Batch 1 shipped locally (v266, 2026-12-08, not deployed)
- Semantic icon tones in rail + sidebar (css-src/24, tool-skin.js toneSkin()).
- Link-risk wording corrected in Backlink Audit, Referring Domains, Site Audit report and fix guides.
- Exports verified: md, html, csv, json, pdf download valid files on three tools.
- Tests: fast checks pass; tools3–11, 13–15, ft, fr, newtools, ck1–3, shell1 pass; research tools pass in
  data/reject/unavailable/empty; keyboard 17 (baseline 18). tools12 and pdf2 need local fixtures/pdftotext.
- Screenshots: Desktop/Projects/Siteaudit-r268-screenshots/{before,after}. "Before" was rebuilt from
  saved originals (no full pre-r268 folder backup).

## Batch 2 shipped locally (v267, 2026-12-08, not deployed)
- `js/viz.js` + `css-src/25-r269-reports.css`: shared SVG charts (donut, bars, line/area, stacked, heatmap,
  treemap, scatter, KPI card, score ring), one tooltip, empty states, light/dark, print.
- Free-tool reports (all 44): report header with actions, KPI cards with previous value from this device,
  charts (result donut, issues by category, most affected URLs, score over time), transparent score method
  (same formula as the score, points lost per finding, category scores), new/resolved/still-open vs the
  previous run, sticky section nav with scrollspy, per-finding re-check, export (.md), snippet diff (.diff),
  copy URL, ignore with reason (Ignored group), first-detected date, highlighted code. HTML export gains a
  result chart.
- `js/research-report.js`: run memory, action/provenance bar and KPI deltas on every live research tool
  (auto via revealResults). Backlink Audit: evidence patterns (never "toxic"), rank and first-seen charts,
  changes. Keyword Gap: opportunity map, intent mix (estimated), topic groups, changes. Domain Overview:
  position changes, counted vs estimated explainer. AI Visibility: Method tab (observed / calculated /
  interpreted).
- Site Audit report and Reports dashboard were already at this level (score flow, history, filters); unchanged.

## Batch 3 / Round 270 shipped locally (v268, 2026-12-08, not deployed)
Backup before this batch: Siteaudit-backup-2026-12-08-pre-r270. Screenshots: Siteaudit-r268-screenshots/after-r270 (current set).

| Task | Status |
|---|---|
| Sidebar search keyboard focus (2px ring + underline, light/dark, no layout shift; chat input focus restored) | TESTED: run_keyboard 0 problems (1024 focus stops); screenshots sidebar-focus-1440/1024 light+dark reviewed |
| Site Audit Findings tab (js/report/findings-explorer.js): severity, category, crawl evidence, why, steps, example code, copy fix, .md export, .diff only with real "before", copy/open URL, ignore with reason, mark fixed, re-check hands over to Re-scan; exports md/html/csv/json | TESTED: sa1.py (Findings panels, evidence rows, ignore flow, re-scan hand-off, no h-scroll 1440/390 light+dark) |
| Scan comparison vs previous saved audit (KPI deltas, regressions/improved/persistent, category score change, issue movement, status of checks; baseline card when no previous; not-comparable categories listed) | TESTED: sa1.py baseline and compare modes |
| Hand-written findings: meta, sitemap, NAP, redirect generator, page weight, web vitals, slug, schema, UTM; advice lines shown as info | TESTED: ft270.py (9 tools), fr.py |
| Clean result shows passed checks open | TESTED: fr.py |
| Reports dashboard average-score ring no longer shown as % | Changed; covered by run_tools/report pages loading without errors |
| Light-mode severity/status badge text darkened (dx/vz tokens) for 4.5:1 | TESTED: run_contrast 68 failures, down from 79 before this batch; none new; all remaining are pre-existing outside the report layer |

Test runs this batch: fast checks (tests/run-all.sh) pass; tools3–11, 13–15, ft, fr, newtools, ck1–3, shell1, lk1, exp1, sa1, ft270 pass (tools3 and tools10 failed once on a port clash and passed on re-run); run_tools data/reject/unavailable/empty OK; run_keyboard 0 problems. tools12 still needs its local kw.txt fixture (not run). run_report: only pre-existing breadcrumb contrast notes (span[aria-current], .bc-home i in dark).

## Round 271: agency SaaS foundations (v269, 2026-12-08, not deployed)
Backup before this round: Siteaudit-backup-2026-12-08-pre-r271. Screenshots: Siteaudit-r268-screenshots/after-r271.
Everything new runs through one callable, `orgApi` (functions/handlers/orgs.js), which checks the caller's role on the server for every action. The browser test drives the real service code (functions/lib/org-service.js) through a local stand-in for Firestore, so the UI and the server rules are tested together. The Firestore emulator still can't run here (no Java), so the rules file is reviewed and statically checked, not emulator-tested.

| Task | Status |
|---|---|
| Organisations, workspaces (clients), memberships; one owned organisation per account | TESTED: orgs.test (23), ag271.py (64) |
| Roles owner/admin/manager/analyst/viewer/client with one permission matrix (`MIN_ROLE` in functions/orgs.js) enforced server-side | TESTED: orgs.test matrix, ag271 analyst can't verify, client refused other workspaces/team |
| Tenant isolation: outsiders and other agencies can't read or change anything; clients see only their workspaces | TESTED: orgs.test isolation, ag271 client checks |
| Firestore rules: orgs/* server-only, memberships own-read, notifications own-read + readAt-only update, report reads for org staff and for clients only when shared | IMPLEMENTED, static checks in tests/security_check.py PASS; emulator tests BLOCKED (no Java/emulator) |
| Invitations: 7-day expiry, token stored as SHA-256 hash, one-time, email must match and be verified; revoke; link shown to copy (no email sent) | TESTED: orgs.test, ag271 join flow (wrong email, success, reuse) |
| Seats and client-workspace limits from the owner's plan (`ORG_PLAN`), expired plan falls to free | TESTED: orgs.test, ag271 seat limit. Seat numbers are a proposal: confirm pricing |
| Ownership transfer (to an administrator), role changes, remove/leave | TESTED: orgs.test; UI covered by ag271 role change |
| Agency dashboard (agency.html): real KPIs, client health and open-task charts, recent reports with client/status filters, upcoming tasks; unscored clients show "—" | TESTED: ag271 (values checked against seeded data) |
| Client workspace (workspace.html): reports (add your own reports for that domain, share toggle), tasks, internal notes (stored apart, staff only), settings, archive/restore | TESTED: ag271 |
| Tasks: open/assigned/in_progress/resolved/verified/ignored; verify needs manager + resolved + evidence or re-scan; ignore needs reason; history; comments | TESTED: orgs.test, ag271 |
| Client portal (same page, client role): branded header, only shared reports and tasks, comments; no notes, team, billing or other clients | TESTED: ag271 |
| White-label: brand name, colour, logo URL, title, contact, footer, template, live cover preview; gated by plan; PDF of client reports uses it and keeps methodology/attribution | TESTED: orgs.test (gating, lapsed plan, reportBrand); ag271 (save, validation). PDF logo from an external host is limited by the CSP connect-src, falls back to the brand initial |
| Audit log (Activity tab): actor, action, target, metadata, time; written by the server for every change; no secrets | TESTED: orgs.test, ag271 |
| In-app notifications (header bell): task assigned, report shared, invite accepted, role changed | TESTED: ag271 (count, list, Escape) |
| Onboarding: create organisation, then add client | TESTED: ag271 |
| Billing, webhooks, usage metering | Already existed (Razorpay, verified and idempotent webhook, server-side metering). Reused: org limits follow the owner's effective plan. No new billing code |
| API keys and outbound webhooks | NOT STARTED (not needed by anything built so far) |
| Email delivery of invitations | NOT STARTED: needs an email provider configured; the UI says no email is sent |
| Remaining hand-written free-tool findings (AI bots, bot log, crawl, anchor, internal links, CTR, decay, cannibalisation, keyword tools, calculators) | NOT STARTED this round |
| Visual QA 1440/1024/390, light and dark | TESTED: screenshots taken and reviewed; fixed hidden field showing, table cell layout, phone table overflow |

Test runs this round: tests/run-all.sh ALL PASS (includes orgs.test and the new security checks); ag271.py 64/64; integrity check 18 problems, same as before this round (none in the new pages).

## Next batches
- Hand-written rich findings for the remaining free tools (AI bots, bot log, crawl, anchor, internal links, CTR, decay, cannibalisation, keyword tools, calculators).
- Pre-existing contrast items outside the report layer (breadcrumb, serp preview, local rank grid, dashboard score pills).

## Round 273 — UI/UX polish, motion system, in-app dialogs (v270)

Backup before any change: `../Siteaudit-backup-2026-12-08-pre-r273` (new folder; earlier backups untouched). Before screenshots: `../Siteaudit-r268-screenshots/before-r273` (11 pages, 1440 light). After: `../Siteaudit-r268-screenshots/after-r273/agency` (11 agency/portal views × 1440/1024/390 × light/dark) and `.../after-r273/pages` (dashboard, reports, report, meta tag tool, subscription, billing, invoice, profile, free tools × 1440/1024/390 × light/dark). All reviewed by opening the images.

One new last CSS layer, `css-src/28-r273-polish.css`, builds on the R266 tokens instead of adding a second system. No new libraries, no animation framework.

| Task | Status |
|---|---|
| Motion tokens (micro 120, hover 150, popover 180, modal 220, page 260, layout 320ms), transform/opacity only, reduced motion respected | IMPLEMENTED |
| Page changes without blank screens or delays: shell visible at once, content settles in once; old 180ms fade-out before navigating removed (`wirePageTransitions`) | IMPLEMENTED, shell1/sa1 PASS |
| Cross-document view transitions | TRIED AND REMOVED: Chrome aborted them with page errors on reloads, sign-in redirects and fast successive navigations (caught by tools5, acct, billing2). Not suppressed; feature dropped |
| In-app confirm/input dialog (`showConfirmDialog` with `input` option): focus trap, Escape, focus return, required-field validation; replaces native confirm/prompt in agency, workspace, subscription, profile, account security | TESTED: run_dialog 11/11, ag271 (verify/ignore dialogs, empty evidence refused) |
| `busy()` loading state on agency/workspace form buttons | TESTED: ag271 |
| Buttons, fields, tabs: one focus ring, hover/press, disabled, loading, invalid | TESTED: run_keyboard 1032 focus stops, 0 problems (fixed one regression on the dashboard promo button) |
| Agency: avatars, role badges, Shared/Team only badges with icons, client search (>3 clients), share switch (`role=switch`), Team only tag on task notes, flash on updated task | TESTED: ag271 0 failures; screenshots reviewed |
| Client portal: same restrained styling; no internal data added | TESTED: ag271 client checks unchanged |
| Invoice: plain header, Paid pill, tabular numbers, continuous total rule, 2-column meta on phones | Screenshots reviewed 1440/390 light/dark (fixed a phone overlap found in review) |
| Charts: bar/ring draw-in once; empty issue-mix legend hidden | Screenshots reviewed |
| Responsive: no horizontal overflow at 320/390/768/1024 on all 106 pages, light and dark | TESTED: ovf_all sweep 0 problems (was 59 at 320 before fixes) |
| Light and dark | Reviewed in screenshots at all three widths |
| Billing logic, scoring, permissions, URLs, API contracts | UNCHANGED |

Tests run this round (all on the final code unless noted): tests/run-all.sh ALL PASS (integrity 18, same as before); ag271 0 failures; run_dialog 11/11; run_keyboard 0 problems; shell1, sa1, tools5, acct ALL PASS; overflow sweep 0 problems. Full regression re-run on the final code (reg273.sh, 30 suites): 25 pass; the 5 others are listed below.

Known pre-existing failures (identical on the backup copy, not caused by this round): billing2 "monthly: $320 and pay button names the amount"; lk1 console "ERR_CONNECTION_REFUSED" (no backend in the harness). pdf1 could not run (`pdfinfo` not installed). r267.py and charts.py are screenshot scripts that need arguments, not tests.

Remaining issues:
- Site Audit report in the harness fixture: "How this score was built" says 61 overall while the ring says 71, and the side card counts differ from the cards. Looks like the fixture mixes report fields; scoring was not touched. Needs checking against a real report.
- Profile "Save changes" with nothing changed uses the green "done" style (existing behaviour) which can read as "saved".
- Agency tables on phones scroll sideways inside their card to reach the actions column.
- Full-page screenshots show the sidebar background ending at the first screen height; this is how the sticky sidebar renders in a full-page capture, not in a browser.
