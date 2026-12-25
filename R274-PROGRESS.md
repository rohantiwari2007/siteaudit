# Round 274 progress (the brief was titled "Round 272"; the code base was at v270, so this pass is labelled R274 and ships as v271)

Written 8 December 2026. Earlier progress notes (`R268-PROGRESS.md`) are untouched.
Backup taken before any edit: `../Siteaudit-backup-2026-12-08-pre-r274` (14 MB, nothing in it was changed).
Nothing was deployed, pushed or uploaded. No production configuration was touched.

## What was done

### Issue A: Site Audit score shown as 61 in one place and 71 in another
Investigated with the "many" fixture report and the server code, not by changing a number.

Findings, with evidence:
1. **The 61 was a frame of an animation.** The score-flow card and the gauge counted up from 0. A screenshot or a resize taken mid-count showed an intermediate value (measured: 57 at 250 ms after a resize while `data-final` was 71). This is why screenshots showed 61 next to 71.
2. **The sidebar and the sticky bar counted findings from categories that have no score** (categories flagged `needsMoreData`), so their error and warning counts (10 and 12) disagreed with the hero (7 and 9).
3. **The fixture's saved `overallScore` (71) is not the mean of its scored categories (68).** Real saved audits cannot do this: the server sets `overallScore` to the rounded mean of the scored categories (`functions/lib/ai-analysis.js`). I could not check production data from here (no access), so this is verified against the server code and the fixture only.

Fix:
- The server rule moved into one shared, tested module, `functions/lib/overall-score.js` (`canonicalOverallScore`, `scoredCategoriesOf`). `ai-analysis.js` uses it; behaviour is unchanged.
- The report uses one pure helper, `frontend/js/report/score-facts.js`, for the hero, sidebar, score flow and ring. The flow subtitle says "average of the scored categories" only when that is true, otherwise "as saved with this audit".
- No count-up on the score: the real number is shown at once, only the ring draws in.
- Regression tests: `tests/score-consistency.test.js` (16 checks, in `tests/run-all.sh`) and `tests/harness/score274.py` (every place the score appears is identical at 0, 120, 400 and 1500 ms; counts match the score flow). The pre-R274 backup fails score274 with 22 failures; the current code passes.

### Issue B: Profile Save button
- States: pristine (disabled, neutral grey), dirty ("You have unsaved changes."), saving (spinner, `aria-busy`), saved (green "Saved" only after the server write resolved, then back to pristine), error ("Try again", message shown, edits kept). Leaving the page while dirty, saving or in error asks first.
- Found during screenshot review: the pristine button was still painted in the primary colour (an older, more specific rule won), and in light mode its label was white on light grey. Fixed with a rule that outranks it; the test now checks the colour is not the accent and that the label contrast is at least 3:1.
- Test: `tests/harness/profile274.py` (22 checks, light and dark).

### Issue C: Clients & team tables on phones
- `autoLabelTables()` in `js/ui-helpers.js` labels each cell with its column name. Under 640px the rows stack, the first column leads and the actions get their own full-width row with 44px buttons. Desktop keeps the dense table.
- Applied to Clients & team, the workspace and the client portal, and now also the Citation Gap Finder table.
- Test: `tests/harness/agm274.py` (overview, team, activity, workspace reports and portal at 320, 390 and 1440: no sideways scroll in the card, 44px controls on phones, nothing covered).

### Free tools: one layout per purpose instead of one two-column template
All 56 free tools (plus the AI Bot Access Tester) declare `data-layout` on `.ft-grid`. Eight layouts in `css-src/29-r274-redesign.css`, section 3. Calculations were not touched.

| Layout | What it is for | Tools |
|---|---|---|
| studio | edit on the left, a large live preview on the right | serp-preview, social-post-checker |
| builder | form plus a sticky "generated" output dock | schema-generator, crawler-files, utm-builder, sitemap-generator, hreflang-generator, meta-tag-generator, redirect-generator, slug-optimizer, hashtag-builder, press-release-builder, pitch-builder, brand-fact-sheet, local-keyword-builder |
| analyzer | a composer band (paste area plus settings), full-width report under it | text-analyzer, robots-tester, headline-analyzer, web-vitals-checker, jsonld-validator, onpage-checker, image-seo-checker, bulk-meta-checker, url-parser, heading-structure-checker, link-extractor, indexability-checker, page-weight-budget, ai-bot-access |
| calculator | assumptions in a sunken panel, the projection as the main surface | ctr-forecaster, seo-roi-calculator, traffic-value-calculator, keyword-prioritizer |
| workbench | narrow input column, wide results table | keyword-grouper, nap-checker, cannibalization-finder, anchor-text-analyzer, content-decay-finder, search-intent-classifier, redirect-map-validator, bot-log-analyzer, internal-link-finder, keyword-overlap-finder, keyword-list-cleaner, social-planner, citation-tracker |
| checklist | single column of checks | eeat-checklist, gbp-checklist |
| document | settings band, output as a centred page | seo-content-template, content-calendar-generator, client-report-generator, cms-fix-exporter |
| live | a query bar for live checks, results full width | indexation-crawl-analyzer, serp-feature-tracker, competitor-velocity-tracker, local-rank-grid, link-graph-visualizer |

Also fixed: placeholders in 13 tool pages showed a literal `\n` (for example the CTR forecaster).

Bug found by the 56-tool screenshot sweep and fixed: an "analyzer" rule set `align-items:start` on the flex output column, which collapsed the report card to its content width and stacked the report title one letter per line (heading checker, bulk meta checker, image SEO checker, URL parser). The rule is removed.

### Subscription
- Plan panel: plan name, status (Active, Trial, Ends soon, Ended, Free preview, from the same profile fields billing uses), reports meter, and facts that exist on the account only (trial end, paid-until, billing period, report reset date).
- Billing aside: the three most recent invoices from `listInvoices` (same data as the billing page, with View links), pending plan request notice, and the payments note.
- Allowances as one ledger (five rows: used / limit, bar, "left") instead of five identical cards. Amber at 90%, red when full.
- Website removal now uses a toast instead of `alert()`.
- Plan cards, billing logic, request flow and pricing are unchanged.

### Profile
- Identity header: photo with upload/remove, name, email, company and plan; completeness bar with the missing items as chips.
- Section nav shows each section's state ("60% complete", "Included", "One method") and an amber dot on Account details while there are unsaved edits.
- The Plan card is a quiet card. The positional rule that painted "the second card" blue was removed; it would have painted Account details blue after the reorder.

### AI pages
- Prompt Explorer and Citation Gap Finder get the same page header as the tracker (kicker, icon).
- Platform choices and the Citation Gap filter are one row of chips. The website picker is wide enough to read.
- Citation Gap table: words no longer break inside words, the "when you were missing" count stands out, and on phones each source is a stacked card.
- The AI Visibility Tracker's layout was already purpose-built (stepped setup, run summary, tabs); it was checked at all widths and left as it is.

### Fixed while reviewing
- Dark mode: on tool pages without the accent first tile, the first stat tile's number was dark text on a dark tile (for example "0 Words" in the Text Analyzer). The rule is now limited to pages that have the accent tile.

## Tests (all run on this machine, 8 December 2026)
- `bash tests/run-all.sh`: all fast checks pass, including the new score-consistency test. Integrity reports 18 problems, the same 18 as the pre-R274 backup.
- Browser regression `tests/harness/reg274.sh` (38 suites): passing are run_dialog, shell1, sa1, fr, ft, ft270, newtools, ck1-3, exp1, tools3-11, tools13-15, run_keyboard (1040 focus stops, 0 problems), acct, ps, pricing1, nr, score274, profile274, agm274, ag271 (66 checks, run with its helper server orgsrv.js) and ovf_all (0 overflow problems on 106 pages at 320/390/768 light and 320/390/768/1024 dark).
- Known failures that were already failing before this round: billing2 (the "$320" monthly price check), lk1 (ERR_CONNECTION_REFUSED to an external host), pdf1 (needs `pdfinfo`, not installed). r267 and charts are screenshot scripts that need arguments, not pass/fail tests.
- The regression caught one real bug from this round: in single-column tool layouts the input form was still sticky and covered the report's export menu (Link Extractor). Fixed; exp1 passes.
- Re-run after the v271 version bump: fast checks, profile274, score274, shell1, exp1, ps all pass.
- shell1 now expects six profile sections instead of five (the identity header was added); the equal-width check itself is unchanged and caught a 5px misalignment that was fixed.
- New: score274, profile274, agm274 (all pass).

## Screenshots
- Before: `../Siteaudit-r268-screenshots/before-r274` (12 pages, 1440, light).
- After: `../Siteaudit-r268-screenshots/after-r274` (13 pages at 1440, 1024 and 390, light and dark: 78 files). I opened and reviewed them as contact sheets and opened single shots where something looked wrong; the defects above came from that review.
- All 56 free tools at 1440 were reviewed as contact sheets in the scratch folder (not kept).

## Not done in this pass (honest list)
- Global shell (navigation, search, header, user menu, mobile nav, org switcher): not redesigned; the R273 work stands.
- Reports polish (Site Audit, Backlink Audit, Domain Overview, Keyword Gap, AI Visibility report, history, shared and white-label PDF): only the score consistency fix. PDF output was not regenerated.
- Agency and portal pages: only the phone tables (Issue C). No visual redesign.
- Other tables (billing invoices, pending invites) were not reviewed one by one.
- Tool-specific polish beyond the layout archetypes (for example a richer CTR projection chart) was not added.
- The local rank grid's grid-size select is too narrow (text overlaps the chevron).
- On tablets (1024px) the Citation Gap table still scrolls sideways inside its card; it stacks only on phones.
- Old `.sp-plan` subscription styles remain in `css-src/20` and `21` but no page uses them now.
- Score consistency was checked against the fixture and server code, not production audits.
