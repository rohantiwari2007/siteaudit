# Round 275 progress (ships as v272)

Written 8 December 2026. Earlier notes (`R268-PROGRESS.md`, `R274-PROGRESS.md`) are untouched.
Backup taken before any edit: `../Siteaudit-backup-2026-12-08-pre-r275` (nothing in it was changed; older backups were left alone).
Nothing was deployed, pushed or uploaded. No production configuration, billing, auth, roles, Firestore rules or API contracts were changed.

## 1. Shell
- **Navigation is calm and monochrome.** Rail and panel icons are ink-faint; only the active item uses the accent (soft fill plus a 3px indicator). The positional "rainbow" colours on metric cards were removed. Every nav entry is still there.
- **One brand mark.** The breadcrumb now starts at a house icon and "Home" (it repeated the SA chip). Breadcrumb text no longer sits at 50% opacity (it was 3.4:1 contrast).
- **Account menu** (`frontend/js/shell.js`, new). The avatar opens a real menu: name, email, plan, organisation (when the signed-in user belongs to one), Profile & settings, Plan & subscription, Usage & limits, Billing & invoices, Clients & team, Sign out. It is a `role="menu"` with arrow keys, Home/End, Escape (returns focus) and click-outside. The old separate logout button moved inside it; sign-out also clears the stored organisation context.
- "New report" panel call to action is compact: plus icon, "Audit a new site", "SEO + AI report in about a minute".
- Acronyms in generated titles stay upper case ("AI search", not "Ai search").

## 2. Reports
- **One score scale everywhere: Good 80+, Needs work 50–79, Critical under 50** (`scoreTier` in `report/gauges.js`). Before this round, files used 55 or 60 as the cut-off, so the same score could be "good" on one page and "needs work" on another. Fixed in `chart-helpers.js`, `report/sidebar.js`, `dashboard.js` (2 rules), `websites.js`, `viz.js`, `agency.js`, `workspace.js`, `reports/format.js` and the reports histogram. New test: `tests/score-tiers.test.js` (13 checks, in `run-all.sh`).
- Reports list: each row shows its real score in a tier-tinted tile (screen readers hear "78 out of 100"); pills say Good / Needs work / Critical. Failed and pending rows show ✕ and … instead of a score.
- Reports overview: the duplicate "Average score" tile was removed (the gauge already shows it). The attention tile is labelled for what it counts: "Sites with domain or SSL expiring within 30 days".
- No count-up animations: numbers are written at their final value (`animateNumber` in `ui-helpers.js`). The ≥90 "celebration" sparkles were removed.
- **Honest comparisons** (bug fixes, not styling):
  - A report was compared with a *newer* report when one existed. `getPreviousReport` now only looks at reports created before the one on screen.
  - "Since the last check: 22 new issues" appeared when the previous report had no categories to compare. That line, the "What changed" card and the PDF summary now say "Not comparable" with the previous date and show no counts.
- Shared-report error states no longer repeat the explanation twice.
- Report detail on tablet and phone: the nine section tabs were a 330px vertical list above the report. They are now one horizontal strip that scrolls, and the active tab is kept in view.
- Reports page at 641–1180px: the Score trend card was squeezed into half width by an older `!important` rule; it now spans the row and the distribution sits below. A stray divider line next to the overview gauges is gone.

## 3. Agency, workspace and client portal
- Workspace has a breadcrumb: staff see Home › Clients & team › client; clients see Home › client.
- An audience banner says who is looking. Team view: "X of Y reports and A of B tasks are shared with the client. Notes, team-only items and settings are never shown to them." Client portal: "You're seeing what {brand} has shared with you."
- The organisation context is stored when the agency or workspace loads, so the account menu can link back to it.
- White-label: the client portal header keeps the agency brand colour; only unbranded headers got the neutral hairline.
- Visibility is unchanged: what a client can see is still decided by the server and the existing rules. The banner only describes it.

## 4. Responsive
- Citation Gap Finder table becomes row cards at 641–1100px (it overflowed at 768 and 1024).
- Local Rank Grid keyword dropdown is full width.
- Dashboard "Audit any website" card had a 260px empty gap under the URL field below 800px (a flex-basis meant for the desktop row became a height). Fixed.
- Free-tool input headers on phones (for example the JSON-LD Validator) put Format / Clear / Load example on their own row; the title was breaking one word per line.
- Workspace and client portal on phones: numeric cells ("Errors") kept a desktop right-alignment rule after the table stacked, so values floated right. Stacked cells now read left to right.
- Checked with the harness `ovf_all`: 0 horizontal-overflow problems over 106 pages at 320, 390 and 768. Spot checks at 390 and 320 on the reports, subscription, profile, dashboard, report detail, websites, bulk meta, citation gap and rank grid pages: no overflow.

## 5. Motion
- Existing tokens and CSS transitions only. Removed: score count-ups, the ≥90 sparkle burst, the looping icon pulses on `.sc-ico`, `.chat-greeting-spark` and `.px-live i`. The account menu opens with a short fade that is off under `prefers-reduced-motion`.

## 6. Accessibility and theme
Fixed this round (all found by the checks below, most of them older than this round):
- Contrast: breadcrumb items (3.4:1), report URL scheme (3.4:1), dashboard score pills (1.9:1), report KPI pills (3.0–3.9:1), category "Needs work" words (3.8:1), free-tool "pass" pills (4.47:1), chart legend percentages (3.4:1), first stat label on accent tiles (4.1:1), Local Rank Grid cells (white on orange 2.8:1 and on green 3.3:1). Colours now come from the `--pass-ink`, `--amber-ink`, `--fail-ink` tokens or darker shades of the same hue, so meaning is unchanged.
- Markup: a `<p>` directly inside the JSON-LD results `<ul>`; KPI groups in `<dl>` had a `<div>` next to `<dt>`/`<dd>` (now a second `<dd>`).
- Keyboard: tables that scroll sideways are now focusable regions with a label (44 tool tables lacked this). Wrappers that fit stay out of the tab order.
- Light-mode promo label contrast on the dashboard (was 2.6:1).
- Whole-site sweep (`run_contrast`, `run_axe` over every public and tool page) found 47 more low-contrast items and 5 other rule types, all older than this round. Fixed: syntax colours in the dark code pane, keyword difficulty tags, "New" tool badge in dark mode, chip counts on the accent, the pricing "save up to" label, the white-label preview score and band, finding-group count pills, SERP preview placeholder text, an admin warning pill, the account-action page wordmark; a "Run again" button whose accessible name did not contain its visible text; `aria-label` on a plain `<span>` (now `role="img"`); two unlabelled read-only result fields; generated text blocks that scrolled but could not be focused; chart tooltips announced while hidden.

## 7. Old browser-suite failures, investigated one by one
- `billing2`: the machine locale is en_IN, where `Intl` writes "US$320". The app is right; the test now pins `en-US`.
- `lk1`: the "external request" was the harness notifications mock on localhost:8960 with no stub running. Not an external host. Passes with the stub.
- `pdf1`: `pdfinfo` is not installed. Added a PDFKit fallback (`tests/harness/pdfkit_tool.swift`); the real 5-page jsPDF file is checked with it.
- `r267` and `charts`: screenshot probes that need arguments; run with them, every page is OK.
- `run_dialog` failed once in the first full run (timing on a cold start) and passed 11/11 alone and in the second full run.

## 8. Tests (all run on this machine; final code is v272)
- `bash tests/run-all.sh`: ALL FAST CHECKS PASSED (ai-visibility, checklist 21, orgs, score-consistency 16, score-tiers 13, security). Integrity is informational: 17 items (18 before).
- `bash tests/harness/reg275.sh`, 39 browser suites, three full runs. Final run: 38 of 39 passed; `tools7` timed out once waiting for a report under load and passed on its own straight after (it passed in both earlier full runs). Earlier runs: `run_dialog` (run 1) and `billing2` (run 2) each failed once the same way and passed alone and in the next run. These suites use fixed waits; the flakes are timing, not product failures, but they are real flakes and are listed here rather than hidden.
- `axe275` (WCAG A/AA, 12 page states × 1440 light, 1440 dark, 390 light, 768 dark = 48): ALL PASS. Its first run found 30 failing states; all were fixed.
- `run_axe_auth` (16 states): all OK. `run_contrast`: 1 item left after the final run, fixed afterwards and re-checked with axe on that page (0 violations). `run_axe` (every public and tool page): 1 item left, the same one, fixed and re-checked.
- `run_keyboard`: 926 focus stops, 0 problems. `ovf_all`: 0 overflow problems over 106 pages at 320, 390 and 768.
- ESLint (project config): 118 errors, all `no-use-before-define` or `no-self-assign` patterns that already existed (119 in the backup). None new.

## Screenshots
`../Siteaudit-r275-screenshots/` next to the project: `after/` (final pass, 1440/1024/768/390, light and dark: dashboard, reports, report detail, subscription, JSON-LD and Bulk Meta tools, agency overview and clients, workspace team view, client portal), `after-early/` (earlier in the round: account menu, reports, report detail, shared report, AI tools, Citation Gap, Local Rank Grid) and `before/` (pre-R275 code).

## 9. Known remaining issues
- The client portal still shows the full app navigation (the server already limits what a client can open; the nav is not a security control).
- The icon rail highlights the section ("Home", "SEO"), not the exact page; AI pages sit under "SEO" in the rail.
- The integrity checker reports 17 informational items (18 before this round).
- Some harness suites use fixed waits and can time out when the machine is busy (seen once each for `run_dialog`, `billing2`, `tools7`).
- In the harness, the client-portal header shows the harness user (a mock artefact).
- Several other pages use text opacity below 1 in places that the automated checks did not flag; they were left as they are.
