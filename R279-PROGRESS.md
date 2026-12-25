# R279 progress (v277): individual free-tool redesign, report tabs

Updated 2026-12-09. **Local only. Nothing was deployed, pushed, published, uploaded or released.** No production config, services, data or migrations were touched. Every check ran against the local static server and the in-memory org stub (`orgsrv.js`).

## 1. Backup
`../Siteaudit-backup-2026-12-09-pre-r279` (14 MB, made before any R279 edit). Earlier backups were not overwritten.

## 2. Starting inventory
- **57 free tools** sit on the five family layouts (analyzer, builder, calculator, checklist, document, live, studio, workbench).
- Already individual before R279: **8**.
  - From R278: Headline Analyzer, URL Parser, UTM Builder, Page Weight Budget and CTR Forecaster.
  - From earlier rounds: E-E-A-T Checklist, GBP Checklist and SEO ROI Calculator.
- **Still on a shared layout at the start of R279: 49.**

## 3. Result
| | Count |
|---|---|
| Individually redesigned in R279 | **34** |
| Reviewed and kept, with a reason (table in section 5) | **15** |
| Still on a shared layout with no review | **0** |

What "redesigned" means here: each tool got a new view, written in that tool's own JS, that shows its result in a form that suits the tool. Examples are a slope chart, a calendar, an inbox, a site tree or a crawler-policy board.
- Each new view is drawn only from numbers or text the tool already computes. Nothing is estimated or invented.
- The existing tables, checks, exports, copy buttons and reports are all kept below the new view.
- No inputs, ids, calculations, scoring or exports changed.
- Shared CSS or wrapper tweaks were **not** counted as a redesign.

## 4. Per-tool changes (34)
| Tool (route) | Layout family | New composition (purpose) | Data source | Screens inspected |
|---|---|---|---|---|
| heading-structure-checker | analyzer | Heading tree with level rails, line numbers and issue chips (skip, empty, long, repeated, extra H1). The table moves into "Table view". | parsed headings | 1440 ✓ |
| web-vitals-checker | analyzer | Metric cards grouped Core (LCP/INP/CLS) vs supporting, each on its good/poor scale with threshold ticks | entered metrics | 1440 ✓ |
| robots-tester | analyzer | Rule map: the group that applies, how many tested URLs each rule decided, allowed/blocked totals, sitemaps | parsed robots + tested URLs | 1440 ✓ |
| slug-optimizer | builder | Word strip (kept / stop word / cut) plus the recommended slug with Copy; options carry length bars | slug options | 1440 ✓ |
| meta-tag-generator | builder | Live previews: Google result (warns on noindex), the social card (large or summary) and the browser tab in your theme colour | form fields | 1440 ✓ |
| indexability-checker | analyzer | Gate path: crawl (robots.txt) → index → canonical → verdict | existing checks | 1440 ✓ |
| hreflang-generator | builder | Language/region cards with readable names; x-default shown as "Fallback"; invalid entries marked "left out" | entries | 1440 ✓ |
| redirect-generator | builder | Redirect flows hop by hop, with loops, chains and skipped lines marked | rules | 1440 ✓ |
| text-analyzer | analyzer | Document view: sentences shaded by length, keyword highlighted | pasted text | 1440 ✓ |
| jsonld-validator | analyzer | Property inspector per item: required, then recommended, then other properties, each present or missing | the same REQ table the checks use | 1440 ✓ |
| image-seo-checker | analyzer | Image × check matrix (alt, file name, size set, format, loading) with a "passing" row | the issue list | 1440 ✓, 390/320 overflow fixed |
| bulk-meta-checker | analyzer | Stacked SERP snippets with a title-width bar against 600 px and flags | pixel measurements | 1440 ✓ |
| sitemap-generator | builder | Site tree (host → folders with counts → pages) plus dropped and duplicate lines | the URLs that go into the XML | 1440 ✓ |
| keyword-overlap-finder | workbench | Three lanes (gap / shared / yours only) with the overlap share | the same sets as the table | 1440 ✓ |
| search-intent-classifier | workbench | Intent board: one lane per intent, each keyword with the word that decided it, and the page type to build | classifier | 1440 ✓ |
| keyword-list-cleaner | workbench | Before → after for each line (kept, merged, dropped) | cleaning steps | 1440 ✓ |
| anchor-text-analyzer | workbench | Each anchor type's share drawn against its typical range band | the existing ranges | 1440 ✓ |
| redirect-map-validator | workbench | Hop-by-hop flows, loops and chains first | computed paths | 1440 ✓ |
| content-decay-finder | workbench | Slope chart from the earlier period to the recent one, with falling lines in red and labels kept apart | clicks | 1440 ✓ (label overlap fixed) |
| internal-link-finder | workbench | Link plan cards: keyword → target, the first unlinked mention highlighted in context | matches | 1440 ✓ |
| bot-log-analyzer | workbench | One row per crawler, its requests split into 2xx/3xx/4xx/5xx | parsed log lines | 1440 ✓ |
| keyword-prioritizer | calculator | Opportunity map: KD across, log volume up, a quick-win zone, the KD 35/50 and median-volume lines, and the top 8 numbered | existing buckets | 1440 ✓ |
| traffic-value-calculator | calculator | Value ladder: value now vs at position 3, per keyword. The duplicate "monthly value by keyword" bar was removed. | the same CTR curve | 1440 ✓ |
| ai-bot-access | analyzer | Policy columns by purpose: answer engines, on a user's request, model training | the crawler × path results | 1440 ✓ |
| link-extractor | analyzer | Destination map: internal links by site section, external by domain, followed vs nofollow/sponsored/ugc | parsed links | 1440 ✓ |
| onpage-checker | analyzer | Page anatomy: the `<head>` blocks and the `<body>` blocks, each coloured by its worst check and listing what failed | existing section checks | 1440 ✓ |
| content-calendar-generator | document | Month calendars (Monday first) with each post on its day | the same dates as the CSV | 1440 ✓ |
| social-planner | workbench | Week board Mon–Sun; each post is a chip with network, time and topic | the same rows as the table | 1440 ✓ (bug fixed, see 8) |
| local-keyword-builder | builder | Service × location grid: the main keyword and variant count per pair, plus a near-me column | generated rows | 1440 ✓ |
| hashtag-builder | builder | Tiers (brand / niche / broad). Picked tags are solid; held-back tags are dashed. | the same set and pick | 1440 ✓ |
| social-post-checker | studio | Feed preview: the "see more" fold at 125 characters (LinkedIn/Facebook/Instagram), tags and links highlighted, over-limit text struck through, and a length meter with the usual band | the post | 1440 ✓ |
| press-release-builder | builder | Newswire page layout. The plain text stays under "Plain text to paste". | the same text | 1440 ✓ |
| pitch-builder | builder | Inbox (one row per subject line, with preview text and length) plus the opened email | the same subjects and body | 1440 ✓ |
| brand-fact-sheet | builder | The fact sheet rendered from its own Markdown | the generated Markdown | 1440 ✓ |

## 5. Tools reviewed and kept (15), with the reason
| Tool | Why it was kept |
|---|---|
| serp-preview | Already a studio of live Google, Facebook and X previews. That is its purpose. |
| schema-generator | The deliverable is the code. A form beside a code block is the right shape. |
| crawler-files | The deliverable is the robots.txt / llms.txt file itself. |
| seo-content-template | Already a document (content brief). |
| client-report-generator | Already renders the client report document. |
| cms-fix-exporter | The deliverable is the export file, shown as it will be downloaded. |
| cannibalization-finder | Already groups each query with the pages competing for it. |
| keyword-grouper | Already shows the clusters as groups with intent. |
| nap-checker | Already a source × field match matrix against your master record. |
| citation-tracker | A tick-list with progress. That is the job, and it matches the GBP checklist redesigned earlier. |
| link-graph-visualizer | Already a force graph of pages and links. |
| local-rank-grid | Already a geo heat grid. |
| serp-feature-tracker | Already a keyword × feature matrix with ownership marks. |
| competitor-velocity-tracker | Velocity bars per site plus the table. |
| indexation-crawl-analyzer | Lists grouped by issue type (orphans, bad sitemap URLs, canonical conflicts, soft 404s). This is the weakest of the kept tools. **A good candidate for the next round.** |

## 6. Report detail tabs
| Tab | R279 |
|---|---|
| Overview | Layout kept (score story, category scores, profile shape, fix-first). Now the only tab that shows the urgent domain/SSL card **in full** with Technical & Issues. |
| Action plan | Kept (impact vs effort matrix, do-now/next lists). The urgent card is compact here. |
| Findings | **Fixed.** The finding rows, filters and buttons rendered unstyled (native buttons, bare lists), because the diagnostic CSS was scoped to free tools only (`#ft-report`). It now also applies to `#sa-findings`. The "Why are you ignoring this?" form showed open under every finding, because `display:flex` beat `hidden`. That is fixed here and in every free-tool report. |
| Technical & Issues | **New signal board** above the list: the 33 checks sorted by area (crawl & index, security, sharing & markup, delivery & basics, accessibility). There is one square per check and the failing checks are named. r279 checks that the squares equal the pill (25/33). |
| Performance, Backlinks & Search, Content, GEO, Full checklist | Kept. They already have their own compositions: CWV tiles, waterfall-style resource bars and Lighthouse rings; backlink profile and Search Console charts; inventory and per-page cards; crawler-access cards and the citation check; a category grid. The urgent card is compact. |

**Urgent card.** It used to repeat in full above every tab. On the six tabs that are not about it, it is now one line with a link to the Overview. Print still shows it in full.

## 7. Agency
- Overview and Branding were redesigned in R278. In R279 they were **verified, not rebuilt**.
- r278's agency checks (attention queue links, branding save and reload, preview colour) ran again in the full regression. See section 9.
- Before/after screenshots were taken at all widths.

## 8. Defects found and fixed this round
1. **Social planner board dropped posts.** With a mid-week start date, 2 of 24 posts fell into a fifth calendar week that was not drawn. The r279 test caught this. The board now draws up to 5 calendar weeks and says when it cuts any.
2. **Image SEO Checker** overflowed horizontally at 390 and 320 px. The new matrix's wrapper was not constrained. Caught by the r279 overflow sweep and fixed.
3. **Report Findings tab** was unstyled (pre-existing since R270). Fixed (see 6).
4. **Ignore form** was always visible under findings, in the report and in free-tool reports (pre-existing). Fixed.
5. **Content Decay** slope labels overlapped. **JSON-LD / image / local-keyword row headers** were uppercased by the dashboard table style. Both fixed after screenshot review.
6. **Test harness:** Playwright's bundled Chromium had been removed from this Mac's cache, so every suite failed to launch. `lib.py` now launches the installed Chrome when `SA_CHROME` is set, and `reg279.sh` sets it. No test logic changed.

## 9. Tests (all run locally on 2026-12-09)
| Check | Result |
|---|---|
| Build (`build.sh`) | rc=0 |
| Fast checks (`tests/run-all.sh`) | ALL FAST CHECKS PASSED. The integrity check reports 17 informational problems, the same count as the pre-r279 backup. |
| Security (`tests/security_check.py`) | ALL PASS |
| Full regression (`reg279.sh`, 45 suites) | 44 passed on the first full run. **overlap** failed: it found squeezed or overlapping text in 5 of the new views (calendar, week board, local-keyword grid, image matrix, pitch inbox). All 5 were fixed. The overlap suite was then re-run alone: 106 pages × 1440/768/390, ALL PASS. The other 44 suites were not re-run after the final CSS-only fixes. |
| r279 (new) | **321 checks, ALL PASS.** Covered: every one of the 34 tools (the new view appears, its numbers match the tool's own table, clear and empty states work), report tabs (signal board = pill, compact vs full urgent card, Findings styled, ignore forms hidden), free-tool ignore form, reduced motion, and no horizontal scroll across all 34 tools plus report Technical at 1440/1024/768/390/320 light and 1440/390 dark. |
| Agency (ag271/r278 inside the regression) | Pass: attention queue, branding save and reload, preview. |


## 10. Routes
- **Changed:** the 34 tool routes in section 4, plus `report-detail.html`. Its Technical tab, urgent card, Findings styling and ignore form changed. The same ignore-form fix applies to every free-tool report, through CSS only.
- **Not changed:** every other route. The asset version moved from `?v=276` to `?v=277` across 106 pages. That is a cache-buster only.

## 11. Remaining work (honest)
- The 15 kept tools were reviewed, not redesigned. Indexation & Crawl Analyzer is the clearest candidate for a purpose-built view.
- Report tabs other than Technical and Findings kept their earlier layouts.
- Screenshots: 400 before (the backup) and 400 after (40 pages × 1440/1024/768/390/320 × light/dark), in `../Siteaudit-r276-screenshots/r279/`. Inspected:
  - each tool at 1440 during the work;
  - montages of all 40 pages at 768 dark;
  - every tool's result area at 390 light.

  The 390 review found the JSON-LD inspector cramped, and it now stacks. Not every one of the 800 files was opened individually; 320 and 1024 rely on the automated overflow and overlap sweeps.
