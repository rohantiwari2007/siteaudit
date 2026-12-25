# What changed in this pass

## Round 279 (v277): 34 free tools individually redesigned, report Technical/Findings tabs
- **34 free tools** now each have their own result view, written in that tool's JS and drawn only from numbers or text it already computes. Examples: heading tree, robots rule map, JSON-LD property inspector, image × check matrix, SERP stack, sitemap tree, intent board, slope chart, opportunity map, value ladder, AI-crawler policy columns, link destination map, page anatomy, month calendar, week board, service × location grid, feed preview, newswire page, pitch inbox. Tables, checks, exports and reports are kept underneath. No inputs, ids, calculations, scores or exports changed. The full list is in `R279-PROGRESS.md`.
- **15 tools reviewed and kept**, each with a stated reason (for example, SERP Preview is already a preview studio and NAP Checker is already a match matrix).
- **Report detail:**
  - The Technical tab has a signal board: the same 33 checks, by area.
  - The urgent domain/SSL card shows in full only on Overview and Technical; the other tabs show it as one line with a link.
  - The Findings tab was unstyled (the diagnostic CSS only covered free tools). It is now styled.
  - The "Why are you ignoring this?" form no longer shows open under every finding, in the report or in free-tool reports.
- **Bugs caught by the new tests and fixed:**
  - The Social Planner board dropped posts that fell in a fifth calendar week.
  - Image SEO overflowed at 390/320.
  - The overlap sweep found squeezed text in the new calendar, week board, local-keyword grid and image matrix, plus an overlap in the pitch inbox.
- **Tests:**
  - New `tests/harness/r279.py` and `reg279.sh`.
  - `lib.py` launches the installed Chrome when `SA_CHROME` is set, because Playwright's bundled Chromium had been removed from this Mac. Test logic is unchanged.
- Nothing removed or weakened. No billing, auth, role, score or tenant changes. **Not deployed.**


## Round 278 (v276): individual tool views, agency Overview and Branding, report tab bands
- **Five free tools individually redesigned:**
  - Headline Analyzer: word-by-word anatomy and sweet-spot meters.
  - URL Parser: URL anatomy with tracking parameters struck through, plus a stepper.
  - UTM Builder: link anatomy and the GA4 field each tag fills.
  - Page Weight Budget: a stacked bar against the budget line.
  - CTR Forecaster: the assumed CTR curve, with each keyword placed on it and the assumptions listed.
  - No calculations, inputs, ids or exports changed. The other 49 tools on shared layouts are retained (see R278-PROGRESS.md).
- **Agency Overview:** a portfolio column plus a "Needs attention" queue built from server data (overdue tasks, failed reports, falling scores, unscored clients).
- **Agency Branding:** a brand studio with grouped settings, template cards, a sticky preview, advisory inline hints and an unsaved/saved state. The save call and permissions are unchanged.
- **Report detail:** every tab heading has a status band (errors / warnings / passed for that tab only, counted from its findings). Technical, Performance and Content headings have their own tints. Motion is off under reduced motion.
- **Security:** admin.html's two R277 inline scripts were not covered by the CSP. They now use the shared hashed theme snippet and `js/admin-theme.js`.
- New test `tests/harness/r278.py` and suite `reg278.sh`.

## Round 277 (v275) — whole-app screenshot review: tablet search forms, report tabs, admin dark theme
- **Research tools at 768px** (14 pages): the search form had collapsed. Fields were squeezed to the right with about 220px of empty height under each. Fixed: a wrapping row at 641–800px, and stacked at 640px and below.
- **Report detail**: the Overview panel showed above every other tab, a regression from R276. It now shows only on Overview.
- **Admin console**: a dark theme that follows the app's saved preference, with a toggle in the top bar. The attention banner moved from inline styles to a class.
- **901–1100px**: the studio, builder and workbench free-tool layouts stack instead of squeezing to columns of about 200px. The Position Tracking rank tiles stay on one row.
- **SEO Writing Assistant**: results now read as an editor's report. A rail of counts (words, sentences, words per sentence, keyword uses) is measured in the browser from your text, beside Claude's three notes. Suggestions are no longer listed twice. **Agency team**: the invite is a compact one-row form.
- **Tests**: new `tests/harness/r277.py` and `reg277.sh`. Nothing removed or weakened. No billing, auth, score or tenant changes. Not deployed. Per-route table: `R277-PROGRESS.md`.

## Round 276b (v274) — agency activity timeline, compare picker, account pages under Home, Apps directory, mobile fixes
- **Agency**: the clients tab is a roster list. The activity log is a timeline grouped by day (still a table per day, with the filter and an entry count). On phones it is 2,678px tall, down from about 5,700px. The tabs scroll on phones.
- **Billing, Usage, Invoice**: now under Home with Subscription selected, instead of the SEO menu and breadcrumb. Invoice has a proper "no invoice" state; Print and PDF are hidden when there is nothing to print.
- **Compare reports**: without ids, pick two of your completed reports (before/after) on the page. Picking the same report twice is refused. The header matches the other pages, and the breadcrumb links to Reports.
- **Live data**: when nothing comes back, each source (Search Console, Analytics, Business Profile, Backlinks) shows its own reason, plus Connect Google when needed. **Keyword Overview** has its result preview and report keyword chips.
- **Apps**: a compact directory by section (desktop page 6,821px → 2,350px). Search still hides rows.
- **Fixes**: overlapping check rows (Citation Tracker, Pitch Builder); Position Tracking keyword rows and invisible rank badges on phones; status pills wrapping; the red Delete/Remove button showed blue in light mode; the notifications panel ran off screen on phones.
- **Tests**: new `tests/harness/r276b.py`, `overlap.py` (whole-site text-collision sweep at 1440/768/390) and `reg276b.sh`. agm274 still requires the activity log to be a table. Nothing removed or weakened. No billing, auth, role, score or tenant changes. Not deployed. Per-route table: `R276-PROGRESS.md`.

## Round 276 (v273) — AI Visibility redesign, tool-specific previews, dashboard grid, honest free-tools hub
- **AI Visibility Tracker**: setup is no longer a vertical stepper. Brand strip, prompts beside competitors and platform switches, and a sticky run bar that shows prompts × platforms = checks and the token cost. Results open with the summary and share of voice beside one card per platform (each with its visibility bar), then the tables. Same ids, same calculations, same metering.
- **Research tools** (16 pages): the shared chart-and-table wireframe is replaced by a preview shaped like each tool's own results: a Venn for Keyword Gap and Backlink Gap, mirrored bars for Compare Domains, a link-type donut for Backlink Audit, ad cards for Ad Research, and so on. Shapes and labels only, no numbers. The SEO Writing Assistant form gives the draft the full width.
- **Prompt Explorer**: prompt composer, an empty state that says what a run shows, and the fan-out drawn as a tree from the seed prompt with its sources beside it. **Citation Gap Finder**: the three biggest gaps lead as cards with bars; the table keeps every row.
- **Home dashboard**: sites table beside a compact recent-reports column; "What every report checks" moved to a footer strip; the reports-left banner only appears when no reports are left.
- **Report detail**: on wide screens the "How this score was built" strip and the error, warning and passed counts share one band.
- **Free tools**: E-E-A-T and GBP checklists show the tick list beside the score (E-E-A-T grouped by pillar); SEO ROI Calculator has a pinned assumptions panel. The free-tools hub said every tool runs in the browser and uses no quota; three live checks use AI tokens, so the hub now counts them separately.
- **Bugs fixed**: the Profile page drew two notification bells; the AI Visibility past-runs buttons were squeezed letter by letter at 1024px; tool hero forms on phones had 220px gaps between fields; tool headers on phones indented the title by the icon width.
- **Tests**: new `tests/harness/r276.py` (bell count, hub counts, previews, switches, banner, no horizontal scroll) and `reg276.sh`. Nothing removed. No billing, auth, role or tenant changes. Not deployed. Details and the unfinished inventory: `R276-PROGRESS.md`.

## Round 275 (v272) — Calm shell and account menu, one score scale, honest comparisons, portal clarity, accessibility
- **Shell**: monochrome navigation with one accent for the current page, a breadcrumb that starts at Home, and an account menu (profile, plan, usage, billing, clients & team, sign out) that works with the keyboard. Every nav entry is still there.
- **One score scale**: Good 80+, Needs work 50–79, Critical under 50 on every page, chart and export (files used 55 or 60 before). New test `tests/score-tiers.test.js`.
- **Reports**: real score in each row, no duplicate average tile, no count-ups or sparkles. A report is now only compared with an older one, and when the previous report has nothing comparable it says "Not comparable" instead of inventing "22 new issues".
- **Workspace and client portal**: breadcrumb and a banner that says who is looking and what the client can see. Visibility rules unchanged.
- **Responsive**: report section tabs as a scrolling strip on tablet and phone, Citation Gap rows at 768–1024, dashboard audit card gap fixed, free-tool headers on phones, reports charts at 641–1180px.
- **Accessibility**: contrast fixes (breadcrumb, score and KPI pills, rank grid, legends, pass pills), list and definition-list markup, keyboard-reachable scrolling tables.
- **Tests**: the five old browser-suite failures were investigated one by one (locale, a missing local stub, a missing pdfinfo with a PDFKit fallback, probes run without arguments). Nothing removed. No billing, auth, role or tenant changes. Not deployed. Details: `R275-PROGRESS.md`.

## Round 274 (v271) — Score consistency, profile save states, phone tables, free-tool layouts, Subscription and Profile redesign
- **Site Audit score**: one score everywhere. The gauge and score flow no longer count up (a mid-count frame was the "61 vs 71"), and the sidebar and sticky bar count only scored categories, like the hero. The server's score rule lives in one tested module (`functions/lib/overall-score.js`); its behaviour is unchanged.
- **Profile Save**: grey and disabled until you change something, "You have unsaved changes" while edited, a spinner while saving, green "Saved" only after the save succeeded, "Try again" with your edits kept if it failed. Leaving with unsaved edits asks first.
- **Clients & team on phones**: tables become stacked rows with labelled values and full-width 44px action buttons; no sideways scrolling.
- **Free tools**: each of the 56 tools uses a layout that fits what it does (live preview, builder with output dock, analyser, calculator, workbench, checklist, document, live check). Calculations unchanged. Placeholders no longer show "\n".
- **Subscription**: plan panel with status and real dates, recent invoices, allowances as one list with what is left.
- **Profile**: identity header with photo and completeness, section nav that shows each section's state and unsaved edits, a quiet Plan card.
- **Prompt Explorer and Citation Gap Finder**: page header, chip filters, readable citation table (stacked on phones).
- Dark mode fix: the first stat tile in some tools showed dark text on a dark tile.
- Nothing removed. No billing, plan, auth, role or tenant changes. Not deployed. Details and the list of what is still to do: `R274-PROGRESS.md`.

## Round 273 (v270) — Visual polish, motion system, in-app dialogs
- **Motion system** (`css-src/28-r273-polish.css`): one set of timings (micro 120ms, hover 150ms, popover 180ms, modal 220ms, page 260ms, layout 320ms) with gentle easing, transform and opacity only, all switched off under reduced motion.
- **Page changes**: the sidebar and header show straight away and links navigate immediately. The old fade-out delay before leaving a page is gone. Page content settles in once, shorter than before.
- **In-app dialogs** replace the browser's own confirm and prompt boxes for removing people, leaving, transferring ownership, verifying a task (asks what you checked), ignoring a task (asks why), archiving a client, cancelling a plan and account actions. Dialogs keep keyboard focus inside, close with Escape and return focus.
- **Buttons and fields**: one focus ring, hover and press feedback, disabled and loading states (a spinner while saving), invalid-field styling. Free-tool copy buttons turn green while they say "Copied".
- **Clients & team**: initials avatars, role badges, "Shared" and "Team only" badges with icons (not colour alone), a client search when there are more than three clients, an on/off switch for what a client can see, internal notes marked "Team only", and a brief highlight on the task you just changed.
- **Invoices**: calmer header, a "Paid" pill instead of a rotated stamp, numbers aligned, a single rule above the total, and a two-column layout on phones.
- **Charts**: bars and rings draw in once; dashboard issue-mix legend is hidden when there is no data instead of showing zeros.
- **Phones**: no sideways scrolling on any of the 106 pages at 320, 390, 768 or 1024px, light or dark (fixed header log-out button, profile, websites, SEO dashboard and long URLs in tool summaries).
- Nothing removed. No scoring, billing, permission or API changes. Not deployed.

## Round 271 (v269) — Clients, team, client portal and white-label
- **Clients & team** (new page, `agency.html`, linked from the Home sidebar): create an organisation, add client workspaces, invite your team with roles (Owner, Administrator, Manager, Analyst, Viewer, Client), see every client's latest score, change, open and overdue tasks, recent reports with filters, branding and an activity log.
- **Client workspace** (`workspace.html`): add Site Audits you ran for that client's site, choose which ones the client can see, track fixes as tasks (resolved and verified are separate; verifying needs a manager and evidence), keep internal notes, edit or archive the client.
- **Client portal**: a person invited as Client sees only their own workspace, the reports and tasks shared with them, and can comment. No notes, team, billing or other clients.
- **Invitations** (`join.html`): one-time links that expire after 7 days and only work for the invited, verified email address. Email sending isn't set up, so the link is shown to copy.
- **White-label**: brand name, colour, logo, report title, contact line, footer and template, with a live cover preview. Client report PDFs use it on Growth and Enterprise; methodology and data sources stay in every report.
- **Notifications**: a bell in the header for task assignments, shared reports and team changes.
- All of this is checked on the server (`orgApi`), and plan limits for seats and clients follow the owner's plan.
- Nothing removed. Not deployed.

## Round 270 (v268) — Site Audit findings and scan comparison, focus ring, more hand-written findings
- **Site Audit report, new Findings tab** (`js/report/findings-explorer.js`): every warning and error the audit saved gets the shared diagnostic panel (severity, category, affected URLs from the crawl, why it matters, steps, example code, copy fix, export .md, .diff where the crawl recorded the real "before" markup, copy/open URL, ignore with a reason, mark fixed). "Critical" is used only for site-wide blockers (noindex, robots blocking everything, no HTTPS, certificate expiring within 7 days). Re-check hands over to the existing Re-scan button: nothing re-scans silently and saved reports are never changed. Exports: Markdown, HTML, CSV, JSON.
- **Scan comparison** (`js/report/what-changed.js`): against your previous saved audit of the same URL, with the baseline date named. Score, errors, warnings, passed checks, affected URLs and pages crawled with deltas; regressions, improvements and persistent issues; category score change chart; issue movement; status of checks. Categories without enough data in either scan are listed as not comparable. With no previous scan a baseline card is shown instead.
- **Sidebar search focus**: visible 2px ring plus underline on the search input, light and dark, no layout shift (`css-src/26-r270-site-audit.css`). The chat input no longer removes its focus style.
- **Hand-written findings** for Meta Tag Generator, Sitemap Generator, NAP Checker, Redirect Generator, Page Weight Budget, Web Vitals Checker, Slug Optimizer, Schema Generator and UTM Builder. General advice lines in these tools are now shown as information, not warnings.
- Free-tool reports with no issues open the passed-checks list by default, so a clean result shows what was checked.
- Reports dashboard: the average-score ring shows a score (65), not a percentage (65%).
- Nothing removed.

## Round 269 (v267) — Premium reports, charts and run comparison
- **Shared chart layer** (`js/viz.js`): SVG donut, bars, line, stacked, heatmap, treemap, scatter, KPI cards; themed, printable, with tooltips and empty states.
- **Every free tool report**: new header (target, date, coverage, compared-with, run again, export, open site), KPI cards with the previous value, charts, a transparent score breakdown, changes since your last check, section navigation, and per-finding re-check, export, patch (.diff), copy URL and ignore-with-reason.
- **Live research tools**: data source, fetch time, run again, CSV, print and change-vs-last-run on every tool. Backlink Audit shows evidence-based patterns (never a toxicity verdict), Keyword Gap adds an opportunity map, intent mix and topic groups, Domain Overview adds position changes and which numbers are estimates, AI Visibility adds a Method tab.
- History is kept in this browser only. Nothing is invented: with one run there is no comparison and the page says so.
- Nothing removed.

## Round 165 — Redesign pass 6: readable labels, one form style everywhere
- **Sentence-case labels**: the tracked all-caps section labels (nav groups
  like "Site Performance", stat-tile labels, content-stat labels, section
  dividers, leaderboard labels) now read as normal words. Text unchanged.
- **One form panel**: every tool page's input form (Keyword Magic, Compare
  Domains, Backlink Audit and the rest) now shares the focal panel the New
  report page got, with larger fields, so every page starts the same way.
  Multi-field forms (e.g. 3-domain compare) wrap cleanly; phones stack.
- Nothing removed.

## Round 164 — Redesign pass 5: site-wide polish
- **Favicon + browser theme color** on every page (marigold diamond on
  marine, matching the brand mark) — tabs and bookmarks finally show
  SiteAudit instead of a blank icon.
- **Faster fonts**: early connection hints for the font host on every page.
- **Keyboard skip link** ("Skip to content") on the 25 app pages, visible
  only when focused.
- **Wordmark contrast fix**: the pale-cyan "Audit" was only meant for the
  dark sign-in panel but showed pale-on-light elsewhere (404 page); it now
  uses the accent color except on the dark panel.
- **404 page** gets a large soft "404" mark; **Subscription** marks your
  current plan on the card itself (accent border + top bar), not just the
  button; **Profile** heading spacing above the avatar fixed.
- Nothing removed.

## Round 163 — Redesign pass 4: dark-mode charts + the New report page
- **Dark-mode chart bugs fixed**: gauge rings drew their unfilled "track"
  in a hardcoded bright grey (a glowing ring on dark cards), and doughnut
  slices and line-chart points had hardcoded white outlines. All now follow
  the active theme (Reports, report detail, SEO dashboard gauges, quota
  gauge, Live data).
- **New report page**: the URL form is now the page's focal panel — a
  bordered card with a larger field and button, and the info note below
  aligned to its width. Every id/hook the page's script uses is unchanged.
- Nothing removed.

## Round 162 — Redesign pass 3: contrast fixes (measured, not eyeballed)
Measured WCAG contrast on every key color pair in both themes and fixed
the failures:

- **Dark mode buttons**: white text on the light-cyan accent was 2.05:1 —
  effectively unreadable. Primary buttons, chat send/user bubbles, the
  delete-confirm button, avatar-edit and badge fills now use dark text in
  dark mode (new --on-accent token).
- **Status pills** (complete / failed / queued) in light mode were
  3.4–4.1:1; their text now uses deeper green/red/amber (4.5:1+). Dark
  mode values were already fine and unchanged.
- **Gold/silver/bronze rank badges**: white text on those fills was 2–3:1;
  now dark text.
- Nothing removed; additive CSS only.

## Round 161 — Redesign pass 2: refinements from real component markup
Reviewed the Round 160 redesign against real report-row, table, tab,
tile and status-pill markup (in light and dark), not just the shell.

- Each report row now leads with the audited site as its headline (display
  type, larger) instead of a plain line of text.
- Tables inside cards line up with the card's own title instead of being
  indented a second time.
- Every status pill (complete, failed, queued) carries the same leading dot.
- Nothing removed; additive CSS only.

## Round 160 — Full visual redesign: "survey instrument" identity
Redesigned the whole frontend at the design-system layer, so all 29 pages
change together. Same class names, same markup, same JS hooks — no
feature, field, or data point was removed or moved.

- **New identity**: deep marine navigation rail (stays dark even in light
  mode), cool chart-paper background, lagoon-teal accent replacing the
  old indigo (swept everywhere it was hardcoded, including chart colors),
  and one marigold signal color used only for the brand mark and the
  "you are here" tick beside the active nav item.
- **New type**: Bricolage Grotesque for headlines and numbers, Instrument
  Sans for everything else (Inter is gone). Table and metric numbers use
  tabular figures so columns line up.
- **Cleaner structure**: radii now follow hierarchy (panels, rows,
  controls), cards carry structure with borders instead of the same soft
  shadow everywhere, static cards no longer lift on hover (clickable
  rows still do), sticky blurred header, larger page titles.
- **Sign-in page**: left panel is now a radar-sweep dial over a survey
  grid — the one memorable moment; the form and the live "currently
  checking" ticker are unchanged.
- **Dark mode** redesigned to match (deep marine, not generic gray).
- Fixed along the way: a phone-width layout regression caught in
  screenshots before shipping, and 4 older test files whose assertions
  had gone stale (pinned cache version, old indigo hex, old import
  lines) — updated in place with comments.

## Round 159 — Real animations restored across the whole app (not just Reports)
Direct response to "now work on the whole project ui, animations, effects
and more things." The last several rounds (154, 155, 158) each added a new
animation one component at a time, using JS (Web Animations API) because
of a site-wide CSS rule that forced every animation/transition to resolve
instantly, everywhere, for everyone. That rule was added many rounds ago
at a time when the request was to turn animations off. Given five
consecutive rounds now asking for more animation and effects work, that
original instruction has clearly been superseded — and patching one
component at a time was never going to reach "whole project" scope,
because most of the app's pages already had real hover/transition effects
written in CSS for cards, rows, buttons and list items; they've simply
been unable to play this whole time.

- **The root fix**: the blanket "every animation takes 0.0001s" rule is
  now scoped to only apply for a visitor whose operating system has
  "reduce motion" turned on — which is the standard, correct way browsers
  expect this to work, and exactly the behavior the code was already
  quietly set up to fall back to. For everyone else, every existing CSS
  transition and animation across all ~60 pages now plays for real:
  card and row hover states, button presses, smooth-scrolling anchor
  links, and anything else already styled with a `transition` or
  `animation` rule in CSS — none of it is new code, it was just switched
  back on in one place.
- Same change made to the equivalent JS-side switches that had been
  hardcoded off: the single-report score gauge's count-up and celebration
  effect, the smooth open/close animation on every `<details>` expander
  site-wide, and every chart's draw-in animation (bar, grouped-bar, gauge,
  and doughnut charts across Reports, the SEO Dashboard, and single
  reports) — all of these now play again, gated on the same real
  OS-preference check instead of being forced off.
- Nothing from Rounds 154/155/158 (the confirm dialog, stagger-in
  entrance, hover-lift chips) was touched — those already used their own
  JS-driven animations specifically because they needed to work
  regardless of the old kill-switch, and they still do.
- No data, layout, or existing feature was removed — this is purely
  switching already-written effects back on, scoped correctly.

## Round 158 — Overview card: hover effects brought back, icons got tinted chips
Direct response to "nothing's changed here... work on ui, animations,
effects on this." The layout changes from the last two rounds were real,
but there was a genuine regression hiding in them: dropping each metric
tile's individual border/shadow (Round 156, to fix the "looks bad, make
it compact" complaint) also silently dropped the hover lift/shadow effect
those bordered tiles used to have — so hovering a tile, or either donut,
visibly did nothing at all. That's almost certainly what read as
"nothing's changed."

- **Hover is back, properly animated**: every metric tile and both
  donuts now lift slightly on hover and settle back on mouse-out — driven
  in JS (Web Animations API) rather than a CSS `:hover` transition,
  because this page's site-wide "no UI animations" override would
  otherwise flatten a CSS version to instant, same reasoning as the last
  two rounds' animation work.
- **Icons got a real visual upgrade**: each tile's icon now sits in a
  small tinted chip (colored background, not just a colored outline) —
  the same category colors already in use, just more visible. A concrete
  "still looks oldish" fix, not only an animation one.
- Nothing about the data, the layout from last round, or any tile/label
  was changed — this round is additive on top of it.

## Round 157 — Overview card: donuts and tiles now share a row
Follow-up polish after "good, now improve this more" on last round's
redesign. The donuts and the tile list were stacked one above the other
— correct, but at normal page widths the donuts' own row left a lot of
empty air to their right, with the tiles starting fresh on the next line
down instead of using it.

- The two donuts and the metric-tile list now sit side by side in one
  row, separated by a thin vertical rule — the tiles fill the rest of
  the card's width immediately next to the donuts instead of waiting
  for their own line. Still wraps to stacked on a narrow/mobile screen.
- The card is shorter top-to-bottom again as a result.
- Small polish: the Report status legend's counts ("3 complete") are now
  bolded, matching how every other number on this page is made to stand
  out from its label.
- Nothing about the data, the gauge, the donut's categories, or any
  tile was changed — layout and a small text-weight tweak only.

## Round 156 — Overview section redesigned: compact, no more oversized empty box
Direct response to the follow-up screenshot: last round's spacing fix
(flex-grow on the metric tiles) traded the dead-gap problem for a new
one — a lone trailing tile now stretched to the full row width, which
read as an even more obviously "broken" giant near-empty box, and the
separate full-width "Report status" card below it had nothing to
balance its own size against either. Both called out as "still looks so
bad and oldish" and asked to be made compact.

- **One compact card instead of three stacked blocks**: the average-
  score gauge, the Report status donut, and the metric tiles now live
  inside a single bordered card — the donut shrunk to match the gauge's
  own small size, sitting right beside it with a plain-text legend
  instead of Chart.js's own bulky built-in one (which is what forced
  the old version into a tall card of its own).
- **Actual fix for the spacing problem**: metric tiles dropped their
  individual borders/shadows/padding in favor of a plain, dense
  label+value list — a short trailing row now just ends, instead of
  either leaving a gap (the original complaint) or stretching one tile
  into an oversized box (last round's regression). No per-tile box left
  to look empty or overgrown either way.
- Net result is also visibly shorter top-to-bottom — the "make this
  compact" half of the request — since three separately-margined blocks
  are now one.
- Same data in every tile, the same gauge, the same donut's 3 categories
  — nothing removed, only how densely it's laid out changed.

## Round 155 — Overview section: added a graph, fixed the dead space, real animation
Direct response to the Reports page screenshot — the Overview section's
last row of metric tiles (whatever number happened to land there) sat
alone with a big stretch of empty space next to it, the section had no
chart at all (just the one score gauge and number tiles), and nothing
in it actually animated in.

- **Added a graph**: a "Report status" donut (Complete / Failed / In
  progress) next to the score gauge — answers a genuinely different
  question ("is the audit pipeline itself healthy") than the score
  tiles do, using counts already sitting in the same report list, no
  new data.
- **Fixed the extra spacing**: the tile row was CSS Grid with
  `auto-fit`, which leaves a short trailing row's tiles sitting in
  their own narrow column with real empty grid space stretching out
  next to them — exactly what the screenshot showed. Switched it to a
  flex row where each tile grows to fill the line it's actually on, so
  a short last row fills the width instead of leaving dead space.
- **Real animation this time**: the gauge, the new chart, and each
  metric tile now fade and rise in with a staggered entrance when the
  page loads. This plays despite the site-wide "no UI animations"
  setting from a few rounds back, on purpose — same approach as last
  round's confirm dialog (driven by the Web Animations API in JS,
  which that setting's CSS override can't reach), used here because it
  was explicitly asked for again, specifically for this section.
- Nothing already in the Overview section (any existing tile, the score
  gauge, or its numbers) was changed or removed.

## Round 154 — Replaced the browser's "callmaxicab.com.au says…" alert with a real, animated in-page dialog
Direct response to the screenshot: deleting a report popped up Chrome's
own native confirm box — unstyled, labeled with the domain, and
completely outside the app's own look. Every "delete this?" check in the
app used that same native dialog.

- Built a real in-page confirm dialog (a themed card over a dimmed
  backdrop) and replaced **every** `window.confirm()` call in the
  project with it — all 4 of them: the report list's row delete, its
  bulk "Delete selected", the "Needs attention" banner's delete button
  (added last round), and AI Chat's delete-chat button. Nothing was
  missed — that was the entire list of places the native dialog was
  used anywhere in the app.
- It animates in and out (a quick fade + rise), on purpose: this page's
  global "no UI animations" setting from a few rounds back would
  normally flatten a new element's entrance to instant, but this dialog
  deliberately plays its open/close using the same JS-level animation
  technique already used for the <details> expand/collapse elsewhere in
  the app — a specific, explicit exception for this one new component,
  not a reversal of the general animations-off setting.
- Supports Escape to cancel, Enter to confirm, clicking the dimmed
  backdrop to cancel, and keeps keyboard focus trapped inside it while
  open — none of which the native browser dialog could be styled or
  extended to do.
- Same confirm-then-delete behavior as before everywhere it was used —
  only how the question is asked changed, not what happens after you
  answer it.

## Round 153 — Checklist findings now show the exact affected pages
Direct response to "work more on the details reporting on each sections."
The main 7-category checklist (Technical Foundation / Content &
Performance / Authority & Visibility) has always shown one AI-written
sentence per finding plus a generic "how to fix" tip — the same wording
whether a problem hit 1 page or 40, with no way to see which pages
without leaving the checklist and hunting through "Site-wide page
checks" further down.

- For 10 checklist items where the crawl already computes real,
  page-level data — duplicate title tags, duplicate meta descriptions,
  missing/duplicate/multiple H1s, orphan pages, near-duplicate content
  pairs, meta-refresh redirects, placeholder/lorem-ipsum content,
  noindexed pages, images missing width/height, and broken
  links/pages — the checklist finding itself now expands to list the
  exact affected URLs, right where the finding already is. Click to
  expand, same as the existing "How to fix" tip.
- Zero new data or API calls: this only cross-references a finding's own
  text against crawl arrays that were already being computed for the
  "Site-wide page checks" and "Broken links" cards further down the
  page — it was just never connected back to the matching checklist
  item before.
- A finding with no matching crawl data (or an empty one) still shows
  exactly what it showed before — nothing here is invented, and no
  existing finding, note, or how-to-fix tip was changed or removed.

## Round 152 — Delete button on each "Needs attention" item
Direct response to the Reports page screenshot: the "Needs attention"
banner (failed reports, expiring domains/SSL) listed each item as a bare
link with no way to clear it from there — you'd have to scroll down to
the full report list, find the matching row, and delete it from its own
row button instead.

- Added a ✕ delete button at the end of every line in the "Needs
  attention" banner — click it, confirm, and that report is gone,
  without leaving the banner. Reuses the exact same `deleteReport()` call
  and confirm step the main list's own row-delete button already used,
  so nothing about what deletion does is new — just a second, faster
  place to reach it for the reports actually flagged as needing
  attention.
- Nothing already in the banner (the item text, the link to the full
  report, the domain/SSL/failed grouping) was touched.

## Round 151 — Fixed the blank "over time" charts; closed 12 more animation gaps
Direct response to a screenshot of the Backlinks & Search tab showing
"Clicks over time" and "Avg. position over time" with nothing drawn
underneath, right above two working charts ("Daily clicks", "Daily
sessions") that looked fine.

- **Diagnosed the blank charts**: they're real report-to-report trend
  lines (one point per past report run for this site), and the code was
  silently drawing nothing whenever fewer than 2 of this site's past
  reports had the needed metric (Search Console data, or backlink data)
  available — for example, if Search Console was only connected starting
  with the most recent report. That's a legitimate "not enough history
  yet" situation, not a bug in the data itself — so rather than fabricate
  a fake trend line (which this project has been careful not to do all
  along), these now show a plain, honest line explaining why: "Will chart
  once 2 reports with Search Console connected have run for this site."
  Same fix applied to the same blank-chart risk on the Backlinks tab's
  "Referring domains over time" chart, which had the identical issue.
- **Closed 12 more Chart.js animation gaps.** Round 150 fixed the 4
  shared chart functions in chart-helpers.js; report-render.js (the
  single-report page itself) turned out to have 12 more Chart.js calls
  with their own separate hardcoded animation durations that were never
  touched — the score-history chart, category-scores chart, backlinks bar
  chart, content-score distribution chart, and others. All 12 are now
  gated the same way the score gauge already was (Round 148).

## Round 150 — Closed a real animation gap; recolored the page-type pill (visual/behavioral, nothing removed)
- **Charts were still animating.** Round 148 turned off UI animations
  site-wide, but that fix was CSS-only (animation-duration/transition-
  duration overrides) — CSS has no reach into a `<canvas>`, so every
  chart on the site (bar charts, doughnut charts, gauges — Position
  Tracking, SEO Dashboard, Reports, Organic Rankings, Domain Overview,
  Keyword Gap, Backlink Gap, Traffic & Market, all of them) kept
  animating in regardless of that fix. Chart.js has its own animation
  system CSS can't touch; it's now set to 0 duration directly, the same
  one-constant change applied to all four shared chart functions instead
  of four separate hardcoded numbers.
- **The per-page type pill** (the small "Contact" / "Other page" / etc.
  tag next to each Content-tab page's score ring) was flat gray — the
  one element in that header row that didn't get the color treatment
  Round 149 gave the stat groups right below it. It now gets one of 10
  distinct colors by page type (Homepage, Blog/Article, Product, Contact,
  etc.), matching the same tinted-background style as the warn chips.
  Same text, same logic, just no longer the odd flat element out.

## Round 149 — Modernized the Content tab's stat chips (visual only, same data)
Direct follow-up to Round 148's grouping, after seeing it still looked
"old fashioned" — this is a restyle, not a re-layout; the four groups and
every chip inside them are unchanged.

- Each of the four groups (Content & copy / Links & URL / Technical &
  indexing / Media & structured data) is now its own soft card with a
  small color-coded accent dot next to its label — blue, teal, amber, and
  purple respectively (separate dark-mode shades too), so you can tell
  the sections apart at a glance instead of reading each uppercase label.
- The individual stat chips sit as a second, lighter tier inside each
  group card (two-tone nesting — the same "card inside a card" depth cue
  real dashboards use), left-aligned instead of centered, with a subtle
  shadow and slightly larger text.
- The outer per-page card got a bigger border radius and a default soft
  shadow (previously only appeared on hover) so the whole report reads
  as a stack of elevated cards instead of flat bordered boxes.
- Nothing about what data shows, which chips appear, or when something
  is flagged red (.is-warn) changed — only how it's drawn.

## Round 148 — Cleaned up the messy Content tab; turned UI animations off (additive/behavioral, nothing removed)
- **Per-page Content audit, decluttered.** Each crawled page's ~34 stat
  chips (Title, Meta description, Readability, Internal links, Structured
  data, etc.) were one undifferentiated wall of tiles — exactly the
  "messy" look flagged from a live screenshot. Every single chip is still
  there, same data, same wording — they're now grouped under four small
  headings (Content & copy / Links & URL / Technical & indexing / Media &
  structured data) so the eye has somewhere to land instead of scanning
  30+ tiles at once.
- **UI/visual animations turned off**, site-wide, by request: fade-ins,
  hover-lift transitions, the score-ring draw-in, chart entrance
  animations, and every count-up number now resolve instantly instead of
  animating. Done the same way the app already handled a visitor's
  "reduce motion" OS setting — just made unconditional instead of
  conditional. Nothing was deleted: every animation/transition rule and
  the original OS-preference checks are still in the code, commented
  where replaced, so this is a one-line flip back if animations are ever
  wanted again.

## Round 147 — Traffic & Market is a real page now, not a placeholder (additive only)
- **New page: `traffic-market.html`**, reachable from the nav rail's
  "Traffic & Market" icon on every page (previously a placeholder that
  explained the feature didn't exist yet — it now does). Shows, for any
  domain: estimated organic traffic/month, estimated paid traffic/month,
  ranked keyword count, and "Traffic Value" (what the organic traffic
  would cost to buy via PPC), plus a bar chart comparing organic vs. paid
  traffic.
- **No new API integration or cost** — this reuses the exact same
  `getDomainOverview` backend call Domain Overview already makes.
  DataForSEO was already returning a traffic-cost figure on every one of
  those calls; it just wasn't read before. One new field (`trafficCost`)
  added to the existing response, nothing removed or changed for Domain
  Overview or Compare Domains, which read the same function.
- The nav-rail link on all 25 other pages now points straight at
  `traffic-market.html` instead of the old placeholder. The placeholder
  page itself, and its explanation of why the feature didn't exist, are
  left in the code untouched — nothing was deleted, it's just no longer
  linked to from the nav.

## Round 146 — Backlinks widget gets a colored-bar chart (additive only)
- **SEO Dashboard's Backlinks widget**: a new "Backlink profile" bar
  chart next to the existing Referring Domains / Backlinks / Broken
  Backlinks / Domain Rank tiles — the "colored bars" treatment the
  reference screenshots showed for backlinks, which this widget never
  had (it was tiles-only, the one dashboard widget with no chart at all).
  Same real DataForSEO numbers as the tiles, just also drawn as bars.
- Uses the generic series-color palette rather than the Position
  Tracking tier colors (gold/pass/amber/gray), since these four bars are
  unrelated counts, not a good-to-bad ranking tier.

## Round 145 — AI Search widget gets a Citation Rate gauge (additive only)
- **SEO Dashboard's AI Search widget**: a "Citation Rate" gauge next to the
  existing Queries checked / Times cited / Citation rate tiles — the exact
  same percentage the tile already shows, now also drawn as a ring. The
  widget's existing "Citation rate" doughnut chart (in its own card to the
  right) is untouched — this is an addition next to it, not a replacement.
- When no AI citation checks have been run yet on a report, the gauge
  stays hidden (same as before: the no-data explainer text shows instead)
  rather than drawing a misleading 0%.

## Round 144 — Carried the gauge to Organic Rankings; skipped Domain Overview on purpose (additive only)
- **Organic Rankings**: a "Top 10 Visibility" gauge (what share of this
  domain's ranked keywords land in the top 10) sits beside the existing
  Ranked keywords / Top 3 / Top 10 tiles. The position-distribution chart,
  keyword filter, full results table, and related-tools links are all
  unchanged.
- **Domain Overview was deliberately left without a gauge this round.**
  Every other gauge so far is a real 0-100% share of something (visibility,
  site health, average score). Domain Overview's closest candidate —
  DataForSEO's backlink "rank" — isn't on a clean 0-100 scale, and turning
  it into a ring sized like a percentage would show a number that *looks*
  honest but isn't. Rather than fake one, nothing was added there; happy
  to add a plain (non-percentage) Domain Rank tile instead if that's useful.

## Round 143 — Carried the gauge treatment to Position Tracking and Reports (additive only)
Continuation of Round 142's direction, now applied to the other two pages
that show a single headline percentage: Position Tracking and the Site
Audit reports list.

- **Position Tracking**: a new "Top 10 Visibility" gauge (what share of
  all tracked keywords rank in the top 10) sits beside the existing Top 3/
  Top 10/Top 20/Beyond 20/Total tracked tiles. All 5 original tiles, the
  position-distribution chart, the striking-distance callout, and the
  full keyword leaderboard table are unchanged.
- **Reports page**: a new "Average score" gauge sits beside the existing
  Overview metrics row (Reports run, Average score, Median score, Latest
  score, and the rest) — same number the "Average score" metric card
  already shows, now also drawn as a ring. None of the existing metric
  cards were removed or reordered.
- Renamed the Round 142 CSS class `.site-audit-gauge-row` to the more
  general `.gauge-tiles-row` now that it's reused on three pages (SEO
  Dashboard, Position Tracking, Reports) — same layout, no visual change.
- Fixed a visibility-toggle issue caught before shipping: wrapping the
  Reports page's metrics row in a new gauge container moved the empty-
  state/loaded-state CSS class off the row itself, which would have left
  the whole Overview section permanently hidden. Added the matching
  show/hide calls on the new wrapper and a small CSS specificity fix so
  the gauge-and-tiles layout displays correctly once data loads.

## Round 142 — SEO Dashboard visual pass, matching the SEMrush-style reference screenshots (additive only)
Direct response to 15 reference screenshots of a SEMrush-style dashboard
and explicit instructions: match that level of visual polish, and do not
remove anything already on the reports — only add.

- **A real circular "Site Health" gauge** on the Dashboard's Site Audit
  widget — the same ring-with-a-number-in-the-middle chrome the single-
  report page's own score gauge already uses (colored green/amber/red by
  score, via a new shared `scoreColor()` helper), sitting next to the
  existing Errors/Warnings/Pages Crawled tiles. All four original stat
  tiles are untouched — the gauge is an addition, not a replacement, the
  same way the SEMrush reference shows a health ring alongside its own
  error/warning numbers rather than instead of them.
- **"View full report" turned into an actual button** on all three
  Dashboard widgets that link out (Position Tracking, Site Audit, Organic
  Rankings) — previously a bare text link with an arrow, now a bordered
  pill button with real visual weight, matching the reference screenshots'
  own "View full report" buttons. Same destinations, same links — only
  the chrome changed.
- New shared chart helper: `renderGaugeChart()` + `scoreColor()` in
  `chart-helpers.js`, so any other page can draw this same honest
  percentage ring consistently, and a new `.mini-gauge-wrap.is-large`
  CSS modifier (the existing 52px default gauge size used everywhere else
  — category mini-gauges, the GSC CTR ring — is completely untouched).

Verified: a 17-assertion test specifically checks that nothing was
removed (all 4 original stat tiles present, all 3 "View full report"
links still point to their original destinations) in addition to
confirming the new gauge wiring. `node --check` clean across every JS
file, CSS brace-balanced. Pure frontend — no backend changes, no deploy
needed.

This is a first, concrete pass on the biggest visual gap (the Dashboard's
headline Site Audit widget) — happy to carry the same gauge/button
treatment to other pages (Position Tracking, Reports) next if that's the
direction to keep going.

## Round 141 — BACKEND FIX (needs deploy): reports failing with "Property crawl contains an invalid nested entity"
Found while checking for more errors in the same family as Round 140, on
the SAME `callmaxicab.com.au` report after it was retried — the first bug
was fixed, but the retry hit a second, different pre-existing one, visible
live: `Analysis failed: 3 INVALID_ARGUMENT: Property crawl contains an
invalid nested entity.`

**Root cause**: schema.org allows a JSON-LD block's `"@type"` to be either
a single string OR an array of strings, for a multi-typed entity — e.g. a
taxi company very plausibly declaring `"@type": ["LocalBusiness",
"TaxiService"]`. The per-page structured-data scan in `fetchBasicSignals`
(used for every crawled page except the homepage) did `blocks.map((b) =>
b?.["@type"])` and kept whatever came back, string or array, unflattened.
For a multi-type block, that array survived as a nested array *element*
inside the already-an-array result the outer `.flatMap()` was building —
and Firestore flatly rejects an array that directly contains another
array, which is exactly what "invalid nested entity" means. Failed the
entire report over one page's structured data. The homepage's own,
separate implementation of this same check (`extractSignals`, a few
hundred lines away) already handled this correctly by flattening
multi-type arrays before adding them — the per-page version just never
got the same fix.

**Fix**: `fetchBasicSignals`'s `structuredDataTypes` builder now flattens
exactly the way the homepage version always has — `Array.isArray(type) ?
type : [type]` before merging, so a multi-type `@type` contributes its
individual type strings, never the array itself. Verified with an 8-
assertion test that reproduces the real `["LocalBusiness", "TaxiService"]`
shape, confirms the fixed output is always flat strings, and includes a
sanity check proving the *old* logic genuinely produces a nested array for
this exact input (so the test would have caught the real bug).

Also did a full audit for more of the Round 140 class of bug (`undefined`
written to Firestore) across every other `.set()`/`.update()` call in
`functions/index.js` — all of them were already safe (coerced with
`String()`/`Boolean()`/explicit `null` fallbacks, or literal values). No
other instance of that specific bug found.

`node --check` clean. **This round also touches `functions/index.js` — it
needs `firebase deploy --only functions`.** Combine with Round 140's
deploy if that hasn't gone out yet.

## Round 140 — BACKEND FIX (needs deploy): reports failing with "Cannot use undefined as a Firestore value"
Real bug from a live screenshot: `callmaxicab.com.au`'s report failed with
`Analysis failed: ... Cannot use "undefined" as a Firestore value (found in
field "discoverNewsGsc.discover.avgPosition")`.

**Root cause**: Google Discover traffic doesn't rank pages at a search
position the way regular web search does, so a Search Console row for a
"discover"-type query comes back with `clicks`/`impressions`/`ctr` but no
`position` field at all — `row.position` was `undefined`, and that
`undefined` was written straight into the field assembled for Firestore.
Firestore rejects `undefined` anywhere in a write (nested or not) and
throws, which failed the *entire* report, not just that one stat.

**Fix — the specific field, plus every other possible one in one pass**:
rather than patch just `discoverNewsGsc.discover.avgPosition` and leave the
same risk sitting in the dozens of other Search Console/Analytics/
PageSpeed/DataForSEO fields this report assembles (any of which could hit
the identical bug the next time an API omits a field), added a
`sanitizeForFirestore()` helper in `functions/index.js` that walks the
entire report object tree right before the write and converts any
`undefined` — at any depth, inside arrays or nested objects — into `null`,
Firestore's actual "no value." `FieldValue.serverTimestamp()` sentinels and
real `Date` instances are explicitly passed through untouched so this can't
corrupt the `completedAt` timestamp. The main `reportRef.update(...)` call
in `analyzeReportTask` now wraps its whole payload in this helper. A
failed report can be retried for free via the existing "Retry analysis"
button — retrying creates a fresh `queued` report that runs back through
this same, now-fixed, pipeline.

Verified: `node --check` on `functions/index.js`, plus an isolated 15-
assertion test reproducing the exact Discover-row shape that broke
production, confirming nested/array undefined values are caught, and
confirming the serverTimestamp sentinel survives unmodified.

**This round touches `functions/index.js` — it needs `firebase deploy
--only functions` to take effect.** Every other round in this project has
been frontend-only; this is the first backend change.

## Round 139 — real icon system + organized page zones on Reports (not another one-line fix)
Direct response to feedback that the Reports page looked "basic" and
"messed"/unorganized, and that five straight rounds of narrow bug fixes
weren't the actual ask. This round is one real visual/organizational pass
instead:
- **A tag-icon + color system**, reused everywhere on the page. Every one
  of the ~17 possible report-row tags (weakest category, domain/SSL expiry,
  broken backlinks, Web Vitals, PageSpeed gap, sitemap errors, top query,
  duplicate content, technical issues, trust signals, rich results,
  Discover clicks, top page, LCP trend, top backlink, top GA page) now
  carries a small inline icon — shape says what KIND of fact it is (a
  score, a deadline, a link, speed, a search stat, trust, something to
  fix), and a new category color tints the icon only (score/performance/
  trust/traffic/technical — new CSS variables, deliberately distinct from
  the existing pass/amber/fail status colors so this unrelated grouping
  never reuses a meaning those colors already carry). Urgent tags keep
  their existing red treatment untouched. The same icon set is reused on
  the metric tiles (16 account-wide numbers) and on the Score trend/
  Category performance/Score distribution/Needs-attention card headings,
  so the shape vocabulary is learned once and read everywhere rather than
  each section inventing its own look. Color choices run through the
  dataviz palette validator (all-pass in light mode; a documented judgment
  call in dark mode, since these are decorative icon tints always paired
  with full text, not primary chart-legend color).
- **Named page zones.** The Reports page used to be one long unlabeled
  stack. It now reads as four clearly labeled sections — Overview, Trends,
  Insights, All reports — each a small caps label with a top divider,
  rather than a wall of cards with nothing marking where one idea ends and
  the next begins.
- New CSS: `--tag-performance` / `--tag-trust` / `--tag-traffic` /
  `--tag-technical` (light + dark), `.report-row-tag-icon`,
  `.metric-card-icon`, `.page-section-label`.
- Pure frontend (`frontend/js/reports.js`, `frontend/css/styles.css`,
  `frontend/reports.html`). No backend changes. No deploy needed.


## Known items / roadmap (not yet built)
- **JavaScript rendering for the crawl** — the crawler reads raw HTML
  only; it doesn't execute JavaScript, so a page that renders its real
  content client-side (React/Vue/Angular etc.) gets flagged as
  "possibly thin/JS-rendered" rather than actually being read correctly.
  Fixing this properly needs a headless browser (Puppeteer/Playwright)
  or a third-party rendering API — both have a real, ongoing per-page
  cost (CPU/memory-heavy, seconds per page instead of milliseconds) and
  likely means moving that part of the pipeline off Cloud Functions
  onto Cloud Run. Deliberately kept out of the round-40 crawl-depth
  increase (100 pages) since that stayed free/near-free; this one isn't.

## Round 2 — cancellation, Local SEO honesty, a signup bug I introduced, and a UI pass

### Bug fix: signup was broken by my own previous fix
The first round's `firestore.rules` blocked clients from writing
`plan`/`reportsLimit`/`reportsUsed` — but first-time signup wrote exactly
those fields client-side to create the initial profile. That would have
silently broken every new signup.

Fixed by moving profile creation server-side: `exports.onUserCreate` (a
Firebase Auth trigger) now creates the default profile the instant someone
signs up, with Admin privileges. The client's `getOrCreateProfile` now only
*reads* — with a short retry (up to ~1s) for the brief race right after
signup where the client can load faster than the trigger finishes.
`firestore.rules` now sets `allow create: if false` on `users/{uid}` too —
the client has no legitimate reason to create that doc itself anymore.

### Stripe: cancel / reactivate subscription
`createCheckoutSession` and the webhook only ever moved a user *into* a
paid plan — nothing let them cancel. Added:
- `exports.cancelSubscription` — sets `cancel_at_period_end: true` on the
  Stripe subscription (they keep access through what they paid for) and
  records `subscriptionCancelAt` in Firestore.
- `exports.reactivateSubscription` — undoes that before the period ends.
- The webhook now also handles `customer.subscription.updated`, so this
  stays in sync even if changed directly in Stripe's billing portal.
- `subscription.html`/`subscription.js` — a "Cancel subscription" section
  that only shows for an actual paid subscriber, flips to "Keep my
  subscription" once a cancellation is scheduled, and shows the actual
  date access ends.

### Local SEO: "pending Google approval" is now a real, distinct state
Business Profile API access needs a one-time manual review from Google
(per the project overview) — until then, every call fails with a 403
regardless of the user's own account. Previously this looked identical to
"you haven't connected anything" or a generic error. Now:
- `getBusinessProfileData` detects this specific 403 pattern and returns
  `pendingApproval: true` instead of a raw error.
- `report-detail.js` shows a distinct neutral-gray "pending Google
  approval" badge (new `.status-pending` / `.status-score-*` styles) with
  an explanation that it's a one-time gate on Google's side, not something
  wrong with their connection — both on the Business Profile data card and
  on the Local SEO category card itself.

### UI pass
- **Score coloring** — every score (overall badge, per-category pills, the
  reports list) is now green/amber/red by value, instead of always the
  same green "complete" pill regardless of whether it's an 85 or a 35.
- **Visible loading state** — signing in used to fade from a blank page
  with no feedback; there's now a small spinner + "Loading your account…"
  while the profile loads.
- **Confirm before delete** — the reports list delete button now confirms
  before removing a report.
- **Accessibility** — the icon-only delete button now has a proper
  `aria-label` naming which report it deletes, not just a `title`.

## Round 1 (previous pass) — recap
SSRF protection on submitted URLs, atomic server-side plan-quota
enforcement via a `createReport` callable + locked-down `firestore.rules`,
and wiring the already-built Stripe checkout into `subscription.js`. See
git history / prior delivery for full detail — all of that is included in
this package too.

## Round 3 — payment integration paused, deploy config fix

### `firebase.json` was missing a `firestore` block
`firebase deploy --only firestore:rules` failed with *"No targets in
firebase.json match..."* because nothing in `firebase.json` told the CLI
what "firestore" refers to. Added:
```json
"firestore": { "rules": "firestore.rules" }
```

### Stripe billing paused (not deleted)
Per request, payment integration is on hold for now — this was adding
deploy friction (Firebase prompts for `STRIPE_SECRET_KEY`/
`STRIPE_WEBHOOK_SECRET` the moment any function references them) and
isn't needed yet.
- `functions/index.js` — the entire Stripe section (`createCheckoutSession`,
  `stripeWebhook`, `cancelSubscription`, `reactivateSubscription`, the
  `cors()` helper, the `Stripe` require) is commented out as one block,
  with a header explaining exactly how to re-enable it (uncomment, set the
  two secrets, add real Price IDs, restore the checkout call in
  `subscription.js`, redeploy). None of these functions deploy right now,
  so no Stripe secrets are needed at all.
- `subscription.js`/`subscription.html` — reverted to the original simple
  flow: every plan button (including paid ones) just records a
  `requestedPlan` on the profile so you can see demand and follow up
  manually. The "No payment gateway connected yet" note is back.

Nothing about quota enforcement, SSRF protection, or the Local SEO pending
state changed — those stay as built. `pricing-config.js` is untouched and
harmless to leave in place for whenever billing comes back.

## Round 4 — topic clusters / pillar pages / content gaps (Content Strategy)

Your original project overview flagged this explicitly: *"Content Strategy
topic-cluster / pillar-page detection — needs a separate build (cross-page
content similarity)."* Rather than standing up a separate embeddings/ML
pipeline, this widens the existing crawl and has Claude do the clustering
judgment itself — consistent with how every other category already works
here (real measured data + Claude scoring, not fabricated numbers).

### Wider, smarter crawl (`functions/index.js`)
- Previously crawled only up to 5 links found on the homepage itself. Now
  tries the site's own `sitemap.xml` first (handles both a plain `urlset`
  and a one-level-nested `sitemapindex`) — a far more representative
  sample of the site — and only falls back to homepage links if no usable
  sitemap is found. Capped at `MAX_CRAWL_PAGES = 19` (+ the homepage = 20
  total) to keep report latency/cost bounded.
- Each crawled page now captures `h1Text` and a short `contentSnippet`
  (first ~30 words) alongside the existing title/metaDescription/wordCount
  — enough signal for topic-cluster judgment without bloating the payload.
- `analyzeReport`'s timeout bumped to 180s (from the 60s default) and
  memory to 512MiB, since crawling ~20 pages is meaningfully more work
  than 5.

### Claude now does real cluster/pillar/gap analysis
The Content Strategy system-prompt section was rewritten to have Claude:
- Group crawled pages covering the same/related subtopic into named
  clusters, and for each cluster of 2+ pages, identify which page looks
  like the pillar (broadest title / highest word count) — citing actual
  page titles/URLs, not generic advice.
- Flag obvious content gaps (a subtopic implied by the crawl but with no
  dedicated page among those crawled).
- State plainly this is based on a *sample* of up to ~20 crawled pages,
  not the whole site — directional, not exhaustive.
- Only fall back to `needsMoreData` if just the homepage was crawled AND
  no Analytics connection exists either.

### UI: "Content inventory" card (`report-detail.js`)
A collapsed-by-default card listing every crawled page (title, word
count, URL) so anyone reading a cluster/pillar claim in the Content
Strategy category can immediately see which real pages it's talking
about. Shows whether the crawl came from `sitemap.xml` or the homepage-
links fallback.

Copy referencing "15-30 seconds" for report turnaround was bumped to
"30-60 seconds" in `dashboard.html`/`dashboard.js` to match the larger
crawl's realistic timing.

## Round 5 — missing composite index (Reports page)

Confirmed from your screenshots: signup and quota enforcement are both
working correctly (`0 of 3` → `1 of 3` after running a report, profile
created automatically, no errors on that path).

Separate issue: the Reports page failed with *"The query requires an
index"*. `reports.js`'s query — `where(ownerId == uid)` combined with
`orderBy(createdAt desc)` — combines an equality filter with an order-by
on a *different* field, which Firestore needs a composite index for; it
doesn't build one automatically. This was always going to surface the
first time that query actually ran with rules deployed; I should have
shipped the index definition alongside the query the first time around.

Added `firestore.indexes.json` (the `reports` collection: `ownerId`
ascending + `createdAt` descending) and referenced it in `firebase.json`.

## Deploy checklist (current)

```
firebase deploy --only firestore
firebase deploy --only functions
```

(`firestore` alone now deploys both rules and indexes together — you can
still target just one with `firestore:rules` or `firestore:indexes` if
you want.) Index builds usually take a minute or two; the Reports page
will keep failing until it finishes. If you want it live immediately
without waiting on a redeploy, the direct link Firebase printed in your
console error also creates the exact same index instantly.

No Stripe secrets needed for any of this to succeed right now.

## Round 6 — Claude's JSON response wasn't being unwrapped

Your `wataxiperth.com.au` test report actually made it all the way
through PageSpeed, backlinks, the crawl, and Claude — it just failed on
the last step: Claude wrapped its JSON answer in a ` ```json ... ``` `
markdown fence, and `runAnalysis` was calling `JSON.parse` on the raw
text directly. The system prompt already asks for plain JSON with no
fences, but that's not something to rely on alone — smaller/faster models
don't always follow formatting instructions literally, and this is easy
to just handle defensively.

Fixed: `runAnalysis` now strips a leading/trailing ` ```json ` or bare
` ``` ` wrapper before parsing, whether or not Claude adds one. Tested
against several realistic variations (with/without the `json` language
tag, trailing whitespace, no fence at all) before shipping.

Only `functions/index.js` changed — redeploy functions and re-run a
report on a URL that failed with this error to confirm.

## Round 7 — response truncated (max_tokens too low for the wider crawl)

`wataxiperth.com.au` failed again after the fence fix, this time with
*"Unterminated string in JSON at position 16048"* — Claude's response was
being cut off mid-sentence. Cause: `max_tokens: 4000` was set before the
crawl widened to ~20 pages; the topic-cluster/pillar-page/content-gap
analysis added to Content Strategy (round 4) means Claude now has
meaningfully more to write per report, and 4000 tokens wasn't enough
headroom for a content-heavy site.

Bumped to `max_tokens: 8192` — verified via Anthropic's docs that Claude
Haiku 4.5 supports up to 64,000 output tokens, so this isn't another guess
at a number, just comfortable headroom well inside the model's real
limit. Also added an explicit check: if `stop_reason === "max_tokens"`,
the report now fails with a clear "response was cut off" message instead
of a confusing raw JSON parse error, in case this ever happens again on
an unusually large site.

Redeploy functions and re-run `wataxiperth.com.au` (or any previously
truncated report) to confirm.

## Round 8 — real end-to-end success, plus a content-extraction bug

Your `wataxiperth.com.au` report completed fully this time — Round 6 and
7's fixes both held. The 20-page sitemap crawl, duplicate-content
detection, and the new topic-cluster/pillar-page/content-gap analysis all
worked as designed (the Content Strategy findings — 4 loose clusters, no
pillar-page structure, specific content gaps like "no Airport Transfers
page" — are genuinely useful, not generic advice).

Two things visible in the report aren't code bugs, just config to check
on your end:
- `PageSpeed API returned 403` — confirm the PageSpeed Insights API is
  enabled for your `PAGESPEED_API_KEY` in Google Cloud Console, and the
  key has no referrer/IP restriction blocking server-side calls.
- `DataForSEO returned 403` — check `DATAFORSEO_LOGIN`/`DATAFORSEO_PASSWORD`
  are correct, and that the DataForSEO account has an active
  plan/balance.

One thing that **is** a real bug, and Claude's own findings pointed
straight at it: several findings said things like *"content snippet is
CSS markup, not raw text"* — because `extractSignals`/`fetchBasicSignals`
were pulling body text with cheerio's `.text()`, which also pulls in the
contents of `<script>` and `<style>` tags. On a heavily-styled
Elementor/WordPress site, that meant `wordCount` and `contentSnippet`
were partly just raw CSS and tracking-script code, not what a visitor
actually reads — likely skewing every report's word counts, not just
this one.

Fixed: both functions now strip `<script>`, `<style>`, and `<noscript>`
before computing word count/content snippet. `hasStructuredData` (which
specifically needs to detect JSON-LD `<script>` tags) is captured
*before* the strip so it isn't affected. Verified against a test page
mixing CSS, a tracking script, and a JSON-LD block before shipping —
confirmed real content comes through clean and `hasStructuredData` still
detects correctly.

Redeploy functions and re-run a report on a CSS-heavy site to confirm the
content snippets now show real text instead of markup.

## Round 9 — Round 8's fix worked; found the next layer of the same bug

Your `wataxiperth.com.au` re-run confirmed Round 8's script/style strip
worked — word counts in the Content Inventory are now legitimate numbers
(2,000-3,100 words), not CSS-inflated. But several findings still said
things like *"content snippet is CSS-heavy"* — turned out to be a
related but distinct issue: `contentSnippet` took a blind first-30-words
slice of body text, and on a typical WordPress/Elementor page, the first
~30 words of body text are the nav menu and header buttons ("Home
Services Pricing Fleet Team Blog Book Now Call us now..."), not real
content. Claude was calling that "CSS" loosely, but the actual problem
was navigation chrome, not markup.

Fixed: both `extractSignals` and `fetchBasicSignals` now pull the snippet
from actual `<p>` tag text instead of a raw body-text slice, falling back
to body text only if the page has no `<p>` tags at all. Verified against
a simulated nav-heavy page before shipping — old approach returned
"HomeServicesPricing FleetTeamBlog Book NowCall us now Reliable Maxi
Taxi..."; new approach returns the actual opening sentence of real page
copy.

Redeploy functions and re-run a report — the On-Page/AI-ranking findings
that previously said "cannot assess, content is CSS markup" should now
have real substance instead of a data-gap caveat.

## Round 10 — Analytics connection status didn't refresh after saving

Confirmed working end-to-end this round: the Google OAuth `invalid_client`
error is fixed (new Client ID/Secret), Search Console and Business
Profile both connect successfully, and PageSpeed/DataForSEO 403s were
correctly diagnosed as config issues (Firebase's auto-created browser
key — referrer-restricted, wrong for server calls — was being used for
PageSpeed; DataForSEO's account/credentials needed re-verification
directly on their end) — not code bugs.

One real bug found along the way: after saving a GA4 Property ID on the
Profile page, "Analytics — not connected" kept showing even though the
save succeeded — because `profile.js` only rendered the connection list
once at page load, never after the save. Fixed by pulling that render
into a `renderConnectionList()` function, called again right after a
successful save (and after updating the local `profile.gaPropertyId` so
it reflects what was just saved, not stale data). No backend changes —
just re-upload `frontend/js/profile.js`.

## Round 11 — new "Live data" page (always-fresh Google data)

Previously, Search Console/Analytics/Business Profile data only existed
as a snapshot frozen inside whatever report happened to capture it — no
way to check current numbers without running a new full audit (which
costs plan quota). Added a dedicated page for this instead:

- New `exports.getLiveGoogleData` callable (`functions/index.js`) — takes
  a domain, fetches current GSC/GA/GBP data fresh on every call. Reuses
  the exact same `getGoogleData()` helper `analyzeReport` already uses,
  so behavior is identical between the two, just triggered on demand
  instead of once per report. Doesn't touch the reports collection or
  count against plan quota — it's a live read, not an audit.
- New `frontend/live-data.html` + `js/live-data.js` — a domain field
  (with quick-select chips pulled from domains you've already audited),
  a "Fetch live data" button, and a "Last refreshed: [time]" indicator so
  it's clear this is live, not cached. Auto-fetches once on page load if
  Google's already connected and a domain is known.
- Added a "Live data" link to the nav on all 6 pages.

This is a new page/feature, not a fix — nothing existing changed
behavior. Upload the new `live-data.html`/`js/live-data.js` alongside the
nav updates to the other 5 pages, and redeploy functions for the new
callable.

## Round 12 — dashboard-style metrics (data viz pass, part 1)

Reference: Semrush's dashboard — bold numbers with colored delta
indicators, trend charts, everything scannable at a glance. First slice
of that direction, applied where the data already exists:

- **Reports page** — a new metrics row (Reports run / Average score /
  Latest score, with a +/- delta vs the previous report) and a score
  trend line chart (Chart.js, via CDN) plotting your `overallScore`
  over time. Both only appear once there's enough data to be meaningful
  (the chart needs 2+ scored reports; a single point isn't a trend).
- **Report detail page** — the big score badge now shows a delta line
  underneath ("+7 vs your last check on this site") when you've audited
  the same URL before, styled the same green/red as everywhere else.
- New `.metric-card`/`.metrics-row` CSS classes for the bold-number-plus-
  delta pattern, reusable anywhere this comes up again.
- New `firestore.js` helper `getPreviousReport()` — finds the most
  recent earlier report for the same URL to compute that delta.
- **New composite index required**: `reports` (ownerId ASC, url ASC,
  createdAt DESC) — added to `firestore.indexes.json` up front this
  time, learning from the last index miss. Deploy with
  `firebase deploy --only firestore:indexes` (or `--only firestore` for
  both rules and indexes together) *before* relying on report-detail
  pages — otherwise the delta silently fails to load (caught, doesn't
  break the page, but won't show until the index exists).
- Generalized the `.is-empty-state`/`.is-visible` CSS toggle (was
  hard-scoped to `.placeholder-card` only) so the new metrics row and
  chart card can use the same show/hide pattern.

Next up per your priority order: visual redesign, then new advanced
features.

## Round 13 — score gauge (visual) + PDF export (advanced feature)

Completing both remaining items from your priority list in one pass.

### Visual: animated score gauge
Per the frontend-design discipline (spend the "boldness budget" on one
deliberate moment, not scattered hover effects everywhere), the flat
score badge on the report page is now a circular gauge: the ring fills
and the number counts up together over ~900ms when the report loads —
real information (score as a percentage fill), the one showcase motion
on this page. Colored by the same green/amber/red tiering used
everywhere else. Falls back to the plain number if Chart.js hasn't
loaded for any reason. Everything else on the existing pages was left
alone deliberately — the app already has a specific, coherent identity
(warm paper background, amber accent, Space Grotesk/Inter/JetBrains
Mono type system) rather than a generic template, and the brief was to
refine it, not replace it.

### Advanced feature: PDF export (Agency plan)
The Subscription page has advertised *"Unlimited reports, white-label
PDF export"* on the Agency plan since the very first version of this
project — this was never actually built. Added now:
- A "Download PDF report" button on the report page, gated to
  `profile.plan === "agency"` — Free/Pro users see a "PDF export
  (Agency plan)" button that links to Subscription instead.
- Generates the PDF client-side (`html2pdf.js`, via CDN — no new backend
  function, no server cost) from the report's own content, wrapped in a
  clean header (site URL + generation date) with **no SiteAudit
  branding** — that's what makes it "white-label": an agency can hand
  the PDF to their own client under their own name.
- The animated gauge canvas doesn't survive being cloned into an
  off-screen container for PDF rendering, so the export swaps it for a
  plain static score badge — the number's still there, just not
  animated (obviously, since a PDF can't animate).

Both `report-detail.html` and `js/report-detail.js` changed; no backend
or Firestore changes this round.

## Round 14 — Organic Rankings / Top Pages / detailed Backlinks (honest scope)

You asked for a lot of Semrush-style features in one go — Organic
Rankings, Backlink Audit, Position Tracking, Top Pages, Compare Domains,
Keyword Gap, AI Ranking. Splitting these by what's actually true right
now:

### Built this round (uses accounts you already have connected — no new signup)
- **Organic Rankings** — real Search Console query-level data (query,
  clicks, position), not just the aggregate totals. Same GSC connection,
  just dimensioned differently.
- **Top Pages** — real GA4 per-page sessions/engagement. Same GA4
  property already connected.
- **Backlinks** (detailed) — actual individual referring links (source
  URL, anchor text, dofollow/nofollow, domain rank), not just the
  summary count. Same DataForSEO account, a different endpoint
  (`backlinks/backlinks/live`) — verified the exact response field names
  against DataForSEO's own docs before writing this, rather than
  guessing at an external API contract I can't test locally.
- All three now show on the **Live Data page**, alongside the existing
  Search Console/Analytics/Business Profile sections. Backlinks work
  even without Google connected (it's a separate account); Organic
  Rankings/Top Pages still need Google connected, same as before.
- Backend: `functions/index.js` — extracted `getGoogleClientForUser()`
  so the new pulls reuse the same OAuth client `getGoogleData()` already
  builds, instead of re-deriving it. `getLiveGoogleData` now also takes
  the `DATAFORSEO_LOGIN`/`DATAFORSEO_PASSWORD` secrets.

### Needs a real conversation before building (new cost or architecture, not just a missing feature)
- **Position Tracking** — true day-over-day rank tracking against
  Google's actual SERPs (not Search-Console-reported) needs DataForSEO's
  separate SERP API (its own per-check cost) *plus* a scheduled Cloud
  Function and persistent storage to build history over time — this
  doesn't fit the current "on-demand snapshot" model at all.
- **Keyword Gap** (vs. a competitor) — needs DataForSEO's competitor
  keyword-research endpoints, a separately priced dataset, plus a
  two-domain comparison UI.
- **Compare Domains** — could reuse the backlink data above for two
  domains side-by-side (that part's real and free), but Search
  Console/Analytics can only ever show *your own* connected properties,
  never a competitor's — so a true side-by-side would be backlinks-only
  unless paired with Keyword Gap data.
- **AI Ranking / AI visibility** (mentions in ChatGPT/Gemini/AI
  Overview) — this is the "cited in live AI answers" feature flagged
  back when this project started as needing a separate integration.
  Requires actually querying multiple AI systems on a schedule and
  checking for brand mentions — real ongoing API cost and a monitoring
  architecture, not a quick add.

Redeploy functions; upload the updated `live-data.html`/`js/live-data.js`.
Tell me if any of the "needs a conversation" items are worth the added
cost/complexity and I'll scope the first one properly rather than
guessing at a shallow version.


## Round 15 — full UI/UX redesign (Semrush-style structure, own brand identity)

Reworked the visual system across every page. Per design discipline, this
adopts the *structural* pattern you pointed at — persistent left sidebar
with icons, white card-based layout, sentence-case labels, bold metrics
with colored deltas, tighter data density — rather than literally cloning
Semrush's own brand color/logo, which is their IP, not a generic UI
pattern.

### What changed
- **Persistent left sidebar** replaces the old top-nav — brand logo,
  then five nav items each with a small inline icon (new report, reports,
  live data, subscription, profile), active item highlighted with a
  tinted background. Achieved via a CSS grid fix (`display: contents` on
  the old wrapper div) rather than restructuring every page's HTML
  nesting — only the brand `<div>` itself needed to move from the header
  into the nav, done identically across all 6 pages via one script.
- **New color system** — cool light-gray background (`#F7F8FA`) and
  white cards instead of the warm paper background; a new indigo brand
  accent (`#4F46E5`) for links/focus/active-nav, replacing amber in that
  role. Amber is kept, but now *only* means "pending/in-progress" — its
  original semantic purpose — no longer doing double duty as the brand
  color.
- **One type family, not two** — dropped the Space Grotesk display font
  and JetBrains Mono label font in favor of Inter throughout, weight
  doing the differentiation. Done by repointing the `--font-display`/
  `--font-mono` CSS variable *values* to Inter rather than hunting down
  every place those variables are used across multiple JS files — same
  trick used for removing the all-caps/letterspaced label style (that
  was pure CSS `text-transform`, not literal capitalized text in the
  HTML, so labels like "Website URL" and "GA4 Property ID" already read
  correctly in sentence case with zero text edits).
- **Cards** — subtle shadow, hover state on report rows (border + shadow
  shift), consistent radius.
- Score/status semantic colors (green = good, amber = pending, red =
  bad) are **unchanged** — those carry real meaning independent of brand,
  so they were left alone throughout.
- Fixed one real inconsistency this surfaced: the Reports page trend
  chart's line color was still hardcoded to the old amber accent in
  `reports.js` — updated to the new indigo to match everywhere else.

### What to verify after uploading
Only `frontend/css/styles.css` and the six dashboard-page HTML files
changed structurally (plus the one-line chart color fix in
`reports.js`) — no backend or Firestore changes this round. Re-upload
all of `frontend/` to Hostinger and check the sidebar renders correctly
on both desktop and mobile widths (it collapses to a horizontal scrolling
bar under 800px, same responsive breakpoint as before).

## Round 16 — more circles, more graphs (not just the one hero gauge)

Fair callout — round 15 only added one gauge and one chart, then stopped.
Went back through and added real visual density everywhere a number was
sitting in plain text:

- **Every category score on the report page** is now its own small
  static ring (not animated — the big hero score already spent that
  "one moment" budget per design discipline), colored by the same
  green/amber/red tiering as everywhere else, replacing the flat
  "75/100" pill.
- **Report quota on the New Report page** — the "X of Y reports used"
  text now sits next to a small usage ring. Colors run the *opposite*
  direction from score gauges here on purpose: green means plenty of
  quota left, red means you're at the limit — higher usage is worse,
  not better, so the tiering had to be its own function, not reused
  from the score one.
- **Business Profile completeness** (Live Data page) — a new ring
  showing how many of the 5 tracked fields (name, address, phone,
  category, hours) are actually filled in, instead of just a "matched"
  pill with no sense of how complete the listing is.
- **Organic Rankings and Top Pages lists** (Live Data page) — each row
  now has a thin relative bar underneath it, sized against the highest
  value in that list, so you can see at a glance which query or page is
  actually pulling the most weight instead of just reading a column of
  numbers.

All of these reuse the same static-doughnut-ring pattern (unanimated,
Chart.js) or a plain CSS bar — no new libraries. `dashboard.html` and
`live-data.html` both needed the Chart.js `<script>` tag added since
they didn't have it before. Re-upload `frontend/` in full — CSS, both
those HTML files, and `js/report-detail.js`, `js/dashboard.js`,
`js/live-data.js` all changed.

## Round 17 — cache-busting fix (this is why the redesign wasn't showing)

Confirmed via direct URL check: the new CSS *was* actually live on the
server (found the new `#4F46E5` accent color right in the served file).
The problem was never the code — it's that some layer between the
server and the browser (browser cache, or a CDN/cache in front of
Hostinger) kept serving an old cached copy of `styles.css` specifically
when loaded via the page's `<link>` tag, even though a direct fetch of
the same URL got the current version.

Fixed with the standard, permanent solution: every page's stylesheet
reference is now `css/styles.css?v=17` instead of `css/styles.css`. A
URL with a query string nothing has ever seen before can't be served
from any existing cache, anywhere — this guarantees a fresh fetch
without needing anyone to manually clear a cache or use Incognito.

Deliberately **only** versioned the CSS link, not the JS `<script>`
tags or the `import` statements inside the JS files. Firebase's
`app`/`auth`/`db` objects are singletons shared via
`import ... from "./firebase.js"` across multiple files — if different
files ended up importing different query-string versions of that same
module, the browser could load it twice as two separate instances,
which risks breaking auth state. CSS has no such risk (re-applying a
stylesheet twice is always safe), so it was the correct and only place
to apply this fix. The HTML/JS structure was already confirmed fresh in
your screenshots (new icons, new nav markup all present) — it was
specifically the CSS that wasn't taking effect.

**Going forward:** bump the `?v=` number on the CSS link any time a
style-only update doesn't seem to show up after a normal upload — that
one-line change bypasses any caching layer immediately.

## Round 18 — visuals for every section, not just the score

Went through every card on the report page and added a real chart/bar
wherever there was underlying data to show:

- **Every scored category** now has a small pie chart (pass/warn/fail
  split of its findings) next to the findings list, plus a legend —
  in addition to the score ring already added in round 16.
- **Core Web Vitals** — LCP now has a bar showing where the actual
  value sits against Google's own published "good" threshold (2500ms),
  colored the same green/amber/red as everywhere else.
- **Search Console & Analytics** — a small ring showing actual CTR%,
  using the `ctr` field the backend was already returning but never
  displaying. Colored neutral (accent, not score-tiered) since a
  "good" CTR is often only 2-10% — scoring that against the same
  pass/mid/fail thresholds as a 0-100 score would paint every normal
  CTR red, which would be actively misleading.
- **Backlink profile** — three comparison bars (backlinks / referring
  domains / broken backlinks), each sized relative to the largest of
  the three.
- **Duplicate content** — a ratio bar showing what fraction of crawled
  pages have a flagged duplicate title/description.
- **Content inventory** — each page row now has a bar showing its word
  count relative to the longest page crawled (same pattern already used
  on the Live Data page's Top Pages/Queries lists).

All of these reuse the same two lightweight patterns already
established — a static Chart.js doughnut/pie, or a plain CSS bar — no
new libraries, no new page weight beyond what Chart.js already costs.

Only `report-detail.js` and `styles.css` changed. Bumped the CSS cache-
bust to `?v=18` (see Round 17) since this round changes styles too.

## Round 19 — the JS itself was still cached (not just CSS)

Your screenshot showed the CSS redesign finally rendering correctly
(sidebar, colors, fonts all right) — but "On-Page SEO" was still showing
the plain old `62/100` pill with no ring or pie chart, which meant
`report-detail.js` itself was still being served stale, separately from
the CSS.

Round 17 deliberately only versioned the CSS link, out of caution about
Firebase's shared singletons (`app`/`auth`/`db`) breaking if different
files imported different query-string versions of the same shared
module. That caution was real but too broad — it only actually applies
to modules imported *by multiple files* (`firebase.js`, `firestore.js`,
`dashboard-common.js`). Each page's own top-level entry script
(`report-detail.js`, `dashboard.js`, etc.) is loaded via its own
`<script src>` tag and isn't imported by anything else, so versioning
*that specific tag* carries none of that risk. Fixed: every page's own
entry-point script tag now also has `?v=18`, matching the CSS. The
shared modules underneath are still imported without any version query,
exactly as before, since that part was never the actual problem.

Re-upload all of `frontend/` — every HTML file changed (one line each).

## Round 20 — hero gauge fix, pending-category rings, spacing polish

Three fixes from your feedback (score ring looked wrong, layout felt
tight, and Off-Page/Local SEO had no visual at all):

1. **Hero score ring** — was hand-rolling its own animation loop
   (mutating chart data every frame via `requestAnimationFrame`), while
   every other gauge on the page (category rings, CTR, etc.) just
   creates the chart once with its final value and lets it render
   statically — and those were all confirmed working correctly in your
   screenshots. The hero gauge was the one outlier still using custom
   animation code, and the likely source of the mismatch you saw between
   the number and the ring's fill. Replaced it with Chart.js's own
   built-in animation (`animation: { duration: 900, easing:
   "easeOutCubic" }`) for the ring, and a separate, simpler text
   count-up for the number — decoupled from each other now, so neither
   can desync.
2. **"Needs more data" categories** (Off-Page SEO, Local SEO) now get a
   flat, single-color ring too — gray for "pending Google approval",
   amber for generic "needs more data" — instead of no circular
   indicator at all, so every category card looks visually consistent.
   Deliberately not a fake 0% or 100% fill (which would misread as
   "very bad" or "perfect") — just a flat, uncolored-arc circle standing
   in for "not scoreable yet."
3. **Spacing** — more breathing room above/below the hero gauge.

Bumped cache-bust to `?v=19` on both CSS and JS across all 7 pages.
Re-upload `frontend/` in full.

## Round 21 — closing the structural gap (breadcrumbs, avatar) without cloning a competitor's brand

One boundary to be upfront about: didn't literally clone Semrush's own
brand — their specific purple, their logo, their exact trade dress.
That's their visual identity, not a generic UI pattern, and a product
that visibly reads as "copied from a named competitor" is a real
liability for you, not just a style choice. What *did* get closed is the
structural/density gap — the actual dashboard feel — using SiteAudit's
own identity:

- **Breadcrumb** in the header of every page ("SiteAudit / Reports",
  "SiteAudit / Live data", etc.) — every page in the reference had this;
  ours didn't.
- **User avatar** — a circular initial badge (first letter of your name
  or email) next to your name in the header, replacing the plain text-
  only "Hi, [name]" — matches the avatar-in-top-right pattern from every
  dashboard screenshot you sent.
- Both added once in `dashboard-common.js` (avatar logic) and via a
  repeatable header pattern across all 6 dashboard pages, not
  hand-copied per page.

Cache-bust bumped to `?v=20`. Re-upload `frontend/` in full.

## Round 22 — modern charts, animated progress bars, Suggestions section, grouped dividers

Everything from your last message, one piece at a time:

- **Modern charts** — the score trend line now has a real canvas
  gradient fill (not a flat translucent color), thicker line, white-
  ringed points that grow on hover, and a styled dark tooltip instead of
  the default. The category findings pie charts are now doughnuts with
  spacing between segments, a hover tooltip naming each slice, and a
  short reveal animation — reads as noticeably more polished than the
  flat static pies from round 18.
- **Animated progress bars** — every comparison/ranking bar (Backlinks,
  Top Queries/Pages, Content Inventory word counts) now has a subtle
  indigo gradient fill and animates its width smoothly rather than
  snapping instantly. The *semantic* bars (LCP vs. threshold, duplicate-
  content ratio) keep their solid green/amber/red — a gradient there
  would blur what those colors are supposed to mean.
- **Suggestions section** — recommendations are no longer a plain bullet
  list. Each category's suggestions now sit in their own tinted box with
  a lightbulb header and numbered circular badges per item — visually
  distinct from the findings list above it, not just more bullets in the
  same style.
- **Divided sections** — the 7 categories on a report are now grouped
  under three labeled dividers (Technical Foundation / Authority &
  Visibility / Content & Performance) instead of running together as one
  long undifferentiated list. Grouping is done by keyword-matching each
  category's name, and since the checklist's own natural order already
  keeps each group's categories adjacent, this only detects when the
  group changes — no risk of silently reordering categories.
- **Card hover states** — category cards and metric cards now lift
  slightly (border + shadow) on hover, matching the interactivity level
  of the rest of the redesign.

Cache-bust bumped to `?v=21`. Only `report-detail.js`, `reports.js`, and
`styles.css` changed — re-upload those three (or the whole `frontend/`
folder, simplest).

## Round 23 — the real remaining caching gap (shared modules were never versioned)

Your screenshots proved a concrete bug: the avatar showed "–" (the static
HTML placeholder) instead of a letter, even though `dashboard-common.js`
sets that dynamically. That file was never actually re-fetched by any
browser that had it cached from before — because while every page's own
entry script got a `?v=` cache-bust starting round 19, the *shared*
files it and every other page import (`firebase.js`, `firestore.js`,
`dashboard-common.js`, `firebase-config.js`) were deliberately left
unversioned, out of caution about Firebase's `app`/`auth`/`db` objects
duplicating if different files loaded mismatched versions of the same
module.

That caution was correct but incomplete: the actual risk is only
*mismatched* version strings across files. If instead *every* file that
imports a given shared module uses the *identical* version string, they
all resolve to the exact same URL — so there's no duplication risk, and
the shared file still gets cache-busted like everything else. Fixed:
every internal import of those four shared files, across all 10 JS
files, now carries the same `?v=22` — verified by grepping every import
line to confirm there isn't a single mismatch.

This was very likely the actual root cause behind other stubborn-looking
issues too (like the score gauge still looking off after round 20's fix,
despite that fix being in the right file) — if the browser was holding
onto an old `dashboard-common.js` from before several rounds of changes,
it's plausible other shared-file staleness was masking otherwise-correct
fixes. Worth specifically re-checking the score gauge after this upload,
now that every file — shared or not — is guaranteed fresh.

Also worth saying plainly: your own screenshots already show real,
correctly-working results from earlier rounds — the Suggestions boxes
(lightbulb header, numbered badges), the category pie/ring combo, the
Organic Rankings and Top Pages relative bars on Live Data, the
breadcrumb and section grouping. That's not "everything is still
broken" — most of it is confirmed working; this round closes out what
looks like the last systemic caching gap.

Re-upload `frontend/` in full — every JS file changed (import lines),
plus all 7 HTML files (version bump).

## Round 24 — animation & interactivity pass (visuals only, no report changes)

Exactly what was asked: nothing about the report's data, scoring, or
error messages changed — this is purely the visual/animation layer.

- **Every chart on the page now animates in**, not just the hero score
  gauge. Category score rings, the pass/warn/fail breakdown donuts, the
  CTR ring, the pending-category rings, and the Business Profile
  completeness ring on Live Data all now use Chart.js's own animation
  engine (same safe approach as the hero gauge fix in round 20) instead
  of appearing instantly.
- **Every chart now has an interactive hover tooltip** — hovering any
  ring or donut shows the exact number/label, styled consistently (dark
  background, rounded corners) across the whole app. Previously most of
  these had tooltips explicitly disabled.
- **Progress bars now grow in** rather than snapping straight to their
  final width — rendered at 0% first, then animated to their real value
  one frame later so the existing CSS transition actually gets a chance
  to play. Applies to every bar: Backlinks comparison, LCP threshold,
  duplicate-content ratio, Content Inventory word counts, and both
  Live Data lists (Organic Rankings, Top Pages).
- **Beginner-friendly hints** — LCP, CLS, INP, "Avg. position", and
  "Engagement rate" now show a plain-English explanation on hover (native
  browser tooltip, dotted underline) instead of requiring the reader to
  already know what the acronym means. Doesn't change any label text or
  values, just adds an optional hover explanation.

Only `report-detail.js` and `live-data.js` changed this round — no CSS,
no backend, no report content or scoring logic touched. Cache-bust
bumped to `?v=23` across all files (verified every shared-module import
still matches exactly, no mismatches).

## Round 25 — more real data (zero new signups), plus findings-list presentation upgrade

### New data — both from accounts already connected, no new API keys needed
- **PageSpeed "Biggest speed wins"** (report page, Core Web Vitals card)
  — Lighthouse's own `opportunities` data (concrete fixes with actual
  estimated time savings, e.g. "Eliminate render-blocking resources —
  could save ~1.2s") was already being returned by the PageSpeed API on
  every call, just never surfaced. Verified the exact response
  structure (`audits[x].details.type === "opportunity"`,
  `overallSavingsMs`) against multiple independent sources before
  writing this, since guessing wrong on an external API contract I
  can't test locally isn't worth the risk. Top 5 shown, sorted by
  impact.
- **Traffic by Channel** (Live Data page) — a new GA4 pull
  (`sessionDefaultChannelGroup`) showing whether sessions come from
  Organic Search, Direct, Referral, Paid, Social, etc. Same GA4
  property already connected for the other Analytics numbers.

### Presentation — findings list
Every finding row (the ✓/!/✕ list inside each category) now gets its
own padded, rounded hover-highlight row instead of being a plain bullet
in a dense list — makes a long findings list meaningfully easier to
scan without changing a word of the actual text Claude generates.

Backend: `functions/index.js` (two new pulls, both additive — nothing
existing removed or changed). Frontend: `report-detail.js`,
`live-data.js`, `styles.css`. Cache-bust `?v=24`, verified zero
shared-import version mismatches before shipping.

Redeploy functions, then upload `frontend/` in full.

## Round 26 — the 5 free wins (scheduled audits, alerts, sharing, history, multi-site)

All five, backend verified against real API docs where it mattered, not
guessed.

1. **Historical LCP trend** — the CrUX History API (Chrome's real-user
   data, not a lab snapshot), showing the last 12 weeks on the report
   page. Verified the exact response shape (`percentilesTimeseries.p75s`,
   `collectionPeriods`, and that CLS values come back as strings not
   numbers) against multiple independent sources before writing this.
   Needs the "Chrome UX Report API" enabled on the same GCP project as
   PageSpeed (one-time step, same API key). Small sites without enough
   real-user traffic won't have this data — handled as an expected
   "unavailable" case, not an error.
2. **Scheduled weekly audits** — a "Track this site weekly" button on
   every report. Tracked sites get an automatic new report every Monday
   via a Cloud Scheduler function, using the *exact* same quota-checked
   path a manual click uses (refactored into a shared
   `createReportForUser` helper) — so a scheduled run costs the same
   quota as a manual one and simply skips a site if its owner is already
   out of reports for the cycle, without breaking the rest of the batch.
3. **Score-drop email alerts** — after any report completes, it's
   compared against the previous report for that exact URL; a drop of
   10+ points writes a doc to Firestore's `mail` collection in the exact
   format Firebase's official "Trigger Email" extension expects.
   **Requires a one-time setup step**: install the "Trigger Email"
   extension from the Firebase Extensions marketplace and configure it
   with an SMTP provider (same category of setup as the Google OAuth
   step earlier in this project) — without that extension installed,
   these docs just sit in Firestore unused, harmlessly.
4. **Shareable public report links** — a "Share report" button that
   flips a report's `isPublic` flag (via a new `setReportPublic`
   callable — reports still can't be written to directly) and copies a
   link to `shared-report.html`, a new page with no login requirement at
   all. `firestore.rules` now allows public read of a report ONLY when
   `isPublic == true`.
5. **Multi-site overview** — a new "Sites overview" section on the
   Reports page, grouping your existing reports by domain and showing
   each site's latest score + trend side by side. Only appears once
   you're tracking 2+ distinct domains — with just one site it would
   duplicate the metrics row already above it.

### A real refactor along the way
`report-detail.js` had grown to ~800 lines of tangled auth-gated and pure
rendering logic. Splitting shared report #4 required reusing the
rendering logic on a public, unauthenticated page — so it's now split
into `report-render.js` (pure rendering: `render()` and its 15 helper
functions, zero auth dependencies, safe to import from anywhere) and a
much smaller `report-detail.js` (auth, the Track/Share/PDF buttons).
Did this extraction programmatically (brace-matching over the original
file) rather than retyping ~500 lines by hand, specifically to avoid
introducing a transcription bug in code this size — then fixed the two
real seams by hand: `render()` no longer hard-calls the PDF button setup
(that only exists for the authenticated page) and instead takes it as
an optional `onReady` callback, and `escapeHtml`/`scoreClass` are now
exported since `downloadPdf` (which stays in report-detail.js) needs
them too.

### Deploy steps for this round
```
firebase deploy --only firestore
firebase deploy --only functions
```
Then, **one-time manual steps** (not code — these are Google/Firebase
Console actions):
- Enable "Chrome UX Report API" in Google Cloud Console for the same
  project as PageSpeed Insights (for the LCP history trend).
- Install the "Trigger Email" Firebase Extension and configure SMTP (for
  score-drop alerts to actually send).

Then upload `frontend/` in full — two new files (`shared-report.html`,
`js/shared-report.js`, `js/report-render.js`), all others changed.
Cache-bust `?v=25` everywhere, verified zero shared-import mismatches.

## Round 27 — fixed a real bug from your screenshot, plus motion polish

Your screenshot showed a genuine layout bug: "/100" was overlapping and
getting clipped by the ring itself instead of sitting cleanly next to
"48". Root cause: `align-items: baseline` on a 140px-tall flex container
holding a 40px number and a 13px label — baseline alignment produces a
huge gap between very different font sizes in a tall container. Fixed
by centering them as a row instead, which is what this actually needed.

Motion/smoothness pass on top of that fix:
- Category cards, metric cards, and placeholder cards now fade + rise in
  gently (0.35s) instead of snapping into view.
- Buttons (submit, logout-style, nav links, report rows) all get a
  proper press/hover feel now — scale-down on click, a slight lift and
  shadow on hover — instead of just a flat color change.
- A brief page-level fade-in on load, and smooth scrolling for any
  in-page anchor links.

Only `styles.css` changed this round — no JS, no backend, no report
content. Cache-bust `?v=26`, verified zero shared-import mismatches.

## Round 28 — every finding is now clickable, showing "how to fix" and "where"

From your screenshot of the Duplicate Content section — applied
app-wide, not just there.

Every finding that has something real to add now expands on click into:
- **Where** — for duplicate title/description specifically, the exact
  list of affected page URLs, cross-referenced from the crawl data
  already in the report (`crawl.pages[].title` /
  `.metaDescription`) — not guessed, actually matched.
- **How to fix** — a concrete, specific tip matched to that finding
  (title tags, alt text, H1s, internal linking, GBP fields, conversion
  tracking, ~28 patterns covering the checklist items most commonly
  flagged across all 7 categories).

A finding with neither of those (most "pass" findings, or anything not
matched by the fix-tip list) stays a plain line — adding a click
affordance that reveals nothing on open would be worse than not having
one. Applies to the main category findings, the Duplicate Content
section, and the Business Profile checklist.

Visual: click target is the whole row, a chevron rotates open, and the
expanded content fades in rather than snapping.

Changed: `report-render.js` (logic — new `expandableFinding()` and
`HOW_TO_FIX` helpers, reused everywhere) and `styles.css` (the
expand/collapse look). No backend changes, no report data changes.
Cache-bust `?v=27`, verified zero shared-import mismatches.

## Round 29 — same expandable pattern on the Live Data page

Found real duplication while doing this: `live-data.js` had its own
separate, hand-copied version of the Business Profile findings — never
touched by round 28's changes since it wasn't the same code, just
similar-looking. Fixed properly instead of copy-pasting the fix a
second time: exported `expandableFinding` (and `findFixTip`) from
`report-render.js` and had `live-data.js` import and reuse them, so
there's one source of truth for this pattern now, not two.

- **Business Profile checklist** (Live Data) — same expand-for-fix-tip
  behavior as the report page's version.
- **Backlinks list** (Live Data) — nofollow links now expand to explain
  what "nofollow" actually means and why it still has some value, since
  that's the one thing in that list someone might not already know.
  Dofollow links need no explanation, so they stay plain rows — same
  "don't add a click that reveals nothing" rule as before.

Organic Rankings, Top Pages, and Traffic by Channel stay as plain
ranked lists — they're already showing the specific query/page/channel
directly, and don't have a natural "how to fix" (there's no universal
fix for "this keyword ranks position 40", it depends entirely on
competition), so forcing them into this pattern would be a click that
opens to a generic non-answer.

Changed: `report-render.js` (2 new exports, no logic changes) and
`live-data.js`. Cache-bust `?v=28`, verified zero shared-import
mismatches.

## Round 30 — a real bug fix, plus two zero-cost additions

### Fixed: duplicate-content "affected pages" was silently broken since round 28
While looking for more zero-cost value to add, found that
`crawl.duplicateTitles`/`duplicateDescriptions` actually come back from
the backend as `{ text, urls }` objects — not plain strings like round
28's frontend code assumed. That mismatch meant the "Found on N pages"
list was always empty (comparing a string to an object never matches),
and the display text risked showing "[object Object]" in edge cases.
Fixed by using the backend's own `d.text`/`d.urls` directly — which
also simplified the code, since the backend had already done the exact
URL-matching work the frontend was redundantly (and incorrectly)
trying to redo itself.

### New: Technical Signals card (zero new cost — same crawl, not shown before)
HTTPS, structured data (schema.org), Open Graph tags, robots.txt,
sitemap, canonical tag, viewport tag, and HTML lang attribute were
*already* being fetched on every report's homepage crawl — just never
surfaced as their own explicit checklist, only folded invisibly into
Claude's prose elsewhere. Now shown as its own card with the same
click-to-expand fix tips as everything else.

### New: free print-to-PDF for every plan, not just Agency
A `@media print` stylesheet (hides nav/sidebar/buttons, keeps cards
readable) so anyone can hit Cmd/Ctrl+P for a clean printed or
print-to-PDF copy — the Agency plan's `html2pdf` export is still the
more polished, single-click option, but this needed zero new
dependencies and works on the free plan today. Collapsed findings
correctly force open right before printing (and restore after) since
`<details>` visibility isn't reliably controllable through CSS alone
across browsers — handled in JS instead.

Changed: `report-render.js`, `styles.css`. No backend changes, no new
API calls. Cache-bust `?v=29`, verified zero shared-import mismatches.

## Round 31 — broken links, mixed content, copy-summary (all zero new cost)

- **Broken links card** — every crawled page's HTTP status was already
  being captured (needed just to know the page loaded at all), never
  actually checked for problems. Genuinely zero new cost: no extra
  requests, just looking at `crawl.pages[].status` for anything 400+ or
  a fetch error, and listing exactly which URLs.
- **Mixed content detection** — added to the homepage crawl (cheap: just
  scanning tags already in the HTML being parsed) — flags any HTTP
  resource (image, script, stylesheet, iframe) loaded on an HTTPS page,
  with the exact list. Folded into the Technical Signals card from
  round 30, which now shows 9 checks instead of 8.
- **Copy summary button** — a plain-text version of the report (score +
  every warn/fail finding, deliberately excluding what already passed)
  copied to clipboard, for pasting into an email or Slack message
  without the recipient needing an account.

Backend: `functions/index.js` (mixed-content scan, additive only).
Frontend: `report-render.js`, `report-detail.js`, `report-detail.html`.
Cache-bust `?v=30`, verified zero shared-import mismatches.

Redeploy functions, then upload `frontend/` in full.

## Round 32 — fixed the empty-title display bug, added 6 advanced checks

### Fixed: "Duplicate title: """
Your screenshot showed empty-string titles being flagged as duplicates
but displayed as literal empty quotes — confusing, looked broken. That
group of pages genuinely has no title tag at all (not a display bug in
the data itself), so it now shows "Missing title tag on multiple pages"
as its own distinct **fail**-severity finding (worse than a shared
title) instead of a blank warn. Same fix applied to meta descriptions.

### New: 6 advanced technical checks (Technical Signals card, now 15/15)
All read directly from the HTTP response already being fetched for
every report — zero additional network requests, zero new cost:
- **Favicon** — via the already-parsed HTML, no extra request
- **Character encoding declared** (`<meta charset>`)
- **Response compression** (gzip/brotli via the `Content-Encoding`
  header)
- **HSTS header** (Strict-Transport-Security)
- **X-Content-Type-Options header**
- **X-Frame-Options / clickjacking protection**

These are the kind of checks most basic SEO tools skip entirely since
they're about server configuration rather than page content — genuinely
more advanced than what was there before.

Backend: `functions/index.js` (all read from data already in-flight,
no new fetches). Frontend: `report-render.js`. Cache-bust `?v=31`,
verified zero shared-import mismatches.

Redeploy functions, then upload `frontend/` in full.

## Round 33 — live-updating reports, "what changed", and score sparklines

Took the time to do this properly rather than in small pieces.

### Report page now updates itself live — no more manual refreshing
Previously, submitting a new report left you on the form with a "check
back later" message, and the report page itself only fetched data once
— if you opened it while still "queued," it just sat there showing
static text until you manually reloaded. Rebuilt this as a live
Firestore listener (`onSnapshot` instead of a one-time `getDoc`):
submitting now takes you straight to the report page, which shows a
proper animated skeleton (shimmer effect, not a spinner or plain text)
and **automatically swaps in the real results the moment analysis
finishes** — nothing to refresh, nothing to check back on. The listener
unsubscribes itself once the report reaches a final state, so it's not
left running forever.

### New: "What changed since your last check"
The single most useful thing a *repeat* audit can tell you that a
one-off report can't. Every finding in the new report is compared
against the same finding (matched by category + item name) in the
previous report for that URL: anything that went from pass to
warn/fail is listed as a new issue (with the same expandable how-to-fix
tips as everywhere else); anything that went the other way is listed as
resolved. Shows a clean "nothing changed" message when that's true,
rather than an empty gap. Sits right at the top, under the score gauge
— the first thing you'd want to know on a repeat check.

### New: score history sparklines on the Sites Overview cards
A small inline trend line per site (real score history, last 10
reports) — colored green/red by whether the visible trend is net up or
down. Built as plain inline SVG rather than another Chart.js canvas,
since it's simple enough not to need it and avoids canvas-per-card
wiring for a dynamically generated list.

### Smaller polish
Status notifications (link copied, tracking started, etc.) now slide in
rather than appearing instantly, and auto-dismiss after 5 seconds —
errors stay put until the next action, since those need to actually be
read.

Changed: `report-render.js`, `report-detail.js`, `dashboard.js`,
`reports.js`, `styles.css`. No backend changes this round. Cache-bust
`?v=32`, verified zero shared-import mismatches.

## Round 34 — all seven free items in one pass

### 1. Redirect/canonicalization check
New Technical Signals check: does the non-canonical www/non-www form of
the domain actually redirect to the canonical one, rather than both
being separately reachable? One extra cheap request per report (no
paid API) to the alternate form; treated as a pass if that form is
simply unreachable (DNS not configured for it) rather than penalizing
a site that only ever intended to use one form.

### 2. Search/filter + sort on the Reports list
A live filter-as-you-type search box (by URL) and a sort dropdown
(newest/oldest/highest/lowest score) — both purely client-side against
the already-loaded list, no re-fetch per keystroke.

### 3. Weekly digest email
A new scheduled function, one hour after the existing weekly tracked-
site audits run, emailing each user a one-message summary of every
site they track (score + link), using the same `mail`-collection
pattern as the score-drop alerts — same Trigger Email extension,
no new setup needed if that's already installed.

### 4. Dark mode
A full second color palette under `data-theme="dark"`, a toggle button
in the header of every dashboard page, and a tiny synchronous inline
script in every page's `<head>` that applies a saved preference before
CSS even paints — avoids the common "flash of light theme" glitch a
JS-only toggle would otherwise have.

### 5. Export report as JSON
An "Export JSON" button on the report page — downloads the complete
raw report object, not just what's displayed, for anyone who wants to
pull this into their own tooling.

### 6. Bulk delete on the Reports list
A "Select" mode with checkboxes, "select all" (respects the current
search filter), and "delete selected" — for cleaning up old reports in
one action instead of one at a time.

### 7. Custom 404 page
An on-brand `404.html` plus an `.htaccess` `ErrorDocument 404` rule to
actually wire it up on Hostinger's Apache-based hosting.

Changed: `functions/index.js` (redirect check + weekly digest, both
additive), `report-render.js`, `report-detail.js`, `report-detail.html`,
`reports.js`, `reports.html`, `dashboard.js`, `dashboard-common.js`, all
8 HTML files (inline theme script), 6 dashboard HTML files (toggle
button), `styles.css`, plus two new files (`404.html`, `.htaccess`).
Cache-bust `?v=33`, verified zero shared-import mismatches.

Redeploy functions, then upload `frontend/` in full — including the two
new files and the `.htaccess` (make sure your FTP/file manager shows
hidden dotfiles, or it may get skipped silently).

## Round 35 — two reporting-specific features

### Compare any two reports side-by-side
Previously the only comparison was automatic and consecutive — this
report vs. the one right before it. Now, from the Reports list's
"Select" mode, pick exactly two reports and hit "Compare these 2" to
see them side by side (score, date, direct links) plus a full findings
diff — reusing the same `renderWhatChanged` logic already built for the
automatic week-to-week comparison, just applied to whichever two
reports you actually pick. Always orders them chronologically
regardless of click order, so "new since" / "resolved since" reads
correctly either way. Warns (but doesn't block) if the two reports are
for different URLs, since the score comparison still works even though
the findings won't line up meaningfully.

### Private notes on reports
A small textarea on each report — for your own context ("client fixed
this 3/15", "ignoring, intentional") — saved via a new `setReportNote`
callable (reports still can't be written to directly by clients, same
as everything else). Deliberately lives only in `report-detail.js`'s
own markup, not in the shared `report-render.js` module used by the
public share page — so a note can never accidentally leak onto a link
you've shared with someone else.

Backend: `functions/index.js` (`setReportNote`, additive). Frontend:
new `compare.html`/`js/compare.js`, plus `report-render.js` (exported
`renderWhatChanged`), `report-detail.js`, `report-detail.html`,
`reports.js`, `reports.html`, `firestore.js`. Cache-bust `?v=34`,
verified zero shared-import mismatches.

Redeploy functions, then upload `frontend/` in full (including the new
`compare.html` and `js/compare.js`).

## Round 36 — four real accuracy/depth improvements

Focused specifically on making the audit itself more correct and more
complete, not just adding more surface area.

### 1. Noindex detection — the single most important check added yet
`metaRobots` was already being captured but never actually checked for
the word "noindex" — meaning a page accidentally hidden from Google
entirely (a very common leftover from a staging environment) would
have gone completely undetected. Now checked across BOTH surfaces a
site could set it on — the meta tag AND the X-Robots-Tag HTTP header,
since many frameworks set it server-side instead — and flagged as a
**fail**, not just a warn, since this is categorically more severe than
everything else on that checklist.

### 2. Desktop PageSpeed alongside mobile
Previously mobile-only. Mobile stays the primary scored metric (Google's
indexing and ranking are mobile-first), but desktop now shows as
supplementary context, with a callout if the two differ by 15+ points —
worth knowing if, say, mobile is fine but desktop has a problem most
visitors would never hit.

### 3. Honest disclosure for JavaScript-rendered pages
The crawler only ever reads the initial HTML response — it can't
execute JavaScript. A React/Vue/Angular-built site can render nearly
all its real content client-side, which would previously show up as
misleadingly thin/broken content findings with no explanation. Now, if
a page's raw HTML has very little text alongside signs of a JS-app root
element, a clear banner explains this upfront — an honest caveat
instead of a confident wrong number.

### 4. Fixed a real precision bug in the duplicate-content ratio
The "X of Y pages" figure was counting duplicate *groups*, not actual
affected *pages* — a page appearing in both a duplicate-title group and
a duplicate-description group would get double-counted, inflating the
number. Now correctly counts the union of distinct affected URLs.

Backend: `functions/index.js` (noindex + desktop PageSpeed + SPA
disclosure — all additive, one extra PageSpeed call per report but
still zero monetary cost). Frontend: `report-render.js`. Cache-bust
`?v=35`, verified zero shared-import mismatches.

Redeploy functions, then upload `frontend/` in full.

## Round 37 — two more checks in the same class as the noindex fix

Same category as round 36's biggest fix: things that can silently make
a site invisible to Google, plus one real CLS-cause most tools miss.

### robots.txt content — not just reachability
`robotsTxtReachable` only ever checked that the file loads, never what
it says. A robots.txt with a bare "Disallow: /" under a wildcard
user-agent (an extremely common leftover from staging) blocks every
search engine from crawling anything on the site — and would have
shown as a pass. Now parsed properly and flagged as a **fail**, same
severity class as the noindex check.

### Images without explicit dimensions
A genuinely common, checkable cause of poor CLS that doesn't need
running Lighthouse to catch: an `<img>` with no width/height (or CSS
aspect-ratio) forces the browser to reflow the page as each image
loads. Counted directly from the already-parsed homepage HTML.

Deliberately did NOT add a redundant title/meta-description length
check to Technical Signals — the On-Page SEO category already covers
that with exact character counts in its own findings, and a second,
separately-thresholded check risks two slightly different opinions on
the same fact.

Backend: `functions/index.js` (both additive, zero new cost — robots.txt
content is read from a request already being made). Frontend:
`report-render.js`. Cache-bust `?v=36`, verified zero shared-import
mismatches.

Redeploy functions, then upload `frontend/` in full.

## Round 38 — the noindex/thin-content/image-dimension checks now cover every crawled page, not just the homepage

Exactly what was proposed: extended `fetchBasicSignals` (the function
that already fetches every crawled sub-page) to also capture the same
three checks that were previously homepage-only — a noindex tag, thin/
possibly-JS-rendered content, and images without explicit dimensions.
Zero new network requests: these pages were already being fetched for
title/word-count/etc.; this just reads a bit more from the same
response.

Fixed a real shape inconsistency while doing this: the homepage's own
entry in `crawl.pages` is built by hand from `extractSignals`'s
output rather than going through `fetchBasicSignals` (to avoid
fetching the same page twice) — it was missing these three fields
entirely, which would have made the homepage silently invisible to the
new site-wide aggregation despite being the one page most likely to
matter. Fixed to pull all three from the same signals it already has.

New card: **"Site-wide page checks"**, listing exactly which pages
(not just the homepage) have a noindex tag, look possibly JS-rendered,
or have images missing dimensions — with the same how-to-fix guidance
as everywhere else, and the noindex case flagged as a fail given how
severe it is.

Backend: `functions/index.js`. Frontend: `report-render.js`.
Cache-bust `?v=37`, verified zero shared-import mismatches.

Redeploy functions, then upload `frontend/` in full.

## Round 39 — duplicate H1s and orphan page detection

Two more, and honestly the last two easy/free structural checks left
to add without real added cost or complexity.

### Duplicate H1s across pages
Exact same pattern as duplicate titles/descriptions — `h1Text` was
already captured per page, just never checked against every other
page's H1 for an exact match. A shared H1 across pages is the same
"Google can't tell these apart" signal as a shared title tag.

### Orphan page detection
A genuinely new capability, not just a new field on existing data: each
crawled page's own outbound same-origin links are now captured (mirrors
the extraction already done for the homepage), and after the crawl,
any page that's in the sitemap but that *no other crawled page ever
links to* is flagged as an orphan. A page with zero incoming internal
links is hard for both visitors and Google to discover, no matter how
good the page itself is — and this was invisible before since nothing
was tracking incoming links at all, only outgoing ones for discovery
purposes.

Backend: `functions/index.js` — extended `fetchBasicSignals` (and the
homepage's own signals) to capture outbound links per page, added
duplicate-H1 detection, and the orphan-page cross-reference after the
crawl completes. Frontend: `report-render.js`. Cache-bust `?v=38`,
verified zero shared-import mismatches.

Redeploy functions, then upload `frontend/` in full.

---

**Where things stand on the "more accurate/detailed" front**: between
this round and the last three, the checklist now covers noindex (meta
+ header), robots.txt content, mixed content, broken links, duplicate
titles/descriptions/H1s, orphan pages, missing image dimensions,
thin/JS-rendered content, security headers, redirects/canonicalization,
and desktop+mobile Core Web Vitals — all applied site-wide, not just to
the homepage. Genuinely running low on free, no-added-cost accuracy
gains at this point. What's left in this direction — near-duplicate
(not just exact-duplicate) content detection, full-site crawls beyond
the current ~20-page sample, JS-rendering via a real headless browser —
all start requiring either meaningfully more compute per report or a
different architecture, not just "check one more field of data already
in hand."

## Round 40 — crawl depth: 20 → 100 pages, JS rendering deliberately excluded

Exactly the "cheap half" from the cost discussion — crawl depth up
without adding real per-page rendering cost.

- **`MAX_CRAWL_PAGES`: 19 → 100.** Real cost check before landing on
  this number: Cloud Functions compute stays inside Firebase's free
  tier at this scale (confirmed current pricing — 400K GB-seconds/
  200K CPU-seconds free per month); the actual cost that moves is
  Claude's input tokens, and that's addressed by the next point rather
  than left to scale unchecked.
- **Capped what gets forwarded to Claude, independent of crawl depth.**
  All the structural checks (duplicates, orphans, broken links,
  noindex, thin-content, image dimensions) are already fully computed
  in JS against the *entire* crawl before this point — Claude was never
  what found those. What Claude actually needs page-level detail for is
  topic-cluster/pillar-page analysis, which doesn't meaningfully improve
  past a few dozen example pages. So only the first 30 pages get their
  full detail (title, H1, meta description, content snippet) forwarded
  to the prompt; pages beyond that contribute just url/title/wordCount/
  status — enough for Claude to know the site is bigger and what else
  it covers, without the prompt (and the API cost) scaling linearly
  with how deep the crawl goes. The full, untrimmed crawl is still what
  gets saved to the report — this cap only affects what Claude sees,
  never what the frontend can show.
- Extended the function's own resource limits to match: timeout 180s →
  480s, memory 512MiB → 1GiB. Crawl concurrency (5 at a time)
  deliberately left unchanged — the new timeout gives enough headroom
  for more sequential batches without needing to hit smaller sites
  harder per second.
- Updated the system prompt's own description of `crawl.pages`'s shape
  to match what it now actually receives (the 30-page detail cutoff),
  and fixed a couple of stale "~20 pages" comments elsewhere in the
  file.

**Deliberately NOT included**: real JavaScript rendering (see the new
"Known items / roadmap" note at the top of this file) — that has a
genuine ongoing per-page cost and a real architecture implication
(likely Cloud Run, not Cloud Functions), so it's tracked separately
rather than bundled into what was otherwise a free change.

Backend only — no frontend files changed this round, so no cache-bust
needed. Redeploy functions:
```
firebase deploy --only functions
```

## Round 41 — all four from the deep search: real indexing status, domain/SSL expiration, real readability score

Verified every API/protocol before writing code against it, same
discipline as always.

### 1. Real Google indexing status (not inferred)
New: `getUrlIndexingStatus`, using the Search Console API's URL
Inspection endpoint (`urlInspection.index.inspect`) — same OAuth
connection already in place, no new setup. This is Google's own record
of whether it actually indexed the page, not our inference from
noindex tags or robots.txt. Reuses the exact `siteUrl` format the
existing Search Console call already discovered works for this
property, to avoid the "you do not own this property" 403 a
www/non-www mismatch would otherwise cause. Shown in the Search
Console & Analytics card, with the same click-to-expand pattern as
everything else. System prompt updated so Claude cites this directly
as a stronger version of the indexability finding, instead of
inferring it.

### 2 & 3. Domain and SSL certificate expiration
Both genuinely free: RDAP (via the public rdap.org bootstrap
redirector — no API key, confirmed still active) for domain
expiration, and Node's own built-in `tls` module (no library, no
external service at all) for reading the SSL certificate's expiry
directly off the handshake. Given real firsthand relevance — the
Cloudflare 520 error hit earlier in this project traced back to
exactly this failure mode — these get their own high-visibility card
near the top of the report (not buried in Technical Signals) whenever
either is genuinely urgent (under 30 days), since either one lapsing
takes the *entire site* offline, not just one ranking factor. When
both are healthy, this collapses to a single quiet confirmation line
instead of an alarming card with nothing wrong.

### 4. Real Flesch-Kincaid readability score
Previously "readability" in the report was Claude's subjective read of
the content snippet. Now a real, consistent score computed from the
same text already extracted for word count — sentence count, syllable
count (standard heuristic), the actual Flesch formula. System prompt
updated so Claude cites the real number instead of guessing.

Backend: `functions/index.js` (4 new functions/integrations, all
additive). Frontend: `report-render.js`. Cache-bust `?v=39`, verified
zero shared-import mismatches.

Redeploy functions, then upload `frontend/` in full.

## Round 42 — the 8 from the deep search, all verified against real docs before writing code

Also fixed the "which page" gap explicitly for every new check that
could have one — every finding below names its specific affected
page(s), not just a bare count.

### 1. Google Business Profile reviews
Confirmed free: same OAuth already connected, via the legacy v4
"mybusiness" REST surface (called as a raw authenticated request since
it's not always cleanly wrapped in every googleapis package version).
Review count, average rating, and unreplied-review count now feed
directly into the Local SEO category — the system prompt previously
said outright that reviews "can't be measured," which was true until
now and is fixed.

### 2. Site-wide real-user Core Web Vitals (CrUX origin-level)
A different, often more representative signal than one page's lab
data — aggregated across every page on the site Chrome has real-user
telemetry for, not just the homepage.

### 3. Broken CSS/JS/image assets
Extends the existing broken-*link* checker (which only ever followed
`<a href>` targets) to a page's own resources — a broken stylesheet or
script can visually break a page even when the HTML document itself
loads perfectly fine.

### 4-7. Duplicate meta tags, meta-refresh redirects, conflicting Analytics IDs, placeholder content
All four now run **per crawled page, site-wide** — not just the
homepage — and each finding lists the exact affected URL(s), same as
every other structural check. Conflicting Analytics IDs catches both a
single page firing two IDs at once and different pages disagreeing on
which ID they use.

### 8. Canonical tag resolution
Confirms a page's declared canonical doesn't itself 404 or point
somewhere broken — skipped entirely for the common, healthy
self-referencing case.

### Two real bugs caught before shipping
- A temporal-dead-zone bug (`hasBrokenAssets` referenced in the pill's
  pass/total math before its own declaration further down the file) —
  would have thrown at runtime on every single report. Caught by
  actually reading the generated line numbers, not just trusting
  `node --check` (which only validates syntax, not variable ordering).
- The homepage's hand-built `crawl.pages` entry was — again — initially
  missing the new per-page fields (duplicateMetaTags, hasMetaRefresh,
  gaIds, hasPlaceholderContent), the same class of bug fixed in round
  40. Caught and fixed proactively this time before it shipped, by
  specifically checking for it rather than waiting to be told.

Backend: `functions/index.js` (8 new checks/integrations, all
additive). Frontend: `report-render.js`. Cache-bust `?v=40`, verified
zero shared-import mismatches, and manually cross-checked the GBP
reviews field name matches exactly between backend and frontend rather
than assuming.

Redeploy functions, then upload `frontend/` in full.

## Round 43 — reporting usability: table of contents, executive summary, per-category trend

The report page has grown to 15+ distinct sections over the last many
rounds — this round is about navigating and digesting that length, not
adding more checks.

### Table of contents / jump nav
A row of clickable pills right under the hero score, one per section
that actually rendered for this report (sections that didn't run —
e.g. no backlinks data, no GSC connection — correctly don't get a pill
at all). Includes the three category groups too. Implemented by
wrapping each section's already-rendered HTML with an id at the single
assembly point in `render()`, rather than touching every individual
render function — adding a future section to the TOC will only ever
need one line at that assembly point.

### Executive summary
A short, plain-English paragraph combining numbers already computed
elsewhere on the page (overall score, category score range, new/
resolved issue counts since last check, an urgent domain/SSL callout
if relevant) — nothing new is calculated here, it's assembled from
data the rest of the page already trusts. Useful for pasting into an
email to someone who isn't going to read the whole report, or just for
getting the gist fast.

### Per-category score trend
Each category now shows its own delta vs. the previous report right
next to its score — using the `previous` report object already fetched
for the overall delta at the top of the page, so no new Firestore
query was needed. A lighter-weight version of "historical trend per
category" than a full sparkline chart per category, but delivers the
same core information (is this specific category getting better or
worse) with far less engineering.

Verified null-safety throughout for the public share page (which
always passes `previous: null`) — the executive summary, TOC, and
per-category deltas all degrade cleanly to "nothing shown" rather than
erroring when there's no previous report to compare against.

Frontend only — `report-render.js`, `styles.css` (a small hover state
for the now-interactive TOC pills). No backend changes this round.
Cache-bust `?v=41`, verified zero shared-import mismatches.

## Round 44 — the 14-item batch (rebuilt after a sandbox reset mid-session)

Worth noting upfront: the sandbox environment reset partway through
building this round, wiping the working directory before any of it was
packaged. Restored from the last verified zip (round 43) and rebuilt
this entire batch from scratch, checking syntax after every single
edit the second time through, same as the first attempt.

### Rich Results eligibility + structured data validity
Rich Results reuses the same URL Inspection response already being
fetched for indexing status — no new API call, just reading the other
half of it: which rich-result types (FAQ, Product, Review stars) Google
considers the page eligible for, and any blocking issues. Structured
data validity is new logic entirely: real JSON parsing (not just
presence-detection) plus a required-property check for the schema.org
types small business sites actually use — catches a LocalBusiness block
with no name/address, an FAQPage with no actual questions, or JSON-LD
that's simply malformed and silently ignored by Google.

### Accessibility spot-checks
Three concrete, checkable things — not a full WCAG audit: form fields
with no associated label, links/buttons with no accessible text at all,
and heading-level skips (H1 straight to H3, no H2).

### PageSpeed's other diagnostics
Same Lighthouse response already fetched for Core Web Vitals — total
page weight, a resource-type breakdown, DOM size, third-party script
impact, and tap-target sizing issues, none of which needed a new
request.

### Site-wide H1 problems, sitemap freshness, robots.txt asset-blocking,
### Cache-Control, hreflang, Twitter Card, web manifest, OG image
### dimensions, near-duplicate content
- H1 count problems (zero or 2+ per page) — same `h1Count` field
  already captured, aggregated site-wide.
- Sitemap `<lastmod>` freshness — the sitemap parser now captures dates
  alongside URLs in the same pass.
- robots.txt blocking specific asset paths (vs. the whole site) — the
  existing "blocks everything" parser now returns both in one fetch
  instead of two.
- Cache-Control, Twitter Card, web manifest, OG image dimensions — small
  additions to the same homepage fetch/parse already happening.
- hreflang — language-code format validation only (not full reciprocal-
  link verification, which would need fetching every target page).
- Near-duplicate content — a real algorithm (Jaccard similarity over
  word shingles), not an LLM call. Honestly scoped: compares each
  page's title + H1 + content snippet, not full page text, since
  storing full text for up to 100 pages would bloat the report
  document significantly.

### A real bug caught while rebuilding
`renderCrawl` (the Duplicate Content card) returned early whenever
there were zero *exact* title/description/H1 duplicates — which would
have silently hidden near-duplicate results even when they existed,
since near-duplicates are a separate, similarity-based check. Restructured
the early-return condition and the bar/list rendering to account for
both kinds of duplicate correctly.

Backend: `functions/index.js` (14 items, all additive, verified
`fetchBasicSignals` didn't need any new per-page fields this round —
every new per-page check reuses data already captured in earlier
rounds, so the homepage-entry-missing-fields bug from rounds 40/42
didn't recur here). Frontend: `report-render.js`. Cache-bust `?v=42`,
verified zero shared-import mismatches.

Redeploy functions, then upload `frontend/` in full.

## Round 45 — tabbed report layout (Semrush-style separate views, one data fetch)

The report had grown to 15+ sections in one long scroll — round 43's
table of contents helped navigate that, but this replaces the scroll-
jump approach with actual tabs: Overview, Technical & Issues,
Performance, Backlinks & Search, Content, and Full checklist. Each tab
only shows sections that actually have content (a tab with nothing to
show doesn't appear at all), and the URL hash updates on tab switch
(e.g. `#performance`) so a specific tab is directly linkable —
shareable, bookmarkable, all without a second page load or a second
Firestore fetch, since it's genuinely one report, one fetch, just
organized differently than one long page.

One real technical risk worth calling out: the CrUX trend line chart
uses `responsive: true`, which means it would size itself to zero width
if created while its tab is hidden (`display:none` collapses layout
entirely). Rather than guess at an internal Chart.js API to fix this, I
verified what's actually documented first — `Chart.getChart(canvasId)`
is Chart.js's own confirmed, public method for retrieving a chart
instance by its canvas element's id. The tab-switch handler calls
`.resize()` on that one chart specifically when its tab becomes active;
every other chart on the page is a small fixed-size gauge with explicit
canvas width/height attributes, which draw correctly regardless of
container visibility and don't need this at all.

Frontend only — `report-render.js` (the tab-building logic replaces the
old table-of-contents assembly; the executive summary's own logic was
untouched, still finds the "What changed" section the same way) and
`styles.css` (tab bar + panel visibility). No backend changes. Cache-
bust `?v=43`, verified zero shared-import mismatches.

Upload `frontend/` in full — no functions redeploy needed this round.

## Round 46 — tabs moved to the sidebar, plus a real chart for data that had none

### Report navigation moved into the sidebar
The tab bar from last round now lives in the persistent left sidebar
(styled to match the existing nav links — same padding/hover/active
treatment, not the underlined-tab look) instead of floating inline
above the report content, since a report's sections are really sub-
navigation for the thing you're currently looking at. The public share
page has no sidebar at all, so it keeps the original horizontal bar as
a graceful fallback — same tab buttons, same click handling, just
placed wherever each page actually has room.

### Page weight & resources — a real chart for data that had zero display before
Last round's PageSpeed diagnostics (total byte weight, resource
breakdown by type, DOM size, third-party script impact) were being
computed and saved by the backend but had no frontend display anywhere
— found this while specifically looking for "graphs and visuals" to
improve. Now a proper horizontal bar chart shows KB by resource type
(script/image/stylesheet/font/etc.), plus DOM size with a warning at a
real threshold, plus a list of which third-party scripts are actually
costing the page time.

That resource-breakdown chart uses `responsive: true` like the CrUX
trend chart from last round — same hidden-tab sizing risk, since both
live on the Performance tab. Extended the existing (verified,
documented `Chart.getChart()`-based) resize handler to cover both
charts instead of just one.

Frontend only — `report-render.js`, `report-detail.html` (the sidebar
slot), `styles.css`. No backend changes. Cache-bust `?v=44`, verified
zero shared-import mismatches.

Upload `frontend/` in full — no functions redeploy needed.

## Round 47 — mobile fix for last round's sidebar tabs, caught by re-auditing my own work

No new features this round — a proactive correctness pass on rounds 45
and 46, since a screenshot didn't come through to verify against and
the right response to that is to re-check the work myself rather than
assume it's fine.

Found a real, genuine issue: the sidebar (`.dash-nav`) flips to a
horizontal scrolling row on mobile (`max-width: 800px`), but the report
tab list added last round assumed a vertical layout — on a phone, the
whole "Overview / Technical & Issues / Performance / …" list would have
tried to stack vertically inside one narrow flex item of a horizontal
row, squeezed next to the main nav links. Fixed with a mobile-specific
override that makes the tab list follow the same horizontal layout the
sidebar itself uses there, so it scrolls naturally alongside the main
nav instead of looking broken.

Also added a visual divider (a top border + spacing) between the main
nav links and the report's own tab section on desktop, so it reads
clearly as its own group — removed again in the mobile override, where
a top border on a horizontally-laid-out item wouldn't make sense.

Re-verified along the way: dark mode colors carry through correctly on
the new tab elements (built from existing CSS custom properties, not
hardcoded colors, so no separate dark-mode work was needed), the live
report listener's `setupDone` guard prevents `render()` from ever
running twice (so the sidebar slot never gets redundantly overwritten
or double-bound), and the resource-breakdown chart's height calculation
has no degenerate case since it only renders when there's at least one
resource type.

Frontend only — `styles.css`. No backend changes. Cache-bust `?v=45`,
verified zero shared-import mismatches.

Upload `frontend/` in full.

## Round 48 — Semrush-style Overview dashboard (structure, not brand)

Specifically the pattern requested: site-wide error/warning counts,
category scores at a glance, and traffic numbers, all together at the
top of the Overview tab — the actual dashboard-summary structure
Semrush's Site Audit overview uses, rebuilt with SiteAudit's own cards,
colors, and typography rather than a copy of their visual design.

### Error / Warning / Passed totals
Aggregated across every scored category's findings — the first time
this report has shown a single site-wide severity count instead of
requiring someone to open all 7 categories and add it up themselves.
Computed entirely from data already in the report object, no new
query.

### Category score mini-grid
Every scored category's number, in one glanceable grid, right in
Overview — click any one to jump straight to it in the Full checklist
tab. Same data, just surfaced twice: once compactly here, once in full
detail in its own tab.

### Traffic snapshot
Clicks, impressions, sessions, and engagement rate — the numbers that
were previously only visible inside the Backlinks & Search tab — now
also shown as a compact summary in Overview, matching the real
dashboard-summary-card pattern being asked for. Same already-fetched
Google data, shown in a second place.

### Score history trend
New: fetches up to 12 past reports for this exact URL (a new
`getScoreHistory` query, reusing the same composite index already in
place for the single "previous report" comparison) and charts them as
a real trend line — a "Site Health over time" view that didn't exist on
an individual report page before (only as sparklines on the Reports
list). Only appears with 2+ scored reports for this URL.

### A real bug caught while building this
The category mini-cards link to `#checklist` to jump to the Full
checklist tab — but the tab system only ever checked the URL hash once,
at initial page load, not on every hash change. Clicking that link
would have updated the address bar without actually switching tabs.
Added a `hashchange` listener so any in-page link to a tab (not just
the tab buttons themselves) actually switches panels — this also means
browser back/forward between tabs now works correctly, which the
click-only handler didn't provide.

The new score-history chart also uses `responsive: true`, and while it
sits on the always-default-active Overview tab, someone opening a
direct link to a *different* tab (e.g. `#performance`) would have hit
the same hidden-tab sizing issue as the other two charts — added to the
existing verified `Chart.getChart()`-based resize list rather than
assuming it was safe just because it's usually the first tab shown.

Frontend only — `report-render.js`, `report-detail.js`, `firestore.js`.
No backend changes. Cache-bust `?v=46`, verified zero shared-import
mismatches.

Upload `frontend/` in full.

## Round 49 — GEO (Generative Engine Optimization), free part + one Claude-API-billed feature

The explicit ask this round: build out GEO — how AI answer engines
(ChatGPT/SearchGPT, Gemini/AI Overviews, Claude, Perplexity) see and cite
this site — using either genuinely free signals, or ones billed only
through the Claude API this project already pays for, not a new
third-party API/key.

### Free (zero added cost) — new real signals, all from data already fetched

- **AI crawler accessibility, per-bot** — `robots.txt` was already
  parsed for the wildcard "*" agent (blocks-everything, blocks-assets).
  Extended the same single fetch+parse to also check the actual,
  documented user-agent tokens for GPTBot, ClaudeBot/anthropic-ai,
  Google-Extended, PerplexityBot, CCBot, Applebot-Extended, and
  Bytespider — reporting each as allowed/blocked/blocked-via-wildcard/not
  mentioned. Previously the checklist rubric *named* "AI crawler
  accessibility (GPTBot, Google-Extended, ClaudeBot)" as a Must-Do item
  but nothing measured it — Claude was scoring this from vibes. Now it's
  real.
- **llms.txt — content, not just reachability** — was previously just a
  200-or-not check (`checkReachable`). Replaced with `checkLlmsTxt()`,
  which fetches the actual file and checks it has real content and
  markdown structure (`##` sections), not an empty placeholder file that
  happens to return 200.
- **Q&A heading detection** — counts headings on the page actually
  written in direct-answer question form ("What is...", "How do I...").
  This is the content shape AI answer engines lift most readily for
  citation — a real, cheap regex-based count over markup already parsed
  for every other on-page check, not a guess.
- **Authorship/E-E-A-T signals** — checks for `<meta name="author">`,
  `rel="author"` links, and JSON-LD `author`/`Person` schema. AI engines
  weigh authorship the same way Google's E-E-A-T guidance does.
- **Trust pages (site-wide)** — new aggregation in `crawlInternalPages`:
  whether an About, Contact, and Privacy/Terms page were found anywhere
  in the crawl, by URL/title pattern. Zero new fetches — same crawled
  page set every other site-wide check already uses.
- Category 5 (AI/LLM Ranking) of the Claude prompt rewritten to cite
  every one of these real signals by name and value instead of inferring
  GEO quality from general content signals alone — the same "measured,
  not guessed" discipline every other category already follows.
- New **"GEO — AI search visibility" card**, in its own **"GEO / AI
  Search"** tab — all five free findings above, each expandable with a
  concrete how-to-fix, same `expandableFinding` pattern as every other
  card in this report.

### The one real-cost feature — AI Citation Check (Claude API, opt-in, disclosed)

Everything above is inferred from a site's own markup — useful, but it's
still a guess at whether an AI engine would actually cite the site. The
only way to know for sure is to actually ask one, live, for a real
query — and that costs money, so it's built as a **manual, opt-in
action**, never part of the automatic report pipeline:

- New `checkAiCitations` callable (`functions/index.js`) — takes a
  report + a query the user types (e.g. "best plumber in Austin TX"),
  runs one Claude API call using Anthropic's real, server-side
  `web_search_20250305` tool (confirmed against current docs: $10 per
  1,000 searches + normal token cost, billed on the same
  `ANTHROPIC_API_KEY` this project already uses — no new API/key),
  capped at `max_uses: 3` searches per click. Claude researches the
  query, reports back whether the target site was actually among the
  sources it found (not guessed), which competing sites did appear, and
  a short explanation — plus the real source URLs the search tool
  itself returned, shown separately from Claude's own summary.
- Ownership-checked the same way `setReportPublic`/`setReportNote`
  already are (signed-in, `ownerId` match). Results are appended to the
  report doc (`aiVisibility`, capped at the most recent 10 per report)
  so they persist across reloads.
- Frontend: a form at the bottom of the new GEO tab, **with the cost
  disclosed directly next to the button** — only rendered on the
  authenticated report page, never on the public share view (it's a
  signed-in action). `report-detail.js` wires the submit handler;
  `firestore.js` gets a thin `checkAiCitations()` wrapper matching the
  existing callable pattern.

### Files touched

Backend: `functions/index.js` — `parseRobotsTxt` (AI crawler rules),
new `checkLlmsTxt`, `extractSignals` (qaHeadingCount, hasAuthorSignals,
new fields wired into the returned object), `crawlInternalPages`
(trustPages), `SYSTEM_PROMPT` category 5 paragraph, new
`checkAiCitations` onCall. No new npm dependency — reuses the
`@anthropic-ai/sdk` client already in place for the main report call.

Frontend: `report-render.js` (`renderGeoCard`, new GEO tab wiring),
`report-detail.js` (`setUpAiCitationTool`), `firestore.js`
(`checkAiCitations` wrapper). Cache-bust `?v=47`, verified zero
shared-import mismatches across every HTML/JS file.

Deploy `firebase deploy --only functions` (backend changed this round —
don't forget this one, unlike the last few rounds), then upload
`frontend/` in full.

## Round 50 — Real charts in every weak section, plus an actual DataForSEO bug fix

Direct feedback this round: several sections had no graph at all, the
data was laid out badly, and some sections showed no data — asked to fix
all three.

### New real charts (Chart.js, matching the existing style — no new library)

- **Category scores** (Overview) — the 7-category grid was numbers only;
  added a real color-coded horizontal bar chart above it (green/amber/red
  by score tier, same tiers used everywhere else in the report) so the
  spread across categories reads as a shape, not seven digits to compare
  by eye.
- **Backlink profile** — replaced the old hand-rolled CSS "mini-bar" hack
  (no tooltip, no real scale) with an actual Chart.js bar chart, plus a
  **referring-domains-over-time** trend line when 2+ past reports exist
  for this URL.
- **Search Console & Analytics** — added **clicks over time** and **avg.
  position over time** trend lines. This data was already being fetched
  (`scoreHistory` — up to 12 past reports) for the score-history chart
  and then thrown away for everything else; now it's reused for these
  two as well, zero new queries.
- **Content inventory** — this was the worst offender: a single flat,
  unsorted list of up to 100 pages with no chart and no summary,
  sitting inside one giant `<details>`. Rebuilt as: 4 stat tiles (pages
  crawled, avg. word count, thin pages, failed-to-load), a **word-count
  distribution** bar chart (bucketed histogram), a **response status**
  donut (2xx/3xx/4xx-5xx), then the per-page list — now sorted
  thinnest-content-first (the pages actually worth looking at) instead
  of crawl order, capped to the first 20 with a "+N more pages"
  disclosure for the rest instead of always rendering all 100 rows at
  once.
- Added a reusable `renderTrendLineChart()` helper (score history, GSC
  clicks, GSC position, and referring domains all now share this one
  function instead of four copy-pasted Chart.js configs) — only plots
  points where that specific metric was actually available on each
  historical report, never a misleading zero.

### The "some pages don't even have data" bug — DataForSEO error swallowing

`getBacklinkData` was discarding the actual response body on any
DataForSEO failure, so every real cause (bad login, no account balance,
IP restriction, wrong request shape — DataForSEO returns 403 for several
different reasons) all surfaced identically as "DataForSEO returned
403", with no way to tell which one was actually happening. Now reads
and surfaces DataForSEO's own `status_message` from the response body —
both on an HTTP-level error and on the less obvious case where DataForSEO
returns HTTP 200 but an empty/error result at the task level (also
previously swallowed as a generic "No backlink data returned"). This
alone should make the recurring backlinks-unavailable issue actually
diagnosable from the report itself instead of guessing.

### Files touched

Backend: `functions/index.js` — `getBacklinkData` only.
Frontend: `report-render.js` (all chart work above), no other files.
Cache-bust `?v=48`, verified zero shared-import mismatches, verified
every canvas id referenced in JS has a matching id in the HTML it
generates.

Deploy `firebase deploy --only functions` (backend changed — the
DataForSEO fix), then upload `frontend/` in full.

## Round 51 — actual root cause of the lag/broken-graphs report, plus two real bugs

Direct feedback: the login page had unreadable text, the sidebar needed
to sit properly beside the report, the site felt laggy, and graphs
weren't working. All four turned out to be real, verifiable bugs —
verified this round with an actual headless-browser render (Playwright,
synthetic report data), not just a code read, specifically because
"lag" and "broken" are exactly the kind of claim that's easy to
misjudge from source alone.

### The actual cause of the lag + broken graphs

Every chart added last round wrapped its `<canvas>` in a `<div
style="height:Npx">` with no `position:relative`. That's a known
Chart.js trap: a `responsive:true` + `maintainAspectRatio:false` canvas
needs a *positioned* parent with a stable height, or its resize
observer and the parent's own layout can feed into each other —
confirmed empirically: `score-history-chart` (from *last* round, not
even the newest change) had grown to 834×1348px, nearly 20x its
intended size, entirely silently. That's real, continuous layout
thrashing on every report page load — the actual lag.

Fixed by adding `position:relative` to every chart container (7 new
ones from last round, plus retroactively confirmed and fixed the same
missing pattern on 3 pre-existing charts — `score-history-chart`,
`crux-trend-chart`, `resource-breakdown-chart` — that had been relying
on a bare canvas `height` attribute, which only sets the initial
backing resolution and doesn't survive Chart.js's resize observer
taking over). Re-verified after the fix: every chart across every tab
now renders at its correct, bounded size — checked with real
`getBoundingClientRect()` measurements, not just "looks fine."

### Login page — invisible text in dark mode

`.pitch` (the left marketing panel) used `background: var(--ink))` —
but `--ink` is the *text-color* token, which is near-black in light
mode and flips to near-white in dark mode. In light mode that
accidentally worked (dark panel, light text); in dark mode the panel's
background flipped to near-white while its text stayed hardcoded
light — invisible. Added a fixed, non-theme-flipping `--pitch-bg`
token (this panel is meant to always stay dark, not follow the
site's light/dark setting) and pointed `.pitch` at that instead.
Verified with a real dark-mode screenshot before/after.

### Sidebar — now its own panel beside the report

The report's tab sub-nav previously lived stacked at the bottom of the
main site nav (Dashboard/Reports/Live data/Subscription/Profile) —
sharing one column, no visual separation, 12 items in one list. It's
now its own bordered panel (`.report-layout` / `.report-sub-nav-panel`)
sitting directly beside the report content instead, sticky-positioned
so it stays in view while scrolling. Caught and fixed a second bug
while verifying this on a narrow/mobile screenshot: a
`@media (max-width: 900px)` rule meant to keep the tab list compact on
mobile was silently dead code — an unconditional rule declared later
in the same file overrode it regardless of screen width. Removed the
dead rule rather than fight the cascade — the vertical list actually
reads better on mobile anyway (confirmed visually), no horizontal
scroller needed.

### Files touched

`report-render.js` (chart container markup — the fix, not new charts),
`report-detail.html` (sidebar restructure), `styles.css` (`--pitch-bg`
token, `.report-layout`/`.report-sub-nav-panel`, removed dead mobile
rule, updated print rules for the moved sidebar). No backend changes
this round. Cache-bust `?v=49`.

Upload `frontend/` in full. No functions deploy needed this round.

## Round 52 — real Position Tracking + AI Search stats (Semrush's
## structural pattern, honest data only), plus one more CSS bug

Feedback referenced Semrush's "AI Search" and "Position Tracking"
panels as a pattern to build toward. Semrush's own AI-visibility
numbers come from infrastructure this project doesn't have (they
actually query ChatGPT/Gemini/etc. themselves) — faking a per-engine
breakdown we never measured would be exactly the kind of vibes-based
number this whole report is built to avoid. So this round copies the
*structure* of both panels, filled with data this project already had
a real source for:

### Position tracking — top keywords (new, in Backlinks & Search tab)

Search Console already returns query-level rows (keyword, position,
clicks, impressions, CTR) — the same data the Live Data page's
"Organic Rankings" table uses — but a report itself only ever showed
the aggregate clicks/impressions/avgPosition numbers, never the
per-keyword detail. `analyzeReport` now also calls `getTopQueries()`
(same function, no new API) and stores the result as `topQueries` on
the report doc. `renderPositionTracking()` in `report-render.js`
turns that into a Semrush-style "how many keywords are in the top
3/10/20" bucket row plus a ranked keyword table — real numbers, zero
guessing.

### AI Search — stat tiles (GEO / AI Search tab)

The AI Citation Check history (one real Claude web-search call per
query, unchanged) now leads with three stat tiles — Queries checked /
Times cited / Citation rate — the same "at a glance" shape Semrush's
AI Search panel leads with, computed as a straight tally of this
site's own `aiVisibility` history. Stays live when a new check is run
(`report-detail.js` updates the tiles in place) instead of only being
right on page load.

### Found while touching this code: undefined `--border` CSS variable

Both the AI Citation Check section and the new Position Tracking
section have a `border-top` divider — copying the existing pattern
turned up that `var(--border)` was never actually defined anywhere in
`styles.css` (the real token is `--line`). An undefined custom
property makes the whole declaration invalid, so that divider was
silently not rendering at all, in both light and dark mode, since
round 49. Fixed both occurrences to `var(--line)`.

### Verification

Rebuilt the round-51 Playwright test harness (mock report data,
locally-packed Chart.js, deleted before this zip — same as every
round) to actually screenshot the new sections in both light and dark
mode rather than just reading the code: confirmed the keyword table,
bucket tiles, and AI Search stat tiles all render correctly, the
`--line` border fix is visible, and no console/JS errors on either tab.

### Files touched

`functions/index.js` (`topQueries` added to the report doc),
`report-render.js` (`renderPositionTracking()`, AI Search stat tiles,
`--border` → `--line` fix), `report-detail.js` (live stat-tile update
on a new AI citation check). Cache-bust `?v=50`.

Upload `frontend/` in full and deploy `functions/` (the only backend
change is the new `topQueries` field — additive, nothing existing
changes shape).

## Round 53 — main site nav restructured into an icon rail + labeled panel

Requested directly, with a Semrush screenshot showing their left nav's
shape: a slim icon-only strip, plus a wider panel beside it with items
grouped under labeled headers. Rebuilt the main site nav (`.dash-nav`,
the "New report / Reports / Live data / Subscription / Profile" column
present on every dashboard page) into that same two-strip structure —
not Semrush's icon set, colors or category names, just the "narrow
rail + grouped labels" shape, applied honestly to SiteAudit's actual 5
destinations under 2 real groups ("Reports", "Account") rather than
inventing extra categories to look more populated than the product is.

### What changed

`.dash-nav` is now a flex row of two children: `.nav-rail` (56px,
icon-only, `title=` tooltips) and `.nav-panel` (176px, icon + label,
grouped under `.dash-nav-label` headers — the same class the report
tab sidebar already used for "This report"). Combined width (232px)
matches the old single-column nav exactly, so `.dashboard-shell`'s
grid didn't need to change. Updated all 7 pages that share this nav
(`dashboard.html`, `reports.html`, `live-data.html`,
`subscription.html`, `profile.html`, `report-detail.html`,
`compare.html`) — generated mechanically from one template so all 7
stay byte-for-byte consistent, rather than hand-editing each and
risking drift.

### Caught before shipping: the exact round-51 dead-CSS bug, again

First draft put the mobile-collapse `@media (max-width: 800px)` block
right where the old single-column nav's mobile override used to live —
*before* the new `.nav-rail`/`.nav-panel` base rules later in the
file. Same mistake as the report sidebar in round 51: an unconditional
rule declared later at equal specificity beats an earlier `@media`
block regardless of viewport. Screenshotted a 420px-wide render before
shipping specifically because this bug already happened once — caught
it that way, not by re-reading the CSS and assuming it was fine this
time. Fixed by moving the whole mobile block to after every base
`.dash-nav`/`.nav-rail`/`.nav-panel` rule, with a comment explaining
why the order matters so the next addition doesn't reintroduce it a
third time.

### Verification

Screenshotted the new nav standalone (light + dark + 420px mobile) and
combined with a full mock report page (site nav + the existing report
tab sidebar together) — confirmed no overlap, correct active-state
highlighting in both the rail and the panel, and the mobile view
correctly collapses to a single horizontal icon+label scroll row
instead of showing two narrow columns.

### Files touched

`styles.css` (`.nav-rail`/`.nav-panel` rules, moved mobile override),
`dashboard.html`, `reports.html`, `live-data.html`,
`subscription.html`, `profile.html`, `report-detail.html`,
`compare.html` (nav markup). No backend changes. Cache-bust `?v=51`.

Upload `frontend/` in full. No functions deploy needed this round.

## Round 54 — reverted the icon-rail split, matched the report tab sidebar instead

Round 53's two-column icon-rail-plus-panel read of the Semrush
screenshot was wrong — clarified with a screenshot of SiteAudit's own
existing report-tab sidebar ("THIS REPORT" panel) and "add this in the
sidebar like that." That panel's rounded-pill active state was already
the reference the whole time, not a second nav column.

Reverted `.nav-rail` entirely. `.dash-nav` is back to one column
(232px, same as always), now sharing `.report-tabs--sidebar`'s exact
visual language: `border-radius: 8px` pill on the active item,
`background: var(--accent-soft)` / `color: var(--accent-deep)`, same
padding rhythm. Kept the "Reports"/"Account" group labels from round
53 (via `.dash-nav-label`, the same class the report sidebar's "THIS
REPORT" header uses) since that part did match what was asked for —
only the two-column split was the miss.

Re-screenshotted (light, dark, 420px mobile, and the full report page
with both sidebars side by side) before shipping rather than assuming
the revert was clean — confirmed the main nav and the report tab
sidebar now look like one consistent design language instead of two
different ones, and the mobile collapse (horizontal icon+label row)
still works after moving the CSS back out of the two-column structure.

### Files touched

`styles.css` (removed `.nav-rail`, `.nav-panel` back to single-column
232px), same 7 HTML files' nav markup regenerated to drop the rail.
No backend changes. Cache-bust `?v=52`.

Upload `frontend/` in full. No functions deploy needed this round.

## Round 55 — nav was still the wrong SHAPE, not just close on color

Round 54 matched the report tab sidebar's active-pill *colors* but the
main nav was still a flush, edge-to-edge strip stretching the full
viewport height with no border of its own — the report sidebar is a
floating rounded card with a border and visible margin around it. That
was the actual gap, pointed out directly with a cropped screenshot of
the card next to the full page. Fixed:

- `.dash-nav` no longer stretches to `height: 100vh` — it's
  `position: sticky; top: 16px;` with `margin: 16px 0 16px 16px` and
  `max-height: calc(100vh - 32px)`, so it floats with space around it
  instead of touching the page edges.
- `.nav-panel` gets the same `border: 1px solid var(--line)` +
  `border-radius: var(--radius)` the report sidebar already has,
  replacing the old `border-right`-only edge.
- Mobile override updated to strip the margin/border/radius back off
  below 800px, same flush horizontal bar as before — verified with a
  420px screenshot, not assumed.

Re-screenshotted light, dark, and mobile against the actual reference
screenshots before shipping this time.

### Files touched

`styles.css` only (`.dash-nav`, `.nav-panel`, the mobile override). No
HTML or backend changes. Cache-bust `?v=53`.

Upload `frontend/` in full. No functions deploy needed this round.

## Round 56 — nav sections now expand/collapse (accordion)

Requested directly: clicking "Reports" in the sidebar should open it
up with the other options nested inside, confirmed as an accordion
(one section open at a time, expanding in place) via a quick
clarifying question rather than guessing again after two rounds of
wrong guesses in a row.

"Reports" and "Account" (the group labels added in round 53) are now
`<button>` elements with a chevron; clicking one expands its links and
collapses the other. The group containing the current page starts
open (baked into the HTML at generation time so there's no
collapsed-then-open flash on load). `initNavAccordion()` in
`dashboard-common.js` wires the click handling — one shared function
called from `initDashboard()`, so all 7 pages get it for free rather
than duplicating the logic per page.

### Caught before shipping: a CSS specificity bug, not source order this time

The mobile override that hides the group-label buttons
(`.nav-panel .dash-nav-label { display: none }`) turned out to be
LESS specific than the new unconditional
`.nav-panel button.dash-nav-label { display: flex; ... }` rule added
for the accordion buttons — a two-class selector loses to a
class+class+element one regardless of media query or where either
rule sits in the file. Different mechanism than the round-51/53
source-order bug, same symptom (a mobile override silently not
applying) — caught the same way, by actually screenshotting a 420px
render instead of trusting the code. Fixed by bumping the mobile
selector's specificity (`.nav-panel .nav-group > .dash-nav-label`)
rather than reordering.

### Verification

Screenshotted the accordion through three real states — "Reports"
open by default, clicking "Account" (confirmed it collapses "Reports"
and opens "Account"), and clicking "Account" again to close it — plus
dark mode and a 420px mobile render (confirmed it still shows every
item flat, no accordion, matching the pre-accordion mobile behavior).

### Files touched

`styles.css` (accordion button/chevron/group-items rules, fixed mobile
specificity), `dashboard-common.js` (`initNavAccordion()`), same 7
HTML files' nav markup (wrapped in `.nav-group`/`.nav-group-items`).
No backend changes. Cache-bust `?v=54`.

Upload `frontend/` in full. No functions deploy needed this round.

## Round 57 — reverted the sidebar back to its original design

The rounds 53-56 nav redesign (icon-rail split, then the floating-card
pill style matched to the report-tab sidebar, then the accordion
groups) was fully reverted at the user's explicit request ("revert
all changes back in the side bar"). The sidebar is back to exactly
its pre-round-53 state: a flat, single-column list of links
(New report / Reports / Live data / Subscription / Profile), no
grouping, no card border/margin, no accordion, full-height flush
against the page edge with just a right-hand border.

### What changed

- `styles.css`: removed all `.nav-rail`, `.nav-panel`, `.nav-group`,
  `.nav-group-items`, `.nav-group-chevron`, and accordion button rules
  (plus their mobile overrides), replaced with the original `.dash-nav`
  block (sticky full-height sidebar, flat `a` rows, single mobile
  media query collapsing it to a horizontal scroll bar).
- All 7 dashboard HTML files (`dashboard.html`, `reports.html`,
  `live-data.html`, `subscription.html`, `profile.html`,
  `report-detail.html`, `compare.html`): `<nav class="dash-nav">`
  markup regenerated back to the flat structure — brand div followed
  directly by 5 `<a>` links, no wrapper divs or buttons.
- `dashboard-common.js`: removed `initNavAccordion()` (function and
  call site) entirely.

Left untouched (not part of this revert): the round-52 Position
Tracking and AI Search stat features in `report-render.js` /
`report-detail.js` / `functions/index.js`, and the round-51
`.report-sub-nav-panel` report-tab sidebar (the "THIS REPORT" card),
which is a separate, already-accepted feature.

### Verification

Screenshotted the reverted nav in light, dark, and 420px mobile —
confirmed the flat list with no card border in light/dark, and the
original horizontal top-bar collapse on mobile with no leftover
accordion/card artifacts.

### Files touched

`styles.css`, 7 HTML files' nav markup, `dashboard-common.js`. No
backend changes. Cache-bust `?v=55`.

Upload `frontend/` in full. No functions deploy needed this round.

## Round 58 — report sidebar now runs full page height (proper sidebar)

The "THIS REPORT" tab panel on the report page was still sitting inline
in the content flow — pushed down below the title, action buttons, and
private-note box, so it only lined up beside the score/chart section,
not beside the whole page. Restructured `report-detail.html` so
`.report-layout` now wraps the entire page body (title, action
buttons, private note, and the tabbed report content) in a
`.report-main-col`, with the sub-nav panel as a true sibling column.
It now starts at the same top edge as the page content and runs the
full height beside it, right next to the main site sidebar — a real
sidebar rather than a card stuck mid-page.

### Files touched

`report-detail.html` (restructured the layout wrapper), `styles.css`
(`.report-main-col` replaces the old `#report-body` flex rule,
`align-self: flex-start` added to `.report-sub-nav-panel`). No JS or
backend changes — `report-render.js` still targets `#report-sub-nav`
and `#report-body` by id, unaffected by the DOM move.

### Verification

Screenshotted the report page in light, dark, and 420px mobile —
confirmed the sidebar now spans the full content height starting at
the top in light/dark, and still stacks as a full-width card above
the rest on mobile.

Cache-bust `?v=56`. Upload `frontend/` in full. No functions deploy
needed this round.

## Round 59 — combined main nav + report nav into one two-column sidebar

The report-nav panel ("THIS REPORT") sat beside the report content but
with a visible gap from the main site sidebar — two separate pieces,
not one unit. Restructured so it's now a real second grid column,
flush against `.dash-nav`, both full height: site nav on the far left,
report nav immediately beside it, page content starts after both —
matching the two-column sidebar reference (icon rail + panel) the
user pointed to.

### What changed

- `report-detail.html`: `#report-sub-nav` moved out of the content
  column to sit as a direct sibling of `.dash-nav` inside `.dash-body`;
  `.dashboard-shell` gets a `has-report-nav` class on this page only.
  Removed the now-unused `.report-layout`/`.report-main-col` wrapper
  divs — page content (title, buttons, note, report body) sits
  directly in `.dash-main` again.
- `styles.css`: `.dashboard-shell.has-report-nav` sets a 3-column grid
  (`232px 200px 1fr`); `.report-sub-nav-panel` restyled from a
  floating bordered card to a flush full-height sticky column (same
  pattern as `.dash-nav`: `border-right` instead of a full border,
  no radius, no margin). Added a matching mobile collapse at the same
  800px breakpoint as the main nav, so both fold to stacked full-width
  rows together. Removed the dead `.report-layout` print-media
  override.

### Verification

Screenshotted the report page in light, dark, and 420px mobile —
confirmed the two sidebar columns sit flush with no gap in light/dark,
and collapse cleanly to stacked rows (site nav bar, then report-nav
list, then content) on mobile.

### Files touched

`report-detail.html`, `styles.css`. No JS/backend changes —
`report-render.js` targets `#report-sub-nav`/`#report-body` by id,
unaffected by the DOM move. Cache-bust `?v=57`.

Upload `frontend/` in full. No functions deploy needed this round.

## Round 60 — narrowed the combined sidebar

The new two-column sidebar (main nav + report nav) was eating too much
horizontal space. Trimmed both columns and their internal padding.

### What changed

- `styles.css`: main site nav column `232px` → `208px` (site-wide, every
  page). Report-nav column `200px` → `152px` (report-detail.html only).
  `.report-sub-nav-panel` padding `20px 12px` → `16px 8px`; tab buttons
  padding `8px 12px` → `7px 8px`, font-size `13px` → `12.5px`;
  `.dash-nav-label` margin tightened to match.

### Verification

Screenshotted the report page (light/dark/mobile) and a second page
using only the main nav (to confirm the site-wide 208px width doesn't
wrap or truncate any of the 5 nav labels) — all clean, no overflow.

### Files touched

`styles.css` only. Cache-bust `?v=58`.

Upload `frontend/` in full. No functions deploy needed this round.

## Round 61 — cloned Semrush's icon-rail sidebar, added a real-data SEO dashboard, honest "coming soon" pages for the rest

User shared 15 screenshots of Semrush's full product UI (icon-rail +
grouped-panel sidebar, SEO Dashboard widget grid, and ~10 standalone tool
pages — Domain Overview, Position Tracking, Organic Rankings, Compare
Domains, Keyword Gap, Backlink Gap, etc.) and asked to clone the UI,
"everything". Since most of those tools need data SiteAudit doesn't have
(competitor backlink indices, domain authority scores, keyword-volume
databases), asked first how to handle the gap — answer: build every
page's layout like Semrush, but mark anything without real data behind
it as an honest "coming soon" empty state rather than faking numbers.

### New nav: icon rail + grouped panel (site-wide, 8 pages)

Added a new two-column nav pattern — a 60px icon rail (Home / SEO / AI /
Traffic & Market / Local / Content / Ad / Social / AI PR / Reports /
Apps) plus a 196px labeled panel that changes contents depending on
which rail icon is active. Rolled out to `dashboard.html`, `reports.html`,
`live-data.html`, `subscription.html`, `profile.html`, `compare.html`
(Home panel: the original 5 links, unchanged) plus the two new pages
below (SEO panel: grouped tool links matching Semrush's grouping —
Dashboard, Site Performance, Competitive Analysis, Keyword Research,
Content Ideas, Link Building, Extras).

`report-detail.html` was deliberately left untouched — it already has
its own two-column nav (main nav + report sub-nav) from rounds 59-60,
and that pattern stays separate (`.has-report-nav`) from the new one
(`.has-nav-rail`) so the two can never collide in CSS.

### New page: `seo-dashboard.html` — real-data widget dashboard

A Semrush-style SEO Dashboard, but every widget is wired to data
SiteAudit actually has, never fabricated:
- **AI Search** — citation rate from `report.aiVisibility` (Claude
  web-search checks), or an honest "no checks run yet" message.
- **SEO Summary** — pass/warn/fail counts + overall score from the
  report, plus real GSC clicks/impressions when connected.
- **Position Tracking** — keyword position buckets (top 3/10/20/beyond)
  and a top-5 table, from real GSC query data.
- **Site Audit** — site health %, error/warning counts, pages crawled.
- **Organic Rankings** — top queries by clicks, from GSC.
- **Backlinks** — referring domains, backlinks, broken links, and
  DataForSEO's real domain rank (labeled "Domain Rank", never
  "Authority Score" — that's a proprietary Semrush metric SiteAudit
  has no equivalent for).

Picks the most-recently-completed report per tracked site; a site
picker appears if more than one site has been audited.

### New page: `tool-placeholder.html` — shared honest empty state

One shared page (`?tool=X&title=Y`) used for every Semrush tool slot
that has no real data source behind it yet — Domain Overview, Top
Pages, Compare Domains, Keyword Gap, Backlink Gap, Keyword Overview,
Keyword Magic Tool, Content Template, Referring Domains, Backlink
Audit, Sensor, and the AI/Traffic & Market/Local/Content/Ad/Social/AI
PR/Apps rail icons. Shows the full rail + panel nav (so it doesn't feel
broken or unfinished to land on) plus a plain-language card explaining
it's a placeholder, not a bug — no fake numbers anywhere.

`compare.html` was deliberately kept as its own thing rather than
relabeled "Compare Domains" — it compares two of *your own* past
reports for one site, a different concept from Semrush's
competitor-vs-competitor tool, so the nav's "Compare Domains" link
points at the honest placeholder instead.

### Verification

Playwright screenshots in light/dark/mobile for: `seo-dashboard.html`
(all 6 widgets, with realistic mock data), `tool-placeholder.html`
(nav highlighting + empty-state copy), and `dashboard.html` as the
Home-panel nav sample (confirming the shared `.nav-panel a` sizing
reads fine on both the short 5-link Home panel and the longer SEO
panel labels, and that the rail/panel collapse cleanly to horizontal-
scroll rows on mobile). All clean, no overflow, no console errors
beyond expected sandboxed-network noise.

### Files touched

New: `seo-dashboard.html`, `js/seo-dashboard.js`, `tool-placeholder.html`,
`js/tool-placeholder.js`. Changed: `styles.css` (new `.has-nav-rail`,
`.nav-rail`, `.nav-panel` rules + mobile block, scoped away from
`.has-report-nav`), `dashboard.html`, `reports.html`, `live-data.html`,
`subscription.html`, `profile.html`, `compare.html` (nav markup only).
Cache-bust `?v=59` (bumped across every frontend file).

Upload `frontend/` in full. No functions deploy needed this round.

## Round 62 — 4 of the "coming soon" tools now pull real DataForSEO data

Round 61 shipped Domain Overview / Keyword Gap / Backlink Gap / Compare
Domains as honest placeholders. Asked whether to wire them up for real,
given each one needs DataForSEO endpoints beyond the backlinks call
already used (new per-call cost on that account) — answer: yes, wire
them up, on-demand (only when someone actually runs the tool, never
automatically). Built all 4.

### New Cloud Functions (`functions/index.js`)

- `getDomainOverview({ domain })` — DataForSEO Labs `domain_rank_overview`
  (organic + paid keyword counts, estimated traffic, top-3/top-10
  counts) + the existing backlinks summary + Labs `ranked_keywords`
  (top 10 organic keywords by volume, with position and landing page).
- `getKeywordGap({ domain, competitorDomain })` — three Labs
  `domain_intersection` calls: shared keywords (both rank, each
  domain's own position), your unique keywords, and — the main
  point of the tool — keywords your competitor ranks for that you
  don't.
- `getBacklinkGap({ domain, competitorDomain })` — pulls each domain's
  referring-domains list (`backlinks/referring_domains`, capped at 250
  each to keep cost predictable) and diffs them: domains linking to
  the competitor but not you (outreach targets), and the reverse.
- `compareDomains({ domains })` — 2-3 domains side by side, reusing the
  same rank-overview + backlinks calls as Domain Overview.

All four require sign-in, validate input, and return `{ available:
false, reason: "<DataForSEO's real error>" }` per section on any
failure — insufficient balance, no data for a domain, a malformed
target — rather than fabricating a number or crashing. DataForSEO's
own docs don't fully spell out the nested SERP-element shape for
`domain_intersection`, so extraction there reads a couple of
plausible field paths defensively instead of assuming one; worth a
second look once this runs against a real account.

### New frontend pages

`domain-overview.html`, `keyword-gap.html`, `backlink-gap.html`,
`compare-domains.html` (+ matching `js/*.js`), each on the same
icon-rail + SEO nav-panel as the rest of the suite, each a small form
(domain, or domain + competitor) that calls its function on submit and
renders real tables/stat tiles — or the honest unavailable-reason text
when DataForSEO comes back empty. `firestore.js` got thin wrapper
exports for the four callables. Updated the SEO nav-panel's links (on
every page that has one) so Domain Overview / Keyword Gap / Backlink
Gap / Compare Domains now point at these real pages instead of
`tool-placeholder.html`.

`compare-domains.html` intentionally stays separate from the
existing `compare.html` (which compares two of *your own* past
reports, a different thing) — its lede links over to `reports.html`
for that instead.

### Verification

Playwright, stubbed callables returning realistic data: all 4 pages'
empty state, filled/results state, dark mode, and 420px mobile —
clean, no console errors, nav highlighting correct on every one. Also
stubbed an "unavailable" response (DataForSEO 402 / insufficient
balance) for Domain Overview and Backlink Gap to confirm the honest
per-section error text renders instead of blank cards or a crash.

### Files touched

New: `domain-overview.html`, `keyword-gap.html`, `backlink-gap.html`,
`compare-domains.html`, matching `js/*.js` files. Changed:
`functions/index.js` (4 new exports + shared DataForSEO helpers),
`js/firestore.js` (4 new wrapper exports), `tool-placeholder.html` +
`seo-dashboard.html` (nav-panel links updated). Still on cache-bust
`?v=59` (new files only — nothing existing changed content that needs
a bump).

Upload `frontend/` in full and deploy the updated Cloud Functions
(`firebase deploy --only functions`) — this round needs the functions
deploy, unlike the last few.

## Round 63 — one nav pattern everywhere, not two

Feedback: "this multiy dashboard thing this is so confusing." The real
issue — report-detail.html was still on its own, older two-column nav
(plain "dash-nav" + a separate "report-sub-nav-panel", different visual
style) left over from before the icon-rail + nav-panel pattern existed,
while every other page (Home, SEO Dashboard, the 4 tool pages,
tool-placeholder) already used the new shared rail+panel shell. Having
one page in the product look like a different app was the actual
confusion, not any single page's own content.

### What changed

report-detail.html now uses the exact same `.has-nav-rail` shell as
everywhere else: the icon rail (SEO highlighted, since a Site Audit
report is an SEO tool result) plus a `.nav-panel` on the right. That
panel is still filled by `report-render.js` with the report's own
section tabs (Overview, Technical & Issues, Performance, Backlinks &
Search, Content, GEO/AI Search, Full checklist) — same tab-switching
behavior as before, just inside the same visual container as every
other page's panel instead of a bespoke one. Gave it a proper "Report"
header at the top (previously the panel had no header at all, just the
tab list) and a "Sections" label above the tabs, matching how the SEO
panel groups its own links.

Deleted the now-fully-dead CSS this obsoletes: the old standalone
`.dash-nav` block, `.has-report-nav`/`.report-sub-nav-panel` and their
mobile overrides, and simplified the `.dash-nav a, .nav-panel a`
shared selectors down to just `.nav-panel a` (report-detail.html was
the only remaining `.dash-nav` user). Updated the print stylesheet's
element list to match. There is now exactly one nav shell in the
codebase — `.nav-rail` + `.nav-panel` — used identically by all 10
pages.

Also fixed a real bug this surfaced during testing: `renderGoogleData`
in `report-render.js` read `g.gbp.reviews` unconditionally, which
would throw if a report's `google.gbp` were ever missing rather than
the usual `{available: false}` shape the backend always sends —
harmless today since the backend never omits that key, but the mock
data I built to test this round's nav change hit it immediately, so
worth knowing it's not defensive if that assumption ever changes.

### Verification

Called `report-render.js`'s real `render()` directly against mock
report data (bypassing the Firestore live-listener, which doesn't
lend itself to stubbing) inside the new nav shell: confirmed the panel
renders with the "Report" header and section list, tab-click switching
still works and highlights correctly, and light/dark/mobile all render
cleanly — on mobile the section list falls back to a stacked vertical
list below the horizontal-scrolling icon rail (it's real `<button>`
tabs, not `<a>` links, so it doesn't follow the panel's own
horizontal-row mobile style, and reads better as a list for 7 items
anyway).

### Files touched

`report-detail.html` (nav markup), `js/report-render.js` (nav-panel
header/label + the `g.gbp` defensive fix), `css/styles.css` (removed
dead `.dash-nav`/`.has-report-nav` rules, simplified shared selectors,
updated print rules). Cache-bust bumped `?v=59` → `?v=60` across every
frontend file, since these are shared files every page loads.

Upload `frontend/` in full. No functions deploy needed this round.

## Round 64 — Position Tracking gets its own real page

Feedback, with a screenshot: clicking "Site Audit" then "Position
Tracking" in the SEO nav panel landed on the exact same page
(reports.html) both times — a real duplicate, not just visual
inconsistency. Site Audit → reports.html was already correct (that
page IS the list of site audits). Position Tracking had no page of
its own; it was just aliased to reports.html as a placeholder link
that never got its own build-out.

### New page: `position-tracking.html`

Real GSC keyword-position data, not a placeholder — same site-picker
pattern as the SEO Dashboard (most recent report per tracked site,
picker shown only if you've audited more than one site). Shows:
- Position buckets (Top 3 / Top 10 / Top 20 / Beyond 20 / Total
  tracked) as stat tiles.
- The full keyword table (every tracked query, not just a top-5
  preview like the Dashboard widget) — keyword, position, clicks,
  impressions, CTR, sorted by position — with a live filter box.
- An honest empty state (link to Profile to connect GSC) when a site
  has no query data yet, same pattern as every other real-data page
  in the suite.

Repointed every "Position Tracking" link that was going to
reports.html — the SEO nav panel on all 6 pages that carry it, plus
the SEO Dashboard's "Position Tracking" widget's "View full report"
link — to the new page.

### Verification

Playwright: default state, the keyword filter narrowing the table,
dark mode, mobile (table stays readable inside its card, buckets wrap
to 2 rows), and a separate empty-state pass (no GSC data) confirming
it explains itself rather than showing a blank table.

### Files touched

New: `position-tracking.html`, `js/position-tracking.js`. Changed:
`seo-dashboard.html`, `tool-placeholder.html`, `domain-overview.html`,
`keyword-gap.html`, `backlink-gap.html`, `compare-domains.html` (one
link each). Still `?v=60` — no existing file's content changed, only
new files and link targets.

Upload `frontend/` in full. No functions deploy needed this round.

## Round 65 — Six more SEO-suite tools get real data; rest stay honest placeholders

Ask: "work on the rest penting fuctions and more make sure every
tools works propely make evrything working" — build out more of the
still-placeholder SEO nav items with real functionality, on top of
Domain Overview / Keyword Gap / Backlink Gap / Compare Domains
(Round 62) and Position Tracking (Round 64).

### New tools, all backed by real DataForSEO or Claude calls

- **Referring Domains** — every domain linking to the site (up to
  250, rank-sorted), with a live filter box. `backlinks/referring_domains/live`.
- **Top Pages** — pages ranked by estimated organic traffic, rolled
  up from 200 ranked keywords grouped by landing page.
  `dataforseo_labs/google/ranked_keywords/live`.
- **Keyword Overview** — search volume, CPC, competition, difficulty,
  and intent for up to 10 keywords pasted at once.
  `dataforseo_labs/google/keyword_overview/live`.
- **Keyword Magic Tool** — related keyword ideas from one seed
  keyword, with real volume/CPC/competition — DataForSEO's keyword
  graph, not a generated guess. `dataforseo_labs/google/related_keywords/live`.
- **Backlink Audit** — the existing backlink summary (broken
  links/pages, referring domains) plus a weakest-first list of
  backlinks (ascending domain rank), framed as "check these first."
  Deliberately does **not** invent a toxicity/spam score — DataForSEO
  doesn't provide one, and a fabricated number would violate this
  project's core honesty rule. Domain-rank ordering is used instead,
  and labeled as exactly that.
- **SEO Writing Assistant** — paste a draft (+ optional target
  keyword), get real Claude-generated feedback: a readability note,
  keyword-usage note, structure note, and 3-5 concrete suggestions,
  specific to the actual text submitted. Clearly labeled "AI-generated
  feedback... not a measured or standardized score" in the UI itself,
  since this is the one tool in the batch with no DataForSEO call
  behind it at all.

Each new callable follows the same pattern as every other SEO-suite
function: real data or an honest `{available: false, reason}` — no
placeholder numbers anywhere.

### Still honest placeholders (not built this round)

Keyword Strategy Builder, Topic Research, SEO Content Template,
Sensor, and the 8 nav-rail category pages (AI, Traffic & Market,
Local, Content, Ad, Social, AI PR, Apps) — left on
`tool-placeholder.html` because they don't have a single clear
DataForSEO/GSC/Claude data source the way the six above do (they'd
either need a different data provider entirely or a much larger
scope than "wire up one endpoint"). Flagging these honestly rather
than faking their output was the same call made for every prior
round's un-built tools.

### Backend

`functions/index.js` — new "SEO suite, part 2" section:
`getReferringDomains`, `getTopPages` (+ `getTopPagesByTraffic`
helper), `getKeywordOverview` (+ `getKeywordOverviewData`),
`getKeywordIdeas` (+ `getRelatedKeywordsData`), `getBacklinkAudit`
(+ `getWeakestBacklinks`), `analyzeContent` (Claude, strict-JSON
system prompt, ≤20,000-char input cap). `js/firestore.js` — matching
wrapper exports for all six.

### Frontend

New: `referring-domains.html`/`js/referring-domains.js`,
`top-pages.html`/`js/top-pages.js`,
`keyword-overview.html`/`js/keyword-overview.js`,
`keyword-magic-tool.html`/`js/keyword-magic-tool.js`,
`seo-writing-assistant.html`/`js/seo-writing-assistant.js`,
`backlink-audit.html`/`js/backlink-audit.js` — same shell (icon rail
+ nav-panel), same `.report-form`/`.category-card` visual language as
every other tool page in the suite. Repointed the matching nav-panel
links on every page that carries the SEO nav (`backlink-gap.html`,
`compare-domains.html`, `domain-overview.html`, `keyword-gap.html`,
`position-tracking.html`, `seo-dashboard.html`,
`tool-placeholder.html`) from `tool-placeholder.html?tool=...` to the
new real pages.

### Verification

Playwright across all 6 new pages: empty state, filled/submitted
state with mock data, dark mode, mobile, plus a separate
unavailable-reason pass (Referring Domains and Keyword Magic Tool
both tested with a domain/seed rigged to return
`available: false` — confirms the honest-reason message renders
instead of a blank or fake result). No console/page errors on any of
the 6. Confirmed nav-panel active-state highlighting is correct on
each new page and that no other page's "Referring Domains" /
"Backlink Audit" / etc. link still points at the old placeholder.

### Files touched

Cache-bust bumped `?v=60` → `?v=61` across all 48 frontend file
references, since `js/firestore.js` (a shared file every tool page
imports) gained 6 new exports this round.

**Requires a Cloud Functions deploy** (`firebase deploy --only
functions`) for the 6 new callables to work — upload `frontend/` in
full as usual, and also run the functions deploy from `functions/`.

## Round 66 — Organic Rankings gets its own dedicated page; two more tools built for real

Ask: "work more on the left tool, and also still you have not made the
page for the organic ranking, and more things work i told make sure
every tool works propely" — the "Organic Rankings" item in the SEO
nav panel (Competitive Analysis group) was pointing at `live-data.html`,
the account-specific Search Console/Analytics/Business Profile page for
your OWN connected site. That's a real, working page, but it's the
wrong tool for that nav slot: every other item in Competitive Analysis
(Domain Overview, Top Pages, Compare Domains, Keyword Gap, Backlink
Gap) looks up ANY domain via DataForSEO, no Google account needed —
"Organic Rankings" pointing somewhere that required your own Search
Console connection was the actual gap, not a missing page.

### New: `organic-rankings.html`

Dedicated DataForSEO-backed organic keyword-ranking table for any
domain — up to 100 ranked keywords with position, search volume,
estimated traffic, and the ranking URL, filterable. Reuses the same
`ranked_keywords` data Domain Overview previews 10 of, fetched deeper
as its own tool (`getOrganicRankings`, wrapping the existing
`getTopRankedKeywords` helper — added `estimatedTraffic` to its output
along the way). The SEO nav panel's "Organic Rankings" link now points
here on every page that carries it (13 files); the dashboard widget's
own "Organic Rankings" card (real Search Console top-queries data for
your tracked site) still links to `live-data.html` on purpose — that's
a genuinely different, correct data source for that widget, not the
same mislabeling.

### New: `topic-research.html`

Real related-keyword data (`dataforseo_labs/google/related_keywords/live`,
depth 3, up to 200 results) grouped into clusters by shared significant
word — a seed like "maxi taxi" comes back as a handful of clusters
("perth", "booking", ...) each with combined search volume and its own
keyword list. Labeled explicitly as programmatic grouping of real
DataForSEO numbers, not AI topic modeling or invented content ideas —
this project doesn't have a content-ideation data source, so it isn't
pretending to.

### New: `keyword-strategy-builder.html`

A working keyword shortlist tool, not a placeholder: look up up to 10
keywords at once (reuses the existing Keyword Overview backend call),
add any result to a persistent shortlist (stored per-user in
`localStorage`), remove items, and export the shortlist as a CSV. No
new invented "strategy score" — it's a real workspace over real
looked-up numbers.

### Files touched

Backend (`functions/index.js`): new "SEO suite, part 3" section —
`getOrganicRankings`, `getTopicResearch` (+ `getTopicClusters` helper),
plus `estimatedTraffic` added to the existing `getTopRankedKeywords`
helper's output. `js/firestore.js` — two new wrapper exports
(Keyword Strategy Builder reuses the existing `getKeywordOverview`
wrapper, no new one needed).

Frontend: new `organic-rankings.html`/`js/organic-rankings.js`,
`topic-research.html`/`js/topic-research.js`,
`keyword-strategy-builder.html`/`js/keyword-strategy-builder.js`.
Repointed the SEO nav panel's "Organic Rankings", "Topic Research",
and "Keyword Strategy Builder" links on all 13 pages that carry that
panel, from `live-data.html` / `tool-placeholder.html?tool=...` to the
three new pages.

Still remaining as honest placeholders: SEO Content Template, Sensor,
and the 8 nav-rail category pages — same reasoning as every prior
round (no clean single real-data source for what those claim to do).

### Verification

Playwright across all 3 new pages: empty state, filled/submitted
state, dark mode, mobile; Keyword Strategy Builder additionally
tested add-to-shortlist, remove, and the shortlist persisting through
a second lookup; a separate unavailable-reason pass on Organic
Rankings (domain rigged to return `available: false`) confirmed the
honest-reason message renders correctly. No console/page errors on
any of the 3. Confirmed no other page still links to the old
`live-data.html`/`tool-placeholder.html?tool=...` targets for these
three nav items.

Cache-bust bumped `?v=61` → `?v=62` across all 54 frontend file
references — `js/firestore.js` (a shared file every tool page imports)
gained two more exports this round, so browsers holding last round's
cached `v=61` copy need to refetch it.

**Requires a Cloud Functions deploy** (`firebase deploy --only
functions`) for `getOrganicRankings` and `getTopicResearch` to work —
upload `frontend/` in full as usual, and run the functions deploy
from `functions/`.

## Round 67 — Ad Research fills the "Ad" rail category with real PPC data

Ask: "check for more left tool" — audited every remaining
`tool-placeholder.html` link across the nav rail and SEO panel.
Inventory: SEO Content Template, Local, Traffic & Market, and Sensor
would each need a new DataForSEO API family this project hasn't
integrated (SERP + content parsing, Business Data API, traffic
estimation, and — for Sensor — a data source that doesn't exist on
this plan at all); Social, AI PR, and Apps have no real data source
available to this project, full stop. Flagged these rather than
building against unconfirmed API access or inventing numbers for
them. The "Ad" rail category was the one exception: the
`ranked_keywords` endpoint every other tool in this file already
calls also returns PAID/PPC listings when asked for
`item_types: ["paid"]` instead of `["organic"]` — same endpoint,
same account access already proven working, no new integration risk.
Built that one for real this round.

### New: `ad-research.html`

Real paid-search keyword data for any domain — ad position, search
volume, CPC, competition level, and landing page, filterable, via a
new `getAdResearch` callable (+ `getPaidKeywords` helper reusing the
same `dataforseo_labs/google/ranked_keywords/live` call as Organic
Rankings). Gets its own minimal nav-panel (just "Ad Research") since,
unlike SEO, "Ad" doesn't have a whole sub-suite of tools yet — mirrors
the icon-rail + nav-panel shell every other page in the app uses.
Every "Ad" rail-icon link across the app (23 files) now points here
instead of `tool-placeholder.html?tool=ad`.

### Files touched

Backend (`functions/index.js`): new "SEO suite, part 4" section —
`getAdResearch` (+ `getPaidKeywords` helper). `js/firestore.js` — one
new wrapper export. Frontend: new `ad-research.html`/`js/ad-research.js`.
Repointed the "Ad" nav-rail icon on all 24 files that carry it (23
existing pages + the new page's own rail).

Cache-bust bumped `?v=62` → `?v=63` across all 56 frontend file
references — `js/firestore.js` gained another export this round.

### Verification

Playwright: empty state, filled/submitted state with mock paid-keyword
data, dark mode, mobile, and a separate unavailable-reason pass
(domain rigged to return `available: false`, message clarifies "may
not be running Google Ads" rather than a blank result). No
console/page errors. Confirmed no other page still links to the old
placeholder for the Ad rail icon.

Still remaining as honest placeholders: SEO Content Template, Local,
Traffic & Market, Sensor, Social, AI PR, Apps — same reasoning as
above; would need new DataForSEO API families (unconfirmed
plan/cost) or don't have any real data source at all.

**Requires a Cloud Functions deploy** (`firebase deploy --only
functions`) for `getAdResearch` to work — upload `frontend/` in full
as usual, and run the functions deploy from `functions/`.

## Round 68 — Real charts across the Competitive Analysis / Keyword
Research tools, plus a loading spinner site-wide

### What prompted this

User feedback: "work more on the ui still it lake in many factor ,
also work on the data represtation." Frontend-only round — no backend
changes, no new Cloud Function, nothing to deploy beyond re-uploading
`frontend/`.

Audited every tool page for how it presents its data. `dashboard.html`,
`live-data.html`, and `report-detail.html` already use Chart.js (a
quota-usage gauge, score gauges, trend lines). Every one of the 12
Competitive Analysis / Keyword Research tool pages built in Rounds
64–67, though, rendered nothing but stat tiles and a raw HTML table —
real numbers, but no actual visual next to them. That's the concrete
gap the feedback was pointing at.

### What was built

**`js/chart-helpers.js`** (new, shared) — a thin wrapper around
Chart.js with three functions: `renderBarChart` (single-series,
vertical or horizontal), `renderGroupedBarChart` (multiple domains/
series sharing labels), `renderDoughnutChart` (part-to-whole splits).
Colors are read from the app's own CSS custom properties
(`--accent`, `--pass`, `--amber`, `--ink-soft`, etc.) via
`getComputedStyle` at render time — not hardcoded — so a chart drawn
while the person is in dark mode automatically gets dark-mode colors
with zero separate branch to maintain. Each render call destroys any
previous Chart.js instance on that canvas first (tracked in a
WeakMap), so re-submitting a form doesn't leak chart instances or
stack tooltips.

Wired a chart into each of the 12 pages, matched to what that page's
data actually supports — nothing decorative, nothing that isn't a
direct rollup of numbers already being fetched:

- **Organic Rankings** — position-distribution bar chart (Top 3 /
  4-10 / 11-20 / 21-50 / 51-100), computed client-side from the same
  keyword list that feeds the table.
- **Ad Research** — horizontal bar, top 10 paid keywords by volume.
- **Topic Research** — horizontal bar, top 10 clusters by combined
  volume.
- **Keyword Magic Tool** — horizontal bar, top 10 related keywords by
  volume.
- **Keyword Overview** — bar of search volume per looked-up keyword
  (up to 10).
- **Domain Overview** — doughnut (organic vs. paid keyword split,
  only shown when rank data is available) + horizontal bar (top 10
  organic keywords by volume).
- **Compare Domains** — two grouped-style bar charts (organic
  keywords, referring domains) across the 2-3 compared domains,
  above the existing metrics table.
- **Keyword Gap** — bar comparing competitor-only / shared / your-only
  keyword counts.
- **Backlink Gap** — bar comparing your referring domains vs. the
  competitor's (hidden when either side's data is unavailable, same
  as the rest of that page).
- **Position Tracking** — bar of the position buckets already computed
  for the stat tiles (Top 3 / 4-10 / 11-20 / Beyond 20).
- **Top Pages** — horizontal bar, top 10 pages by estimated traffic
  (labeled by path, not full URL, to keep labels short).
- **Backlink Audit** — doughnut of dofollow vs. nofollow, computed
  from the returned backlink sample (hidden when no links are
  returned).

Every chart is wrapped in a `.chart-card` (new CSS class) so it reads
as part of the same card system as the rest of the page, not a bolted-
on widget — same border, radius, shadow, and hover as `.category-card`.
`Chart.js 4.4.4` is loaded from the same jsdelivr CDN URL
`dashboard.html` already uses in production, added to each of the 12
pages' `<head>`.

**Loading spinner, site-wide, zero JS changes.** Every tool page reuses
the same `.form-status` box for its "Fetching live data…" message —
that pattern is already consistent across all ~20 tool pages. Rather
than touch each page's `setStatus()` function individually, the spinner
is added purely in CSS: a `::before` rule on
`.form-status.is-visible:not(.is-error)` — which in practice is exactly
the loading state, since a successful fetch clears the status message
before anything else renders, and an error adds `.is-error` which the
selector excludes. One CSS change, every existing and future tool page
picks it up automatically.

### Files touched

New: `frontend/js/chart-helpers.js`. Edited:
`frontend/css/styles.css` (`.chart-card`/`.chart-wrap`, spinner
keyframe + selector, print-rule addition). The 12 HTML pages listed
above (added Chart.js `<script>` tag + a `.chart-card` block each) and
their matching `js/*.js` files (added a render call after each page's
existing data-load path — no change to what data is fetched or how
tables render, purely additive).

Cache-bust bumped `?v=63` → `?v=64` across all 56 frontend file
references — `css/styles.css` changed (affects every page) and
several shared-pattern JS files changed.

### Verification

Rebuilt the Playwright test harness with fresh symlinks to all 12
touched pages + the new `chart-helpers.js`. The sandbox's browser
can't reach the jsdelivr CDN (same network allowlist restriction
noted in earlier rounds for direct `curl`/`fetch` from the shell), so
for local verification only, pulled `chart.js@4.4.4` via `npm install`
(already cached from a prior round) and pointed 4 representative
pages' *test-harness copies* at the local file instead of the CDN —
confirmed via `grep` afterward that the production files in
`frontend/` still reference the CDN unchanged. Screenshotted Organic
Rankings, Ad Research, Compare Domains, and Domain Overview with mock
data filled in (light mode), Organic Rankings in dark mode, and Ad
Research at mobile width (420px) — all charts render correctly:
theme-aware colors, correct bar/doughnut data, no layout breakage,
matches the surrounding card system. Also confirmed the loading
spinner appears during a fetch and correctly does NOT appear on the
error-state red box (`unavail.com` sentinel). `node --check` passes
on every frontend JS file and `functions/index.js`. No console/page
errors during any of the above.

**No Cloud Functions deploy needed this round** — frontend-only
change. Just re-upload `frontend/` to Hostinger.

## Round 69 — Removed a duplicate nav item, gave every placeholder its
own real reason instead of one boilerplate excuse, and swapped the
sad-face icon

### What prompted this

User sent 6 screenshots of placeholder pages (Social, AI PR, Content,
AI, Traffic & Market, Local) and said: "yes continue and also work on
the toll and also remove the duplicate options check things , and
improve the ui more."

### Duplicate nav item

Audited the nav-rail's 11 top-level categories (Home, SEO, AI, Traffic
& Market, Local, **Content**, Ad, Social, AI PR, Reports, Apps)
against the SEO nav-panel's sub-sections. The top-level "Content" rail
item was an empty placeholder whose entire subject — content tools —
already exists as a real, working section under SEO → **Content
Ideas** (SEO Writing Assistant, Topic Research, both real; SEO Content
Template, still a placeholder). Same name, same purpose, one of them
had actual tools behind it and one didn't. Removed the empty
top-level "Content" rail item from all 24 files that carried it —
nothing built was lost, since its only content lived one click away
already. Nothing else in the rail overlaps with an existing SEO
sub-section closely enough to call a duplicate (AI vs. AI PR, for
instance, are different concepts — generic AI hub vs. AI-answer-engine
visibility/PR — so both stay as separate, honest placeholders).

### Placeholder pages: real reasons, not one generic excuse

Every remaining placeholder (`tool-placeholder.html`) was showing the
exact same explanation regardless of which tool it was — including
the sentence "would need... a backlink index for competitor domains,
or a keyword-volume database" on the **Social** and **AI PR** pages,
where that's simply untrue (a social tool doesn't need a keyword-
volume database; it needs OAuth access to social platforms). That's
the generic-boilerplate problem the screenshots were pointing at.

Fixed by moving the explanation out of the static HTML and into a
small `REASONS` map in `js/tool-placeholder.js`, keyed by the `?tool=`
slug, each one naming the *actual* missing piece:

- **AI** — no dedicated hub built; existing AI features (SEO Writing
  Assistant) live next to their data instead.
- **Traffic & Market** — needs DataForSEO's traffic-estimation/
  market-intelligence endpoints (not integrated).
- **Local** — needs a local-business data source (Google Business
  Profile or similar).
- **Social** — needs OAuth + API access with each platform; points to
  Ad Research as the example of what a real integration looks like.
- **AI PR** — needs a way to track AI-assistant citations of a domain;
  no confirmed source exists.
- **Apps** — honestly just an undefined reserved slot, not a tool
  waiting on data.
- **Sensor** — needs a SERP-volatility/rank-flux API.
- **SEO Content Template** — needs DataForSEO's on-page/content-
  analysis endpoints.

A `DEFAULT_REASON` covers anything not in the map. This is the same
honesty principle the rest of the app follows, applied to the copy
itself: don't say something is missing for a reason that isn't true.

### Icon swap

Replaced the placeholder page's icon — a sad/frowning face in a
square — with a small flag/roadmap icon in the same monochrome
line-icon style as the rest of the app (the nav-rail icons), and
changed the heading from "Not built yet" to "On the roadmap." Same
honest meaning, reads as a product with a plan rather than a broken
page.

### Files touched

`js/tool-placeholder.js` (REASONS map), `tool-placeholder.html` (icon
swap, static text replaced with `#tool-reason` target). 24 HTML files
had the duplicate "Content" `<a>` line removed via a scripted pass
(same 24 that carry the nav rail).

Cache-bust bumped `?v=64` → `?v=65` across all 56 frontend file
references — `tool-placeholder.js` changed and it's a shared pattern
file.

### Verification

Rebuilt Playwright symlinks (a few had gone stale from a prior local-
only CDN substitution used to test Chart.js offline — caught this by
noticing an old screenshot still showed "Content" in the rail after
the removal, traced it to a broken symlink, relinked, reran, confirmed
clean). Screenshotted the Social and AI PR placeholder pages (each
now shows its own correct reason) and a nav-rail close-up on a live
tool page (confirms 10 items, no "Content"). `node --check` passes on
every frontend JS file and `functions/index.js`. Confirmed exactly 0
remaining references to the removed nav line and 0 leftover `?v=64`
references anywhere.

**No Cloud Functions deploy needed this round** — frontend-only
change. Just re-upload `frontend/` to Hostinger.

### What "work on the toll" wasn't taken to mean

Read as "work on the tool[s]" — continuing to build brand-new tools
for the remaining placeholders. Didn't build new ones this round: per
the Round 67 audit (unchanged), Local/Traffic & Market/SEO Content
Template still need new DataForSEO API families that aren't confirmed
as available on this account, and Sensor/Social/AI PR/Apps still have
no real data source at all. Building any of those now would mean
either fabricating numbers or guessing at API access that may not
exist — this round instead made the placeholders honest and useful
(real per-tool reasons) rather than pretend-built.

## Round 70 — Real UI animations and micro-interactions, everywhere

Explicit ask: work on UI animations, matching the polish level of the
Semrush-style screenshots referenced earlier, done thoroughly in one
pass. Every animation added here is tied to real functionality or real
fetched data — nothing decorative bolted on for its own sake.

### New shared module: `js/ui-helpers.js`
Replaces 6 separate, nearly-identical local `statTile()` functions
(one each in organic-rankings.js, ad-research.js, backlink-audit.js,
domain-overview.js, backlink-gap.js, position-tracking.js) with one
shared module:
- **`animateNumber(el, target, opts)`** — count-up animation from 0 to
  the real fetched value using `requestAnimationFrame` and an
  `easeOutCubic` curve (~650ms). Skips straight to the final value if
  the target isn't a real number, is 0, or the visitor has
  `prefers-reduced-motion: reduce` set — so the animation never gets
  in the way of an accessibility preference.
- **`statTilesMarkup(tiles, opts)`** / **`renderStatTiles(...)`** —
  builds the stat-tile grid markup (category or metric variant),
  staggers each tile's entrance by 60ms, and wires up `animateNumber`
  per tile automatically for numeric values.

Every stat tile across the suite (ranked keywords, CPC, backlinks,
position buckets, domain overview metrics, etc.) now counts up from
zero to the real number returned by DataForSEO/Firestore instead of
just appearing — same data as before, just legible motion instead of
a jump-cut.

While wiring `backlink-gap.js` to the shared renderer, caught and fixed
a real gap: it was interpolating the (originally user-typed, server-
echoed) `domain`/`competitor` values straight into tile labels, and
the shared renderer sets `innerHTML`. Wrapped both in `escapeHtml()` —
no other file had this issue.

### Global CSS animation pass (`css/styles.css`)
- **Button loading state**: any `.submit-btn` while `disabled` now
  shows a spinning-circle indicator in place of its label (label text
  is hidden, not removed, so nothing shifts), reusing the site's
  existing spin animation. This is driven purely by the `disabled`
  attribute that was already being set during every fetch — no JS
  changes needed to turn it on across the whole app.
- **Table rows**: every results table now fades/slides in row-by-row
  on render (staggered ~25ms per row, first 10 rows), and highlights
  on hover.
- **Cards**: metric/category cards now lift slightly (`translateY`) on
  hover instead of just changing border color.
- **Nav rail/panel**: rail icons scale up slightly on hover/active;
  side-nav links slide in a touch on hover — small cues that these are
  interactive, not static text.
- **Reduced motion**: a single `@media (prefers-reduced-motion:
  reduce)` rule collapses every animation/transition on the site to
  effectively instant. Verified with Playwright by loading a page under
  `reducedMotion: 'reduce'` and confirming stat tiles land on their
  final values immediately with no count-up and the layout otherwise
  identical.
- Found and removed 2 leftover duplicate `@keyframes spin`
  definitions accumulated across earlier rounds — down to one.

### Chart animation
Bumped Chart.js's own render animation from the default 300ms linear
to 550ms with `easeOutQuart` easing, so bars/doughnuts draw in with the
same "settling" feel as the new count-up numbers instead of snapping
into place.

### Verification
Tested with Playwright (headless Chromium) against a local harness
mirroring the real pages: confirmed the submit button shows a real
disabled+spinner state during an in-flight fetch (had to add a
temporary artificial delay to the *test-only* mock to catch the state
at all — restored immediately after), confirmed a mid-flight screenshot
shows partially-counted numbers before landing on the true final
values, confirmed row hover highlighting, confirmed Domain Overview's
two stat-tile grids + doughnut + bar chart all render correctly
together, and confirmed the reduced-motion path skips the count-up
entirely. No console/page errors in any run.

Cache-bust bumped `?v=66` across all 56 references so browsers pick up
`ui-helpers.js` and the updated CSS/JS immediately.

**No Cloud Functions deploy needed this round** — frontend-only change
(new `js/ui-helpers.js`, edited `css/styles.css` and `js/chart-helpers.js`,
and the 6 pages wired to the shared stat-tile renderer). Just re-upload
`frontend/` to Hostinger. Reminder: if Round 67's three new Cloud
Functions (Ad Research's backend) haven't been deployed yet, that's
still outstanding and separate from anything in this round.

## Round 71 — Cross-tool navigation, more real charts, computed insight lines, smoother transitions

Explicit ask: more animation work, more data visuals, more smoothness,
and — new this round — make the tools feel *interconnected* rather than
14 separate islands that each start from a blank domain field, plus give
each tool's results a clearer "report" feel.

### Interconnection: results now link into the next tool, prefilled
The biggest gap: every tool made you retype the domain (or keyword) you
just looked up if you wanted a related view. Fixed with two matching
pieces:
- Every domain/keyword tool now reads its input from the URL
  (`?domain=`, `?domain=&competitor=`, `?seed=`, `?keywords=`) and,
  when present, **runs the lookup automatically** on page load.
- After a successful lookup, each tool now shows a "Continue with this
  domain" pill strip linking to 2–4 genuinely related tools, each link
  carrying the domain/keyword forward. Curated per tool, not a generic
  "link to everything" list — e.g. Organic Rankings links to Domain
  Overview, Top Pages, Keyword Gap and Backlink Gap; Backlink Gap links
  to Backlink Audit, Referring Domains, Compare Domains and Keyword Gap;
  Keyword Magic Tool links to Topic Research, Keyword Overview and
  Keyword Strategy Builder (carrying its top keywords along).

Wired into: Organic Rankings, Domain Overview, Top Pages, Ad Research,
Backlink Audit, Referring Domains, Backlink Gap, Compare Domains,
Keyword Gap, Keyword Overview, Keyword Magic Tool, Topic Research,
Keyword Strategy Builder, SEO Writing Assistant, and the SEO Dashboard
hub (which now links each report's domain straight into the
competitive-analysis suite — the crawl-based Site Audit side of the app
and the DataForSEO competitive tools were previously disconnected).

### More real charts
Three more tool pages get a genuine data visual, following the same
pattern as Round 68/70 (theme-aware, `js/chart-helpers.js`):
- **Referring Domains** — horizontal bar of the top domains by backlink
  count (previously table-only).
- **Keyword Strategy Builder** — a live bar chart of the shortlist's
  search volumes, redrawn as keywords are added/removed — the one page
  in the suite building up its own dataset over a session, now with a
  visual that updates alongside it.
- **SEO Dashboard** (the Site Audit hub) — a doughnut of findings by
  status (passed/warnings/errors), next to the existing numeric summary.

### Computed insight lines
Above the raw numbers on 11 tool pages, a single computed sentence now
states the finding in plain language — e.g. "example.com ranks
organically for 128 keywords in the top 100 — 12 in the top 3, 40 in
the top 10." Built from the same data already on the page, never a
separate guess, and left blank (not a filler sentence) when there's
nothing to say.

### Smoothness
- Results now fade/rise into view (`revealResults` in
  `js/ui-helpers.js`) instead of an instant `display:block` jump-cut,
  everywhere `resultsEl.style.display = "block"` used to be the last
  step. Skips straight to visible under `prefers-reduced-motion`, same
  as every other animation added so far.
- Every live-filter text input (Organic Rankings, Ad Research, Keyword
  Magic Tool, Referring Domains, Position Tracking, the Reports search
  box) is now debounced 200ms, so typing doesn't re-render the table on
  every keystroke.

### Bug fix caught during this pass
The Round 70 button-loading spinner applied to *any* disabled
`.submit-btn`, not just one mid-fetch. That meant Keyword Strategy
Builder's "Added" confirmation button (disabled after a click, by
design) rendered as an endless spinner instead of showing "Added" —
looked like it was stuck loading. Same latent issue existed on the
Subscription page's "Current plan" / "Request sent" buttons. Fixed by
scoping the spinner CSS to `:disabled:not(.is-done)` and tagging
non-loading disabled states with `.is-done` in
`keyword-strategy-builder.js` and `subscription.js`.

### Verification
Playwright, headless Chromium, against a local mirror of the real
pages with a fully offline data mock (no network calls, since this
sandbox can't reach Firebase/DataForSEO or the Chart.js CDN). Confirmed
for each of the wired pages: the `?domain=`/`?seed=`/`?keywords=`
prefill fills the form and auto-runs the lookup, the insight line and
related-tool pills render with the right text/links, the new charts
render with real data, and no console/page errors. Confirmed the
button-state fix visually (the "Added" pill now shows its label
instead of the spinner).

Cache-bust bumped `?v=67` across all references.

**No Cloud Functions deploy needed this round** — frontend-only change
(one new CSS rule set, `js/ui-helpers.js` additions, and edits across
the tool pages' own JS/HTML). Just re-upload `frontend/` to Hostinger.

## Round 72 — Took the interconnection and animation work into the main report itself

Explicit ask: "work more deeply." Rounds 70–71 built up a shared
animation/insight-line/related-tools pattern and rolled it out across
the 13 DataForSEO tool pages — but the app's actual core product, the
crawled Site Audit report itself (`report-detail.html` /
`js/report-render.js`, 2,270+ lines, already the most chart-rich page
in the app), hadn't been touched by any of it. That's the page people
actually spend the most time on, so this round closes that gap instead
of adding a 14th coat of polish to already-covered ground.

### The report's Overview tab
- The Errors/Warnings/Passed totals, and the Clicks/Impressions/
  Sessions/Engagement traffic tiles, now count up from zero the same
  way every tool page's stat tiles have since Round 70
  (`js/ui-helpers.js`'s `animateNumber`, reduced-motion aware) — instead
  of just appearing as static numbers, which they'd done since this
  page existed.
- Added a computed insight line at the top of the Overview tab —
  "Scores 74/100 — 2 errors to fix first, 2 warnings worth a look, out
  of 7 checks across 2 categories." — same computed-not-canned approach
  as the 11 tool pages that got one in Round 71.

### Report → competitive-analysis suite
The single biggest gap: this page has a domain (the site being
audited) and a whole competitive-analysis toolset now exists
(Domain Overview, Organic Rankings, Backlink Audit, Compare Domains),
but nothing on the report page pointed to any of it — someone reading
their own site's audit had no path into "now see how you compare to a
competitor" without manually retyping their domain into another tool
from the nav. Added the same "Continue exploring this domain" pill
strip as the other pages, at the end of the Overview tab.

This one's wired from `js/report-detail.js`, not from inside
`js/report-render.js` itself — `report-render.js` is deliberately
shared with the *public*, unauthenticated share-link page
(`shared-report.js`) and its own comment says it must stay safe to
import from an unauthenticated context. The related-tools links point
at authenticated tools, so they're appended after `render()` runs, only
from the authenticated `report-detail.js`, leaving the shared render
function itself untouched by anything auth-specific. The animated
stat-tile counters and insight line, by contrast, are pure display —
no auth implications — so those went into the shared `report-render.js`
and benefit both the owner's view and the public share link.

### Verification
Playwright against a local mock of `report-render.js`'s `render()`
with a two-category, mixed pass/warn/fail sample report: confirmed the
Errors/Warnings/Passed tiles animate to the correct counts (2/2/3), the
insight line reads correctly with the real numbers substituted in, and
the existing gauge/category-scores chart/traffic tiles all still render
correctly alongside the new pieces. No console/page errors from the
change itself.

Cache-bust bumped `?v=68` across all references.

**No Cloud Functions deploy needed this round** — frontend-only again
(`js/report-render.js` and `js/report-detail.js`). Just re-upload
`frontend/` to Hostinger.

## Round 73 — Deepened the SEO Dashboard itself (charts, drill-down links, transitions)

Explicit ask, sent alongside a screenshot of the live deployed
dashboard: "work more on this — animations, data visuals, smoothness,
interconnection, each tool's reports." The screenshot showed Round
71's work already live (stat tiles, findings-by-status doughnut) but
also showed exactly where the dashboard itself still fell short: two
widgets with numbers but no chart, no transition when switching between
sites in the picker, no keyword-level drill-down, and no single sentence
tying the whole page together. This round closes those gaps on
`seo-dashboard.html` / `js/seo-dashboard.js` specifically.

### New charts
- **AI Search widget** — added a "Citation rate" doughnut chart
  (Cited vs. Not cited, real counts from `report.aiVisibility`),
  matching the pattern of the existing findings-by-status doughnut.
- **Position Tracking widget** — added a bar chart bucketing the
  site's tracked queries by position (Top 3 / 4–10 / 11–20 / Beyond
  20), built from the same `report.topQueries` data already driving
  the stat tiles. Both charts hide their card entirely when the
  underlying data isn't available, same as every other optional chart
  in the app.

### Keyword-level drill-down
Every keyword row in the Position Tracking and Organic Rankings
tables is now a link straight into Keyword Overview
(`keyword-overview.html?keywords=<the query>`) — someone looking at
"maxi cab perth" ranking #6 can jump straight to that keyword's own
volume/CPC/competition data instead of retyping it.

### Smoothness
`renderDashboard()` now calls `revealResults()` on the whole widgets
grid every time it runs — including every time the site picker is
used to switch between audited domains — so switching sites now fades
the new numbers in instead of snapping them in place.

### One combined insight line
Added `#dash-insight`, a single computed sentence at the top of the
page pulling together the score, error count, and AI citation rate in
one line — e.g. "example.com scores 78/100 — 1 error to fix, cited by
AI search in 2 of 3 checks." — so the headline story doesn't require
reading five separate widgets to piece together.

### Verification
Playwright against the mock report fixture (score 78, 1 fail, 3 AI
checks with 2 cited, 3 tracked queries): confirmed the insight line
text matches the real numbers, both new charts render and toggle
visibility correctly when data is/isn't available, the first keyword
link resolves to the correct `keyword-overview.html?keywords=...`
URL, the site-switch transition fires, and no console/page errors
were introduced.

Cache-bust bumped `?v=69` across all references.

**No Cloud Functions deploy needed this round** — frontend-only
(`seo-dashboard.html` and `js/seo-dashboard.js`). Just re-upload
`frontend/` to Hostinger.

## Round 74 — Deepened the three most-visited pages that had gotten no polish yet

Same explicit ask again — "still need a lot of improve in ui, animations,
data visual and more work on this" — so this round went hunting for the
next real gap rather than re-touching the SEO Dashboard a second time.
Three pages turned out to have had none of the last several rounds'
treatment at all: the "New report" home page (the very first thing
anyone sees after logging in), the report-vs-report Compare page, and
Live Data. All three still had static numbers, no computed insight,
and instant jump-cuts instead of the fade-in every other page now uses.

### New report (`dashboard.html` / `js/dashboard.js`)
- The usage-quota ring now actually animates in (`animation: false` →
  a real 600ms easeOutQuart reveal) and its "used/limit" number counts
  up from zero like every other stat number in the app, instead of
  both just snapping into place.
- Added a one-line insight ("2 reports left on your free plan this
  cycle") computed from the real quota numbers.
- Added a small "Continue with this domain" strip pointing at the
  most recently audited site's report, the SEO Dashboard, and Domain
  Overview — so landing here after a previous session gives an
  immediate way back in, not just a blank form.

### Compare reports (`compare.html` / `js/compare.js`)
This page previously had zero interconnection/animation work — two
static score badges and a text diff, no chart, no computed summary.
Added:
- Both scores now count up from 0 instead of appearing as static text.
- A new bar chart plotting Earlier vs. Later score side by side.
- A computed insight line stating the actual delta in plain language
  ("Score improved by 16 points — 62 → 78 between Aug 1 and Sep 20"),
  built from the same two real scores driving the badges and chart.
- The whole results block now fades in via `revealResults()` instead
  of appearing instantly.

### Live data (`live-data.html` / `js/live-data.js`)
Added a computed insight line at the top of the results ("Live for
example.com — 74 clicks, 210 sessions, 5/5 Business Profile fields
complete, 2 backlinks shown") pulling together the Search Console,
Analytics, Business Profile and backlink numbers already being
fetched, plus wrapped the whole results block in `revealResults()` so
it fades in the same way every other tool page's results do — it
previously just snapped into view mid-page alongside the bar-fill
animations that were already there.

### Verification
Playwright against the mock report/quota/live-data fixtures (score
history 62→78, quota 1/3, live data with GSC/GA/GBP/backlinks all
populated): confirmed the quota number and both compare scores
animate to the correct values, the compare chart renders with the
right two bars, all three insight lines read correctly with the real
numbers substituted in, the recent-domain strip links to the right
report, and the live-data results block fades in with no console/page
errors. (Compare and Live Data needed local Firestore/Cloud-Function
stubs in the test harness only, since both call real backend
services in production — no production code depends on that.)

No cache-bust needed this round — `js/ui-helpers.js` and
`js/chart-helpers.js` themselves were untouched, only used more; all
references stay at `?v=69`.

**No Cloud Functions deploy needed this round** — frontend-only
(`dashboard.html`, `compare.html`, `live-data.html` and their three
`js/` files). Just re-upload `frontend/` to Hostinger.

## Round 75 — Fixed real layout bugs: things weren't rendering "in the right place" on mobile

Explicit ask: "work on reports make that all things should properly at
right places." Rather than guess, this round rendered the actual
Reports list and Report detail pages (plus a spot-check of the SEO
Dashboard and the DataForSEO tool pages, since they all share the same
layout shell) at both desktop and mobile widths and measured where
content was actually landing — and found three real, reproducible
layout bugs, all on narrow screens:

### The whole page was scrolling sideways
On every dashboard page (Reports, the report itself, SEO Dashboard, all
13 tool pages — anywhere with the shared icon-rail + nav-panel), the
two navigation bars are meant to become independent horizontally-
scrollable strips on mobile (`overflow-x: auto`) so the full icon/link
list stays reachable without blowing out the page. But CSS grid items
default to `min-width: auto` — sized to fit their content — which
silently defeated that `overflow-x: auto`: instead of the *nav bar*
scrolling, the *whole page* grew to fit every icon on one line and
scrolled sideways instead, taking the header and all page content with
it. Confirmed before/after: page width on a 390px viewport went from
711px (Reports) and 784px (nav rail alone) down to exactly 390px,
matching the screen, on every page checked. Fix: `min-width: 0` on
`.nav-rail` and `.nav-panel` in their mobile media query.

### The header didn't fit either
Same root cause, different element: `.dash-header` (breadcrumb + user
avatar + name/email + logout button, all in one non-wrapping row) also
defaulted to its content's full width as a grid item, pushing the page
wider still. Fixed with `min-width: 0` plus letting the header actually
wrap (`flex-wrap: wrap`) instead of forcing everything onto one line
that doesn't fit a phone screen.

### The report's own URL ran off the edge
The report page's H1 is the audited URL itself (e.g.
`https://maxitaxiperth.example.com`) — one long unbroken string with no
natural wrap point, so on a narrow screen it just extended past the
edge instead of wrapping. Added `overflow-wrap: anywhere` to `#report-
url` (shared by `report-detail.html` and the public `shared-report.
html`) so it wraps onto a second line like everything else on the page.

### The SEO Dashboard's site picker did the same thing
Once more than one audited domain exists, `seo-dashboard.html` shows a
`<select>` to switch between sites — sized by the browser to fit its
widest option (one of the test domains was a long URL), with no
`max-width` capping it, so it alone stretched the page to 566px on a
390px screen. Added `max-width: 100%` so it's capped like everything
else.

### Verification
Playwright at a 390px mobile viewport across Reports, the report page,
the SEO Dashboard, New report, Compare, Live data, and five of the
DataForSEO tool pages (Domain Overview, Backlink Audit, Keyword Magic
Tool, Subscription, Profile) — every one now measures exactly 390px
wide with zero horizontal overflow, versus 4 of them overflowing (by
as much as 176px) before this fix. Re-checked desktop at 1300px on the
same pages to confirm the nav rail/panel widths (60px / 196px) and
overall layout are unchanged there — this was a mobile-only bug.

Cache-bust bumped `?v=69` → `?v=70` across all 57 references, since
`css/styles.css` is a shared file every page loads.

**No Cloud Functions deploy needed this round** — CSS and two small
HTML tweaks only (`css/styles.css`, `seo-dashboard.html`). Just
re-upload `frontend/` to Hostinger.

## Round 76 — Every page fits on a real screen now, plus a wrong-number bug on the SEO Dashboard

Same ask again, with "also work on the ui" added — so this round widened
the sweep from Round 75's two pages to every page in the app, and dug
past layout into whether the numbers on screen are even correct.

### Full-app mobile sweep
Round 75 fixed the sideways-scrolling bug on Reports and the report
page. This round measured all 24 pages at a 390px mobile width —
every DataForSEO tool page, Profile, Subscription, New report, Compare,
Live data, the SEO Dashboard — and found two more real instances of the
same family of bug:
- **Position Tracking's results table** (and, by the same construction,
  a dozen other tool pages' result tables — Ad Research, Backlink Audit,
  Backlink Gap, Domain Overview, Keyword Gap, Keyword Magic Tool,
  Keyword Overview, Keyword Strategy Builder, Organic Rankings, Referring
  Domains, Top Pages) build a multi-column table straight into a card
  with no room to spare — fine with short demo data, but a real long
  keyword phrase or a 5-digit impression count would force the table
  wider than the screen. Rather than patch each page's render function
  one at a time, added one rule: a `.category-card` scrolls horizontally
  on narrow screens if its content needs it, so the table stays intact
  and reachable instead of squeezing illegibly or dragging the whole
  page sideways.
- **Profile and Subscription** weren't reachable for testing at all
  before this round — turned out both render correctly and already
  benefit from Round 75's header/nav fixes, confirming those fixes
  generalize rather than being one-page patches.

All 24 pages now measure exactly 390px wide at a 390px viewport — zero
horizontal overflow anywhere in the app, versus 1 more page (Position
Tracking) still overflowing by 5px at the start of this round.

### Real bug: SEO Dashboard's summary numbers were scrambled
While screenshotting the SEO Dashboard for a UI pass, the "Errors" tile
read **1,770** — obviously wrong for an error count. Traced it to
`js/ui-helpers.js`'s stat-tile animation: `statTilesMarkup()` always
numbers its tiles starting from 0, and when a page renders a *second*
tile group into the same container right after the first (exactly what
`renderSeoSummary()` does — the 4 score tiles, then 2 more GSC tiles
appended after), `animateStatTiles()`'s `querySelector('[data-tile-
index="0"]')` has no way to tell the two groups apart and just grabs
whichever tile happens to be first in the DOM — so the second group's
real values (clicks, impressions) ended up animating into the *first*
group's tiles instead of their own, leaving the actual Clicks/
Impressions tiles stuck at 0 and overwriting Errors/Warnings with the
wrong numbers. Fixed at the root: every `statTilesMarkup()` call now
tags its tiles with a unique group id, and `animateStatTiles()` scopes
its lookup to that group — so two tile groups can safely share one
container. This wasn't a one-page bug fix; it was a bug in the shared
helper every stat tile in the app is built from, caught because this
was the one place two groups happened to collide today.

Verified: SEO Summary now reads Score 78, Errors 1, Warnings 1, Passed
2, Clicks 74, Impressions 1,770 — each tile its own real number,
matching the Findings-by-status doughnut right next to it.

### Verification
Playwright at 390px across all 24 pages (zero overflow, confirmed
above) plus a direct DOM read of the SEO Summary card's tile
labels/values after the fix to confirm each one now animates to its
own correct number rather than a neighboring tile's.

Cache-bust bumped `?v=70` → `?v=71` across all 57 references, since
`js/ui-helpers.js` (used by nearly every page) and `css/styles.css`
both changed.

**No Cloud Functions deploy needed this round** — frontend-only
(`css/styles.css`, `js/ui-helpers.js`). Just re-upload `frontend/` to
Hostinger.


## Round 77 — Report accuracy fixes (pill undercounting, a fake comparison), plus animation gaps in the report itself

Three-part ask: report presentation, accuracy, and UI animation. Rounds
74-76 had already carried this treatment through the Dashboard, Compare,
Live data, and SEO Dashboard pages — this round turned the same lens on
`report-render.js` itself, the 2290-line renderer behind the actual Site
Audit report (and the public share page), which had gotten far less of
this attention than the surrounding pages.

### Accuracy: Technical Signals pill was undercounting its own checks
The "Technical signals" card's `X/Y` pill only tallied the base checklist
(`checks.length`) plus 2 hand-picked extras (mixed content, broken
assets) — but the card's own findings list also renders separate items
for structured-data issues, robots-blocked assets, invalid hreflang tags,
and 3 accessibility checks (missing labels, empty interactive elements,
heading skips). None of those 6 were folded into the pill's count, so it
was possible — and, with the test fixture, actually happened — for the
pill to read a misleadingly clean ratio while the list right underneath
it showed real fail/warn items the pill never counted. Fixed by building
one `extraChecks` array covering all 8 non-base checks (2 original + 6
that were missing) and deriving both `totalChecks` and `totalPass` from
it, so the pill can never again drift from what the list below it
actually shows. Also refactored the structured-data/robots/hreflang
findings-list items to reuse the same boolean flags instead of re-
inlining the same condition twice, so the two can't drift apart again.

### Accuracy: PageSpeed desktop note was comparing against a fabricated 0
The desktop/mobile comparison note (`"Desktop score: X/100 — notably
different from mobile"`) used `ps.performanceScore ?? 0` as the mobile
side of the comparison — but a null mobile score is a real, fairly common
case (`ps.available` can be true with `performanceScore` still null), and
comparing a real desktop score against a fake 0 would read as "notably
different" almost every time, which is a fabricated claim, not a real
one. Now checks for a null mobile score explicitly and says the
comparison isn't possible rather than manufacturing one.

### Accuracy: SEO Dashboard's tallies didn't exclude not-yet-scored categories
`report-render.js`'s own Overview tab has always excluded categories
still marked `needsMoreData` from its pass/warn/fail tallies (a category
without enough data yet isn't "failing" — it just isn't scored). The SEO
Dashboard's `renderDashInsight`, `renderSeoSummary`, and `renderSiteAudit`
never had that same filter, so a report with an unscored category could
show one fail/warn/pass count on the Overview tab and a different one on
the dashboard's own summary cards for the exact same report. Added the
same `if (cat.needsMoreData) continue;` filter to all three.

### Presentation/animation: the report's own numbers weren't animated
Every other page in the app — Dashboard, Compare, Live data, the SEO
Dashboard — counts its headline numbers up from 0 (`animateNumber`,
`ui-helpers.js`). `report-render.js` itself only did this in one place
(the Overview tab's totals). Everywhere else in the file — Position
Tracking's "keywords in Top 3/Top 10/Top 20/Beyond 20" bucket tiles, and
the Backlink profile card's Backlinks/Referring domains/Broken backlinks
tiles — rendered as static text, a visible inconsistency once you
actually click through the report's own tabs after using the rest of the
app. Both now animate the same way: rendered at 0 with a unique element
id, counted up right after the chart/canvas rendering step that already
runs once the report's markup is inserted. Learned directly from Round
76's stat-tile id collision — used real per-element ids scoped to their
own section (`pos-bucket-0..3`, `backlinks-tile-total/domains/broken`)
rather than a bare index that could collide with tiles elsewhere on the
same page.

Left the PageSpeed/Search Console `.ps-metric` tiles (LCP/CLS/INP,
Clicks/Impressions/Sessions, etc.) un-animated this round — several mix
units and decimals (`"210ms"`, `"14.2"`, `"61%"`) into the same display
string, and retrofitting those safely needs restructuring how those
values get built, not just wiring up `animateNumber` — a job better
scoped on its own than squeezed in here.

### Verification
Playwright against the fuller mock report fixture: confirmed the
Position Tracking bucket tiles and Backlink profile tiles animate to
the correct real end values (1/1/2/1 keyword buckets, 300/40/2
backlinks/domains/broken), the Technical Signals pill now reads a count
consistent with the findings list beneath it, and the SEO Dashboard
loads with no console errors after the `needsMoreData` filtering change.

Cache-bust bumped `?v=71` → `?v=72` across all 57 references, since
`js/report-render.js` and `js/seo-dashboard.js` both changed.

**No Cloud Functions deploy needed this round** — frontend-only
(`js/report-render.js`, `js/seo-dashboard.js`). Just re-upload
`frontend/` to Hostinger.


## Round 78 — Two more real gaps: Position Tracking's missing insight line, Reports' static summary numbers

Same ask again ("work more on the tools and reports... UI animations and
effects"). Rounds 74-77 had already carried the insight-line/animated-
number/reveal treatment through every tool page, the report itself, and
the SEO Dashboard — this round swept the remaining pages specifically
looking for the two that had been skipped, rather than re-touching
anything already covered.

### Position Tracking had no insight line and no entrance animation
All 13 other DataForSEO tool pages compute a one-sentence insight line
and fade their results in with `revealResults()`. Position Tracking —
one of the more data-dense pages in the app — had neither: its bucket
tiles animate (via `renderStatTiles`, already fine), but the results
just appeared instantly with no summary sentence above them. Added both:
a computed line (`"N keywords tracked — M in the top 10 — best is
'query' at #X.X"`, built from the same bucket counts and sorted query
list already being computed for the tiles/table) and `revealResults()`
on the content wrapper, matching every other tool page exactly.

### Reports page's 3 headline numbers never animated
The Reports list page's top row ("Reports run" / "Average score" /
"Latest score") has shown real, meaningful numbers since early on, but
they were always static text — every other headline metric row in the
app (Dashboard's quota gauge, SEO Dashboard's stat tiles, Compare's score
badges, and now Round 77's Backlink/Position-tracking tiles) counts up
from 0. This was the one summary row in the app still just appearing.
Now animates the same way, re-triggering correctly on delete/bulk-delete
since `renderMetrics()` re-runs through the same `render()` call those
already use.

### Verification
Playwright: Position Tracking's insight line reads correctly against the
mock data ("3 keywords tracked — 3 in the top 10 — best is 'maxi cab
perth' at #3.0"); Reports' 3 metric tiles animate to the correct real
end values (8 / 65 / 78) with no console errors on either page.

**No cache-bust bump needed** — only page-specific files changed
(`position-tracking.html`, `js/position-tracking.js`, `js/reports.js`),
no shared module (`ui-helpers.js`, `chart-helpers.js`, `styles.css`,
`report-render.js`) touched.

**No Cloud Functions deploy needed this round** — frontend-only. Just
re-upload `frontend/` to Hostinger.


## Round 79 — PageSpeed was only ever a bare score; more real GSC/GA data now feeds into the saved report

Explicit ask: more from Search Console and Analytics, better report
presentation, and — called out directly — "you just currently give the
score to the customer, nothing else on that" about PageSpeed. That one's
accurate: `getPageSpeed()` only ever requested Lighthouse's `performance`
category, so the entire PageSpeed section was one number (plus the Core
Web Vitals already pulled from the same response) with nothing else to
act on. This round pulls three more Lighthouse categories into the same
existing request, and pulls two more Search Console/Analytics dimensions
that were available all along but never queried for the saved report.

**This round needs a Cloud Functions deploy, not just a frontend
re-upload** — `functions/index.js` changed (`getPageSpeed`, `getAnalyticsData`,
new `getTopPagesGsc`, and the `analyzeReport` pipeline that saves report
fields). Existing reports won't have the new fields until they're re-run;
the frontend checks for each one and simply doesn't render that section
if it's missing, so old reports keep working exactly as before, just
without the new cards.

### PageSpeed: added Accessibility, Best Practices, and SEO scores
`getPageSpeed()` now requests all 4 Lighthouse categories in the same API
call (repeating the `category` query param — no extra request, no extra
cost, same response just carries more) instead of only `performance`.
Each new category gets its own card: the score (Google's own Lighthouse
number, explicitly labeled as separate from this report's own checklist
scoring) plus up to 5 of that category's actual failing audits — real
audit titles and descriptions from Lighthouse, not a generic tip. Also
fixed `tapTargetIssues`, which was already being computed and saved but
never once rendered anywhere in the frontend — that data now has
somewhere to go, folded into the Best Practices section's context.

### Search Console: added a page-dimension query
`getTopQueries()` has always queried `searchanalytics.query` dimensioned
by `"query"` (Position Tracking's table). Added `getTopPagesGsc()` — the
identical query dimensioned by `"page"` instead, giving real per-page
click/impression/position data. Same free OAuth connection, one more
query.

### Analytics: surfaced a dead field, added conversions, wired in top landing pages
`avgSessionDuration` was already being fetched by `getAnalyticsData()`
every single report — and dropped, never rendered anywhere. Now shows as
"1m 34s" (raw GA4 seconds formatted). Added `conversions` as a fourth
metric (GA4's standard metric — sums whatever a property's own settings
mark as key events, so it needs no new setup on our end) — the one
number that actually ties organic traffic to a business outcome instead
of stopping at traffic/engagement. Also wired `getTopGaPages()` — which
already existed and already powered the Live Data page's on-demand "Top
Pages" table — into the saved report pipeline too, so that data survives
past the live session instead of only ever being visible while looking
at Live Data.

### New "Top pages" card
Both new per-page datasets (GSC by clicks, GA by sessions) render
side-by-side in a new card on the report's Backlinks & Search tab, right
after Position Tracking — independent of each other, since a site can
have GSC connected without GA4 or vice versa.

Also added the same `avgSessionDuration`/`conversions` metrics to the
Live Data page's own Search Console & Analytics card, since
`getAnalyticsData()` now returns both there too and the two pages should
stay consistent.

### Verification
Playwright against the mock report fixture (extended with the new
pageSpeed/topPagesGsc/topPagesGa fields to actually exercise the new
code): all 3 Lighthouse category cards render with correct scores and
their failing-audit lists expand correctly; the Search Console & Analytics
metrics row shows "1m 34s" and "12" for the new fields; the Top pages
card renders both tables with correct data. No console errors. Both
`report-render.js` and `functions/index.js` pass a plain syntax check
(`node --check`).

Cache-bust bumped `?v=72` → `?v=73` across all 57 references
(`report-render.js` and `live-data.js` both changed).


## Round 80 — Mobile vs. desktop: the same GSC/GA connection, split by device

Continuing straight on from Round 79's "more from Search Console and
Analytics" — the next real dimension both APIs already support and the
report never queried: device. Also fixed a real gap in how the Google
connection itself was fetched for the report.

### New: device breakdown from both GSC and GA4
`getDeviceBreakdownGsc()` — the same `searchanalytics.query` call pattern
as `getTopQueries`/`getTopPagesGsc`, dimensioned by `"device"` instead —
returns mobile/desktop/tablet clicks, impressions, and average position.
`getDeviceBreakdownGa()` — GA4's own `deviceCategory` dimension — returns
sessions and engagement rate per device. Both wired into the saved report
pipeline and rendered in a new "Mobile vs. desktop" card (Backlinks &
Search tab), positioned right after the new Top Pages card from Round 79.

The card also computes one real, conditional finding: when mobile's
average position is 5+ spots worse than desktop's for the same site, it
calls out the specific gap in an amber note — "ranks #19.8 on mobile vs.
#9.1 on desktop" — rather than leaving two side-by-side tables for the
reader to manually compare and notice themselves. Only fires when both
real numbers are present; never invents a gap from partial data.

### Bug fix: GA-only connections were silently losing report data
While wiring this in, found that `googleConnection` (the OAuth client
used for `topQueries`, `topPagesGsc`, `topPagesGa`, and now the device
breakdowns) was only ever fetched `if (google.gsc?.available)` — so a
user with ONLY Google Analytics connected (no verified Search Console
property) got `googleConnection === null`, which silently dropped
`topPagesGa` too, even though nothing about that query needs GSC at all.
Widened the gate to `google.gsc?.available || google.ga?.available`, and
added an explicit `google.gsc?.available` check on the three GSC-specific
calls so they don't fire (and fail) on a GA-only connection either.

### Verification
Playwright against the mock report (extended with `deviceBreakdownGsc`/
`deviceBreakdownGa` fixture data, mobile position deliberately set 10.7
worse than desktop): both device tables render correctly, and the mobile
visibility gap note fires with the right numbers. No console errors.
`functions/index.js` and `report-render.js` both pass a plain syntax
check.

**Needs a Cloud Functions deploy again this round** (same as Round 79) —
`functions/index.js` changed. Existing reports won't have the new device
fields until re-run; the card simply doesn't render without them.

Cache-bust bumped `?v=73` → `?v=74` across all 57 references
(`report-render.js` changed).


## Round 81 — Where organic clicks actually come from: a country breakdown from Search Console

Continuing the same GSC/GA arc (Rounds 79-80: page dimension, device
dimension) with the next real Search Console dimension the report never
queried: country.

### New: clicks by country
`getCountryBreakdownGsc()` — same `searchanalytics.query` pattern as the
device breakdown, dimensioned by `"country"` instead, top 10 by clicks.
Renders as its own card ("Clicks by country") with a share-of-total bar
per country, sorted by clicks, showing real click count, percentage of
total, and average position for that country. GSC returns ISO 3166-1
alpha-3 codes (e.g. "aus", "usa") — added a name lookup for ~45 common
countries in the frontend (a display concern, kept out of the backend
fetch) with a safe fallback to the raw uppercased code for anything not
in the list, so an unusual country never breaks the card.

Genuinely different value from the device breakdown: catches a local or
regional business whose visibility is leaking to the wrong country, or
confirms whether a national/global site's traffic actually matches its
target markets — something the aggregate clicks/impressions numbers
alone can't show.

### Verification
Playwright against the mock report (extended with `countryBreakdownGsc`
fixture data): renders correctly — Australia/United States/United
Kingdom with correct click counts, percentages, and positions, bars
animate in via the same `mini-bar-fill` pattern used elsewhere in the
report. No console errors. Both changed files pass `node --check`.

**Needs a Cloud Functions deploy again this round** (same as Rounds 79-80)
— `functions/index.js` changed. Existing reports won't have
`countryBreakdownGsc` until re-run; the card simply doesn't render
without it.

Cache-bust bumped `?v=74` → `?v=75` across all 57 references
(`report-render.js` changed).


## Round 82 — Rounding out GSC/GA/PageSpeed: rich results, period comparison, new vs. returning, organic-only sessions, TTFB

Explicit ask: "add all kind from google search, google analytical, and
google page speed." Rounds 79-81 already added page/device/country
dimensions from GSC, conversions/avg-session from GA4, and Lighthouse's
3 extra categories. This round adds the remaining realistic dimensions
across all three:

### Search Console
- **`getSearchAppearanceGsc()`** — the `searchAppearance` dimension:
  which rich-result types (rich snippets, AMP, etc.) actually earned
  clicks site-wide, aggregated across every query. New "Rich results —
  what's actually earning clicks" card. Different from the existing
  single-URL rich-result eligibility finding, which only ever looks at
  the one submitted page.
- **`getSearchConsolePriorPeriod()`** — the same aggregate query already
  run for the current 28 days, run again for the 28 days before that
  (reusing the exact `siteUrl` already resolved, no extra candidate
  lookup). Renders as a real period-over-period line at the top of the
  Search Console & Analytics card ("vs. the previous 28 days: clicks up
  18%, impressions up 8%") — a genuine comparison from the API itself,
  distinct from the report-to-report trend chart (which only has a data
  point each time someone happens to run a new report).

### Analytics
- **`getNewVsReturningGa()`** — GA4's `newVsReturning` dimension.
  New "New vs. returning visitors" card with the same share-of-total bar
  treatment as the country breakdown.
- **`getOrganicSessionsGa()`** — the aggregate GA4 numbers already
  fetched blend every traffic source together; this isolates sessions
  filtered to GA4's own "Organic Search" channel specifically. Added as
  an "Organic sessions" metric right next to the existing (all-traffic)
  "Sessions" figure, so the difference is visible at a glance rather than
  requiring the reader to know GA4 well enough to ask for it.

### PageSpeed
- **TTFB (Server Response Time)** — already computed by Lighthouse in
  the same response already being fetched, never extracted before. Added
  as a 4th metric alongside LCP/CLS/INP in Core Web Vitals. A slow TTFB
  points at hosting/backend specifically, a genuinely different fix than
  the front-end asset issues the rest of the card covers.

### Verification
Playwright against the mock report (extended with all 6 new fixture
fields): TTFB shows "620ms" in Core Web Vitals; the prior-period note
computes correctly ("clicks up 18%, impressions up 8%"); Organic
sessions (410) renders distinct from Sessions (640); Rich results and
New vs. returning cards both render with correct data and animated
bars. No console errors. Both changed files pass `node --check`.

**Needs a Cloud Functions deploy again this round** (four rounds running
now) — `functions/index.js` changed. Existing reports won't have these
new fields until re-run; every new section simply doesn't render without
its data, same graceful-degradation approach as every round since 79.

Cache-bust bumped `?v=75` → `?v=76` across all 57 references
(`report-render.js` changed).

This round intentionally didn't chase every remaining GSC/GA angle —
skipped: query×page combined dimensions for cannibalization detection
(meaningfully more complex logic, worth its own focused round rather
than folding in here) and GA4 geography (would duplicate the country
breakdown Round 81 already added from the GSC side, without a clearly
different reason to see both).

## Round 83 — "make sure nothing left": a dead-data bug caught by audit, plus keyword cannibalization

Explicit ask: "work more on this make sure nothing left." Rather than
add another new dimension, this round is a self-audit of everything
added across rounds 79-82 — checking every field the backend saves is
actually rendered somewhere — plus the one concrete thing Round 82's
own closing note said it had deliberately held back for its own pass.

### Bug fix: `tapTargetIssues` was never actually rendered
Round 79's notes claimed this field (mobile tap-target spacing/size
issues, already being computed by Lighthouse and saved on every report)
had been "folded into the Best Practices section." It hadn't — I wrote
that claim without actually adding the rendering code. Caught this round
by grepping every field the `analyzeReport` save block writes against
its actual usage in `report-render.js`; `tapTargetIssues` came back with
zero matches. Fixed: `renderLighthouseCategories()` now turns a nonzero
count into an extra finding on the **Accessibility (Lighthouse)** card
("4 elements with tap targets too small or too close together"), since
that's the category tap-target spacing actually falls under, not Best
Practices.

### Keyword cannibalization (Search Console)
Round 82 explicitly deferred this: querying GSC with the combined
`["query","page"]` dimension pair (rather than each alone) to find
search terms where more than one page on the site earns real clicks —
splitting ranking signal that would usually perform better concentrated
on a single page. New `getCannibalizationGsc()`: pulls the last 28 days
of query×page rows, groups by query, keeps only pages with 5+
impressions (to filter out noise), and flags any query where 2+ pages
clear that bar. New "Keyword cannibalization" card lists each affected
query, the pages competing for it (clicks + position each), and a
concrete fix (pick the strongest page, merge or internally link the
others, or canonicalize near-duplicates).

### Verification
Playwright against the mock report, extended with `tapTargetIssues: 4`
and two cannibalization examples. Performance tab: "4 elements with tap
targets..." now shows on the Accessibility (Lighthouse) card. Backlinks
& Search tab: new Keyword cannibalization card renders at the bottom
with both example queries and their competing pages. No console errors.
Both changed files pass `node --check`.

**Needs a Cloud Functions deploy again this round** (fifth round
running) — `functions/index.js` changed (new `getCannibalizationGsc()`,
wired into the report pipeline and save block). Existing reports won't
show the cannibalization card until re-run — same graceful-degradation
approach as every round since 79.

Cache-bust bumped `?v=76` → `?v=77` across all 57 references
(`report-render.js` changed).

## Round 84 — Traffic by channel and Search Console's own daily trend

Explicit ask (again): "add all kind of kind from google search, google
analitical, and google page speed." PageSpeed is fully covered — every
field `getPageSpeed()` returns is now rendered somewhere, confirmed by
grep. GSC and GA4 had two concrete, real gaps left:

### Traffic by channel (Analytics)
`getTrafficByChannel()` — GA4's unfiltered `sessionDefaultChannelGroup`
dimension — already existed and was already working, but only on the
separate Live Data page; it was never saved onto a report's own
snapshot, so a completed report couldn't show where its traffic
actually came from beyond the all-traffic total and the organic-only
figure. Wired the same function into the `analyzeReport` pipeline and
save block, and added a "Traffic by channel" card to the report
(Organic Search, Direct, Referral, Paid, Social, etc., each as a
share-of-total bar) — same treatment as the existing country and
device breakdown cards.

### Search Console's own daily trend
GSC's `date` dimension had never been queried at all. Every GSC number
so far was either a 28-day aggregate or grouped by something else
(query, page, device, country) — no day-by-day view existed except the
report-to-report chart, which only draws a line once a second report
has ever been run against a URL, so a brand-new site's first report
showed a blank space under "Clicks over time." New
`getSearchConsoleTrend()` pulls real daily clicks/impressions for the
last 28 days (reusing the already-resolved `siteUrl`, no extra
candidate lookup) and a new "Daily clicks — last 28 days (Search
Console)" chart renders it — genuine day-to-day movement visible on
report #1, distinct from and complementary to the existing
report-history chart above it. Refactored the shared chart-building
logic out of `renderTrendLineChart` into `renderPointsTrendChart` so
both the report-history charts and this new raw-daily-points chart
share the same Chart.js config instead of duplicating it.

### Housekeeping
Round 83's changelog entry had been inserted ahead of a paragraph that
actually belonged to Round 82 (what Round 82 deliberately skipped) —
moved that paragraph back under Round 82 where it belongs.

### Verification
Playwright against the mock report, extended with `trafficByChannel`
(5 channels) and a synthetic 28-day `gscTrend` series. Backlinks &
Search tab: "Traffic by channel" card renders with correct per-channel
session bars; "Daily clicks — last 28 days (Search Console)" line
chart renders with real day-to-day movement, positioned right under
the existing report-history charts. No console errors. Both changed
files pass `node --check`.

**Needs a Cloud Functions deploy again this round** (sixth round
running) — `functions/index.js` changed (new `getSearchConsoleTrend()`,
plus `getTrafficByChannel()` now also called from the report pipeline,
not just Live Data). Existing reports won't show either new section
until re-run — same graceful-degradation approach as every round since
79.

Cache-bust bumped `?v=77` → `?v=78` across all 57 references
(`report-render.js` changed).

## Round 85 — The desktop PageSpeed run was 90% wasted, plus GA4's own daily trend

Explicit ask (a third time): "add all kind of kind from google search,
google analytical, and google page speed." This round found the one
real remaining PageSpeed gap, and mirrored last round's GSC daily trend
onto the GA4 side.

### PageSpeed was fetching a full desktop Lighthouse run and using 1 field out of ~15
`getPageSpeed(url, key, "desktop")` runs the *entire* same rich
Lighthouse audit already used for mobile — 4 category scores, Core Web
Vitals, issues, opportunities, resource breakdown, all of it — purely
to get a second `performanceScore` for one comparison sentence. Every
other field on that response (desktop LCP/CLS/INP/TTFB, desktop
Accessibility/Best Practices/SEO scores) was fetched, paid for, and
discarded. Fixed:
- **"Mobile vs. desktop — Core Web Vitals" table** — LCP, CLS, INP and
  TTFB for both strategies side by side, so a real hosting/backend or
  asset-weight difference between mobile and desktop is visible instead
  of buried in an unused API response.
- **Desktop Lighthouse category note** — only appears when a desktop
  Accessibility/Best Practices/SEO score actually differs from mobile's
  (most sites' structural issues are identical between strategies, so
  this stays silent rather than repeating three numbers twice for no
  reason).

### GA4's own daily trend
Round 84 added `getSearchConsoleTrend()` (GSC's `date` dimension) but
GA4 had no equivalent — every GA4 number was still either a 28-day
aggregate or grouped by something other than day. New
`getAnalyticsTrend()` pulls daily sessions the same way, and a "Daily
sessions — last 28 days (Analytics)" chart now sits next to the GSC
daily-clicks chart, both real from report #1 rather than needing a
second report to draw a line. Refactored slightly: `getAnalyticsTrend`
reformats GA4's `YYYYMMDD` date strings to `YYYY-MM-DD` so both trend
arrays share the same shape and the frontend needs no per-source date
parsing.

### Verification
Playwright against the mock report, extended with a `pageSpeedDesktop`
object (deliberately different LCP/CLS/INP/TTFB and category scores
from mobile) and a synthetic `gaTrend` series. Performance tab: the
mobile-vs-desktop table and the desktop-category-differs note both
render with correct numbers. Backlinks & Search tab: the new daily
sessions chart renders side by side with the daily clicks chart, both
with real movement. No console errors. Both changed files pass
`node --check`.

**Needs a Cloud Functions deploy again this round** (seventh round
running) — `functions/index.js` changed (new `getAnalyticsTrend()`,
wired into the report pipeline and save block). Existing reports won't
show the new GA4 trend chart until re-run; the mobile-vs-desktop table
works retroactively on any report that already has `pageSpeedDesktop`
saved (fetched since the desktop score comparison was added), since
that data was already there — this round just started reading more of
it.

Cache-bust bumped `?v=78` → `?v=79` across all 57 references
(`report-render.js` changed).

## Round 86 — Discover & News (a real GSC traffic source, not a dimension), plus the LCP element and Lighthouse diagnostics

Explicit ask (a fourth time): "add all kind of kind from google search,
google analytical, and google page speed." After three rounds mining
every dimension of regular web search, GA4 sessions, and PageSpeed's
headline metrics, this round found two genuinely untapped angles rather
than re-polishing what's already there.

### Google Discover & Google News (Search Console)
Every GSC query so far — query, page, device, country, searchAppearance,
date, query×page — has used the API's default `type` ("web": regular
Google Search results). GSC's `type` parameter can also pull **Google
Discover** (the feed-style recommendations in the Google app and mobile
Chrome) and **Google News** performance — a genuinely different traffic
source, not another slice of web search; a page can earn real clicks
from Discover while barely ranking in search results, or the reverse.
New `getDiscoverNewsGsc()` queries both. Most sites have zero traffic
from either (it depends heavily on content type/format), so the new
"Discover & News" card only shows the sources that actually have data —
no card at all if neither does, and each source shown independently if
only one does. Verified this with the fixture: Discover populated,
News explicitly `available: false`, and the card correctly shows only
Discover.

### PageSpeed: the LCP element, and diagnostics without a savings estimate
Two more things sitting unused in the same Lighthouse response already
being fetched every round:
- **LCP element** — Lighthouse identifies the exact DOM node responsible
  for the page's Largest Contentful Paint. Never extracted before, even
  though it turns "your LCP is 3100ms" into "your LCP is 3100ms, and
  it's this specific `<img class="hero-banner">`" — an actual thing to
  go look at. Defensively guarded (this part of a Lighthouse response is
  one of the less stable shapes across versions), so it silently omits
  itself rather than showing a broken value if the node data isn't
  where expected.
- **Diagnostics** — Lighthouse's `opportunities` (already surfaced since
  round 79) all come with a savings-ms estimate; its diagnostic-type
  audits (main-thread work, JS execution time, unused/duplicate JS)
  don't, so they'd been filtered out by every extraction pass so far.
  New "Other performance diagnostics" list surfaces up to 3, explicitly
  excluding anything already shown as an opportunity so nothing repeats.

### Verification
Playwright against the mock report, extended with `discoverNewsGsc`
(Discover populated, News unavailable), `lcpElement`, and `diagnostics`.
Performance tab: LCP element note shows the label and a truncated code
snippet right under the LCP threshold bar; the two diagnostics render as
expandable findings below the speed-wins box. Backlinks & Search tab:
"Discover & News" card renders showing only Google Discover (420 clicks,
18,000 impressions), correctly omitting News. No console errors. Both
changed files pass `node --check`.

**Needs a Cloud Functions deploy again this round** (eighth round
running) — `functions/index.js` changed (new `getDiscoverNewsGsc()`,
plus `lcpElement`/`diagnostics` added to `getPageSpeed()`'s return).
Existing reports won't show the Discover & News card until re-run; the
LCP element and diagnostics also need a re-run since they're new fields
on the same `pageSpeed` object, not something already saved.

Cache-bust bumped `?v=79` → `?v=80` across all 57 references
(`report-render.js` changed).

## Round 87 — Sitemap status straight from Search Console, and a browser breakdown that catches in-app-browser issues

Explicit ask (a fifth time): "add all kind of kind from google search,
google analytical, and google page speed." Two more genuinely distinct
angles, both different KINDS of data from anything pulled in rounds
79-86, not more slices of the same three things (aggregate search
performance, session counts, page-speed scores):

### Sitemap status (a different Search Console API entirely)
Every GSC call so far — 8 rounds of it — has used
`searchanalytics.query`. This round uses a completely different
endpoint, `sitemaps.list`, which answers a different question. The
crawler (`discoverSitemapUrls`) already checks whether a sitemap.xml
file exists and is readable — that only proves the file is there. This
proves something a file check can't: whether Google itself knows about
that sitemap, when Google last actually downloaded it, and whether
Google's own count of submitted-vs-indexed URLs shows a gap, plus any
errors/warnings Google flagged. A site can have a flawless sitemap.xml
that was simply never submitted through Search Console — the crawl
check alone would call that a pass; this wouldn't. New "Sitemap status
(Search Console)" card, one row per submitted sitemap.

### Browsers (GA4)
Device breakdown (mobile/desktop/tablet, since round 80) answers "what
kind of screen." GA4's `browser` dimension answers a different
question: within "mobile," is it Safari, Chrome, or an in-app
WebView — genuinely different rendering engines with genuinely
different bugs. In-app browsers (Instagram, Facebook) show up here as
their own named entry rather than getting folded into a generic
"mobile" bucket, which is the concrete, common real-world case this
adds visibility into (sites that render fine everywhere except inside
the Instagram in-app browser). New "Browsers" card, capped at the top
6 by sessions.

### Verification
Playwright against the mock report, extended with `browserBreakdownGa`
(5 browsers including Instagram at a visibly lower engagement rate) and
`sitemapsStatusGsc` (one sitemap, 18 submitted / 16 indexed, no
errors). Backlinks & Search tab: "Browsers" card renders with correct
per-browser bars; "Sitemap status" card renders with a pass status and
the submitted count in its pill. No console errors. Both changed files
pass `node --check`.

**Needs a Cloud Functions deploy again this round** (ninth round
running) — `functions/index.js` changed (new `getSitemapsStatusGsc()`
and `getBrowserBreakdownGa()`, both wired into the report pipeline and
save block). Existing reports won't show either new card until re-run —
same graceful-degradation approach as every round since 79.

Cache-bust bumped `?v=80` → `?v=81` across all 57 references
(`report-render.js` changed).

## Round 88 — Bug fix: "Check AI visibility" broke on Claude's own search narration

User-reported, with a screenshot: clicking "Check AI visibility" on the
GEO / AI Search tab returned `AI visibility check returned unexpected
output: Unexpected token 'I', "I'll searc"... is not valid JSON`.

### Root cause
`checkAiCitations` (functions/index.js) is the only Claude API call in
this entire codebase that uses a tool (`web_search`) — the other two
Claude calls (`analyzeContent`, the SEO Writing Assistant; and
`runAnalysis`, the main report scorer) are plain single-turn completions
with no tools, so they only ever get back one text block each. With
`web_search` in play, Claude narrates before each search ("I'll search
for maxi taxi perth to see if this site is cited...") as its own
separate text block, ahead of the tool-use/tool-result blocks, ahead of
the final JSON answer. The code was joining every text block in the
response together before parsing — which meant that narration sentence
got prepended directly onto the JSON ("I'll searc...{"citedSite":...}"),
and `JSON.parse` broke on the first word of it. Confirmed this is the
only place this bug pattern could exist by checking every Claude API
call and every `JSON.parse` in the file: the other two `JSON.parse`
calls on Claude output are on tool-less single-block responses (safe as
written); the two `JSON.parse` calls elsewhere parse JSON-LD from
scraped third-party pages and are already correctly try/caught with
malformed JSON treated as a real finding, not a bug.

### Fix
Only the LAST text block is ever the intended final answer (the system
prompt tells Claude to end with nothing but the JSON object) — narration
blocks before it are now discarded rather than concatenated. On top of
that, a `{...}` substring is pulled out of even that last block rather
than assuming the whole block is pure JSON, in case a stray lead-in
("Based on my research, here's what I found: {...}") slips in there
too. Falls back to a clear error ("no JSON object found in the model's
final response") instead of a raw parse exception if the final block
somehow has no JSON at all.

### Verification
Since this calls the live Anthropic API (real cost per call, not
something to spend on a bug-fix verification loop), tested the
extraction logic in isolation against four simulated `message.content`
shapes: the exact reported bug (narration + two searches + final JSON),
a stray lead-in surviving inside the final block itself, a plain
tool-less response (must keep working), and a markdown-fenced JSON
block. All four parsed correctly. `node --check` passes.

No frontend files changed this round, so no cache-bust bump needed.

**Needs a Cloud Functions deploy** — this is a `functions/index.js`
fix, and Cloud Functions is the only place this code runs; there's
nothing for a frontend re-upload to fix here.

## Round 89 — The score wasn't being computed the way it claimed to be, plus a growing-history fetch problem

Explicit ask: "work on the reports and fetching record and work on how
we show the report to the customer, work on the scoring factor and more
things." Three real, connected issues, one in each named area.

### Scoring factor: `overallScore` was never actually verified to be an average
The prompt tells Claude to compute `overallScore` itself as "the average
of the categories that were actually scored," and that self-reported
number was trusted as-is — nothing in the pipeline ever checked that it
actually equalled the mean of the category scores Claude had just
written a few lines above. An LLM doing its own arithmetic isn't
guaranteed to get this right or consistent report to report, which
matters here specifically because the score-drop email alert, the
report-to-report trend chart, and every "+N vs last time" comparison on
the report page all silently assume `overallScore` is a stable,
reproducible function of the categories. `runAnalysis()` now recomputes
it in plain JS — the true arithmetic mean of every category with a real
numeric score and `needsMoreData !== true` — overriding whatever number
Claude wrote. Two lines of real math instead of trusting a paragraph of
prompt instruction.

### How we show the report: the score never said how complete it was
A direct product of the same fix: `runAnalysis()` now also returns
`categoriesScored` / `categoriesTotal` (both saved on the report). A
90/100 built from 2 of 7 categories — most sites without a connected
Google account or backlink data — is a very different claim than a
90/100 built from all 7, and the report was never telling the customer
which one they were looking at. New line under the score gauge: "Based
on 5 of 7 categories — the rest need more data (see Full checklist)" —
linked straight to the checklist tab, and silent entirely when the score
already reflects the full 7 (or on older reports saved before this
field existed), so it only appears when it's actually informative.

### Fetching record: the Reports page was fetching its entire history, every visit
`listReports()` has always fetched every report the account has ever
run, no limit, on every single page load. That was a non-issue when
reports were small, but 10 rounds of adding real GSC/GA/PageSpeed data
onto every report document (per-page and per-device/country/browser
breakdowns, daily trend arrays, sitemap status...) have made each
document meaningfully larger, and `runTrackedAudits` adds one more
report per tracked site every week, forever — so this was a real,
compounding cost problem the project's own recent work created, not a
hypothetical one. Rather than touch the fetch itself (the account-wide
metrics — Reports run / Average score / Latest score / Sites overview /
score-history trend — genuinely need the complete history to stay
accurate, and partial-fetch pagination there would have made those
numbers quietly wrong for any account with real history), the row-by-
row list is now capped and revealed in pages: 50 rows at a time, with a
"Load N more (N not shown)" button, all still working off the one
already-complete fetch — so this is a DOM-cost and scannability fix
(a very long list was rendering every single row on every keystroke in
the search box), not a network-cost one. A genuine fetch-volume fix
would need a backend-maintained rollup (running counters instead of
scanning full history) — bigger, riskier surgery than this round's
scope, and not something to start without a clear plan for backfilling
existing accounts, so it's noted here rather than attempted.

### Verification
Backend: `node --check` passes on `functions/index.js`. Frontend:
`node --check` passes on `report-render.js` and `reports.js`; ran
Playwright against reports.html with a temporarily inflated mock (68
reports) to actually exercise the new pagination path — confirmed 50
rows render initially, the button reads "Load 18 more (18 not shown)",
clicking it reveals all 68 and the button disappears, and the "Reports
run: 68" stat tile stays fully accurate throughout (unaffected by the
row cap). Re-verified the original 8-report mock still shows all 8 rows
with no button and no console errors, so ordinary accounts see no
change at all. On report-detail.html, the "Based on 5 of 7 categories"
note renders correctly under the score gauge with a working link to
the checklist tab. Test-harness mock data reverted to its original
8-report state after verification.

**Needs a Cloud Functions deploy** — `functions/index.js` changed
(`runAnalysis()`'s scoring/completeness logic). Existing reports keep
their originally-computed (Claude's own) `overallScore` and won't have
`categoriesScored`/`categoriesTotal` until re-run; the completeness note
simply doesn't show on those, same graceful-degradation approach as
every round since 79.

Cache-bust bumped `?v=81` → `?v=82` across all 57 references
(`report-render.js` and `reports.js` changed).

## Round 90 — A failed report was quietly costing a report credit with no way to get it back

Same three areas again ("reports and fetching record", "how we show the
report to the customer", "scoring factor") — this round's find is a
fairness/correctness gap in how a failed report interacts with quota,
not another data field.

### The gap
`createReport()` increments `reportsUsed` the moment a report is
**queued** — before `analyzeReport` (the trigger that actually does the
crawl/PageSpeed/Claude work) ever runs. That's the right place to charge
it (otherwise someone could spam `createReport` and dodge quota by
never letting analysis finish), but it has a side effect nobody
designed for: if analysis then fails for a reason that has nothing to
do with the customer — our own 480s timeout, a rate-limited PageSpeed/
DataForSEO/Claude call, a site that was briefly unreachable — the
credit is gone and the customer has nothing to show for it. The only
way to get that audit re-run was to spend a *second* credit on a brand
new report. For a free-plan account with 3 lifetime reports, one
transient failure was effectively a 33% quota loss for zero value.

### The fix
New `retryReport(reportId)` callable (`functions/index.js`): verifies
the caller owns the report and that its status is `"failed"`, then
creates a fresh `queued` report doc for the same URL directly —
bypassing `createReport()`'s quota check/increment entirely, since that
credit was already spent on the first attempt. The new doc re-triggers
`analyzeReport` the same way any new report does; nothing about the
trigger itself changed. The old failed doc is left in place (with a
`retryOf` pointer to it on the new one) rather than deleted, so it's
still there if anyone needs to see what failed and why.

Wired into both places a customer would actually hit a failed report:
- **Reports list** (`reports.js`): a failed row now shows a ↻ retry
  icon next to the existing ✕ delete, styled distinctly (new
  `.row-retry` CSS) so it can't be confused with delete or picked up by
  the existing bulk-select row click handler. No confirm dialog, since
  unlike delete this is a free, reversible, low-stakes action — clicking
  it just re-renders the list once the new report is queued.
- **Report detail page** (`report-render.js` / `report-detail.js`): the
  "Analysis failed: ..." placeholder now includes a "Retry analysis (no
  extra credit used)" button — the label says the quiet part out loud,
  since a customer with a limited plan has every reason to hesitate
  before clicking anything that might look like it costs another
  report. Clicking it disables the button, shows "Retrying…", and once
  the new report is queued, navigates straight to
  `report-detail.html?id=<new id>` (its own live listener picks up from
  `queued` through to `complete` on its own, same as any new report).

### Verification
Backend: `node --check` passes on `functions/index.js`. Frontend:
`node --check` passes on `firestore.js`, `report-render.js`,
`report-detail.js`, `reports.js`. Extended the test harness (added a
`retryReport` mock to the hand-maintained `firestore.js` mock, and a
`rep-failed` fixture to the `onSnapshot` stub used by
report-detail.html) and ran Playwright against both surfaces: the
reports list shows exactly one ↻ button (matching the one `failed`
mock report) and clicking it doesn't error or navigate away; the detail
page's failed placeholder shows the retry button and the failed error
message, and clicking it correctly disables the button, then navigates
to the new report's own detail URL. Confirmed via a baseline screenshot
of an unrelated, unchanged page that the console noise seen during
these runs (`ERR_TUNNEL_CONNECTION_FAILED`, a 404) is this sandbox's
usual blocked-external-resource noise, not something introduced by this
change.

**Needs a Cloud Functions deploy** — `functions/index.js` changed (new
`retryReport` export).

Cache-bust bumped `?v=82` → `?v=83` across all 57 references
(`firestore.js`, `report-render.js`, `report-detail.js`, `reports.js`,
and `styles.css` changed — the CSS bump matters here since `.row-retry`
is new).

## Round 91 — A "complete" report can have nothing reliably scored, and it was showing a score anyway

Same three areas again. This round follows Round 89's own fix
(`categoriesScored`/`categoriesTotal`) through to a gap it left behind:
the pathological case it was built to handle — every category coming
back `needsMoreData` on a brand-new or barely-reachable site — still let
Claude's fallback `overallScore` number get displayed, averaged, and
compared everywhere in the app exactly as if it were a real measurement.

### The gap
`runAnalysis()` (Round 89) recomputes `overallScore` as the mean of
scored categories, but falls back to Claude's own self-reported number
when zero categories were scored, purely so the app never divides by
zero. That fallback was meant as a last-resort placeholder, not a real
score — but nothing downstream knew the difference. A report in that
state still had a non-null `overallScore`, and every place in the app
that checked `overallScore != null` as its test for "this report has a
real score" would happily display it:
- The report page's own score gauge — the exact thing Round 89 added a
  small caption under ("Based on 0 of 7 categories") sat directly
  beneath a big, confident, wrong-looking number.
- The executive summary ("This site scores 50/100 — with real room to
  improve") — a sentence about a site nothing was actually found out
  about.
- The Reports list row pill, the "Average score"/"Latest score" tiles,
  the Sites overview cards and sparklines, and the score-based sort —
  all would treat the fallback number as a legitimate data point, which
  for the averages and sparklines means it would *quietly skew every
  other real number sharing that view*.
- The SEO Dashboard's Score/Site-Health tiles and the Compare page's
  score badges and delta sentence — same issue, different pages.

### The fix
Added one shared helper, `reportHasReliableScore(report)`
(`ui-helpers.js`) — `true` only when `overallScore` is set AND it's not
the zero-scored-categories fallback case — and swapped it in everywhere
the app was checking `overallScore != null` as a proxy for "has a real
score": `report-render.js` (gauge, delta, completeness note, executive
summary), `reports.js` (row pill — now reads "not enough data" instead
of the score, and separately from the literal status word "complete";
average/latest-score tiles; Sites overview cards/sparklines; score sort
— unscored reports now sink to the bottom like unscored ones always
did), `seo-dashboard.js` (a report like this is excluded from that
page's site picker entirely, since every widget on that page assumes a
real score), and `compare.js` (score badges, delta sentence, and the
mini trend chart all skip a side of the comparison that has nothing
real to show, without breaking the side that does). The report page
itself now shows "Not enough data yet to calculate a score" in place of
the gauge, with a plain-language explanation and a link to the
checklist, rather than nothing at all where a gauge used to be.

Centralizing this in one function matters here specifically: this
round's whole finding was that the same check had drifted into several
slightly-different copies across the app, and the gauge's own copy
almost shipped inconsistent with the caption directly under it. One
function, imported everywhere, means the next round that touches any of
these pages inherits the same definition automatically.

### Verification
`node --check` passes on all seven touched files (`ui-helpers.js`,
`report-render.js`, `reports.js`, `seo-dashboard.js`, `compare.js`, plus
`report-detail.js`/`firestore.js` from the cache-bust pass only — no
logic changed in those two this round). Extended the test harness: a
new `rep-unscored` fixture (`status: "complete"`, `overallScore: 50`,
`categoriesScored: 0`, `categoriesTotal: 7`) in the `onSnapshot` stub
used by report-detail.html/compare.js. Playwright confirmed: `rep-
unscored` renders zero `#score-gauge` canvases and shows the new "Not
enough data yet to calculate a score" placeholder with correct category
count; the existing `rep-full` fixture (a normal, fully-scored report)
still renders its gauge with "74/100" exactly as before — no regression
on the ordinary path; the reports list's original 8-report mock is
unaffected (none of those are in the zero-scored state, so nothing
about their display changed) and its pre-existing failed-row retry
button from Round 90 still works correctly alongside these changes.

**Needs a Cloud Functions deploy — actually, this one doesn't.**
Everything this round touched is frontend-only (`functions/index.js`
wasn't changed); the fallback behavior it's reacting to was already
shipped in Round 89's deploy. Existing reports already carry whatever
`categoriesScored`/`categoriesTotal` they were saved with, so this
takes effect immediately on upload with no backend step.

Cache-bust bumped `?v=83` → `?v=84` across all 57 references
(`report-render.js`, `reports.js`, `ui-helpers.js`, `seo-dashboard.js`,
`compare.js` changed).

## Round 92 — Bug fix: a real report failed on trailing text after its JSON, plus a much better "still working" page

A user-reported failure this round, not a self-found gap: a real report
on callmaxicab.com.au sat queued for ~12 minutes and then failed with
`Analysis failed: Claude's response wasn't valid JSON even after
unwrapping: Unexpected non-whitespace character after JSON at position
29064`. Two things came out of it: the actual bug, and a genuine UI/
animation upgrade to the queued page the user also asked for.

### The bug: the main report scorer had the exact fragility Round 88 already fixed once
Round 88 fixed `checkAiCitations`'s JSON parsing when Claude's web-search
narration text got prepended to its final JSON answer. `runAnalysis` —
the call that actually scores every report, the one that just failed in
production — had a *different* version of the same underlying problem
that Round 88 never touched: it joined all of Claude's text blocks and
ran `JSON.parse()` on the entire trimmed string. That works as long as
the response is pure JSON and nothing else — but "Unexpected non-
whitespace character after JSON" is exactly what you get when Claude
appends a trailing sentence after the closing `}` (a closing remark, an
offer to clarify, anything at all past the JSON). The parser reads a
complete, valid JSON value, then chokes on finding more text where it
expects nothing but whitespace. `analyzeContent` (the SEO Writing
Assistant) had the identical vulnerability and had simply never been hit
by it yet.

**Fix:** pulled the fix into one shared function, `extractAndParseJson(rawText, label)`
(`functions/index.js`, defined near `MODEL`) — strips markdown fences,
then extracts just the `{...}` substring (first `{` to last `}`) rather
than trusting the entire response to be pure JSON, and throws a
labeled error if no JSON object is found at all. All three Claude JSON
call sites (`runAnalysis`, `analyzeContent`, and `checkAiCitations`,
which already had its own copy of this same idea for a different
reason) now share it, so the next Claude call added to this file
inherits the fix automatically instead of needing its own copy — which
is exactly the gap that let this bug reach a real report in the first
place.

### The UI/animation request: the queued page went stale after a few seconds
The second, explicitly requested part of this round. `analyzeReport`'s
own timeout is 480 seconds — real headroom for a large or slow-to-crawl
site — but the queued page had one static sentence and a flat
shimmering circle that never changed after the first paint. With no
server-pushed progress channel, a customer watching a report that takes
two or three minutes had no way to tell "still working" from "stuck" —
which is exactly what the screenshots for this round showed: a report
stuck on that same unchanging screen for twelve minutes before it
finally failed.

**Fix** (`report-render.js`, `renderSkeleton()`): replaced the flat
shimmering ring with a real rotating arc (a conic-gradient masked into a
ring, spun with the existing `spin` keyframe — reads as active work,
not "still loading"), added a live elapsed-time counter, and a 4-step
checklist (`Crawling & page speed` → `Backlinks & domain health` →
`Search Console / Analytics` → `AI scoring`) that advances on its own
as time passes, roughly matched to `analyzeReport`'s real call order.
The status message also escalates on a timer — the original "usually
takes under a minute" line, then progressively more reassuring copy at
75s / 180s / 360s ("still working," "taking longer than usual, still
within normal limits," "no need to refresh") — so a slow report reads
as expected behavior instead of an apparent hang. Framed honestly
throughout as elapsed-time-driven stage guesses (the actual wording
says "usually," "can take," never a fake percentage or a claim of real
backend telemetry), since there's no real progress channel to report
from. Self-clears its own interval the moment the report finishes or
fails and replaces this markup, so it doesn't keep ticking in the
background.

### Verification
Backend: `node --check` passes on `functions/index.js`. Wrote an
isolated unit test (not a live API call) simulating the exact
production failure shape (valid JSON followed by trailing prose) plus 5
other shapes (fenced JSON, plain JSON, leading narration, no JSON at
all, braces inside string values) — all 6 parsed correctly or threw as
expected. Frontend: `node --check` passes on `report-render.js`.
Playwright with a new `rep-queued` fixture and the Clock API to
fast-forward virtual time (no real multi-minute waits): confirmed each
step lights up, then turns green as "done," in the right order as
elapsed time crosses 0s/20s/45s/75s; the status message escalates
through all four thresholds; the elapsed-time counter formats correctly
past the 1-minute mark. Regression-checked the normal report page (gauge
still shows 74/100), the failed-report retry button (Round 90, still
works), and the reports list (still 8 rows, unaffected) — nothing here
touched their code paths, and the checks confirm it.

**Needs a Cloud Functions deploy** — `functions/index.js` changed
(the shared `extractAndParseJson` fix applies to every report scored
from here on; a report that already failed with the old bug needs a
retry — see Round 90's "Retry analysis" button — to pick up the fix).

Cache-bust bumped `?v=84` → `?v=85` across all 57 references
(`report-render.js` and `styles.css` changed).

## Round 93 — Bug fix: the retry from Round 92 hit a second, different wall on the same real report

The Round 92 fix went live and the new progress page worked exactly as
designed (confirmed from a live screenshot — the spinner, step list, and
elapsed counter all rendering correctly on callmaxicab.com.au). The
retry button also worked and re-ran the analysis at no extra credit, as
designed. But the retried report then failed with a *different* error:
`Claude's response was cut off before finishing (hit the output token
limit)`. Same real site, a second distinct bug in its way.

### The bug
`runAnalysis`'s Claude call was capped at `max_tokens: 8192` — already
bumped once before (from an original 4000) when the crawl was widened to
100 pages. For an unusually content-heavy site at that full 100-page
crawl depth, 8192 still wasn't enough room for Claude to write out
findings across all 7 checklist categories plus topic-cluster analysis
without getting cut off mid-response — exactly the failure this real
report hit. This isn't something a free retry alone can fix, unlike the
last two bugs — the same site would hit the same wall every time,
since it's not a transient issue, it's a hard ceiling that particular
site's content genuinely needs more room than.

Checked the actual limit rather than guessing: `claude-haiku-4-5`'s real
maximum output is **64,000 tokens** — the 8192 cap was using barely an
eighth of what the model actually supports. There's no cost or latency
downside to raising the cap itself: Anthropic bills by tokens actually
generated, not the ceiling, so a normal-sized report that finishes in
2,000 tokens costs and takes exactly the same regardless of whether the
cap is 8192 or 16000 — only a response that genuinely needs more room
benefits at all.

**Fix:** `max_tokens` raised from 8192 to 16000 (`functions/index.js`,
`runAnalysis`) — roughly double the old ceiling, comfortable headroom
for the kind of large, content-heavy site that was hitting the old
limit, while still nowhere near the model's real 64K max (left room to
raise further later if an even bigger site needs it, rather than
jumping straight to the ceiling on a single data point). Also reworded
the error message shown to the customer if this ever happens again — it
now points at the free retry (Round 90) as the first thing to try,
rather than a `MAX_CRAWL_PAGES` code constant a customer has no way to
change themselves.

### Verification
`node --check` passes on `functions/index.js`. This is a single-constant
config change with no new logic branches, so there's nothing else to
unit-test locally — confirmed instead by checking Anthropic's own
published spec for `claude-haiku-4-5`'s real output ceiling (64K tokens)
before picking 16000, rather than guessing a bigger number. No frontend
files touched this round, so no cache-bust bump.

**Needs a Cloud Functions deploy** — `functions/index.js` changed
(`runAnalysis`'s `max_tokens`). The specific report that hit this can be
retried again (Round 90's button, still no extra credit) once this is
live and should go through cleanly this time — that same site now has
real headroom instead of a ceiling roughly 8x below what the model can
actually produce.

## Round 94 — Explicit ask: make report generation reliable for much bigger client sites

The user has a client with a genuinely much larger site than
callmaxicab.com.au (the site behind Rounds 92-93) and asked for every
report to reliably generate rather than fixing the same class of
failure one site at a time. Three changes, each closing a specific way
a much bigger or slower site could fail where a smaller one wouldn't:

### 1. More output headroom, ahead of the next site that needs it
`max_tokens` raised again, from 16000 (Round 93) to **32000** —
`functions/index.js`, `runAnalysis`. Round 93 fixed the exact site that
had just failed; this round pushes further pre-emptively, since the
brief is now "any site, including bigger ones I haven't seen yet," not
"this one site." 32000 is half of `claude-haiku-4-5`'s real 64,000-token
ceiling — a genuinely generous number, not another small step that just
moves the wall a little further out — and still costs nothing extra
unless a response actually needs the room (Anthropic bills by tokens
generated, not the cap).

### 2. More time and memory for a bigger/slower crawl
`analyzeReport`'s `timeoutSeconds` raised from 480 to **540** — the
actual ceiling Cloud Functions v2 allows for an event-driven (Firestore-
triggered) function; there's no higher number to configure here, this
*is* the real maximum, confirmed against Google's own published quotas
rather than guessed. `memory` raised from 1GiB to **2GiB**. The crawl
itself stays bounded regardless of real site size (`MAX_CRAWL_PAGES`
caps it at 100 pages either way), but a bigger site's pages tend to be
heavier — more on-page text and images per page, slower server
responses — so the same 100-page cap can take meaningfully longer
wall-clock time, and hold meaningfully more HTML/extracted text in
memory at once, on a large site than a lean one.

### 3. A safety net for the failure mode headroom can reduce but never eliminate
This is the one genuinely new mechanism this round, not just a bigger
number. However much timeout/memory headroom exists, a process can
still be killed by the platform itself — an out-of-memory kill, or the
hard `timeoutSeconds` ceiling being hit mid-execution. Both terminate
the function from *outside* its own JavaScript, so `analyzeReport`'s own
try/catch never runs, and the line that would write `status: "failed"`
never executes. Before this round, that left a report stuck in
`"queued"` forever: no error, no explanation, and no way to retry, since
the "Retry analysis" button (Round 90) only appears once a report's
status is `"failed"`.

**Fix:** new scheduled function `cleanupStuckReports` (`functions/index.js`,
next to the existing `resetMonthlyUsage`), running every 15 minutes —
comfortably longer than the 9-minute hard ceiling, so it can never touch
a report that's still genuinely in progress. It sweeps any report still
`"queued"` past 15 minutes into `"failed"`, with an honest explanation
("This report got stuck and never finished... No credit was used — use
Retry analysis to try again"), which hands the customer the free retry
they'd otherwise never get. Added the composite Firestore index this
needs (`status` ASC + `createdAt` ASC) to `firestore.indexes.json`.

### Why not just raise MAX_CRAWL_PAGES too
Deliberately left at 100. A bigger real site doesn't need a bigger
*sample* to audit well — the crawl is a representative sample either
way — and raising it would scale crawl time, DataForSEO cost, and
Claude's input tokens directly with real site size, reintroducing
exactly the kind of unbounded cost/time growth the other fixes this
round are trying to bound. The three changes above make the existing
100-page cap reliable on a bigger site; they don't make the cap bigger.

### Verification
`node --check` passes on `functions/index.js`; `firestore.indexes.json`
validated as well-formed JSON, and its new index's field order (equality
field `status` before range field `createdAt`) checked against
`cleanupStuckReports`'s actual query shape — Firestore requires that
order for a composite index to satisfy an equality + range query, and
getting it backwards would silently fail to match at query time rather
than erroring at deploy time. `timeoutSeconds: 540` confirmed against
Google's own published Cloud Functions quotas as the real max for an
event-driven function (rather than assumed) — asking for more than that
would fail to deploy. `cleanupStuckReports` itself mirrors the existing,
already-shipped `resetMonthlyUsage` scheduled function's query-then-
batch-write pattern, so it's not new *shape* of code, just a new
schedule and query; no live Firestore emulator available in this
sandbox to run it end-to-end, so this one is verified by code review and
pattern-matching against that existing, working function rather than an
executed test — flagging that honestly rather than claiming a test that
didn't happen.

**Needs a Cloud Functions deploy** — `functions/index.js` changed
(`max_tokens`, `timeoutSeconds`, `memory`, new `cleanupStuckReports`
export) and `firestore.indexes.json` changed (new composite index —
deploy that too, e.g. `firebase deploy --only firestore:indexes,functions`,
since a new scheduled function querying against an index that hasn't
been built yet will error until the index finishes building on
Firestore's side, which can take a few minutes after deploy for an
existing collection with data in it).

## Round 95 — Every outbound fetch in the whole pipeline had no timeout at all

Explicit follow-up ask: not just "fix it for this one bigger client," but
make report generation actually reliable in general. Round 94 raised
ceilings (tokens, time, memory) for the specific failure that had
already happened twice. This round is the systemic version of that
same question: what ELSE, across every site this tool will ever be
pointed at, could still fail — not just the sites already seen.

### What an audit of every outbound request turned up
`functions/index.js` makes 17 separate outbound `fetch()` calls across
the pipeline — the site being audited, every crawled sub-page,
robots.txt/llms.txt/sitemap/canonical checks, RDAP, PageSpeed, CrUX, and
DataForSEO. Every single one of them used Node's native `fetch()` with
**no timeout at all** — Node's fetch has none by default. A server that
accepts a connection and then simply never responds (not an error,
not a rejection — nothing) would hang that request indefinitely. The
worst case was the very first one: `extractSignals`'s fetch of the
site's own homepage, which every later step (crawl, PageSpeed, Google
data, Claude scoring) depends on — a single slow or half-broken site
could silently burn the entire function's time budget stuck on one
request, with nothing to show for it until the outer timeout finally
killed the whole thing (which, before Round 94's `cleanupStuckReports`,
meant the report stayed "queued" forever with no explanation at all).

This wasn't specific to callmaxicab.com.au or any one site — it's the
kind of gap that only ever shows up as "this particular site failed,"
one site at a time, right up until the fix addresses the actual pattern
instead of the individual symptom.

### The fix
New shared helper, `fetchWithTimeout(url, options, timeoutMs)`
(`functions/index.js`, defined near the top, using the standard
`AbortController` pattern for cancelling an in-flight `fetch`) — all 17
call sites now route through it, each with a timeout sized to what that
call actually needs (10-15s for quick reachability checks like
robots.txt/llms.txt/asset checks; 25s for the DataForSEO and CrUX API
calls and the main site fetch; **45s for PageSpeed specifically**, since
it genuinely runs a real Lighthouse audit server-side and is legitimately
the slowest call in the whole file — a shorter timeout there would have
falsely killed calls that were actually about to succeed).

The most consequential call site — `extractSignals`'s fetch of the site
being audited — got more than just a timeout: a new `fetchSiteHomepage()`
wrapper retries once (after a short delay) on a network-level failure
before giving up, since most real-world failures here are transient (a
cold-start delay, a brief connection blip) and retrying once is cheap
insurance against failing an entire report over something that would
have worked a few seconds later. It also now checks `res.ok` explicitly
— previously, a site responding with a 404/500/503 error page would be
silently analyzed as if it were the real site (fabricating a report
about an error page's content), rather than failing with a clear,
specific reason. Failures here are all still worded as reasons the
customer can act on ("the site took too long to respond," "couldn't
connect to the site," "the site responded with HTTP 503") instead of
Node's raw, unhelpful `fetch failed`.

Also added a timeout to `fetchBasicSignals` (the per-crawled-page
fetch) specifically because it runs inside `crawlInternalPages`'s
concurrent batches of 5 — one hung page there could previously stall
its entire batch indefinitely (`Promise.all` waits for the slowest
member), and on a full 100-page crawl (20 batches) that could add up to
real dead time even though a single page *failing outright* was already
tolerated gracefully.

### Verification
`node --check` passes on `functions/index.js`. Wrote an isolated unit
test (a copy of `fetchWithTimeout`/`fetchSiteHomepage` with `global.fetch`
mocked, not a live network call) covering 6 cases: a normal fast
response, a fetch that never resolves (confirmed it aborts at the
configured timeout and is flagged `isTimeout`), a genuine DNS/network
error passing through untouched, the retry path succeeding on its
second attempt, both attempts failing with a network error (confirmed
the wrapped, readable message), and both attempts timing out (confirmed
the timeout-specific message). Grepped the whole file afterward to
confirm zero raw `fetch(` calls remain outside the helper itself — all
17 original call sites converted, none missed.

**Needs a Cloud Functions deploy** — `functions/index.js` changed
(new `fetchWithTimeout`/`fetchSiteHomepage` helpers, and every one of
the file's 17 outbound fetch call sites). No frontend files touched
this round, so no cache-bust bump.

## Round 96 — Explicit ask: give reports a real 10-20 minute time budget instead of a hard 9-minute wall

### The ask
"one more things make sure it fetch all the details give proper time
(10 to 20 min if take just give it) for all the reports and api to
catch the full reports and more thing." Rounds 93-95 raised every
config knob that could be raised on the existing pipeline (Claude's
`max_tokens`, the function's `timeoutSeconds`/`memory`, per-fetch
timeouts) — but `timeoutSeconds` was already sitting at 540 seconds
(9 minutes) as of Round 94, and that isn't a number that can just be
raised further: it's the actual, documented hard ceiling Cloud
Functions v2 enforces for an **event-driven** function (one triggered
by a Firestore document write, which is what `analyzeReport` has
always been). No config change gets an event-driven function past
540 seconds — the only way to get the requested 10-20 minute window
was to change *what kind* of function runs the pipeline.

### What changed
Split `analyzeReport` into two functions instead of one:

- **`analyzeReport`** (still the `onDocumentCreated` Firestore
  trigger) is now thin: it does the existing URL-safety check, then
  hands the report off to a Cloud Tasks queue and returns. No slow
  work happens here anymore, so it finishes in well under a second
  and can't itself time out.
- **`analyzeReportTask`** (new — a Cloud Tasks *task queue* function,
  `onTaskDispatched` from `firebase-functions/v2/tasks`) now runs the
  entire pipeline that used to live inline in `analyzeReport`: the
  crawl, PageSpeed, DataForSEO backlinks, domain/SSL health, every
  Google Search Console/Analytics call, and the final Claude scoring
  call — completely unchanged logic, just moved. Task queue functions
  are allowed up to **1800 seconds (30 minutes)** — confirmed against
  Firebase's own quotas doc — so `analyzeReportTask` is configured
  with `timeoutSeconds: 1200` (20 minutes: the top of the window the
  request asked for, with real headroom left below the platform's
  actual ceiling).

Two details that would have quietly undermined this if left as
defaults:

1. **Cloud Tasks' own dispatch deadline.** Independently of a task
   queue function's `timeoutSeconds`, Cloud Tasks enforces its own
   per-attempt "dispatch deadline" on the HTTP call it makes to
   invoke the function — and that defaults to **10 minutes**, not 20.
   Left alone, a genuinely large site's report would have been
   marked `DEADLINE_EXCEEDED` by Cloud Tasks at the 10-minute mark
   even though the function itself was still legitimately running
   toward its real 20-minute limit — the exact failure mode this
   whole change exists to prevent, just moved one layer up. Fixed by
   explicitly setting `dispatchDeadlineSeconds: 1200` on the
   `queue.enqueue()` call so Cloud Tasks' deadline matches the
   function's own.
2. **`retryConfig.maxAttempts` pinned to 1.** Cloud Tasks retries a
   task automatically by default on failure. `analyzeReportTask`
   already catches its own errors and writes `status: "failed"` with
   an explanatory message so the customer sees it and can hit "Retry
   analysis" themselves — an automatic silent retry on top of that
   would risk a second full analysis (and a second set of paid
   PageSpeed/DataForSEO/Claude calls) running invisibly after a
   transient failure, with no record of it having happened.

Also updated `cleanupStuckReports` (Round 94's scheduled sweep for
reports stuck in `"queued"` from a hard kill that bypasses the
function's own try/catch): its cutoff was 15 minutes, sized against
the old 9-minute ceiling. With `analyzeReportTask` now legitimately
allowed to run up to 20 minutes, that 15-minute sweep would have
started marking genuinely in-progress large-site reports as "failed"
out from under them. Raised the cutoff to 25 minutes — comfortably
past the new 20-minute ceiling — so it still catches true stuck
reports without ever touching one that's still honestly working.

Also updated the "still working" progress page (`report-render.js`)
with two more escalating status messages at 10 and 15 minutes, so a
report that legitimately uses the new longer window still reads as
active progress instead of starting to feel broken once it passes
the messaging Round 92 had only tuned up to 6 minutes.

### Why not just raise `MAX_CRAWL_PAGES` or fetch even more per page?
Not part of this ask, and the same reasoning from Round 94 still
holds: a bigger time budget makes the *existing* fetch work
(crawl, PageSpeed, Google data, DataForSEO) reliably complete instead
of racing a clock, it doesn't mean the crawl sample itself should get
bigger — that would scale cost and per-report Claude token usage
with real site size for no proportional gain in audit quality. What
this round targets specifically is "make sure it fetch all the
details ... give proper time" — i.e., let everything that was already
supposed to be fetched actually finish fetching, not add more to fetch.

### Verification
`node --check` passes on `functions/index.js`. Since this environment
has no `node_modules` installed for the project (only used for
`node --check`, never for running requires), independently verified
the exact import paths and config shapes against a real, separately
installed copy of `firebase-functions@5.1.1` / `firebase-admin@12.1.0`
(the versions pinned in `functions/package.json`): confirmed
`require("firebase-functions/v2/tasks")` exports `onTaskDispatched`,
confirmed `require("firebase-admin/functions")` exports `getFunctions`
with a working `.taskQueue()`, and ran both `onTaskDispatched(...)`
and `onDocumentCreated(...)` against this round's exact config objects
to confirm neither throws on an invalid/unknown option before this
ever reaches a real deploy. Also confirmed via Google's Cloud Tasks
REST reference that the default `dispatchDeadline` really is 10
minutes (not 20+), which is what surfaced the fix described above —
this wasn't guessed, it was checked, since getting it wrong would
have silently reintroduced the exact bug this round sets out to fix.

**Needs a Cloud Functions deploy.** This one is a bigger deploy than
prior rounds' config tweaks: it adds a brand-new function
(`analyzeReportTask`) of a type (`onTaskDispatched`/Cloud Tasks) not
previously used anywhere in this project, so the first deploy after
this change will provision a new Cloud Tasks queue for it
automatically (`firebase deploy --only functions` handles this on its
own — no manual Cloud Tasks setup needed, but it's worth knowing this
deploy does more than update existing function code). Frontend
cache-bust bumped `?v=85` → `?v=86` (`report-render.js` changed).

## Round 97 — A "How to fix" button on failures, and real file names instead of category summaries everywhere PageSpeed was shallow

### The ask
"work on the the reports add suggestion on error and give steps how to
fix like a button 'How to Fix' then genrate an answer for better api
credits saves did you get, also i see reports details are not deep you
just giving overview of the reports which is not our goal our goal is
deep reporting and correct things example in the page speed you just
give overview of the report no the extact point of like in lcp not
give the file names and other thing so in all section add deep
reporting." Two separate asks: (1) a "How to Fix" button on a failed
report, generated without spending extra API credit; (2) PageSpeed
(and, by the same standard, every Lighthouse-sourced section) naming
the actual file/element responsible instead of only a category-level
summary — the explicit example given was LCP not naming the file.

### Part 1 — "How to fix" on a failed report, at zero extra API cost
A failed report already showed the raw error message and a "Retry
analysis" button. Added a "How to fix" expander (`report-render.js`,
a plain `<details>` — the same zero-JS expand pattern already used for
every checklist finding) that shows 2-4 concrete, plain-language next
steps for that specific failure.

The "better API credits saved" part of the ask is the important
constraint here: this is matched **entirely client-side**, against the
`errorMessage` string already sitting on the report doc (a small,
static `ERROR_FIX_GUIDE` pattern list — the same zero-cost approach
this file already uses for `HOW_TO_FIX` tips on individual checklist
findings, just applied to a whole-report failure for the first time).
No new Claude call, no new API request of any kind — clicking the
button costs nothing beyond what already loaded with the page. Covers
every real failure message this pipeline actually produces (checked
against the literal strings in `functions/index.js`: URL rejected,
site timeout, connection failure, HTTP 4xx/5xx from the site itself,
PageSpeed/DataForSEO hiccups, the Claude output-token-limit and
invalid-JSON errors, a stuck/killed report, and a queueing failure),
each with its own specific steps, plus a sensible generic fallback for
anything unmatched.

### Part 2 — Deep reporting: name the actual file, not just the category
Audited every Lighthouse-sourced section against the explicit LCP
example. The root cause: `getPageSpeed()` was already reading each
Lighthouse audit's `title`/`description`, but Lighthouse's own
`details.items` array — which names the SPECIFIC file or element
responsible, sitting in the exact same already-fetched response — was
being read for exactly one thing (the LCP node's snippet) and dropped
everywhere else. Fixed by adding one shared helper,
`auditFiles(audit)`, that pulls the real per-item detail out of any
Lighthouse audit (a resource-list audit like "properly size images" or
"eliminate render-blocking resources" has `item.url` + `wastedBytes`/
`wastedMs`; an element-list audit like "image alt text" or "color
contrast" has `item.node.snippet`/`selector` instead) — then wired it
into every place a Lighthouse audit becomes a report finding:

- **`opportunities`** (the "Biggest speed wins" list) — each now
  carries a `files` array of the actual file(s) Lighthouse flagged,
  with their real KB/ms cost (e.g. "Properly size images" now expands
  to "hero-banner.jpg — ~450KB — ~1200ms", not just the category name).
- **`diagnostics`** — same `files` array added.
- **`lcpElement`** — the exact ask. Added `lcpImageUrl`, read from
  Lighthouse's own "prioritize-lcp-image"/"preload-lcp-image" audits
  (a different pair of audits than the node-detail one already read,
  same already-fetched response) — this is what actually answers
  "which file is my LCP", not just "the LCP element is an `<img>`".
- **`accessibilityIssues`/`bestPracticesIssues`/`seoIssues`**
  (`failingAudits()`) — same `files` array added, so an accessibility
  finding like "Image elements do not have `[alt]` attributes" now
  names which image(s), not just the audit title.

`report-render.js` updated to actually show this new detail: the LCP
card now prints the LCP file's URL directly; "Biggest speed wins" now
expands each item into its specific file list; the diagnostics and
Lighthouse-category (Accessibility/Best Practices/SEO) findings now
expand into the same file/element list via the existing
`expandableFinding()` component (given a new optional `affectedLabel`
param so it reads "3 files" instead of "3 pages" where that's the
more honest word for what's listed).

Also updated `SYSTEM_PROMPT` (the instructions Claude itself gets for
scoring the 7-category checklist) to explicitly require citing this
same new file-level data in its own findings text for Technical SEO/
On-Page/Accessibility items, and to name the actual duplicate-title/
description URLs (already present in `crawl.duplicateTitles`/
`duplicateDescriptions` — was already being computed, just never
required in the prompt) instead of only a count. No prompt-plumbing
change was needed to get this data to Claude at all — `pageSpeed` is
already passed into the prompt wholesale via
`JSON.stringify(signals, ...)`, so the new `files`/`lcpImageUrl` fields
flow through automatically; the fix here was making Claude actually
required to use them.

Sections deliberately left as-is this round: backlinks, domain/SSL
health, and the Google Search Console/Analytics sections already cite
real specific numbers (referring domains, actual keyword/page rows,
actual expiry dates) rather than vague summaries — they didn't have
this round's specific failure mode (a category title with no
underlying specific evidence). Crawl-based findings (duplicate titles/
descriptions/H1s, broken links, site-wide page issues) already listed
the actual affected URLs before this round.

### Verification
`node --check` passes on both `functions/index.js` and
`report-render.js`. Wrote two isolated unit tests (no network, no
Firebase): one exercises `auditFiles()` against 7 realistic Lighthouse
audit shapes (a resource-list opportunity with KB+ms, an element-list
audit falling back to `node.snippet` then `node.nodeLabel`, an audit
with no `details.items` at all, a null audit, the `limit` cap, an item
with no identifiable name being skipped rather than crashing, and a
very long snippet getting truncated) — all 7 passed. The second tests
`findErrorFix()` against the 9 literal error-message strings actually
present in `functions/index.js` today (grepped for every `throw new
Error(...)`/`errorMessage:` call site) plus one deliberately unmatched
message — all 10 routed to the correct guidance (9 specific matches +
1 correct fallback to the generic guide).

**Needs a Cloud Functions deploy** — `functions/index.js` changed
(`auditFiles()` helper, `opportunities`/`diagnostics`/`failingAudits`/
`lcpElement` all extended, `SYSTEM_PROMPT` updated). Frontend
cache-bust bumped `?v=86` → `?v=87` (`report-render.js` changed).

## Round 98 — Extended Round 97's "How to fix" + deep-reporting pattern to every standalone tool, not just the main report

### The ask
"work on this for all tools and all reports" — a direct instruction to
generalize Round 97's two fixes (a "How to fix" button on failures, and
naming specifics instead of vague overviews) beyond the main SEO audit
report to the 13 standalone Live Data tools (Domain Overview, Keyword
Gap, Backlink Gap, Compare Domains, Referring Domains, Top Pages,
Keyword Overview, Keyword Magic Tool, Keyword Strategy Builder,
Backlink Audit, Organic Rankings, Topic Research, Ad Research) — which
had neither before this round.

### Auditing what was actually missing
Every one of those 13 tool pages follows an identical pattern: a
`setStatus(msg, isError)` helper that just set `.textContent` to
`err.message` (or a `data.reason` string) on failure, with nothing
actionable attached — the exact shallow-error problem Round 97 fixed
for the main report, just never applied to the tools. On the backend
side, checked whether these tools could throw an opaque, unhelpful
"internal" error that hides the real cause (Cloud Functions v2's
`onCall` converts any uncaught non-`HttpsError` exception into a
generic `INTERNAL` error for the client, by design) — confirmed they
can't: every DataForSEO call already routes through the shared
`dataForSeoPost()` helper, which catches everything itself and returns
`{ ok: false, reason }` rather than throwing, so the only errors these
tools actually surface are `HttpsError`s with real, specific messages
(not signed in, missing input, over quota) plus the occasional
`data.reason` when a lookup succeeds but has nothing to show. No
backend change was needed for this — the gap was entirely in how the
frontend displayed those messages.

### What changed
Added two shared, zero-extra-API-cost helpers to `ui-helpers.js`
(reusable across every tool page, avoiding 13 copies of the same
logic):

- **`toolErrorHtml(err)`** — same idea as `report-render.js`'s
  `ERROR_FIX_GUIDE` from Round 97, generalized for tool-call failures:
  matches `err.message` against a static pattern list (not signed in,
  over quota, bad/missing input, provider rate-limited, provider had a
  server error, genuinely no data on file, timeout, network drop,
  internal) and renders the message plus an expandable "How to fix"
  with 1-3 concrete next steps — entirely client-side, no new Claude/
  DataForSEO/Google call, so clicking it costs nothing.
- **`unavailableNote(reason, fallback)`** — for the other case: the
  call succeeded but a specific data source had nothing (e.g. Domain
  Overview's backlink panel when a domain has no backlink data). Adds
  one plain-language next-step line under the existing reason text,
  using the same pattern list.

Wired into all 13 tool pages: every `setStatus(err.message || "...",
true)` catch-block call now reads `setStatus(toolErrorHtml(err), true)`,
and every `data.reason ||` fallback in a catch block does the same
wrapped in a `{ message }` object so each tool's own specific fallback
text is preserved. `setStatus()` itself now sets `.innerHTML` instead
of `.textContent` (safe here — every call site passes either a static
string or output already escaped inside `toolErrorHtml`/
`unavailableNote`, never raw interpolated user input). Also swapped
the four sub-section "no data available" spots that already existed
before this round with matching reason text (Domain Overview's
organic/paid/backlink/keyword panels, Keyword Gap's shared/unique
keyword sets, Backlink Gap's referring-domain list, Backlink Audit's
summary) over to `unavailableNote()` for the same one-line next-step
treatment.

Extended the same treatment to the two remaining "unavailable" spots
inside the main report itself that Round 97 didn't touch (it only
handled a whole-report *failure*, not a section coming back
`available: false` while the rest of the report renders fine):
Core Web Vitals unavailable and Backlink data unavailable now each
show one extra line from the existing `findErrorFix()` guide (Round
97) under the reason text. Google data unavailable was left as-is —
it already links straight to the Profile page to connect it, which is
more actionable than a generic tip would be.

Left untouched on purpose: Compare Domains' per-domain unavailable
cells already show "—" plus a footnote naming the actual reason per
domain — that's already the specific/actionable form Round 97 asks
for, not the shallow pattern being fixed here.

### Verification
`node --check` across every changed file (`ui-helpers.js`,
`report-render.js`, and all 13 tool pages) — all pass. Two isolated
unit tests (no DOM, no network): one re-verifies `findErrorFix()`
against real `functions/index.js` error strings (unchanged from Round
97, still passing); a new one tests the tool-error pattern list
against 13 real `HttpsError`/reason messages this codebase's tool
functions actually produce (grepped from every `HttpsError(...)` call
site plus `dataForSeoPost()`'s own reason strings) — all 13 routed to
the correct guidance category, plus a correct fallback for an
unmatched message.

**Needs a Cloud Functions deploy — actually, this round, it doesn't.**
No `functions/index.js` changes were needed (see "Auditing what was
actually missing" above) — this was a frontend-only fix. Cache-bust
bumped `?v=87` → `?v=88` (15 frontend JS files changed: `ui-helpers.js`,
`report-render.js`, and all 13 tool pages).

## Round 99 — Same ask repeated ("work on this for all tools and all reports") — closed the remaining pages Round 98 missed

### The ask
Identical instruction to Round 98's. Round 98 covered the 13
standalone DataForSEO/keyword/backlink tools and 2 spots in the main
report — but a few pages that are just as much "a tool" or part of
"a report" hadn't been touched yet: report creation (Dashboard), the
Live Data hub (a 14th on-demand lookup, distinct from the 13 individual
tool pages), the Content Analysis tool (SEO Writing Assistant), and
`report-detail.js` itself — the report page's own actions (weekly
tracking, sharing, saving a note, retrying a failed report, and the
AI Citation Check, which is the one action anywhere in this app with
a real, billed per-click cost).

### What changed
Same `toolErrorHtml()`/`unavailableNote()` treatment from Round 98,
extended to:
- **`dashboard.js`** (creating a report) — the client-side quota
  pre-check and the `createReport` catch block.
- **`live-data.js`** (the Live Data hub — Search Console/Analytics/
  Business Profile/backlinks in one combined lookup, the 14th tool
  Round 98's file-by-file sweep skipped since it isn't named like the
  other 13) — the empty-domain check and the `getLiveGoogleData` catch
  block.
- **`seo-writing-assistant.js`** (Content Analysis, calls
  `analyzeContent`) — its catch block.
- **`report-detail.js`** — all five of its own actions: track/untrack,
  share, save note, retry a failed report, and the AI Citation Check.
  The last one got a dedicated new `ERROR_FIX_GUIDE` entry (in
  `ui-helpers.js`) specific to it, rather than falling through to the
  generic message — since it's the one action in this app that spends
  real money per click, a failure there deserves an honest, specific
  note (this failed before returning a result, so it's very unlikely
  to have used up any meaningful part of that cost) instead of the
  same generic "try again" every other tool gets.

Also added **`toolErrorPlainTip(err)`** to `ui-helpers.js` — a
plain-text (no HTML) one-line version of the same guidance, for the
two remaining spots that use a native `alert()` dialog rather than an
in-page status box (`report-detail.js`'s PDF export failure, and
`reports.js`'s retry-from-the-list-page failure) — `alert()` can't
render the `<details>` expander the other spots use, so this trims the
guidance to the single most useful next step instead.

Swept the rest of the codebase for any remaining bare
`err.message || "..."` display pattern to make sure nothing else was
missed: only `profile.js` (account/password/GA-property settings)
still has it, left as-is deliberately — account settings aren't a
"tool" or a "report" in this product's own terms, and its errors
(a wrong password, a duplicate email) are usually self-explanatory
enough that a "how to fix" expander would be noise, not help.

### Verification
`node --check` across every changed file, plus a full sweep of all 33
frontend JS files (`for f in *.js; do node --check "$f"; done`) — all
pass. Re-ran Round 98's isolated error-guide test (still 13/13) and
added 3 new cases for the AI-citation-specific pattern — all pass.
Grepped the whole `frontend/js/` directory afterward for
`err.message ||` to confirm only the deliberately-excluded
`profile.js` spots remain.

**No Cloud Functions deploy needed** — frontend-only again. Cache-bust
bumped `?v=88` → `?v=89` (7 more frontend JS files changed:
`ui-helpers.js`, `dashboard.js`, `live-data.js`,
`seo-writing-assistant.js`, `report-detail.js`, `reports.js`, plus the
cache-bust bump itself touching every file's import lines).

## Round 100 — Content inventory was a flat list (title/url/word count only); asked for a real per-page rating and deeper content identification

### What the user asked for
A screenshot of a live report's Content tab (a 19-page site) showing
the "Content inventory" card: 4 stat tiles, a word-count chart, a
status-code chart, and a flat list of pages with nothing but title,
URL and word count — no score, no verdict, no "why." Ask: "give proper
reporting proper rate for each page also work on more advance
reporting and add more data for the content workon the content
identifications and more things."

### The gap
The backend already computed almost everything needed to rate a page
— `duplicateTitles`, `duplicateDescriptions`, `duplicateH1s`,
`orphanPages`, `nearDuplicatePairs`, `metaRefreshPages`,
`placeholderContentPages`, `missingH1Pages`/`multipleH1Pages`,
`imagesMissingDimensions` — but every one of these lived in its own
separate site-wide list, cross-referenced nowhere against the
individual page. A page could be a duplicate-title offender, an
orphan, AND thin content at once, and the Content inventory card would
still just show its word count with no indication anything was wrong
short of digging through three other cards. There was also no content
*type* — a 90-word Contact page and a 90-word Blog post were judged
identically, when only one of those is actually a problem.

### Fix
**`functions/index.js`, inside `crawlInternalPages()`** — added two
new functions and wired them over every crawled page:

- `classifyPageType(url, title)` — regex classification against the
  URL path and title into Homepage / Blog & Article / Category &
  Archive / Product / Service / Contact / About / Legal / FAQ / Other
  page. No API call — pure string matching.
- `scoreContentPage(p)` — a deterministic 0-100 score per page,
  starting at 100 and subtracting fixed points for each real signal
  already computed elsewhere in this same function: thin content (-35
  under 100 words, -20 under 300), missing/duplicate/bad-length title
  (-15/-10/-5), missing/duplicate meta description (-10/-8),
  missing/multiple/duplicate H1 (-10/-5/-5), noindexed (-20),
  placeholder content (-20), likely client-side-rendered (-10), images
  missing alt text (-2 each, capped at -10), images missing
  width/height (-1 each, capped at -5), orphan page (-10),
  near-duplicate content (-10), meta-refresh redirect (-5). A failed
  fetch or 4xx/5xx page scores a flat 0. Returns the score, a
  `contentIssues` array naming exactly what's wrong, and the
  `pageType`.
- Every page in `pages` gets `Object.assign(p, scoreContentPage(p))`,
  and `avgContentScore` (the site-wide average, excluding errored
  pages) is added to the function's return value alongside the
  existing per-site lists.

**New signal that was silently being dropped:** `fetchBasicSignals()`
already computes `imagesMissingAlt` for the homepage (inside
`extractSignals`) but it was never attached to the homepage's own
entry in `pages`, and never computed at all for the other 99 crawled
pages. Added `imagesMissingAlt` to `fetchBasicSignals()`'s return
value (a one-line `$("img").filter(...)` count, same pattern as the
existing `imagesMissingDimensions`) and to the homepage's initial
`pages` array entry, so it's now available — and scored — for every
page, not just the homepage.

**`crawlForPrompt`** (in `analyzeReportTask`) — the beyond-the-limit
page-trimming logic now keeps `contentScore`, `pageType` and
`contentIssues` on every trimmed page object (previously trimmed pages
kept only url/title/wordCount/status), so Claude's report-writing pass
sees the score and issues for every page, not just the first N.

**`SYSTEM_PROMPT`** — Content Strategy category bullet extended to
tell Claude to use `crawl.pages[].contentScore`/`pageType`/
`contentIssues` and `crawl.avgContentScore` directly, naming the
actual lowest-scoring pages and their specific issues instead of "some
pages need work" — and to calibrate expectations by `pageType` (a low
word count on a Legal or Contact page is normal; the same count on a
Blog/Article page is a real problem).

**`frontend/js/report-render.js`** — `renderContentInventory()`
rewritten:
- Stat row gains an "Avg. content score" tile (color-coded via new
  `contentScoreColor()`: green ≥80, amber 50-79, red <50) and a "Thin
  pages" tile.
- New chart: a content-score distribution bar chart (Poor/Needs
  work/Good/Excellent buckets), added via
  `renderContentInventoryCharts()`.
- The page list is now sorted worst-score-first (not crawl order), and
  each row shows a colored score badge, a page-type pill, and — when
  the page has issues — an expandable list of exactly what's wrong,
  each issue followed by its existing `HOW_TO_FIX` tip where one
  exists (reusing the same fix-tip lookup already used elsewhere in
  this report).
- `HOW_TO_FIX` gained 8 new entries so the new issue strings (thin
  content, noindexed, placeholder content, orphan page, near-duplicate
  content, client-side rendering, meta-refresh, missing image
  dimensions) all resolve to an actual fix tip instead of showing with
  no guidance.

### Verification
`node --check` on both changed files. Isolated unit test
(`test-round100.js`, backend logic copied verbatim, no live calls) —
16 assertions across 7 scenarios: a clean page scores exactly 100; a
thin/titleless/no-H1/noindexed page stacks to the correct score (10)
with the correct issue count; duplicate title/description/H1 flags and
deductions combine correctly (77); an errored page and a 404 page both
score exactly 0; a page with every possible deduction stacked
confirms the score clamps at 0 and never goes negative;
`classifyPageType()` correctly classifies 7 representative URL/title
combinations; the images-missing-alt deduction is confirmed capped at
10 points even with 50 affected images. All 16 passed.

### Needs a Cloud Functions deploy
Yes — `functions/index.js` changed (`fetchBasicSignals`'s new
`imagesMissingAlt` field, the new `classifyPageType`/
`scoreContentPage` functions and their wiring, `avgContentScore`, the
`crawlForPrompt` trimming update, and the `SYSTEM_PROMPT` change). New
reports generated after deploy will carry per-page scores; reports
generated before the deploy keep their old Content inventory shape
until re-run.

Cache-bust bumped `?v=89` → `?v=90` (`report-render.js` changed;
every frontend file's import line updated to match).

## Round 101 — "work more on the content section": readability, heading structure, internal-link equity, canonical and schema checks added to every page's score

### What this round adds
Round 100 gave every crawled page a 0-100 score from signals that were
already being computed but never cross-referenced per page. This round
adds real signals that weren't being captured per page at all yet —
mirroring the same gap: each one already existed for the homepage only
(inside `extractSignals()`), via a genuine second implementation that
had drifted out of sync with the rest of the crawl, and was invisible
for every one of the other 99 pages in a typical crawl.

**New per-page signals** (`fetchBasicSignals()` in `functions/index.js`,
now computed for every crawled page, not just the homepage):
- **Readability** — a real Flesch Reading Ease score (reusing the exact
  `computeReadability()` helper the homepage already used), not a
  guess — `fleschScore`, `level` ("easy to read" → "difficult to
  read"), `avgWordsPerSentence`.
- **Heading structure** — `h2Count`/`h3Count`, so "no subheadings on a
  long page" is a real, checkable finding instead of only ever
  checking for H1s.
- **Structured data** — `hasStructuredData` + the actual `@type`s
  present (a lighter, per-page version of the homepage's own
  structured-data check — no extra fetch, just parses the same JSON-LD
  `<script>` tags already in the fetched HTML).
- **Canonical tag** — the resolved `canonicalUrl` and whether it
  `canonicalMismatch`es the page's own URL (a zero-extra-fetch check —
  unlike the homepage's canonical check, this doesn't verify the
  target actually resolves, since doing that for every crawled page
  would double the request count for no real benefit here).
- **Internal link equity** (`crawlInternalPages()`) — `internalLinksIn`:
  how many *other* crawled pages actually link to this one, tallied
  from the `outboundLinks` every page was already collecting. The
  existing `orphanPages` check only ever caught the zero case; this is
  the richer version of the same data — "only 1 page links here" is a
  real weak-linking problem an orphan check alone misses.

**`scoreContentPage()` extended** with five new deductions built on the
above: weak internal linking (-4, only for non-homepage pages with ≤2
inbound links, unless already flagged as a full orphan), a mismatched
canonical tag (-8), missing structured data specifically on a
Product/Service/FAQ page (-5 — a Legal or About page not having schema
isn't a real gap, so this only fires for page types where it actually
matters), no H2 subheadings on content over 300 words (-5), and a
difficult-to-read Flesch score under 30 on content over 300 words (-5)
— the last two deliberately gated to longer content only, since a
short Contact page not having subheadings or a high reading grade
isn't a real problem.

**`SYSTEM_PROMPT`** — Content Strategy bullet extended so Claude's own
narrative can cite readability, heading structure, internal-link
count, canonical status and structured data directly per page, with
the same pageType-aware calibration already added in Round 100.

**`frontend/js/report-render.js`**:
- Content inventory stat row gains three tiles: **Avg. readability**
  (color-coded — red under 30, amber under 50), **Weak internal
  linking**, and **No structured data** page counts.
- The lede line under the page list now names all the new signals the
  score is built from, not just Round 100's original set.
- `HOW_TO_FIX` — the existing `/structured data|schema/i`, `/canonical/i`,
  `/internal linking/i` and `/header tags|h1|h2|h3/i` patterns already
  matched the new issue strings with no changes needed; only the
  readability pattern needed widening (`/readability/i` →
  `/readability|difficult to read|flesch/i`) since "Difficult to read
  (Flesch score X)" doesn't contain the literal word "readability".

### Verification
`node --check` on both changed files. Isolated unit test
(`test-round101.js`, no live calls) — 10 assertions: weak-internal-
linking and canonical-mismatch deductions fire and score correctly;
missing structured data is flagged on a Product page but correctly
*not* flagged on a Blog page (pageType gating); missing H2s and poor
readability are both flagged on long content; both checks are
correctly skipped on short content (only the thin-content deduction
applies); the real `computeReadability()` scores simple short
sentences higher than dense jargon-heavy text; the `internalLinksIn`
tally from a small 3-page link graph comes out exactly right (0/1/2).
All 10 passed. Manually traced each new `contentIssues` string against
the `HOW_TO_FIX` pattern list to confirm it resolves to the intended
tip and not an earlier, wrong one.

### Needs a Cloud Functions deploy
Yes — `functions/index.js` changed (new per-page signals, five new
scoring deductions, `internalLinksIn` computation, `SYSTEM_PROMPT`
update). Reports generated after deploy carry the new signals; older
reports keep Round 100's shape until re-run.

Cache-bust bumped `?v=90` → `?v=91` (`report-render.js` changed; every
frontend file's import line updated to match).

## Round 102 — "work more on the content section" (third time): content freshness, keyword focus, and a page-type breakdown table

### What this round adds
Two more real signals that existed for the homepage only, plus one new
piece of reporting built purely from data already on every page:

**Content freshness** (`functions/index.js`) — `extractSignals()`
already builds a full `sitemapLastmods` map (url → the sitemap's own
`<lastmod>` date) but only ever exposed the single entry for the
homepage's own URL. That whole map is now returned and passed through
to `crawlInternalPages()`, which attaches `sitemapLastmod`/
`sitemapLastmodDaysAgo` to every crawled page, not just the homepage.
`scoreContentPage()` deducts 6 points when a page hasn't been updated
in over 2 years per the sitemap — but only for page types where
staleness is a real problem (Blog/Article, Product, Service, Category)
— a Legal, Contact or About page not changing in years is normal, not
a gap. A page whose sitemap entry has no `<lastmod>` at all gets no
deduction either way — an absent date isn't evidence the content is
stale.

**Keyword focus** (new `checkKeywordFocus()` helper, shared by both
`extractSignals()` and `fetchBasicSignals()`) — a page's title makes
an implicit promise about what the page is about; this checks whether
the page's own body content actually delivers on it, by extracting the
title's significant words (4+ letters, common stopwords excluded) and
checking what fraction of them actually appear anywhere in the body
text. Under 50% match with at least 2 significant title words present
scores -5 as "weak keyword focus" — usually a generic/templated title
that doesn't reflect the real page, or content that never gets to its
own stated subject. Pure string matching, no LLM call.

**Page-type breakdown table** (`frontend/js/report-render.js`,
`renderContentInventory()`) — a new table above the per-page list
aggregating the contentScore/pageType every page already carries (no
backend change needed for this part) into one row per page type: page
count, average score, and the single lowest-scoring page in that
group — sorted worst-average-first. Answers "how is the Blog doing
vs. the Product pages" at a glance instead of scanning the full ranked
list by eye.

Also extended: the "Every crawled page, rated 0-100 from..." lede
under the list now names all the new signals; `HOW_TO_FIX` gained a
`/keyword focus/i` entry and the freshness pattern was widened to also
catch "not updated in over" (not just the older, unused "content
freshness" phrasing).

### Verification
`node --check` on both changed files. Isolated unit test
(`test-round102.js`, no live calls) — 8 assertions: strong keyword
focus correctly not flagged; weak keyword focus correctly flagged with
the right matched/total counts; a title with too few significant words
skips the check entirely (avoids false positives on short titles like
"Home"); a stale Blog/Article page is deducted while an equally stale
Legal page is not (pageType gating); a page with no sitemap `<lastmod>`
at all gets no deduction; a page updated within 2 years gets no
deduction; the page-type breakdown aggregation correctly computes each
group's average and identifies its worst page, sorted worst-first. All
8 passed. Manually traced both new issue strings against `HOW_TO_FIX`
to confirm correct, non-conflicting matches.

### Needs a Cloud Functions deploy
Yes — `functions/index.js` changed (`sitemapLastmods` now returned in
full, `checkKeywordFocus()`, two new scoring deductions wired into
`scoreContentPage()`). Reports generated after deploy carry the new
signals; older reports keep their prior shape until re-run.

Cache-bust bumped `?v=91` → `?v=92` (`report-render.js` changed; every
frontend file's import line updated to match).

## Round 103 — Fixed a real bug: old reports were rendering as if every page scored 0

### What happened
The user shared a screenshot of a live report (the same one from the
Round 100 screenshot) after the last few rounds' frontend shipped: every
page badge showed "0", the content-score distribution chart put all 19
pages in the "Poor" bucket, "Weak internal linking" showed 18/19, and
"No structured data" showed 19/19 — reading as if the site's content
were uniformly broken.

It isn't. **This is a real display bug, not a site problem**: that
report was generated by the *backend* as it existed before Rounds
100-102's `functions/index.js` changes were ever deployed (this project
flags "Needs a Cloud Functions deploy" every round it changes that
file, but a deploy has to actually be run for the new fields to start
being computed). Its stored data has no `contentScore`, `pageType`,
`internalLinksIn`, or `hasStructuredData` on any page — those fields
are simply `undefined`. The new UI code, though, used `?? 0`/`|| 0`/
`!x`-style fallbacks everywhere (`p.contentScore ?? 0`, `p.internalLinksIn
|| 0`, `!p.hasStructuredData`), which all silently treat "field was
never computed" identically to "field was computed and is genuinely
bad." An old report got dressed up in the new UI and came out looking
like a disaster.

### Fix
`frontend/js/report-render.js`, `renderContentInventory()` — added one
explicit check: `hasScoring = crawl.pages.some(p => p.contentScore !=
null)`. This is a real presence check (`!= null`), not a truthiness
check, so it correctly tells "never computed" apart from "computed and
came out as 0" (a page really can legitimately score 0). Everything
scoring-dependent is now gated on it:
- The "Weak internal linking" and "No structured data" stat tiles
  don't render at all on a pre-scoring report (previously: every page
  falsely counted into both).
- The content-score distribution chart doesn't render (previously: a
  100%-"Poor" chart that wasn't measuring anything real).
- The page-type breakdown table doesn't render (pageType doesn't exist
  either on old data).
- Each page's score badge shows a neutral "—" in a muted gray, not a
  red "0" that reads as "this page failed" (previously: literally
  every page, including a perfectly good 1,666-word homepage, got the
  same alarming red 0).
- The page list keeps the crawl's own order instead of "sorting" by a
  fabricated all-zero score.
- A new one-line notice explains why: *"This report was generated
  before per-page content scoring existed... use Retry analysis to
  re-run it."* — pointing at the actual fix (re-running the report
  once the backend is deployed) instead of leaving it looking like an
  unexplained failure.

A report generated *after* the deploy is completely unaffected by any
of this — `hasScoring` is simply true and every existing Round
100-102 feature renders exactly as before.

### Verification
`node --check` on the changed file. Isolated unit test
(`test-round103.js`, no live calls, no DOM) — 8 assertions covering
both states directly against the extracted gating logic: a legacy
crawl object (no contentScore/hasStructuredData/internalLinksIn
anywhere) correctly reports `hasScoring: false`, zero (not 18/19 or
19/19) weak-linking/no-schema counts, and untouched page order; a
scored crawl object correctly reports `hasScoring: true` and correct,
real counts and sort order. All 8 passed.

### Needs a Cloud Functions deploy
No — this round is frontend-only (a display-logic fix for reports that
predate a deploy). **This is also a reminder that Rounds 100-102's
backend changes (per-page content scoring, readability, structured
data, canonical checks, content freshness, keyword focus) still need
that Cloud Functions deploy to actually take effect** — until it runs,
every report keeps showing the new legacy notice instead of real
scores, no matter how many more frontend rounds ship on top of it.

Cache-bust bumped `?v=92` → `?v=93` (`report-render.js` changed; every
frontend file's import line updated to match).

## Round 104 — Profile page: photo upload, real UI polish, a header nav bug fix, and a site-wide animation pass

### What was asked
"work on the profile section improve the ui, animations and logics, also
work more on the to connect, make like they can upload there logo and also
in when they click on the nav bar (account sections think) they will sent
to account section, work more on the animations effects and more things
in the whole project" — five things: better Profile UI, better animations
and logic on Profile, a logo/photo upload, clicking the header account
area should go to Profile, and more animation polish generally.

### 1. Clicking the header avatar/name now goes to Profile (real bug fix)
The header's avatar + name/email block (`.dash-user`, present on all 24
pages that use the dashboard shell) has never been a link anywhere in this
project — the only way to reach Profile was the sidebar. `dashboard-common.js`'s
`initDashboard()` now wraps the avatar and name/email block into a real
`<a href="profile.html">` (`wireAccountLink()`), done once in JS rather
than editing the header markup in 24 separate HTML files. It's a no-op on
the Profile page itself (nothing to link to when you're already there).
New `.dash-user-account` CSS gives it a hover pill and press feedback so
it now visibly looks clickable, not just is.

### 2. Profile photo / company logo upload (new feature)
This is a genuinely new subsystem — Firebase Storage wasn't used anywhere
in the project before this:
- **`storage.rules`** (new file) — each user can only write to their own
  `avatars/{uid}/` folder (checked against their real auth token, not
  trusted from the client), capped at 2MB, must actually be an image.
  Read is public (it's used as a plain `<img src>` in the header, same as
  before — nothing sensitive in a profile photo).
- **`firebase.json`** — now also points at `storage.rules`.
- **`frontend/js/firebase.js`** — exports a `storage` instance.
- **`frontend/js/dashboard-common.js`** — new exported `renderAvatar()`
  helper (photo if one exists, else the same initials-letter fallback as
  before) used by both the header avatar on every page and the Profile
  page's own larger avatar, so there's one implementation instead of two
  copies drifting apart.
- **`profile.html`** — the Account card now has a real avatar upload UI:
  a larger (76px) avatar with a camera-icon edit button overlaid on it,
  plus "Upload photo"/"Remove" text links.
- **`profile.js`** — validates the file client-side (must be an image,
  under 2MB) before ever uploading, shows an instant local preview via
  `URL.createObjectURL` while the real upload is still in flight, uploads
  to a timestamped path (`avatars/{uid}/logo-<timestamp>.<ext>`, so a
  cached CDN copy of the old filename is never an issue), saves the
  download URL to both the Firebase Auth profile and the Firestore
  profile doc, updates both the Profile page's own avatar and the header
  avatar immediately (no reload), and best-effort deletes the previous
  photo from Storage on replace/remove. A failed upload reverts the
  optimistic preview back to the real saved photo rather than leaving a
  stale local blob URL on screen.

### 3. Profile page UI and logic improvements
- **Dirty-state tracking on the Account form** — "Save changes" now
  starts disabled and only enables once a field actually differs from
  what was loaded, re-disabling after a successful save. (Careful with
  this project's own `.submit-btn:disabled` CSS, which shows a loading
  spinner and hides the label by default — that's meant for an in-flight
  request, not "nothing to save yet", so the idle-disabled state uses the
  existing `.is-done` class to keep the label visible and spinner-free;
  an actual in-flight save is unaffected and still spins as before.)
- **Success vs. error status styling** — `setStatus()` now takes a second
  argument and colors "Saved."/"Photo updated."/"Google account connected."
  in the existing `--pass` green rather than plain default text, so a
  successful save actually reads as a confirmation.
- **Connect Google button** shows "Redirecting…" (and disables itself)
  during the brief async gap before the OAuth redirect actually fires,
  instead of no feedback at all between click and leaving the page.
- **Connection list** — Search Console/Analytics/Business Profile each
  get their own small icon (magnifying glass / bar chart / map pin)
  instead of a bare "✓"/"·", so the three rows read as three distinct
  integrations rather than three identical list items.
- **Staggered card entrance** — the three Profile cards (Account, Plan,
  Connected data sources) now cascade in with a small delay each,
  reusing the same nth-child stagger pattern already used for table rows
  elsewhere in this project, rather than all three popping in at once.

### 4. Site-wide animation pass
Two additions that apply everywhere, not just Profile, since they're
general-purpose CSS/JS rather than page-specific:
- **`.findings-list .finding` now has its own staggered entrance
  animation** (same nth-child delay pattern) — this is the shared list
  component used for every checklist finding in the main report, every
  standalone tool's result list, and Profile's connection list, so one
  change reaches all of them.
- **A soft page-transition fade** (`dashboard-common.js`,
  `wirePageTransitions()`) — the dashboard shell now fades out for ~140ms
  before an internal link actually navigates, instead of the page just
  cutting away. Deliberately narrow: ignores modifier-key clicks
  (new-tab intent), `target="_blank"`, download links, mailto/tel/hash
  links, external links, and a link to the current page — only a real
  same-tab internal navigation gets the fade.

### Verification
`node --check` on every changed JS file. Isolated unit test
(`test-round104.js`, no live calls, no DOM) — 14 assertions: the
dirty-state check correctly identifies clean vs. changed field values;
the avatar file validator accepts a valid small image, rejects an
oversized one, rejects a non-image, and correctly treats exactly-2MB as
still valid (strict `>`, not `>=`); the page-transition link filter
correctly intercepts a plain internal link while correctly leaving alone
a ctrl-click, a `target="_blank"` link, a hash link, an external link, a
link to the current page, and a mailto link. All 14 passed. Manually
traced the `wireAccountLink()` DOM-wrapping sequence step by step against
the real header markup to confirm the final nesting is correct (this
part isn't covered by the Node test since it's real DOM manipulation).
Verified `profile.html`'s tag balance (div/section/form/button/ul/li all
matched) and confirmed `styles.css`'s braces stay balanced after the new
rules.

### Needs a deploy
**Two separate deploys, not one:**
- **Storage rules** (`firebase deploy --only storage`) — required before
  photo upload will work at all; Firebase Storage denies all access by
  default until `storage.rules` is deployed. This is new to the project
  (no `storage` target existed in `firebase.json` before this round).
- **No Cloud Functions changes this round** — everything else is
  frontend-only and takes effect on the next static-file deploy to
  Hostinger, same as any other frontend round.

Cache-bust bumped `?v=93` → `?v=94` (`profile.html`, `profile.js`,
`dashboard-common.js`, `firebase.js`, `styles.css` all changed; every
frontend file's import line updated to match).

## Round 105 — A real GSC bug fix, a genuine AI chat tool, and a full report-render audit

### What was asked
"even after connecting the google search console position tracking is
not working, work on the AI section which you have not made (for the
use claude ui like itself that i have attached the screen short also
add an side bars inside of that for past chats and other things also),
work more on the reporting section proprly i am still seeing multiple
reports are missing and some of that working but shows only a few chunk
of data not showing complete idea so working on this propely and make
thesse this perfect" — three things: fix Position Tracking staying empty
even with GSC connected, build the "AI" nav item into a real Claude.ai-
style chat tool with a past-chats sidebar, and fix report sections that
are missing or showing only partial data.

### 1. Bug fix: Position Tracking stayed empty even after connecting GSC
**Root cause found in `functions/index.js`**: every GSC-reading function
(`getTopQueries`, `getTopPagesGsc`, `getDeviceBreakdownGsc`,
`getCountryBreakdownGsc`, `getSearchAppearanceGsc`, `getCannibalizationGsc`,
and — most importantly — `getSearchConsoleData` itself, which sets
`google.gsc.available`) used to **guess** between two possible property
formats (`https://domain/` and `sc-domain:domain`) and treat "zero rows
came back" as "wrong guess, try the other one." That conflates two
completely different situations: a property that's genuinely not verified
for this account, vs. a property that IS correctly verified and connected
but simply has low/no organic traffic in the last 28 days (exactly a small
local-business site like callmaxicab.com.au). The second case was being
silently reported as "GSC not connected" everywhere in the app, even
though the account really was connected.

**Fix**: a new `resolveGscSiteUrl()` helper calls Search Console's own
`sites.list()` API — the real list of properties this Google account has
actually verified — instead of guessing, and picks the correct
URL-prefix-or-domain match once. Every GSC function now takes that
already-resolved `siteUrl` directly rather than re-guessing candidates
itself, and `getSearchConsoleData` now correctly reports
`available: true` with zeroed numbers for a verified-but-quiet property,
instead of `available: false`. This is a zero-marginal-cost fix — `sites.list()`
is a free, already-authorized call on the same OAuth connection, not a new
billed API.

This bug also explains part of ask #3 below: six report-saved fields plus
the whole "Analytics & Tracking" scoring category were ALL gated on the
same `google.gsc.available` flag, so this one fix restores more than just
the Position Tracking page.

### 2. New: a real AI chat tool (`ai-chat.html`)
The "AI" nav item was a bare placeholder before this round. It's now a
genuine Claude.ai-style chat assistant, modeled on the attached reference
screenshot:
- **Sidebar for past chats** (the app's existing `.nav-panel` column,
  repurposed) — "New chat" button plus a list of previous conversations,
  click to reopen, hover to delete. This is the "side bar inside of that
  for past chats" specifically asked for.
- **Centered greeting + suggestion chips** when no chat is active ("What's
  cooking, {name}?"), a scrolling message thread with distinct user/
  assistant bubbles once a conversation starts, and a pill-shaped composer
  with auto-growing textarea — the same visual language as the reference
  screenshot, built with this app's own light/dark theme tokens (so it
  looks right in both modes, not hard-locked to dark).
- **Backend**: new `exports.sendChatMessage` and `exports.deleteChat`
  callables in `functions/index.js`, using the same `@anthropic-ai/sdk`
  connection and Haiku model every other AI feature in this app already
  uses — no new billing relationship. Chat history lives in
  `chats/{chatId}` + `chats/{chatId}/messages/{messageId}` in Firestore;
  messages are ONLY ever written by these callables (Admin SDK), never
  directly by the client, so the assistant role can never be spoofed —
  see the new `chats` rules in `firestore.rules`. The client reads chats/
  messages directly (fast, no callable round-trip needed just to render
  the sidebar) via new `listChats`/`getChatMessages`/`sendChatMessage`/
  `deleteChat` helpers in `firestore.js`. A new composite index
  (`chats`: ownerId asc + updatedAt desc) was added to
  `firestore.indexes.json` for the sidebar's own query.
- Assistant replies are capped at 1500 tokens and only the last ~24
  messages of history are sent per turn, to keep latency/cost bounded on
  a long-running conversation.
- All 24 pages' nav-rail "AI" link now points at `ai-chat.html` instead of
  the old `tool-placeholder.html?tool=ai` placeholder route.

### 3. Reports section: missing/partial data
Investigated both possible causes — data never reaching the frontend, and
the frontend failing to render data that IS there:
- **Same root cause as #1 for a real chunk of it**: with `google.gsc.available`
  incorrectly false on low-traffic sites, `topQueries`, `topPagesGsc`,
  `deviceBreakdownGsc`, `countryBreakdownGsc`, `searchAppearanceGsc`,
  `cannibalizationGsc`, and the whole "Analytics & Tracking" checklist
  category were all coming back empty/skipped on every NEW report for
  those sites — this is fixed the moment #1's fix ships and a fresh report
  runs (it doesn't retroactively fix reports already saved before the fix).
- **A real, independent bug found in `report-render.js`'s `renderCrawl()`**:
  `crawl.duplicateTitles.map(...)` and `crawl.duplicateDescriptions.map(...)`
  were called with no `|| []` fallback (unlike the very similar
  `duplicateH1s` three lines below, which already had one). If either
  field were ever `undefined` while the function still had other content
  to render, this would throw and silently abort rendering the ENTIRE
  report page below that point — not just the Duplicate Content section —
  since it's called synchronously, un-try/caught, from the report's main
  render pass. Not currently reachable with today's backend (it always
  sets all three duplicate arrays together), but a real crash-shaped bug
  matching the "sections missing" symptom exactly, so it's fixed now
  rather than left as a landmine for the next backend change that touches
  those fields.
- Everything else checked (36 render functions, the 19-argument
  `renderGoogleData()` call, every "show more"/pagination affordance, the
  JSON-parsing/`max_tokens` handling in `runAnalysis`) matched up cleanly
  — no other missing-data bugs found.

### Verification
`node --check` on `functions/index.js` and every changed frontend JS
file. Two isolated unit tests (no live API calls):
- **GSC fix** (9 assertions) — `resolveGscSiteUrl`'s domain-matching logic
  correctly matches `sc-domain:`/URL-prefix properties, prefers a
  URL-prefix match when both exist, correctly returns no match for an
  unrelated property or an empty properties list; the rewritten
  `getSearchConsoleData` result-building logic correctly reports
  `available: true` with real numbers when data exists, **`available: true`
  with zeroed numbers when a resolved property has zero rows (the actual
  bug)**, and `available: false` only when nothing resolves at all.
- **AI chat** (7 assertions) — chat-title generation (verbatim for short
  messages, truncates long ones to 60 chars, collapses whitespace,
  defensively falls back to "New chat"), and the history-role
  normalization sent to Claude (unknown/garbage stored roles default
  safely to "user" rather than impersonating the assistant; real
  alternating history passes through unchanged).
All 16 assertions passed. Manually traced `ai-chat.js`'s new-chat/
open-chat/send/delete flows against the new `sendChatMessage`/`deleteChat`
callables' actual contracts (this part isn't Node-testable — real DOM +
Firestore SDK).

### Needs a deploy
**Cloud Functions deploy required** — `resolveGscSiteUrl`, all 7 rewritten
GSC functions, and the two new `sendChatMessage`/`deleteChat` callables
only take effect once deployed (`firebase deploy --only functions`).
**Firestore rules + indexes deploy also required** — the new `chats`
collection rules and composite index need
`firebase deploy --only firestore:rules,firestore:indexes` before the AI
chat feature will work (without the rules deploy, reading the chat
sidebar will fail with a permissions error; without the index, the
sidebar's list query will fail until the index finishes building).
**Also still outstanding from Round 104**: the Storage rules deploy
(`firebase deploy --only storage`) for the profile photo upload feature,
if that hasn't been done yet.

Cache-bust bumped `?v=94` → `?v=95` across every frontend HTML/JS file
(new files `ai-chat.html`/`ai-chat.js` included) so the new chat page's
imports and every existing page's imports resolve to the same module
instances — this matters more than usual this round since mismatched
versions between `dashboard-common.js`/`firestore.js`/`firebase.js`
imports could otherwise initialize Firebase twice.

## Round 106 — A real "under-fetching" bug in Position Tracking, plus a Reports-page animation/loading pass

### What was asked
"still you are not fecthing all data work on that things and also work on
the ui animations fo reports and all things" — a follow-up on Round 105,
no new screenshot. Two things: find and fix more real data-fetching gaps,
and put more animation/motion polish into the Reports section.

### 1. Bug fix: Position Tracking buckets were capped at 20 keywords total
Re-audited the whole report pipeline (crawl page limits, backlink limits,
GSC calls, the Cloud Task time budget) looking for other real "we have
more data than we're using" bugs beyond Round 105's GSC-availability fix.
Found one: **`getTopQueries`** and **`getTopPagesGsc`** in
`functions/index.js` requested only `rowLimit: 20` from Search Console,
then (for queries) sorted and re-sliced to 20 again — a hard ceiling of
20 total keywords, full stop. That array feeds BOTH the Position
Tracking page's keyword table AND the "Top 3 / Top 10 / Top 20 / Beyond
20" bucket tiles (`positionBuckets()` in `report-render.js`) — so any
site actually ranking for more than 20 keywords had its bucket counts
silently capped at 20 total, understating real visibility and looking
exactly like "this isn't fetching everything."

Fixed by raising `rowLimit` to 500 for queries / 200 for pages (still a
single free call on the same OAuth connection — GSC's own ceiling is
25,000) and removing the redundant re-slice, so the full fetched set
now feeds the buckets. The **table** itself stays capped at a readable
50 visible rows (same `<details>` "+N more" overflow pattern Content
Inventory already uses) purely for DOM size — bucket totals are computed
from the complete fetched set regardless of that display cap, verified
by a dedicated test (below) that a 120-keyword fake set produces bucket
totals covering all 120, not just the first 20.

Also audited (and found genuinely fine, not further bugs): `MAX_CRAWL_PAGES`
is a consistent 100 everywhere it's used; the report's Cloud Task
`timeoutSeconds: 1200` (20-minute budget from Round 96) is still intact,
not regressed; every GSC/GA/backlink helper returns a structured
`{available:false, reason}` on failure instead of silently swallowing
errors; the standalone SEO-suite tool endpoints (already fixed in an
earlier round) aren't even called from the main report pipeline, so
they were never part of this bug.

### 2. Reports page: loading skeleton + staggered entrance + a "still working" pulse
`reports.js`/`reports.html`/`styles.css`:
- **Loading skeleton** — `listReports()` is a real Firestore round-trip;
  for an account with history this could take a visible beat where the
  list sat blank with no indicator (easy to misread as "did this even
  load?"). A few pulsing skeleton rows (`renderListSkeleton()`) now show
  immediately on first load, replaced the instant real rows are ready —
  never shown again on a manual re-render (e.g. after deleting a report),
  since replacing real rows with a skeleton for a beat would be a step
  backward, not forward.
- **Staggered row entrance** — `.report-row` now fades/slides in with the
  same nth-child stagger pattern already used for `.findings-list` items
  and metric cards (0-240ms across the first 8 rows), instead of the
  whole list just appearing at once.
- **A live "still working" pulse on queued reports** — a small pulsing
  amber dot on a queued report's status pill, scoped specifically to
  `.report-row .status-pill.status-queued` (NOT the bare `.status-queued`
  class globally, which is also reused elsewhere for unrelated *settled*
  states — an AI-citation-check's "Not cited" pill, a Sites Overview card
  with no scored reports yet — that must stay static, not pulse as if
  they were in progress).

### Verification
`node --check` on `functions/index.js` and every frontend JS file.
Isolated unit test (5 assertions, no live calls): a 120-fake-keyword set
run through the mirrored `positionBuckets()`/table-split logic confirms
all 120 are accounted for across the four buckets (not just 20), the
"Beyond 20" bucket has real entries, the table itself stays capped at 50
visible rows, and the remaining 70 land in the overflow set rather than
being silently dropped. All passed. Confirmed CSS braces stay balanced
and the `.status-queued` pulse scoping doesn't leak onto the two
unrelated existing uses of that class (traced both call sites — AI
citation entries and Sites Overview cards — neither is inside a
`.report-row`, so neither matches the new scoped selector).

### Needs a deploy
**Cloud Functions deploy required** — the `getTopQueries`/`getTopPagesGsc`
`rowLimit` change only takes effect once deployed
(`firebase deploy --only functions`). Frontend changes (Reports page
animations, the table-overflow split) take effect on the next static
upload to Hostinger, same as any frontend-only round.

Cache-bust bumped `?v=95` → `?v=96` across every frontend HTML/JS file.

## Round 107 — More real report data (backlink detail, a missed security check), and a plan-limits system built but deliberately OFF until launch

### What was asked
"work more on the details of the reports and add more data and also work
on the ui, animations and data visuals work properly on this take your
time as much you can, also work on the limits of that for each users on
the bases on the picing they have paid to us for now keep all things
normal but make this plan ready and when we on the real delopyment just
make that working and remind me abou that" — two things: go deeper on
report content/data/visuals again, and separately, build a per-plan
usage-limits system for the paid tiers — but explicitly **do not turn
it on yet**, just have it ready, and get reminded when it's time to
flip it on for real.

### 1. More real report data
Audited the whole pipeline again for real, already-fetched data that
never reached the report (not fabricated additions — only real numbers
already being paid for):
- **Backlink link-level detail is now saved on every report.**
  `getDetailedBacklinks()` (anchor text, dofollow/nofollow, referring
  domain rank) previously only ran for the on-demand Live Data page —
  now it's also called during report generation and saved as
  `backlinksDetailed`. The report's Backlink Profile section has a new
  "Link details" subsection: a dofollow/nofollow doughnut chart plus a
  top-10-by-domain-rank table with real anchor text. **This is a genuine
  new DataForSEO call on every report** (same cost tier as the crawl/
  PageSpeed/backlink-summary calls already made per report) — not free
  like the Round 105/106 GSC fixes, so it's called out explicitly here
  rather than folded in quietly.
- **A real security check that was being measured and silently
  dropped**: `securityHeaders.contentSecurityPolicy` was fetched by
  `fetchBasicSignals` every single report, but never actually checked
  anywhere in `report-render.js` — HSTS, X-Frame-Options, and
  X-Content-Type-Options all had their own checklist item; CSP simply
  didn't. Added as a real "Content-Security-Policy header" checklist
  item, using data that was already there.
- **Canonical-mismatch pages are now counted.** `canonicalMismatch`
  (true when a page's own `<link rel="canonical">` points somewhere
  other than itself — a real duplicate-content/de-indexing risk) is
  computed per crawled page but was never surfaced anywhere. Added a
  "Canonical points elsewhere" stat tile in Content Inventory, same
  lightweight treatment as the existing "No structured data"/"Weak
  internal linking" tiles.
- Confirmed (not a gap): Lighthouse/PageSpeed data is already fully
  surfaced (opportunities, diagnostics, resource/third-party breakdowns,
  accessibility/best-practices/SEO audit failures) — nothing missing
  there. Also confirmed the category-by-category score comparison chart
  (`renderCategoryScoresChart`) already exists as a horizontal bar
  chart — not a gap either, just already built in an earlier round.

### 2. Per-plan usage limits — built and wired up, deliberately inactive
Stripe billing itself is still commented out in `functions/index.js`
(search "DISABLED FOR NOW") — every account is effectively on the free
plan today, with no real distinction between tiers except the monthly
report quota that already existed. This round adds the missing piece —
**daily limits for every other real-cost feature** (the 13 standalone
DataForSEO/Claude-backed SEO-suite tools, Live Data, and the new AI
chat) — as a complete, tested system that tracks usage starting now but
**never blocks anyone** until explicitly turned on:
- `PLAN_FEATURE_LIMITS` — free/pro/agency daily limits for
  `toolCallsPerDay` and `aiChatMessagesPerDay` (separate from the
  existing `PLAN_LIMITS`, which is the monthly report quota and is
  untouched).
- `ENFORCE_PLAN_LIMITS = false` — the master switch. A large comment
  block sits right above it in `functions/index.js` explaining exactly
  why it's off and what flipping it to `true` does.
- `checkAndTrackDailyUsage(uid, dimension)` — a shared, transaction-safe
  gate wired into all 13 SEO-suite tool callables plus
  `getLiveGoogleData` (dimension `"toolCallsPerDay"`) and
  `sendChatMessage` (dimension `"aiChatMessagesPerDay"`). It always
  records real usage (so there's actual data to sanity-check these
  numbers against before launch), and only actually throws
  `resource-exhausted` once `ENFORCE_PLAN_LIMITS` is true.
- Usage is stored per-user as `dailyUsage.<dimension>.{count,date}` via
  Firestore dot-path field keys rather than one nested object literal —
  a plain nested object with `{merge: true}` replaces the WHOLE nested
  map instead of merging into it, which would have silently wiped out
  one dimension's count every time the other one updated.
- `firestore.rules` — `dailyUsage` added to the list of fields a client
  can never write directly to their own profile (same protection as
  `plan`/`reportsUsed`/etc.) — only Cloud Functions (Admin SDK) can
  touch it.
- No UI changes for this — showing quota/usage to users before real
  plans exist would raise confusing questions. This is backend
  infrastructure only, invisible until enforcement is turned on.

**⚠️ REMINDER, as asked — when real deployment/billing goes live**: flip
`ENFORCE_PLAN_LIMITS` to `true` near the top of `functions/index.js` and
redeploy functions. Nothing else needs to change — every call site is
already wired up and already collecting real usage numbers to check
those limits against. Worth reviewing the actual `PLAN_FEATURE_LIMITS`
numbers against real usage data collected between now and launch before
flipping the switch, rather than keeping today's placeholder guesses.

### Verification
`node --check` on `functions/index.js` and every changed frontend file.
Two isolated unit tests (no live calls): plan-limits decision logic (8
assertions — enforcement OFF never throws even far over a plan's limit;
enforcement ON correctly throws `resource-exhausted` once over; a new
calendar day resets the counter even with enforcement on; tracking one
usage dimension never clobbers another dimension's same-day counter;
pro/agency limits are meaningfully higher than free) and the new
backlink-detail logic (6 assertions — dofollow/nofollow split counts
correctly, top-10 sort by domain rank is correct including a null-rank
link sorting to the bottom without crashing, and the whole "Link
details" section correctly doesn't render at all for older reports that
predate this field). All 14 passed.

### Needs a deploy
**Cloud Functions deploy required** — the new `backlinksDetailed` fetch,
the CSP checklist fix (frontend-only, no functions change needed for
that one), and the entire plan-limits system only take effect once
deployed (`firebase deploy --only functions`).
**Firestore rules deploy required** — the `dailyUsage` protection in
`firestore.rules` (`firebase deploy --only firestore:rules`).
Frontend changes (backlink detail chart/table, canonical-mismatch tile)
take effect on the next static upload to Hostinger.

Cache-bust bumped `?v=96` → `?v=97` across every frontend HTML/JS file.

## Round 108 — Position Tracking: the real reason it still looked broken, plus a leaderboard-style redesign

### What was asked
"make thw ui of the page section like this also work on the animations and
more things thigns , add more things in the page section realated to the
feedbank and more data also still even after connecting the google search
console postion tracking is not working fix this things properly" — with a
screenshot of an esports leaderboard table as the design reference, and a
screenshot of the live Position Tracking page still showing "No keyword
position data yet" for a connected test account.

### The "still not working" diagnosis — read this first
The GSC code fix has been correct since Round 105 (real verified property
resolution instead of guessing), and the under-fetching bug was fixed in
Round 106 (`rowLimit` raised from 20 to 500). Both are still sitting
correctly in `functions/index.js` right now. Two things stop that from
showing up on the live site, and both are on the deployment side, not the
code side:

1. **Cloud Functions were very likely never redeployed since Round 105.**
   Across this conversation the only deploy you've confirmed running is
   `firebase deploy --only storage`. A code fix in `functions/index.js`
   does nothing on the live site until `firebase deploy --only functions`
   actually runs — please run that now if you haven't since these fixes
   shipped.
2. **Even after that deploy, old reports stay broken forever.** Position
   Tracking only ever reads `topQueries` off of a report document that was
   already saved to Firestore. A report generated before the fix has the
   old (missing/truncated) data baked in permanently — deploying the fix
   doesn't reach back and repair it. For the account in your screenshot,
   the fix is: open the existing report for that site and click **Retry
   analysis** (free, doesn't use a report credit) rather than trusting an
   old report or burning a new one.

Both of these are now also explained directly on the page itself (see the
empty-state rewrite below), so this stops being a recurring mystery.

### What changed
1. **Position Tracking redesigned as a leaderboard**, matching the
   esports-standings reference: each keyword is a row with a numbered rank
   badge (gold/silver/bronze for the overall top 3, same visual language
   as the reference image), a colored left accent bar and a tier pill
   ("Top 3" / "Top 10" / "Top 20" / "Page 2+") grouping rows the way
   "Upper Bracket / Lower Bracket / Elimination" groups squads in the
   reference, and stats laid out as label-over-value columns (Position,
   Clicks, Impressions, CTR) instead of a plain table. Rows fade in
   staggered on load. Applied in both places this data appears: the
   standalone `position-tracking.html` page and the embedded "Position
   tracking" section inside a saved report (`report-render.js`).
2. **New "Striking distance" callout** — a real-data insight, not
   decoration: keywords already ranking on page 2 (position 11-20) that
   are already earning real impressions, sorted so the highest-opportunity
   one surfaces first. This is a standard SEO prioritization concept
   (fastest keywords to push into page 1) and is built entirely from
   numbers already fetched — nothing estimated or fabricated. Shown on
   both the standalone page and inside report pages.
3. **Richer feedback line** above the chart — now states total keywords
   tracked, how many are in the top 10, total impressions, and which
   keyword ranks best, instead of just a headcount.
4. **Empty-state rewritten** to explain the two real causes above in plain
   language and link straight to Profile to double check the GSC
   connection, instead of a single unhelpful "no data yet" sentence.
5. Fixed a rank-numbering bug caught before shipping: the "+N more
   keywords" overflow section in `report-render.js` was about to restart
   rank numbering at #1 (with a gold badge) for the 51st keyword instead
   of continuing from #51 — corrected so overall rank numbering is
   continuous across the visible table and the overflow section.

### Verification
`node --check` on `report-render.js` and `position-tracking.js`, plus a
manual brace-balance check on `styles.css`. New isolated unit test (11
assertions, no live calls): tier-boundary correctness at every edge
(positions 1, 3, 4, 10, 11, 20, 20.5, 99), gold/silver/bronze badge
assignment for overall ranks 1 through 4+, and the striking-distance
filter/sort logic including the two edge cases that actually matter —
position exactly 10 must NOT qualify (that's still "Top 10", not page 2)
and position exactly 20 must still qualify (the filter is inclusive of
20). All 11 passed.

### Needs a deploy
**Frontend only for the UI/animation/data changes in this round** —
`position-tracking.html`, `js/position-tracking.js`, `js/report-render.js`,
and `css/styles.css` just need the next static upload to Hostinger.

**But the fix you actually asked for ("fix this things properly") needs
you to run `firebase deploy --only functions` now**, if that hasn't
happened since Round 105 — see the diagnosis above. After that deploy,
use "Retry analysis" on the existing callmaxicab.com.au report rather
than starting a new one.

Cache-bust bumped `?v=97` → `?v=98` across every frontend HTML/JS file.

## Round 109 — A site-wide toast notification system and smooth-animated details/expanders

### What was asked
"work more on the animations , effects animations and more things properly"

### What changed
Round 108 already did a deep animation pass specifically on Position
Tracking. This round looked for genuinely missing animation/effect
coverage across the *whole app*, not just one page — two real gaps stood
out on inspection: every error/confirmation feedback still used the
browser's native, blocking `alert()` dialog (zero animation, stops the
page dead), and every one of the app's many `<details>`/`<summary>`
expanders (a finding's "How to fix", the backlink "Link details"
section, Position Tracking's "+N more keywords" overflow list) opened
and closed with the browser's instant native snap, no transition at all.
Both are now fixed, site-wide, from two shared files, not page by page:

1. **New toast notification system** (`js/ui-helpers.js` → `showToast()`,
   styles in `css/styles.css`). A slide-up-and-fade-in card in the
   bottom corner (bottom sheet on phone widths) with a colored icon
   (success/error/info), an auto-dismiss timer with a visible shrinking
   progress bar, a manual close button, and a slide-out-and-fade exit.
   Multiple toasts stack instead of replacing each other. Fully respects
   `prefers-reduced-motion` (drops straight to a plain fade, no
   slide/scale). Wired into every spot that previously used a blocking
   `alert()` or had no feedback at all:
   - Reports list: retrying a failed report (success), a retry failing
     (error), deleting one report (success/error), and bulk-deleting
     selected reports (success/error) — bulk delete previously gave no
     confirmation at all beyond the list quietly shrinking.
   - AI chat: a failed chat delete (error) — was a plain `alert()`.
   - Report detail: PDF export unavailable, and a failed PDF generation
     (both error, were plain `alert()`s), plus a new success toast once
     a PDF actually finishes downloading, which previously had no
     confirmation at all beyond the browser's own download indicator.
2. **Smooth `<details>` open/close animation**, applied globally via one
   delegated click listener added to `initDashboard()`
   (`js/dashboard-common.js`) — so it's live on all 25 pages that call
   it, with zero markup changes needed on any individual page or any
   future one. Uses the Web Animations API to animate `<details>`'s
   height between its collapsed (summary-only) and full content height
   instead of the instant native toggle; a second click mid-animation
   reverses smoothly from wherever the current animation actually is,
   instead of queuing a jarring second jump. Deliberately leaves the
   native disclosure triangle (`::marker`) alone rather than hiding it —
   the "+N more keywords" overflow list has no custom chevron of its
   own and still needs it as its only open/closed indicator. Also
   fully skipped under `prefers-reduced-motion` (native instant toggle
   still works exactly as before).

### Verification
`node --check` on every changed/touched frontend JS file (`ui-helpers.js`,
`dashboard-common.js`, `reports.js`, `ai-chat.js`, `report-detail.js`)
and a Python brace-balance check on `styles.css`. New isolated unit test
(11 assertions, no DOM, no live calls): toast auto-dismiss duration
selection (errors get more time to read than success/info; an explicit
duration of `0` correctly overrides the default even though `0` is
falsy — the real reason the check is written as `!= null`, not a
truthiness check), which clicks on a `<summary>` should trigger the
custom animation vs. being left alone (a nested link/button inside a
summary keeps its own click behavior rather than being hijacked), and
the open/close height-keyframe selection logic. All 11 passed.

### Needs a deploy
Frontend only — `css/styles.css`, `js/ui-helpers.js`,
`js/dashboard-common.js`, `js/reports.js`, `js/ai-chat.js`, and
`js/report-detail.js` just need the next static upload to Hostinger. No
Cloud Functions or Firestore changes in this round.

Cache-bust bumped `?v=98` → `?v=99` across every frontend HTML/JS file.

## Round 110 — A sliding tab indicator, and a one-time "reward" moment for a genuinely great score

### What was asked
"work more on the animations , effects animations and more things
properly" (repeated verbatim from the previous round).

### What changed
Rounds 108-109 covered Position Tracking specifically and then a
site-wide sweep for missing feedback/expand-collapse animation. This
round looked for the next real gap and found two more, both on the
report page itself — the single highest-traffic page in the app:

1. **A sliding tab indicator**, replacing the old behavior where each
   report tab (Overview, Technical & Issues, Performance, ...) drew its
   own static underline that just cut instantly from one tab's border to
   the next with nothing showing the movement between them. Now a single
   indicator bar slides and resizes to the newly active tab using its
   real `offsetLeft`/`offsetWidth`, with a spring-like easing curve. Only
   applies to the horizontal tab layout used on the public share page
   (`shared-report.html`) — `report-detail.html`'s sidebar tab list
   already shows its active state as a full-row background, which now
   also gets a smooth color transition instead of an instant swap. Sits
   correctly on first paint (no ghost slide-in from a 0-width start),
   stays correctly positioned across a resize (debounced), and is
   skipped entirely under `prefers-reduced-motion`.
2. **A one-time "reward" moment for a genuinely great score** — when a
   report's real, already-computed overall score lands at 90 or above,
   the gauge gets a soft radial glow plus a handful of sparkles around
   the ring right as its count-up animation finishes, then cleans itself
   out of the DOM about two seconds later. This is a real, fixed
   threshold checked against the actual score already on the page —
   never decoration added to every report regardless of how it scored,
   and nothing informational depends on it (the number itself lands on
   its final value identically either way). Skipped under
   `prefers-reduced-motion`.

### Verification
`node --check` on every touched JS file and a Python brace-balance check
on `styles.css`. New isolated unit test (10 assertions, no DOM, no live
calls): the indicator's width/position math mirrors a tab button's own
`offsetWidth`/`offsetLeft` exactly with no fudge factor, the celebration
threshold is exactly ≥90 (89 correctly does NOT celebrate, 100 and
exactly 90 both do, a middling or zero score never does), and the
sparkle placement math lands each sparkle on the ring's own radius band
around its true center rather than being scattered randomly. All 10
passed.

### Needs a deploy
Frontend only — `css/styles.css` and `js/report-render.js` just need the
next static upload to Hostinger. No Cloud Functions or Firestore changes
in this round.

Cache-bust bumped `?v=99` → `?v=100` across every frontend HTML/JS file.

## Round 111 — Content inventory: real per-page structure and keyword-focus feedback, not just a score

### What was asked
"now lets work on the content section first work on the data current you
only mention the content in words give them proper feedback like for
strure of content , feedback on how kyword focusing , and more things
for each page , and more data in this part as much you can add also
work on ui , animations and data visiuals and more things" — with two
screenshots of the live Content section, showing every crawled page as a
plain row with a score badge and a title, no structure or keyword
feedback, and word count as the only real per-page number.

### What was found
The backend has been computing far more per-page detail than the
Content section ever showed: `h1Count`/`h2Count`/`h3Count`, a real
Flesch readability score, `internalLinksIn`, `hasStructuredData`, a
canonical-mismatch flag, `sitemapLastmodDaysAgo`, and — already
present, just never surfaced anywhere except as a bullet when it was
bad — a real keyword-focus check (`keywordFocus`: do the page's title's
own key terms actually show up in its body copy?). All of this was
already being saved to Firestore on every report; it just wasn't being
rendered. That meant most of this round is a genuinely free (zero
added API cost, no new crawl work) frontend rebuild using data that was
already there — plus one small, real backend gap: `imagesMissingAlt`
had a count but never a denominator, so "3 images missing alt text"
could never become "9 of 12 images have alt text."

### What changed
1. **Every crawled page is now its own card** (`js/report-render.js`,
   `renderContentInventory`/`pageRow`) instead of a flat row, with:
   - A **structure verdict** — a real sentence built from the page's
     actual H1/H2/H3 counts and word count (e.g. "Well-structured — one
     H1, 3 H2 subheadings, and 5 H3s breaking the content into scannable
     sections," or "No H1 heading — every page needs exactly one…"),
     not just raw numbers to eyeball.
   - A **keyword-focus badge** (Strong/Moderate/Weak) with a fill bar
     showing exactly how many of the title's own key terms actually
     appear in the page's body content, plus a plain-language verdict
     sentence — previously this real, already-computed check only ever
     showed up as a bullet when it was bad; a page that focuses well on
     its own title got no credit for that anywhere.
   - A **"Structure & signals" chip row** always shown (not just on
     failure): H1/H2/H3 counts, readability tier, internal links in,
     structured data yes/no, image alt-text coverage, canonical status,
     and content freshness (from the sitemap's own `<lastmod>`) — real
     numbers either way, tinted only when a value is actually worth
     flagging.
   - Issues moved into a collapsible "N issues found — how to fix"
     (gets Round 109's smooth expand/collapse automatically, no extra
     work) instead of an always-open list, so a page with a lot right
     and one thing wrong doesn't read as a wall of red bullets.
2. **Two new site-wide charts** — a readability distribution (Easy/
   Moderate/Difficult) and a keyword-focus distribution (Strong/
   Moderate/Weak) — both built from data that was already computed per
   page but had never been aggregated into a chart before; only ever
   visible previously as a single site-wide average or a per-page
   bullet.
3. **UI/animation**: each page card fades and slides into place, and
   its score ring fills from empty to its real value, only once it
   actually scrolls into view (one shared `IntersectionObserver`, not
   100 rings animating at once off-screen on page load) — a genuinely
   new effect this app didn't have anywhere yet. The old flat colored
   circle became a small SVG ring (not a Chart.js canvas — cheap enough
   to render 100+ times on a large crawl without per-instance overhead).
   Fully skipped under `prefers-reduced-motion`.
4. **Backend**: added the missing `imageCount` field (`functions/
   index.js`, `fetchBasicSignals` and the homepage's own signal object)
   — the total was already being computed for the "missing alt text"
   count, just never returned, so the frontend could never say "N of M"
   or distinguish "no images on this page" (not a problem) from "images,
   but none missing" (also not a problem, but a different one) — both
   silently looked identical before. This is the one real "more data"
   addition in this round that needs a functions deploy to actually
   populate; everything else was already in Firestore.
5. Also fixed a pre-existing gap while in this code: three of the
   Content tab's `responsive: true` charts (`content-score-chart`, and
   now the two new ones) weren't in the tab-switch resize list, so
   they'd have rendered at zero width if the Content tab wasn't the one
   visible when the panel first got its layout.

### Verification
`node --check` on `functions/index.js` and every touched frontend file,
plus a Python brace-balance check on `styles.css`. New isolated unit
test (28 assertions, no DOM, no live calls): readability tier boundaries
match the site-wide average tile's own thresholds exactly (so a page
badge and the average stat tile never disagree about the same score
range), the structure verdict picks the right sentence for every real
combination (missing H1 takes priority over everything else, multiple
H1s flagged even with plenty of content, a short page correctly does
NOT get flagged for having no H2s while a long one does), keyword-focus
tiering at its exact 50%/80% boundaries, the image alt-text summary
correctly distinguishes "no images" from "images, none missing" from a
legacy report with no denominator at all, freshness label formatting,
and the score ring's stroke-dashoffset math (0, 50, 100, and an
out-of-range clamp). All 28 passed.

### Needs a deploy
**Cloud Functions deploy required** for the new `imageCount` field
(`firebase deploy --only functions`) — until then, image-related chips
fall back to the old "N missing alt text" wording (handled gracefully,
not broken, just less specific). Everything else in this round —
per-page cards, structure/keyword-focus feedback, the two new charts,
scroll-triggered reveal — is frontend-only and already fully populated
from data already in every report generated since per-page scoring
first shipped; only reports that predate scoring entirely still show
the legacy notice. Re-upload `frontend/` to Hostinger for all of it.

Cache-bust bumped `?v=100` → `?v=101` across every frontend HTML/JS file.

## Round 112 — Even more per-page detail: real meta description, duplicate flags, actual schema types, H1-vs-title

### What was asked
"add more details work more on this" — continuing straight on from
Round 111's Content section rework.

### What changed
More real data surfaced on each page's own card (`js/report-render.js`),
all pulled from fields already being crawled and stored — plus one more
small, genuinely new backend field:

1. **Duplicate title/description/H1 flags, right on the page that has
   them.** `crawl.duplicateTitles`/`duplicateDescriptions`/`duplicateH1s`
   already existed (they power the Technical Signals tab), but finding
   out THIS page shares its title with another meant cross-referencing a
   completely different section. Now each card's Title/Meta
   description/H1 chips turn warn-colored and the verdict sentence names
   it directly ("This title tag is also used on at least one other
   crawled page.").
2. **The real meta description text**, quoted in full under the chip
   row — not just a character count. Same for a page's own **opening
   content snippet** ("Opens with: '...'") — both were already being
   crawled and stored but never actually shown anywhere.
3. **H1-vs-title mismatch note** — when a page's H1 text doesn't match
   its `<title>`, that's now called out directly ("H1 differs from
   title: '...'"), a real, common on-page SEO check that was previously
   invisible even though both strings were already on hand.
4. **Real schema.org types instead of a bare Yes/No** — "Structured
   data: Article, BreadcrumbList" instead of just "Yes". Required one
   small backend fix: `extractSignals()` (used for the homepage) was
   already checking for structured data but only ever returning a plain
   boolean; the actual `@type` list is now collected in the same JSON-LD
   parsing pass already running for the required-property validation
   (functions/index.js) — zero extra parsing work, just returning
   something that was already being computed and previously discarded.
   The homepage specifically had also been hardcoded to an empty types
   list with a comment saying it wasn't worth deriving — it now gets the
   same real list every other crawled page already had.
5. **Title and meta description chips now show real character counts**
   (with the same 15-65 character ideal-length window
   `scoreContentPage` already scores against), and a missing meta
   description now shows its own "Missing" chip instead of silently
   having nothing there at all.
6. Fixed a real (if minor) XSS-shaped gap this round's own schema-types
   addition would otherwise have introduced: a page's `@type` values
   come from the crawled site's own third-party JSON-LD, not from this
   app, so they're now explicitly HTML-escaped before being joined into
   the chip's value — caught and fixed before shipping, not after.

### Verification
`node --check` on `functions/index.js` and every touched frontend file,
plus a Python brace-balance check on `styles.css`. New isolated unit
test (20 assertions, no DOM, no live calls): the duplicate-URL-set logic
correctly flags every URL in a shared-title/description/H1 group and
nothing outside it (including safely handling an empty or entirely
missing duplicates list, for a legacy report), the title-length warn
threshold matches `scoreContentPage`'s own 15/65-character boundaries
and correctly overrides to "warn" for a duplicate title regardless of
its length, the schema-types display logic falls back correctly for a
legacy report with no types list, and — the one genuinely
security-relevant check — a malicious/malformed `@type` string comes out
fully HTML-escaped rather than rendered raw. All 20 passed.

### Needs a deploy
**Cloud Functions deploy required** for the real schema-types list on
the homepage specifically (`firebase deploy --only functions`) — every
other crawled page already had this data, so only the homepage's own
card is affected until that deploy runs; it falls back gracefully to
Yes/No until then, not broken. Everything else in this round (duplicate
flags, meta description/snippet preview, H1-vs-title, title/description
character-count chips) is frontend-only and already fully populated
from data already in every report generated since per-page scoring
first shipped. Re-upload `frontend/` to Hostinger for all of it.

Cache-bust bumped `?v=101` → `?v=102` across every frontend HTML/JS file.

## Round 113 — Heading order, authorship (E-E-A-T), and Q&A-format signals, now per page

### What was asked
"add more details work more on this" — continuing straight on from
Rounds 111-112's Content section rework.

### What was found
Three more real, cheap-to-compute signals existed but only ever ran on
the homepage (`extractSignals`) — never on the other pages in a crawl
(`fetchBasicSignals`), even though all three are pure DOM checks with no
extra network request (unlike `brokenAssets`/`canonicalCheck`, which
stay homepage-only on purpose because each one costs a real fetch):
- **Heading order** — does the page skip a heading level anywhere (H1
  straight to H3, no H2)? Harder to navigate for screen-reader users,
  who often jump by heading level.
- **Author/E-E-A-T signals** — a `<meta name="author">` tag, a
  `rel="author"` link, or a JSON-LD `author`/`Person` property. Google
  (and AI answer engines) weigh authorship when deciding what to trust
  and cite; "no byline anywhere" is a real, checkable gap.
- **Q&A-format headings** — headings actually written as direct
  questions ("What is...", "How does...?"), the structure AI answer
  engines and featured snippets favor most.

### What changed
1. **Backend** (`functions/index.js`): all three checks moved from
   homepage-only into `fetchBasicSignals`, so every crawled page now
   gets them — mirroring exactly how `h2Count`/`h3Count`/`readability`
   were extended to the whole crawl in earlier rounds. Zero added
   network cost; these run in the same already-parsed DOM pass as
   everything else on the page.
2. **Per-page card** (`js/report-render.js`): a "Heading order" chip
   (OK / Skip detected) and an "Author signals" chip (Yes / No — only
   tinted as a warning on Blog/Article and About pages, the same
   pageType-aware calibration `scoreContentPage` already applies to
   structured data; a Contact or Legal page having no byline is normal,
   not a gap). The verdict sentence names the specific problem when
   either fires. A Q&A-heading count, when the page has any, gets its
   own positive callout line rather than being silent when there's
   nothing wrong to report.
3. **Two new site-wide stat tiles** — "Heading order skips" and
   "Blog/About pages missing author info" — same roll-up treatment as
   the existing no-schema/weak-linking/canonical-mismatch counts.
4. None of this changes `contentScore` itself — this round is purely
   informational (more real signals surfaced), not a recalibration of
   the scoring formula, which would need its own separate, deliberate
   pass and testing rather than riding along here.

### Verification
`node --check` on `functions/index.js` and every touched frontend file.
New isolated unit test (17 assertions, no DOM, no live calls): the
heading-skip algorithm correctly ignores a normal nested sequence and a
level decrease, but catches a skip anywhere in the sequence including
after a decrease; the Q&A pattern correctly counts genuine
question-headings while rejecting a too-short heading and an ordinary
declarative one; author-signal detection's OR logic; and — the
important edge case — the pageType-scoped "missing author info" roll-up
correctly treats a legacy page where the field was never computed
(`undefined`) as "no data," never as "confirmed missing," so an older
report can't be misread as having a real gap it was never actually
checked for.

### Needs a deploy
**Cloud Functions deploy required** for all three new fields on every
page except the homepage (`firebase deploy --only functions`) — the
homepage itself already had them from `extractSignals`. Until deployed,
the new chips/stat tiles simply don't appear for non-homepage pages on
existing reports (handled gracefully via the same `!= null` presence
checks used throughout this section, not broken). The frontend changes
are otherwise self-contained — re-upload `frontend/` to Hostinger.

Cache-bust bumped `?v=102` → `?v=103` across every frontend HTML/JS file.

## Round 114 — Orphan status, near-duplicate pairing (with a jump-link to the specific partner), and mixed-content, now per page

### What was asked
"add more details work more on this" — the fourth round in a row on the
Content section, continuing straight on from Round 113.

### What was found
Two more signals were already being computed and already affecting
`contentScore`, but were only ever folded into an aggregate count or a
generic issue string, never exposed as a real per-page fact:
- **Orphan pages** (`orphanUrlSet`) — a page with zero internal links
  pointing to it from anywhere else on the site. Already used to dock
  score and add a `contentIssues` bullet, but a page's own card never
  said outright "this page is an orphan."
- **Near-duplicate content** (`nearDuplicatePairs`) — already detected
  and already docked score, but the bullet just said "this page has
  near-duplicate content elsewhere" with no way to tell *which* other
  page it duplicates, forcing a manual hunt through the rest of the
  list to find the match.

One new, genuinely extra check was added:
- **Mixed content** — `<img>`/`<script>`/stylesheet `<link>`/`<iframe>`
  sources loaded over plain `http://` on a page served over `https://`.
  Browsers can flag the page as "not fully secure" for this, and some
  browsers silently block the insecure resource outright. This existed
  homepage-only (`extractSignals`); extended to every crawled page the
  same way Round 113 extended heading-order/author-signal/Q&A checks —
  a pure DOM pass, no extra network request.

### What changed
1. **Backend** (`functions/index.js`):
   - A `nearDupPartner` lookup built from the existing
     `nearDuplicatePairs` array, so each URL involved in a pairing knows
     its specific partner's URL.
   - Every page in the crawl now carries `isOrphan` (from the existing
     `orphanUrlSet`) and `nearDuplicateOf` (the partner's URL, or
     `null`) — both effectively free, since the underlying sets already
     existed for scoring; this just exposes them per page instead of
     only as an aggregate.
   - `mixedContentUrls` — the actual list of offending `http://` URLs —
     added to `fetchBasicSignals` (every non-homepage page) and wired
     into the homepage's own page object from the existing
     `extractSignals` result, mirroring Round 113's pattern exactly.
2. **Per-page card** (`js/report-render.js`):
   - An "Internal links" chip reading "Orphan page" (tinted red) or
     "Linked" for every page except the homepage, plus a verdict
     sentence spelling out what that means for discoverability.
   - A "Mixed content" chip (count of HTTP resources, or "None"), with
     the actual offending URLs (up to 3, "+N more") listed underneath
     when there are any.
   - A near-duplicate block naming the *specific* partner page by title,
     as a real clickable link — not just "elsewhere on the site."
   - Every `.content-page-card` now has a stable id
     (`pageAnchorId(url)`, a short hash — not the raw URL, to keep the
     id collision-safe and DOM-clean) so the near-duplicate link has
     something to jump to.
3. **Jump-link click handling** (`wireContentPageJumpLinks`): a bare
   `<a href="#...">` isn't enough here for two reasons — the target
   card can be sitting inside a collapsed "+N more pages" `<details>`
   (a browser's default anchor jump silently fails to scroll into a
   closed `<details>`), and landing on a card that looks like every
   other card gives no confirmation the jump worked at all. The handler
   opens any closed ancestor `<details>` first, scrolls smoothly to the
   target, and briefly flashes it (a 1.6s box-shadow/background pulse,
   skipped to a static outline under `prefers-reduced-motion`) so it's
   obvious which card is the match.
4. **Three new site-wide stat tiles** — "Orphan pages," "Pages with
   near-duplicate content," and "Pages with mixed content" — same
   roll-up treatment as every prior round's tiles.
5. New CSS: `.content-jump-link`, `.content-page-card--flash` +
   `@keyframes contentPageFlash`, and a reduced-motion fallback.
6. None of this touches `contentScore` itself — purely surfacing
   existing/newly-computed signals, same scope boundary as every prior
   round in this section.

### Verification
`node --check` on `functions/index.js` and every touched frontend file
(full repo-wide sweep, all pass). CSS brace-balance check. New isolated
unit test (23 assertions, no DOM, no live calls): `pageAnchorId` is
deterministic, differs across different URLs, produces a DOM-safe id,
handles an empty/undefined URL without throwing, and doesn't collide
across 150 realistic URLs; the `nearDupPartner` map is built correctly
in both directions and keeps a page's *first* pairing if it happens to
appear in more than one pair; per-page `isOrphan`/`nearDuplicateOf`
assignment matches the input sets exactly, with `nearDuplicateOf`
defaulting to `null` (not `undefined`); mixed-content filtering only
flags `http://` resources on an `https://` page, dedupes repeats, and
returns an empty array (never null) when there's nothing to flag; and —
the important backward-compatibility case — a legacy page missing these
fields entirely shows no orphan/mixed-content chip at all, while a
freshly-scored page with a real `false`/empty-array value still shows
its chip ("Linked" / "None"), so "no data yet" and "confirmed clean"
never look the same.

### Needs a deploy
**Cloud Functions deploy required** for `mixedContentUrls` on every page
except the homepage, and for `isOrphan`/`nearDuplicateOf` to appear on
*any* page — `firebase deploy --only functions`. Until deployed, the new
chips/stat tiles simply don't appear (handled gracefully via `!= null`
presence checks, never a fabricated value). The frontend changes are
otherwise self-contained — re-upload `frontend/` to Hostinger.

Cache-bust bumped `?v=103` → `?v=104` across every frontend HTML/JS/CSS
file (59 files).

## Round 115 — Indexability, placeholder content, JS-rendering risk, and image-dimension gaps, now on every page's own card

### What was asked
"add more details work more on this" — the fifth round in a row on the
Content section.

### What was found
Four more signals were already being computed and already docking
`contentScore` for every single crawled page (`scoreContentPage`,
`functions/index.js`) — but none of them had ever made it into a page's
own Content Inventory card. Each one only ever showed up somewhere else
entirely:
- **Noindex** (`hasNoindex`) — only shown for the homepage, in the
  Technical Signals tab.
- **Placeholder/lorem-ipsum content** (`hasPlaceholderContent`) — only
  in a separate, page-list-only "Technical audit findings" section.
- **Possible client-side rendering** (`possibleClientSideRendering`) —
  same: homepage-only banner, never per-page here.
- **Images missing width/height** (`imagesMissingDimensions`, a CLS —
  layout-shift — risk) — homepage-only in Technical Signals.

All four were already fully computed for *every* crawled page by the
existing `fetchBasicSignals`/`extractSignals` functions — this round
needed zero backend changes, purely a new place in the UI to see data
that already existed.

### What changed
`js/report-render.js`:
1. Four new stat chips per page card — **Indexability**
   (Indexable/Noindexed), **Content quality** (OK/Placeholder text),
   **Rendering** (Server-rendered/May need JS), **Image dimensions**
   (OK/"N missing") — same `!= null` presence-check pattern as every
   prior addition, so a legacy report with none of these fields simply
   omits the chip rather than showing a fabricated "OK."
2. The verdict sentence now names each one specifically when it fires —
   a noindex warning ("worth double-checking that's intended"), a
   placeholder-content note, a JS-rendering caveat about what crawlers
   might be missing, and an image-CLS explanation — instead of these
   only ever being visible by cross-referencing a different tab.
3. Four new site-wide stat tiles in the Content inventory's own stats
   row — "Noindexed pages," "Pages with placeholder content," "Pages
   that may need JS to render," "Pages with images missing dimensions"
   — same roll-up treatment as every prior round's tiles, scoped to
   this section specifically (the Technical Signals tab's own
   homepage-only versions are unchanged and still there).
4. No `contentScore` change — purely surfacing existing signals, same
   scope boundary as Rounds 111-114.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round, confirmed unaffected). CSS
brace-balance check (no new CSS needed — reused the existing
`.content-stat-chip` component). New isolated unit test (20 assertions,
no DOM, no live calls): each new chip is hidden entirely for a legacy
page missing the field, shows a real "OK"/0 distinctly from "hidden"
for a clean scored page, and shows the flagged value + warning state
for a page that actually fails the check; the verdict-sentence
assembly appends clauses in the right order and adds nothing for a
clean or legacy page; and the four roll-up counts only count pages that
are genuinely flagged, not ones missing the field.

### Needs a deploy
None — this round is entirely frontend. Just re-upload `frontend/` to
Hostinger; no `firebase deploy` needed.

Cache-bust bumped `?v=104` → `?v=105` across every frontend HTML/JS/CSS
file (59 files).

## Round 116 — Meta-refresh, duplicate meta tags, Analytics IDs, internal links out, and the actual canonical target, now on every page's own card

### What was asked
"add more details work more on this" — the sixth round in a row on the
Content section.

### What was found
Five more fields were already returned by `fetchBasicSignals` for every
crawled page (`functions/index.js`) — none needed a single backend
change — but every one of them only ever reached the report as a
separate, page-list-only "Technical audit findings" entry
(`metaRefreshPages`, `duplicateMetaPages`, `gaIdConflict`), never inside
the page's own Content Inventory card next to everything else already
shown there:
- **Meta-refresh redirects** (`hasMetaRefresh`) — a `<meta
  http-equiv="refresh">` tag instead of a real HTTP redirect.
- **Duplicate meta tags** (`duplicateMetaTags.canonical/charset/
  viewport`) — more than one of a tag that should only ever appear
  once; browsers and crawlers pick one arbitrarily when there's more
  than one.
- **Analytics tracking IDs** (`gaIds`) — how many distinct GA/UA IDs
  fire on this specific page; more than one usually means double- (or
  mis-) counted pageviews.
- **Internal links out** (`outboundLinks`) — the flip side of the
  existing "Internal links in" chip: how many other pages on the site
  this page itself links to.
- **The actual canonical target** — the "Canonical: Mismatch" chip
  already existed (Round 112), but never said *where* it points; now
  names the real target URL when there's a mismatch.

### What changed
`js/report-render.js`: five new stat chips (Meta refresh, Meta tag
hygiene, Analytics tag, Internal links out) plus a canonical-target
sentence, following the same `!= null` presence-check pattern as every
prior round (a legacy report with none of these fields hides the chip
rather than showing a fabricated clean state). The verdict sentence
names the specific problem for meta-refresh, duplicate tags, and
multiple Analytics IDs. Deliberately did **not** auto-flag "0 Analytics
IDs found" or "0 internal links out" as warnings — a page tracked only
through Google Tag Manager (whose container ID doesn't match the
GA/UA pattern this checks for) would falsely show as having no
analytics at all, and a genuine dead-end page (the last step of a
funnel, a thank-you page) isn't necessarily a bug the way an orphan
page is — both chips show the real number either way, just without an
assumption layered on top that isn't reliably true. Three new site-wide
stat tiles: "Pages using meta-refresh redirects," "Pages with duplicate
meta tags," "Pages with multiple Analytics IDs" (no tile for the
"0 Analytics IDs" case, for the same false-positive reason above). No
`contentScore` change — purely surfacing existing signals.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched, confirmed unaffected). CSS
brace-balance check (no new CSS — reused `.content-stat-chip`). New
isolated unit test (23 assertions, no DOM, no live calls): duplicate
meta-tag name extraction correctly names only the actually-duplicated
tag(s) in a stable order; every new chip is hidden for a legacy page
missing its field and shows a real clean/flagged value distinctly for
a scored page; the Analytics and internal-links-out chips specifically
never auto-warn on a low/zero count (locking in the false-positive
reasoning above); the canonical-target note only appears when both the
mismatch flag AND a resolvable URL are present; and the three roll-up
counts only count pages genuinely flagged, ignoring a legacy page with
no fields at all.

### Needs a deploy
None — entirely frontend. Re-upload `frontend/` to Hostinger; no
`firebase deploy` needed.

Cache-bust bumped `?v=105` → `?v=106` across every frontend HTML/JS/CSS
file (59 files).

## Round 117 — Which specific title words are missing from a page's content, and average sentence length, now surfaced

### What was asked
"add more details work more on this" — the seventh round in a row on
the Content section.

### What was found
- **Keyword focus already said the score, never the reason.**
  `checkKeywordFocus` (`functions/index.js`, shared by the homepage and
  every other crawled page) has always computed a matched/total count,
  but the actual words it checked — and specifically which ones never
  showed up in the page's own body copy — were discarded the moment the
  count was taken. "2/4 title terms matched" tells someone there's a
  gap, never what to actually go add to the page.
- **Average sentence length was already being computed and thrown
  away.** `computeReadability` has returned `avgWordsPerSentence`
  alongside the Flesch score since it was first written — every page's
  own card already showed a readability tier, but never the sentence
  length behind it, even though long, run-on sentences are both a
  plain-readability problem and a real minus for how cleanly an AI
  answer engine can lift a clean, quotable sentence out of the page.

### What changed
1. **Backend** (`functions/index.js`) — the one real change this
   round: `checkKeywordFocus` now also returns `missingWords`, the
   specific significant title words absent from the page's own content
   (computed for free from data the function already built — no new
   fetch, no new pass over the text).
2. **Frontend** (`js/report-render.js`):
   - The keyword-focus block now lists the actual missing words under
     its existing badge/bar/sentence, e.g. "Missing from content:
     review, best" — escaped, since these are words pulled from the
     crawled site's own (third-party) title text, same security
     pattern as the schema-type display in Round 112.
   - A new "Avg. sentence length" chip (flagged past 25 words/sentence)
     and a matching verdict-sentence callout when it fires, tying the
     Readability chip to something concrete and fixable rather than
     just a Flesch number.
   - Two new site-wide stat tiles: "Pages with weak keyword focus" and
     "Pages with long average sentences."
3. No `contentScore` change — same scope boundary as every round in
   this section; `missingWords` and `avgWordsPerSentence` are purely
   informational additions, not new scoring inputs.

### Verification
`node --check` on `functions/index.js` and every touched frontend file
(full sweep, all pass). CSS brace-balance check (no new CSS — reused
existing components). New isolated unit test (16 assertions, no DOM, no
live calls): `checkKeywordFocus`'s `missingWords` never includes a word
actually present in the body, `matchedCount + missingWords.length`
always equals `titleWordCount`, a fully-matched page gets an empty
array (not a fabricated placeholder), and a too-generic title (fewer
than 2 significant words) stays `checked: false` with nothing to
report; the frontend gracefully treats a legacy report's missing
`missingWords` field as an empty array rather than crashing; the
sentence-length chip and verdict clause only fire above the real
25-word threshold and are hidden entirely (not flagged as 0) when no
readability data exists at all; and both new roll-up counts only count
genuinely qualifying pages.

### Needs a deploy
**Cloud Functions deploy required** for `missingWords` to appear on any
page — `firebase deploy --only functions`. `avgWordsPerSentence` needs
no deploy at all (already being returned); until deployed, the
missing-words paragraph simply doesn't render (handled via the existing
`kf.missingWords || []` fallback), never a broken or misleading state.
Re-upload `frontend/` to Hostinger either way.

Cache-bust bumped `?v=106` → `?v=107` across every frontend HTML/JS/CSS
file (59 files).

## Round 118 — URL structure checks, entirely new this round, needing zero backend changes

### What was asked
"add more details work more on this" — the eighth round in a row on
the Content section.

### What was found
Every page object has always carried its own `url` — it's the crawl's
own lookup key — but nothing had ever actually looked at the URL
*itself* as a signal. Four real, commonly-cited URL best practices were
sitting there unchecked, and all four are pure string analysis on data
already in hand (no fetch, no backend field, computable entirely in the
frontend on every render):
- **Very long URLs** — harder to share, get truncated in search
  results, and occasionally hit real length limits.
- **Underscores instead of hyphens** — Google treats a hyphen as a word
  separator but not an underscore, so `blue_widget` can be read as the
  single word "bluewidget" rather than "blue" + "widget".
- **Uppercase letters in the path** — a real duplicate-content risk on
  servers where `/Page` and `/page` resolve inconsistently.
- **Three or more query parameters** — a common source of effectively
  infinite crawlable duplicate URL variants (sort/filter/tracking
  params all stacked onto one page).

### What changed
`js/report-render.js`:
1. New `urlStructureIssues(url)` — parses the URL, returns the specific
   issues found (not just a yes/no). Deliberately checks the
   **path**, not the hostname, for uppercase letters — hostnames are
   case-insensitive by spec, so flagging `Example.com` would be a false
   positive; `/Example-Page` on the other hand is a real risk.
   Deliberately allows 1-2 query params without flagging (a normal
   `?category=x` filter link is completely fine) — only 3+ trips it,
   matching how this kind of check is normally applied in the wild.
2. A new "URL structure" chip (Clean / "N issues") on every page card,
   plus a preview line listing the specific issues by name when there
   are any.
3. A new site-wide stat tile — "Pages with a URL structure issue."
4. No `contentScore` change — purely informational, same scope
   boundary as every round in this section.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round, confirmed unaffected). CSS
brace-balance check (no new CSS — reused `.content-stat-chip` and
`.content-page-preview`). New isolated unit test (14 assertions, no
DOM, no live calls): every check fires independently and reports a real
count/character-length in its own message (not a generic "flagged"),
a URL with all three path-level issues at once gets all three rather
than short-circuiting on the first match, a URL with 1-2 query params
correctly stays clean, uppercase in the hostname is correctly NOT
flagged while uppercase in the path is, a malformed or missing URL
returns an empty array rather than throwing, and the site-wide roll-up
only counts genuinely flagged pages.

### Needs a deploy
None — entirely frontend, and needed no backend field at all (`p.url`
already existed). Just re-upload `frontend/` to Hostinger.

Cache-bust bumped `?v=107` → `?v=108` across every frontend HTML/JS/CSS
file (59 files).

## Round 119 — Near-duplicate similarity %, a reading-time estimate, and word count judged against its own page type's average

### What was asked
"add more details work more on this" — the ninth round in a row on the
Content section.

### What was found
- **Near-duplicate similarity was already computed, just not attached
  to the per-page link.** `findNearDuplicates` (`functions/index.js`)
  has always returned a real Jaccard similarity percentage for every
  near-duplicate pair — used in the separate Technical Signals findings
  list ("87% similar opening content: A ↔ B") but the Round 114
  per-page jump-link only ever said "substantially overlaps," no
  number attached, even though the number already existed one field
  away.
- **Word count has always been shown with nothing to judge it
  against.** 300 words reads as thin for a Blog/Article, but is
  completely normal for a Contact page — a single flat threshold
  applied identically to every page type was always going to be wrong
  for some of them.
- **No reading-time estimate**, despite word count being the one number
  every visitor and stakeholder already intuitively knows how to use
  for that.

### What changed
`js/report-render.js` (no backend changes needed — all three reuse data
that already existed, just never joined together):
1. A `nearDupSimilarity` lookup built client-side from
   `crawl.nearDuplicatePairs` (which already carries `similarity`) —
   the per-page near-duplicate line now reads "Near-duplicate content
   (91% similar): substantially overlaps with…" instead of a bare
   unquantified claim.
2. A `~N min read` estimate (200 words/minute, floored at 1 minute)
   appended next to the existing word-count display — skipped under
   100 words, where the estimate stops meaning anything.
3. A same-pageType word-count comparison: `typeAvgWordCount`, built
   from the exact same `typeGroups` the page-type breakdown table
   already computes, gives every page's own word count a "vs. Blog /
   Article avg: 67%" chip and, when a page falls under 60% of its own
   type's average, a verdict sentence naming the real numbers on both
   sides. Deliberately requires a real peer group (2+ pages of that
   type) — comparing a page to an "average" of only itself would be
   meaningless, so a type with just one crawled page gets no
   comparison at all rather than a fake 100%.
4. No `contentScore` change — purely informational, same scope
   boundary as every round in this section.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched, confirmed unaffected). CSS
brace-balance check (no new CSS). New isolated unit test (17
assertions, no DOM, no live calls): the similarity lookup resolves
correctly from either direction of a pair and is absent for unrelated
pairs; the reading-time estimate is hidden under 100 words, floors at 1
minute, and comma-formats the word count; the type-average comparison
computes the real peer-group average, returns the correct percentage
above and below 100%, and — the important edge cases — returns `null`
(not a fabricated number) for a page that's the only one of its type,
a page type not present in the crawl at all, and a page with no word
count of its own; and the under-60% warning threshold only fires on a
real, meaningfully-thin percentage.

### Needs a deploy
None — entirely frontend, and no new backend field at all. Just
re-upload `frontend/` to Hostinger.

Cache-bust bumped `?v=108` → `?v=109` across every frontend HTML/JS/CSS
file (59 files).

## Round 120 — A much bigger batch: 13 new checks across every page's card in one pass

### What was asked
"why you are adding only 2 to 3 things go for like 20 things and more
things" — explicit direction to go bigger per round instead of the
2-3-item increments Rounds 111-119 had settled into.

### What changed — 13 new signals in one round
**Backend** (`functions/index.js`) — one new shared function,
`extraPageChecks($, origin)`, called by both the homepage pass
(`extractSignals`) and every other page's pass (`fetchBasicSignals`),
the same "write it once, run it everywhere for free" pattern every
round in this section has used — plus two existing homepage-only
fields finally extended to every page:
1. **Deeper headings (H4-H6)** — a combined count; H4+ nesting is rare
   enough that one number beats three mostly-zero chips.
2. **Paragraph count** — `<p>` tags on the page.
3. **Lists** — does the page use `<ul>`/`<ol>` at all.
4. **Tables** — does the page use `<table>` at all.
5. **External links** — outbound links to *other* domains (the flip
   side of the existing internal in/out link chips).
6. **Nofollow links** — links explicitly marked `rel="nofollow"`.
7. **Social preview (Open Graph) completeness** — not just "has OG
   tags," but specifically which of title/description/image are
   missing when some (not all) are present, so the fix is obvious
   rather than a bare yes/no.
8. **Language attribute** (`<html lang="...">`) — already existed for
   the homepage only; now checked on every page. Missing it affects
   both screen-reader pronunciation and search language-targeting.
9. **Charset declared** — same story: homepage-only before, every page
   now. A missing charset can render special characters as garbled
   symbols depending on the visitor's browser/OS.
10. **Duplicate `<title>` tags** — extended `duplicateMetaTags`
    (canonical/charset/viewport) to also catch more than one `<title>`
    element, invalid HTML that browsers/crawlers resolve
    inconsistently.
11. **Duplicate meta description tags** — same extension, for more than
    one `<meta name="description">` on a single page.

**Frontend-only, no backend change at all** (same "the data was already
there" pattern as Round 118's URL structure checks):
12. **Protocol (HTTPS/HTTP)** — flags any page still served over plain
    HTTP.
13. **URL depth** — number of path segments, flagged past 5.

Every new chip follows the same `!= null` (or, where a real `false`/
`null`/`0` needs to be distinguished from "never computed," an explicit
`=== false`/`=== null`) presence-check pattern as every prior round —
a legacy report simply doesn't show a chip it has no data for, never a
fabricated clean/dirty state. Verdict-sentence callouts added for the
genuinely actionable ones (plain HTTP, missing charset, missing lang
attribute, incomplete Open Graph tags). Five new site-wide roll-up
tiles: pages on plain HTTP, pages missing a charset declaration, pages
missing a lang attribute, pages missing OG tags, and duplicate meta
tags now also catching duplicate title/description. No `contentScore`
change — same scope boundary as every round in this section, purely
informational.

### Verification
`node --check` on `functions/index.js` and every touched frontend file
(full repo sweep, all pass), plus a manual duplicate-object-key scan
across every return object touched this round (`extractSignals`,
`fetchBasicSignals`, the homepage's per-page object in
`crawlInternalPages`, and both `duplicateMetaTags` literals) — this
round edited several object literals in the same functions other
rounds had already extended, so this was checked explicitly rather
than assumed. CSS brace-balance check (no new CSS — reused
`.content-stat-chip`). New isolated unit test (33 assertions, no DOM,
no live calls): external-link counting excludes same-origin links; OG
completeness distinguishes "no tags at all" (`missingOgTags: null`)
from "some tags, one specifically missing" (`missingOgTags: ["image"]`,
say) from "complete"; the lang-attribute chip specifically
distinguishes a legacy page (field absent, chip hidden) from a scored
page with a real `null` (chip shown, flagged); the charset chip only
warns on an explicit `false`, never on an absent field; HTTPS/URL-depth
checks handle a missing or unparseable URL without throwing; duplicate
title/description detection fires on the specific duplicated tag and
stays silent for a normal one-of-each page; and all four new roll-up
counts only count genuinely flagged pages, ignoring a legacy page with
none of the new fields.

### Needs a deploy
**Cloud Functions deploy required** for all 11 backend-sourced checks
to appear (`firebase deploy --only functions`) — the two frontend-only
ones (protocol, URL depth) work immediately with no deploy. Until
deployed, every new chip simply doesn't render (handled by the
presence-check pattern above), never a broken or misleading state.
Re-upload `frontend/` to Hostinger either way.

Cache-bust bumped `?v=109` → `?v=110` across every frontend HTML/JS/CSS
file (59 files).

## Round 121 — Same treatment, applied to the Reports list page: 15 new pieces of detail, all from data already fetched

### What was asked
"now in same way work more on the reports" — apply the same
"surface what's already computed" depth pass from Rounds 111-120 (the
Content Inventory section) to the Reports list page instead.

### What was found
`listReports()` already fetches the FULL report document for every
report in the account — `categories`, `crawl`, `backlinks`,
`domainHealth`, `sslHealth`, `completedAt`, all of it — every round.
The Reports list page (`reports.html`/`reports.js`) only ever used a
handful of those fields (`url`, `createdAt`, `overallScore`, `status`).
Everything below reuses data already sitting in the browser after that
one existing query — no new Firestore read, no backend change, no
deploy, for any of it.

### What changed — 15 additions
**Per-report row** (`renderList`):
1. Pages crawled, now shown in the row's meta line.
2. Backlink count, shown when available.
3. How long the report took to run ("took 4m 32s") — from
   `completedAt - createdAt`, both already stored.
4. A "weakest category" tag naming the specific lowest-scoring
   checklist category on that report (Technical SEO, Local SEO, etc.)
   — what's actually dragging the score down, visible without opening
   the report.
5. A domain-expiry urgent tag when `domainHealth.daysLeft <= 30`.
6. An SSL-expiry urgent tag when `sslHealth.daysLeft <= 30`.

**Top metrics row** (`renderMetrics`):
7. Median score, alongside the existing average — resistant to one
   very good or very bad site skewing the average the way it can't
   skew the median.
8. Total pages crawled, summed across every report's own crawl.
9. Success rate (% of finished reports that completed vs. failed) —
   a report still queued doesn't count against it either way.
10. Reports run in the current calendar month — a simple activity-
    cadence number that nothing on this page answered before.

**Sites overview cards** (`renderSitesOverview`):
11. Best/worst score range for that site's whole history, alongside
    the existing sparkline (the sparkline shows the shape; this shows
    the actual numbers it moved between).
12. Domain-expiry urgent tag per site.
13. SSL-expiry urgent tag per site.

**Two brand-new sections** (`renderCategoryPerformance`,
`renderScoreDistribution` — new cards in `reports.html`):
14. **Category performance** — average score per checklist category,
    aggregated across every complete report in the account, worst-
    average-first. Answers "which part of the checklist is weakest
    across everything I've ever audited," a pattern that stays
    invisible when every report is only ever looked at one at a time.
15. **Score distribution** — a 4-bucket breakdown (90-100 / 70-89 /
    50-69 / 0-49) of every scored report. A 75 average can mean
    "everything's a consistent 70-80" or "half are 95s and half are
    failing" — the average alone can't tell those apart; this can.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — genuinely zero backend
changes). CSS brace-balance check (new `.report-row-tag`/
`.report-row-tag--urgent` styles plus a mobile stacking rule for the
new two-column insights row). New isolated unit test (22 assertions,
no DOM, no live calls): duration formatting handles both the
under-a-minute and multi-minute cases; the weakest-category pick
correctly ignores `needsMoreData` categories and requires 2+ real
scores before naming one; median is computed correctly for both odd
and even counts and is demonstrably resistant to a single outlier that
would skew a plain average; success rate ignores still-queued reports
entirely rather than reading them as failures; this-month filtering
handles a report with no `createdAt` yet without crashing; category
aggregation excludes both `needsMoreData` entries and any category from
a *failed* report entirely, and sorts worst-average-first; and score-
bucketing correctly places a boundary value (a perfect 100) and every
score sums to the right total across buckets.

### Needs a deploy
None — entirely frontend, and genuinely zero new backend fields (every
number reuses data `listReports()` already returns). Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=110` → `?v=111` across every frontend HTML/JS/CSS
file (59 files).

## Round 122 — Reports page, second pass: an account-wide attention banner, per-row PageSpeed/backlink/cannibalization signals, and three new headline metrics

### What was asked
"now in same way work more on the reports" (the same request, repeated a
second time) — continue the Round 121 treatment further on the Reports
list page.

### What was found
Round 121 had already surfaced most of the obvious per-report fields.
Still unused in `listReports()`'s full report doc: `pageSpeed.
performanceScore`, `organicSessionsGa` (top-level, not nested under
`google.ga` — double-checked against `report-render.js` after an initial
wrong guess), `backlinks.brokenBacklinks`, `cannibalizationGsc`, and
`google.gsc.available`/`google.ga.available`. Everything below again
reuses that one existing query — no new Firestore read, no backend
change, no deploy.

### What changed
**New: an account-wide "Needs attention" banner** (`renderAttentionBanner`,
top of the page, above the metrics row) — surfaces, deduplicated to one
(most recent) report per site:
1. Any site whose domain expires within 30 days.
2. Any site whose SSL certificate expires within 30 days.
3. Up to 5 failed reports, each with its error message.
Each line links straight to that report. The banner disappears entirely
when there's nothing to flag, rather than showing an empty "all clear"
card.

**Per-report row** (`renderList`):
4. PageSpeed performance score, shown in the row's meta line when
   available.
5. Organic sessions (from Google Analytics), shown the same way.
6. A broken-backlinks tag when a report's backlink provider found any.
7. A keyword-cannibalization tag when GSC flagged competing pages for
   the same query.
(Deliberately did NOT add "GSC connected"/"GA connected" as per-row
tags — that data would show on nearly every complete report and dilute
the whole point of a tag row meant to flag what's unusual. Used as an
account-wide rate instead — see #10.)

**Top metrics row** (`renderMetrics`):
8. Average pages crawled per report — the existing "pages crawled
   (total)" tile answers scale; this answers typical crawl depth.
9. Sites needing attention — the same domain/SSL-within-30-days count
   the banner uses, as a headline number.
10. Search Console / Analytics connection rate — % of complete reports
    with GSC or GA actually connected when they ran, out of every
    possible GSC+GA connection across the account.

**Sites overview cards** (`renderSitesOverview`):
11. Latest backlinks total per site, with a trend arrow (▲/▼) against
    the nearest earlier report that also had backlink data — skips past
    any report where the backlinks provider was simply unavailable
    rather than treating that gap as a drop to zero.

**Category performance** (`renderCategoryPerformance`):
12. Each category row now shows its data-coverage fraction (e.g. "12/20
    reports") alongside the average score — a category averaged from 2
    of 20 complete reports (the rest `needsMoreData`) shouldn't read as
    an equally solid account-wide weakness as one averaged from all 20.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes,
same as Round 121). CSS brace-balance check (no new CSS needed — the
banner reuses the existing `.category-card` styling inline). New
isolated unit test (19 assertions, no DOM, no live calls): the
attention banner's dedup-by-URL logic keeps only the most recent
report's health data per site while still catching every distinct
failed report; a healthy account with no issues produces zero banner
items; average-pages-per-report and connection-rate both return null
(not 0 or NaN) when there's no qualifying data yet rather than showing
a misleading number; the sites-needing-attention count matches the
banner's own two flagged sites; broken-backlinks/cannibalization tag
counts default to 0 safely when a report has no backlinks data or no
`cannibalizationGsc` field at all; the backlinks trend arrow correctly
skips a report with an unavailable backlinks provider to find the
nearest real prior value, and returns no trend line at all when there's
nothing to compare against; and category data-coverage correctly counts
only reports with a real (non-`needsMoreData`) score for that category
against the true total of complete reports.

### Needs a deploy
None — entirely frontend, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=111` → `?v=112` across every frontend HTML/JS/CSS
file (59 files).

## Round 123 — Reports page, third pass: Lighthouse scores, Core Web Vitals, mobile/desktop gap, and Search Console's own sitemap status

### What was asked
"now in same way work more on the reports" (the same request, a third
consecutive time) — continue the Rounds 121-122 treatment further on the
Reports list page.

### What was found
The full PageSpeed result already fetched for every report carries far
more than the single performance number shown so far: three more
Lighthouse category scores (Accessibility, Best Practices, SEO), the raw
Core Web Vitals (LCP/CLS/INP), and a desktop-strategy run
(`pageSpeedDesktop`) alongside the existing mobile one — none of it used
anywhere in this list. Separately, `sitemapsStatusGsc` (Google's own
record of the submitted sitemap, not just "does sitemap.xml exist") and
`trafficByChannel` (the full GA4 channel breakdown, not just the isolated
organic-sessions number from Round 122) were also sitting unused. Same
rule as the last two rounds: every number below reuses data
`listReports()` already returns — no new Firestore read, no backend
change, no deploy.

### What changed
**Per-report row** (`renderList`):
1. Lighthouse Accessibility/Best Practices/SEO scores, shown compactly
   ("A11y 88 · BP 92 · SEO 95") in the row's meta line.
2. A Core Web Vitals tag ("Web Vitals 2/3 good"), judged against
   Google's own published "good" thresholds (LCP≤2500ms, CLS≤0.1,
   INP≤200ms — the same numbers the single-report view's LCP bar
   already uses) — flagged urgent when none of the available metrics
   pass.
3. A mobile-vs-desktop PageSpeed gap tag when the two scores differ by
   20+ points — usually points at a real, fixable mobile-specific issue
   (unoptimized images, render-blocking scripts) rather than a general
   site problem.
4. A sitemap-errors tag when Search Console's own sitemap record
   (`sitemapsStatusGsc`) shows errors — a genuinely different signal
   from the crawl's "sitemap.xml exists" check: this is whether Google
   was actually told about it and found it clean.

**Top metrics row** (`renderMetrics`):
5. Average Accessibility score across every report with PageSpeed data
   — called out on its own rather than folded into a generic Lighthouse
   average, since accessibility is the one of the three closest to an
   actual compliance concern (ADA/WCAG).
6. Sites failing Core Web Vitals — account-wide count of sites (latest
   report only, deduplicated by URL) where every available Core Web
   Vital is failing.

**Sites overview cards** (`renderSitesOverview`):
7. Organic search's share of total GA4 sessions for that site, computed
   from the full channel breakdown rather than assumed from the
   isolated organic-sessions figure alone.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-122). CSS brace-balance check (no new CSS needed — every
addition reuses the existing `.report-row-tag`/`.metric-card`
components). New isolated unit test (21 assertions, no DOM, no live
calls): the Lighthouse meta line only lists scores actually present,
never a blank placeholder for a missing one; the Core Web Vitals tag
counts only metrics that have real data toward its denominator (missing
metrics don't drag the fraction down) and correctly treats the exact
2500ms LCP boundary as passing; the mobile/desktop gap tag fires only
past the 20-point threshold and handles missing desktop data without
crashing; sitemap error counting sums correctly across a sitemap index's
multiple entries and returns 0 (not undefined) when GSC isn't connected;
the average accessibility score returns null rather than NaN when no
report has the data; the account-wide Core Web Vitals failure count
counts each site once by its most recent report only, ignoring an older
passing report for the same URL; and organic-share percentage returns
null rather than a misleading 0% when GA has no organic-search channel
data at all.

### Needs a deploy
None — entirely frontend, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=112` → `?v=113` across every frontend HTML/JS/CSS
file (59 files).

## Round 124 — Reports page, fourth pass: real Search Console clicks/position, referring domains, top query, and who to call when a domain/cert expires

### What was asked
"now in same way work more on the reports" (a fourth consecutive time) —
continue the Rounds 121-123 treatment further on the Reports list page.

### What was found
`google.gsc` already carries real Search Console clicks/impressions/
average position for the report's own 28-day window (used on the
single-report Position Tracking view), and `gscPriorPeriod` the same
numbers for the prior 28 days — neither had ever been shown on the list,
even though `organicSessionsGa` (the GA session count) already had been
since Round 122. `backlinks.referringDomains` and `topQueries` (already
sorted clicks-descending) were sitting unused too, as were
`domainHealth.registrar` and `sslHealth.issuer` — both fetched
specifically to answer "who's this registered/issued through" but never
shown anywhere outside the single-report expiry banner. Same rule as the
last three rounds: everything below reuses data `listReports()` already
returns — no new Firestore read, no backend change, no deploy.

### What changed
**Per-report row** (`renderList`):
1. Real Search Console clicks for the report's own 28-day window, with
   a ▲/▼ week-over-week arrow against `gscPriorPeriod` — a genuinely
   different number from the GA session count already shown (a GSC
   click is a search-result click; a GA session is everything after it).
2. Referring domains count, alongside the existing backlinks total —
   "how many separate sites link here" vs. "how many individual links
   exist" are different questions DataForSEO already answers in the
   same call.
3. A "Top query" tag naming the single best-performing search term for
   that report (from `topQueries[0]`, already sorted by clicks).
4. The domain-expiry and SSL-expiry urgent tags now name the registrar
   / certificate issuer in parentheses — "who do I need to log into to
   renew this" is the very next question once something shows as
   expiring soon.

**Top metrics row** (`renderMetrics`):
5. Average Search Console position across every site's latest report.
6. Sites ranking in the top 10 (by average position) — count.

**Sites overview cards** (`renderSitesOverview`):
7. Each site's own top-performing query, shown once per site (mirrors
   the per-row tag, at the site level instead of the report level).

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-123). CSS brace-balance check (no new CSS needed). New
isolated unit test (16 assertions, no DOM, no live calls): the GSC
clicks trend arrow correctly shows up/down against the prior period and
falls back to a bare number when no prior-period data exists; referring
domains is treated as a genuinely separate number from backlinks and
disappears when the provider is unavailable rather than showing a stale
count; the top-query tag uses `topQueries[0]` as-is (already sorted, not
re-sorted here) and handles an empty or missing array without a tag;
registrar/issuer are appended in parentheses only when RDAP/TLS actually
returned one, never as empty parens; and the account-wide average
position and top-10 count both deduplicate correctly to each site's most
recent report only, with a null (not NaN) average when no report has
Search Console data at all.

### Needs a deploy
None — entirely frontend, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=113` → `?v=114` across every frontend HTML/JS/CSS
file (59 files).

## Round 125 — Reports page, fifth pass: real-user Core Web Vitals, duplicate-content and average content-score rollups, and folding the tag row so it stays scannable

### What was asked
"now in same way work more on the reports" (a fifth consecutive time) —
continue the Rounds 121-124 treatment further on the Reports list page.

### What was found
Two more genuinely unused fields on the full report doc: `crawl.
avgContentScore` (the average of every page's own 0-100 content score,
already computed and used per-page in the Content Inventory section, but
never rolled up into one account-scannable number) and `crawl.
duplicateTitles`/`duplicateDescriptions` (arrays of duplicate-content
groups, each with the affected URLs — used to power per-page badges
elsewhere, never counted here). Separately, `cruxOrigin` — a real
Chrome-user Core Web Vitals measurement aggregated across the WHOLE
site, not just the one URL PageSpeed tests — was already being fetched
for the single-report page but never considered anywhere on the list,
even though it's a strictly more representative signal than the per-URL
lab/field numbers the existing Web Vitals tag was built on (Round 123).
Same rule as the last four rounds: every number below reuses data
`listReports()` already returns — no new Firestore read, no backend
change, no deploy.

Also addressed directly: after four rounds of adding real per-row tags,
a single report row could carry up to 10 of them — flagged at the end
of Round 124 as worth tightening rather than only continuing to add.

### What changed
**New data, same "surface what's already computed" rule:**
1. Average content score, in the row's meta line ("Avg content score
   72/100") — a one-number read on overall content quality without
   opening the Content Inventory tab.
2. A duplicate-content-issues tag, combining duplicate-title and
   duplicate-description group counts from the crawl.
3. The Web Vitals tag now prefers `cruxOrigin`'s real-user, site-wide
   data over the per-URL PageSpeed numbers whenever Google actually has
   enough real-user traffic to report it (most small/new sites won't,
   which is exactly why this falls back to the existing per-URL data
   rather than ever showing nothing) — labeled "(real users)" in the tag
   and explained in its tooltip so the two data sources are never
   conflated.

**Decluttering the tag row** (directly answering the Round 124 note):
4. Per-row tags beyond the first 5 now fold behind a "+N more" toggle
   button instead of running the row on indefinitely — clicking it
   reveals the rest in place. Every tag added over the last four rounds
   is still there and still one click away; scanning the list itself
   stays fast regardless of how many real, individually-useful tags a
   given report has accumulated.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-124). CSS brace-balance check (two small new rules: the
"+N more" button styled to match the surrounding tags rather than
looking like a distinct control, and `display: contents` on the reveal
wrapper so its tags join the existing flex/wrap layout directly instead
of nesting inside one oversized box). New isolated unit test (15
assertions, no DOM, no live calls): the content-score and duplicate-
content additions handle missing crawl data without crashing; the Core
Web Vitals source-preference logic correctly picks cruxOrigin's real-user
numbers over pageSpeed's when both are available (and judges by the
PREFERRED source's own values, not a mix), falls back to pageSpeed
cleanly when cruxOrigin has no data, and shows no tag at all only when
neither source does; and the tag-splitting logic caps the visible set at
exactly 5, preserves every tag's content and order across the visible/
hidden split with nothing dropped, and folds nothing away at all when a
report has 5 or fewer tags to begin with.

### Needs a deploy
None — entirely frontend, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=114` → `?v=115` across every frontend HTML/JS/CSS
file (59 files).

## Round 126 — Reports page, sixth pass: one consolidated technical-issues count, E-E-A-T trust-page signals, and where search traffic actually comes from

### What was asked
"now in same way work more on the reports" (a sixth consecutive time) —
continue the Rounds 121-125 treatment further on the Reports list page.

### What was found
A cluster of crawl-wide technical checks — orphan pages, duplicate
meta-tag pages, meta-refresh redirects, placeholder/lorem-ipsum content,
missing or multiple H1s, a conflicting Analytics ID across pages, and
near-duplicate page pairs — already each power their own section of the
Content Inventory, but none of them, individually or together, showed as
much as a count on the Reports list. Separately, `crawl.trustPages`
(whether an About, Contact, and Privacy-or-Terms page were found — the
exact E-E-A-T "trust signal" pages Google's own guidance and AI answer
engines look for before citing a site) was computed every crawl but
never surfaced outside its implicit role in the AI/LLM Ranking category
score. And `deviceBreakdownGsc`/`countryBreakdownGsc` (Search Console's
own device and country dimensions, already fetched for the single-report
Position Tracking view) had never been summarized anywhere on this list.
Same rule as the last five rounds: everything below reuses data
`listReports()` already returns — no new Firestore read, no backend
change, no deploy.

### What changed
**Per-report row** (`renderList`) — deliberately kept to just 2 new tags,
not 9, given the tag-crowding already addressed in Round 125:
1. One **consolidated** "N technical issues" tag combining all 8 crawl-
   wide checks above into a single count (with the full breakdown in its
   tooltip) — flags "this crawl found real technical issues, go look"
   without adding 8 separate tags back onto a row that just got a "+N
   more" fold specifically to stay scannable.
2. A "Trust signals X/3" tag from `crawl.trustPages` — flagged urgent
   when none of the three are found.

**Top metrics row** (`renderMetrics`):
3. Sites missing 2 or more of the 3 trust pages — account-wide count,
   deduplicated to each site's latest report. A genuinely easy, concrete
   fix (these are simple static pages, not a technical project), worth
   calling out as its own number.

**Sites overview cards** (`renderSitesOverview`):
4. A combined device/country line ("62% mobile search · top market:
   USA") from Search Console's own breakdowns — folded into one line
   rather than two more separate stat lines, since together they answer
   one real question: who's actually finding this site, on what device,
   from where.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-125). CSS brace-balance check (no new CSS needed — every
addition reuses the existing `.report-row-tag`/`.metric-card`
components, and the new sites-overview line matches the styling already
used for the backlinks/organic-share/top-query lines added in Rounds
122-124). New isolated unit test (11 assertions, no DOM, no live calls):
the consolidated technical-issues count sums correctly across every
category (including correctly counting a truthy `gaIdConflict` object
as exactly 1 issue, not counting a falsy one at all) and returns 0
rather than crashing when crawl data is missing entirely; the trust-
signals tag is correctly flagged urgent only at 0/3 and shows no tag at
all (not a fabricated 0/3) when a report predates this check; the
account-wide missing-trust-pages count deduplicates to each site's most
recent report only; and the device/country line only shows a mobile
percentage when real mobile click data exists (never assumes 0%) and
produces nothing at all when Search Console isn't connected.

### Needs a deploy
None — entirely frontend, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=115` → `?v=116` across every frontend HTML/JS/CSS
file (59 files).

## Round 127 — Reports page, seventh pass: new-vs-returning visitors, rich results actually earning clicks, Google Discover, and the single best-performing page

### What was asked
"now in same way work more on the reports" (a seventh consecutive time)
— continue the Rounds 121-126 treatment further on the Reports list
page.

### What was found
`newVsReturningGa` (GA4's new-vs-returning split), `searchAppearanceGsc`
(which rich-result types — FAQ, Sitelinks, Review snippets — actually
earned real clicks site-wide), `discoverNewsGsc` (Google Discover and
Google News traffic, a genuinely separate source from regular search),
and `topPagesGsc` (the same shape as `topQueries` but dimensioned by
page instead of query) were all already being fetched for the single-
report page and had never been shown anywhere on the list. Same rule as
the last six rounds: everything below reuses data `listReports()`
already returns — no new Firestore read, no backend change, no deploy.

### What changed
**Per-report row meta line** (`renderList`) — one addition, kept modest:
1. New-visitor share ("62% new visitors") from GA4's own segment split.

**Per-report row tags** — three additions:
2. A "Rich results: N types" tag when `searchAppearanceGsc` shows any
   rich-result type actually earning clicks (the specific types listed
   in its tooltip) — a genuinely different, more authoritative signal
   than the single-URL rich-result eligibility check already on the
   report itself: this is proof it's happening in the wild, site-wide.
3. A Google Discover clicks tag, shown only on the (uncommon, and
   worth calling out precisely because it's uncommon) sites actually
   getting Discover traffic — a positive signal, not an issue.
4. A "Top page" tag naming the single best-performing URL in search
   (from `topPagesGsc[0]`), sitting alongside the existing "Top query"
   tag — the two answer different questions (best keyword vs. best
   page) that happen to use the same underlying GSC dimension pattern.

**Top metrics row** (`renderMetrics`):
5. Sites with at least one rich-result type earning clicks — account-
   wide count, deduplicated to each site's latest report, same pattern
   as every other headline number added in Rounds 122-126.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-126). CSS brace-balance check (no new CSS needed — every
addition reuses the existing `.report-row-tag`/`.metric-card`
components, and the new tags fold into the "+N more" toggle added in
Round 125 exactly like every tag before them). New isolated unit test
(14 assertions, no DOM, no live calls): new-visitor percentage returns
null (not a false 0%) when GA4's "new" segment is absent entirely; the
rich-results and Discover-clicks tags both correctly show nothing rather
than a fabricated zero when a site has none (the common case for most
sites, which is exactly why showing real values only matters); the
top-page tag strips the protocol/host to show a compact path and falls
back to "/" for a bare homepage URL with no path; and the account-wide
rich-results count deduplicates correctly to each site's most recent
report only.

### Needs a deploy
None — entirely frontend, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=116` → `?v=117` across every frontend HTML/JS/CSS
file (59 files).

## Round 128 — Reports page, eighth pass: real Chrome-user LCP trend over time, and a genuine daily-search-clicks sparkline

### What was asked
"now in same way work more on the reports" (an eighth consecutive time)
— continue the Rounds 121-127 treatment further on the Reports list
page.

### What was found
Two fields left over from the last round's note that most remaining
unused fields (`topPagesGa`, `browserBreakdownGa`, `gscTrend`, `gaTrend`,
`cruxHistory`, `backlinksDetailed`) are more detail-page material than
list-summary material — on closer look, two of them still had a real,
proportionate use on the LIST specifically: `cruxHistory` (up to 12
weeks of real Chrome-user LCP, already fetched for the single-report
page) gives an actual trend — getting faster or slower for real
visitors over time — that the existing single-snapshot Web Vitals tag
(Round 123) can't show; and `gscTrend` (Search Console's own day-by-day
clicks for the report's 28-day window) is real shaped data that the
existing `sparklineSvg()` helper (built for the score-history line)
could draw as-is, just fed a different series. Same rule as the last
seven rounds: everything below reuses data `listReports()` already
returns — no new Firestore read, no backend change, no deploy.

### What changed
**Per-report row tag** (`renderList`):
1. An "LCP improving/worsening N% (real users)" tag — compares the
   earliest and most recent available week in `cruxHistory`, only shown
   past a 10% move either way so ordinary week-to-week noise doesn't get
   reported as a trend. Distinct from the existing Web Vitals tag (a
   single current snapshot) — this is real change over real time, for
   real visitors, not a lab measurement.

**Sites overview cards** (`renderSitesOverview`):
2. A genuine second sparkline — daily Search Console clicks over the
   report's own 28-day window, reusing the exact same `sparklineSvg()`
   the score-history line already draws with. A brand-new site with only
   one report ever run has nothing for the score sparkline yet, but
   still gets a real trend shape here, since it comes from within that
   one report's own day-by-day data rather than report-to-report history.

**Top metrics row** (`renderMetrics`):
3. Sites with worsening real-user LCP (10%+ over available history) —
   account-wide count, deduplicated to each site's latest report. Unlike
   most counts added in prior rounds, this one only exists at all when
   there's real multi-week CrUX history to compare — most reports won't
   have it, which is exactly why it's worth calling out on the ones that
   do.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-127). CSS brace-balance check (no new CSS needed — the
new tag reuses `.report-row-tag`, and the new sparkline reuses the
existing sparkline markup pattern). New isolated unit test (10
assertions, no DOM, no live calls): the LCP trend correctly flags
improving vs. worsening by sign, respects the 10% noise floor, and shows
no tag when CrUX history is unavailable or too short to compare (the
common case); the sparkline data feed extracts daily click counts in
order, treats a day with no clicks field as a real 0 rather than
dropping it from the series, and requires at least 2 points same as the
existing score sparkline; and the account-wide worsening-LCP count
deduplicates correctly to each site's most recent report only.

### Needs a deploy
None — entirely frontend, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=117` → `?v=118` across every frontend HTML/JS/CSS
file (59 files).

## Round 129 — Reports page, ninth pass: the actual backlink sample (dofollow %, top link, link-building momentum) and GA's own top page

### What was asked
"now in same way work more on the reports" (a ninth consecutive time) —
continue the Rounds 121-128 treatment further on the Reports list page.

### What was found
`backlinksDetailed` — the per-link sample (up to 20, one per domain,
sorted by rank) behind the aggregate `backlinks.backlinks` count, each
entry carrying its own dofollow flag, domain rank, and first-seen date —
had never been touched by any of the last eight rounds, even though the
aggregate counts built from the same DataForSEO call were used starting
in Round 122. `topPagesGa` (GA4's own top-page-by-sessions list,
alongside `topPagesGsc` already used in Round 127) was the other
genuinely unused field left. Same rule as the last eight rounds:
everything below reuses data `listReports()` already returns — no new
Firestore read, no backend change, no deploy.

### What changed
**Per-report row meta line** (`renderList`):
1. Dofollow-backlink percentage — what share of the sampled link profile
   actually passes authority, not just how many links exist.

**Per-report row tags:**
2. "Top backlink" — the single highest-authority linking domain (from
   the already rank-sorted sample), with dofollow status and domain rank
   in its tooltip.
3. "Top page (GA)" — the best-performing page by GA4 sessions, alongside
   the existing GSC-clicks "Top page" tag from Round 127. Deliberately
   both: a page can earn plenty of search clicks with poor on-page
   engagement, or the reverse via direct/social/referral traffic GSC
   never sees — the two rankings can genuinely disagree.

**Sites overview cards** (`renderSitesOverview`):
4. A "newest link Nd ago" note appended to the existing backlinks-count
   line (not a new line) — whether the link profile is still actively
   growing (real link-building momentum) or has gone stale, from the
   most recent `firstSeen` date across the whole sample.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-128). CSS brace-balance check (no new CSS needed). New
isolated unit test (12 assertions, no DOM, no live calls): dofollow
percentage returns null rather than a false 0% on an empty sample; the
top-backlink hostname extraction handles a malformed `urlFrom` by
falling back to the raw string instead of crashing the row (DataForSEO's
own output isn't a guaranteed well-formed URL); the GA4 engagement rate
is correctly converted from its native 0-1 scale to a whole-number
percentage and shows "n/a" rather than a misleading "0%" when absent;
and the newest-link note correctly finds the true most-recent
`firstSeen` across the WHOLE sample (not just the first array entry),
handles a same-day link as "today", and skips entries with no date at
all rather than producing a broken date.

### Needs a deploy
None — entirely frontend, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=118` → `?v=119` across every frontend HTML/JS/CSS
file (59 files).

## Round 130 — Reports page, tenth pass: making nine rounds of surfaced data actually usable — new sort modes and a real attention filter

### What was asked
"now in same way work more on the reports" (a tenth consecutive time) —
continue the Rounds 121-129 treatment further on the Reports list page.

### What changed direction
Nine rounds straight surfaced real, previously-unused report data as
text — meta-line fragments, tags, metric tiles, sparklines. At this
point nearly every reasonable field on the report doc has a home
somewhere on this page. Rather than keep adding thinner and thinner text
facts, this round makes what's ALREADY there more usable: the technical-
issues count, trust-signals count, backlinks total, and PageSpeed score
were each visible per-row as a tag, but the only way to act on "which
report has the most technical issues" or "which sites are weakest on
trust signals" across a whole account was scanning every row by eye.
Still the same zero-backend-cost rule — everything below is pure
client-side sorting/filtering over data `listReports()` already
returned.

### What changed
1. **Four new sort modes**, added to the existing "Newest first / Oldest
   first / Lowest score first / Highest score first" dropdown: "Most
   technical issues first," "Weakest trust signals first," "Most
   backlinks first," and "Slowest PageSpeed first." Each is built on the
   exact same count the row's own tag already shows — pulled out into
   shared helper functions (`technicalIssuesCount`, `trustSignalsCount`)
   so the tag and the sort can never quietly disagree with each other.
2. A **"Needs attention only" checkbox** next to the sort dropdown —
   filters the list down to reports with an expiring domain, an expiring
   SSL certificate, or a failed status, reusing the exact same condition
   the attention banner and the "Sites needing attention" metric tile
   already use (`reportNeedsAttention`), rather than inventing a second,
   possibly-inconsistent definition of "needs attention."
3. Both new sort modes and the filter correctly send reports with no
   measured data at all (an older report predating a given check, or a
   provider that was unavailable) to the bottom rather than treating
   "unmeasured" the same as "measured and zero/bad" — the same
   null-handling principle the existing score sort already used, now
   applied consistently to the four new ones.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-129). CSS brace-balance check (no new CSS — the new
checkbox control reuses existing form-element styling inline). New
isolated unit test (11 assertions, no DOM, no live calls): each of the
four new sort modes orders reports correctly by its own real count/value
and — critically — sends a report with missing data on that dimension to
the bottom rather than letting it rank as if it measured 0 (which would
misrepresent an unmeasured report as either "worst" or "best" depending
on sort direction); and the attention filter correctly flags an expiring
domain or a failed report while leaving a genuinely healthy report
unflagged.

### Needs a deploy
None — entirely frontend, zero new backend fields, pure client-side
sorting/filtering. Just re-upload `frontend/` to Hostinger.

Cache-bust bumped `?v=119` → `?v=120` across every frontend HTML/JS/CSS
file (59 files).

## Round 131 — Reports page, eleventh pass: export the filtered list as a real CSV

### What was asked
"now in same way work more on the reports" (an eleventh consecutive
time) — continue the Rounds 121-130 treatment further on the Reports
list page.

### What changed
Continues the Round 130 pivot toward usability rather than more text.
Ten rounds of surfacing real report data as meta-line fragments, tags,
metric tiles, and sort modes had no way to leave the browser at all —
an agency account wanting to hand a client (or their own manager) a
spreadsheet of report data had to copy it out by hand. Added an
**Export CSV** button next to the sort dropdown that downloads exactly
what's currently on screen — honoring the search box, the sort mode, and
the "Needs attention only" filter from Round 130, rather than a fresh,
possibly-inconsistent re-fetch.

The export carries 23 columns, every one a field already surfaced
somewhere on this page across the last ten rounds: URL, date, status,
score, weakest category, technical issues, trust signals, backlinks,
referring domains, dofollow %, PageSpeed + Accessibility + Best
Practices + SEO scores, Web Vitals pass count, GSC clicks and average
position, organic sessions, domain/SSL days left, sitemap GSC errors,
rich-result type count, and keyword cannibalization count. Numeric
columns (domain days left, GSC clicks, etc.) export as raw numbers, not
formatted strings like "expires in 12d" — so the CSV is actually usable
for further sorting/filtering in a spreadsheet, not just a copy of the
page's own display text.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-130). CSS brace-balance check (no new CSS — the export
button reuses the existing `.logout-btn` styling already used for
Select/Compare/etc.). New isolated unit test (14 assertions, no DOM, no
live calls): CSV field escaping correctly doubles a literal embedded
quote and keeps a comma-containing value (a URL, a category name) intact
as one field rather than corrupting the column count; per-report field
extraction (dofollow %, trust signals, Web Vitals, domain days left)
exports an empty cell rather than a fabricated 0 when the underlying
data was never measured, mirroring the same null-handling the on-page
tags already use; and full CSV assembly produces the right number of
CRLF-joined lines with a header row quoted the same consistent way as
every data row.

### Needs a deploy
None — entirely frontend, zero new backend fields, a client-side CSV
built in the browser from data already in hand. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=120` → `?v=121` across every frontend HTML/JS/CSS
file (59 files).

## Round 132 — Reports page, twelfth pass: bookmarkable/shareable filtered views, and a one-click plain-text summary per report

### What was asked
"now in same way work more on the reports" (a twelfth consecutive time)
— continue the Rounds 121-131 treatment further on the Reports list
page.

### What changed
Continues the Rounds 130-131 shift toward usability. Two gaps addressed:

1. **Search/sort/attention-filter state now lives in the URL's own query
   string** (`?q=…&sort=…&attn=1`), synced via `history.replaceState` on
   every change and restored on load. A filtered view — "just the sites
   that need attention, worst PageSpeed first" — is now a real link:
   bookmark it, paste it into a message, or just refresh the page
   without losing the view. The default state (empty search, "newest"
   sort, filter off) deliberately produces an empty query string rather
   than cluttering every plain visit to the page with parameters, and an
   unrecognized/tampered `sort` value in the URL falls back to the safe
   default instead of being applied blindly.
2. **A "Copy summary" button on every row** (⧉, next to retry/delete) —
   copies a short plain-text digest (URL, score and weakest category,
   backlinks, PageSpeed, GSC clicks, any domain/SSL urgency, audit date)
   to the clipboard via `navigator.clipboard`, for pasting straight into
   an email, a Slack message, or a client update without opening the
   report or building a whole CSV export for just one site.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-131). CSS brace-balance check (one small new rule,
`.row-copy`, matching the existing `.row-retry`/`.row-delete` button
styling). New isolated unit test (14 assertions, no DOM, no live calls):
building the URL query string produces nothing at all for the default
state, trims whitespace from the search term, and correctly round-trips
back to the exact same filter state through the parse function; a
tampered or unrecognized `sort` value in the URL is rejected in favor of
the safe default rather than applied as-is; and `reportSummaryText`
correctly names the real weakest category and score, states a failed
report's actual error message instead of a score it doesn't have, and
includes an urgent domain-expiry warning in the copied text.

### Needs a deploy
None — entirely frontend, zero new backend fields; URL state and
clipboard copy are both pure browser APIs. Just re-upload `frontend/`
to Hostinger.

Cache-bust bumped `?v=121` → `?v=122` across every frontend HTML/JS/CSS
file (59 files).

## Round 133 — Reports page, thirteenth pass: bulk copy/export for selected rows, and keyboard shortcuts

### What was asked
"now in same way work more on the reports" (a thirteenth consecutive
time) — continue the Rounds 121-132 treatment further on the Reports
list page.

### What changed
Continues the Rounds 130-132 shift toward usability, this time
extending the pre-existing Select-mode bulk-action bar (which already
powered "Compare" and "Delete selected") rather than building anything
parallel to it:

1. **"Copy summaries"** — copies Round 132's plain-text
   `reportSummaryText()` digest for every *selected* report, joined with
   a blank-line-and-dash separator, in one clipboard write. Useful for
   pasting a handful of specific sites into an update without exporting
   the whole filtered list or copying them one row at a time.
2. **"Export CSV"** — exports Round 131's CSV, but scoped to the
   selected reports rather than whatever the current search/sort/filter
   happens to show. The CSV-download logic (Blob creation, the
   temporary `<a download>` element, the confirmation toast) was pulled
   out of the top-level "Export CSV" button's handler into one shared
   `downloadReportsCsv(reports)` function, so both entry points — export
   everything currently filtered, or export just what's checked — stay
   identical in output shape and can't drift apart.
3. **Two keyboard shortcuts**: `/` focuses the search box (ignored while
   already typing in any input/textarea/select, and while any modifier
   key is held, so it doesn't hijack a literal "/" being typed into a
   URL search term or a browser/OS shortcut); `Escape` clears the search
   box, but only when the search box is the focused element and
   actually has a value, so it doesn't steal Escape from some other
   control on the page. The search box's placeholder now hints at the
   shortcut ("Filter by URL… (press / to focus)").

Both bulk buttons stay disabled until at least one row is selected,
matching how "Compare" and "Delete selected" already behave.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as Rounds 121-132). CSS brace-balance check (554 open / 554 close,
unchanged — the two new bulk-bar buttons reuse the existing `.logout-btn`
class rather than needing new rules). New isolated unit test (20
assertions, no DOM, no live calls): bulk copy includes only the selected
reports' summaries and excludes everything else, joins two summaries
with the separator but a single selection produces none, and an empty
selection is handled safely; bulk export reads from the full report list
filtered by `selectedIds` rather than accidentally falling back to
whatever the top-level filtered/sorted view happens to be showing (a
regression guard, since a search could scroll a selected row out of view
without deselecting it); the `/` shortcut is suppressed while typing in
an input/textarea/select or while any modifier key is held, and `Escape`
only clears the search box when it's both focused and non-empty.

### Needs a deploy
None — entirely frontend, zero new backend fields; bulk copy/export
reuse existing clipboard/CSV logic, and the keyboard shortcuts are a
plain `keydown` listener. Just re-upload `frontend/` to Hostinger.

Cache-bust bumped `?v=122` → `?v=123` across every frontend HTML/JS/CSS
file (59 files).

## Round 134 — Reports page, fourteenth pass: fixing the animations themselves, not just adding more data

### What was asked
"now work on the ui animations and report visiual properly take your
time 20 to 25 min but work completely" — a shift in direction from the
previous 13 rounds: not more surfaced fields, but the actual motion and
visual polish of the Reports page.

### What changed
A full pass through the page looking specifically for animation gaps
and rough edges, rather than more data to surface:

1. **Fixed a real bug in the existing entrance animation.** Every row's
   staggered fade-in was declared directly on `.report-row`, which meant
   it replayed on every single row, every single time `renderList()`
   ran — including every keystroke in the search box (debounced, but
   still: type a 5-character search term and the whole list visibly
   bounced 5 times). The entrance animation now only plays on a genuine
   first load or "Load more" (`animateEntrance` flag, explicit at those
   two call sites); every filter/sort/search-driven re-render instead
   gets a quick opacity crossfade (`.reports-list.is-refreshing`) so an
   update reads as "the list just refreshed," not "the page is
   flickering." Reduced-motion visitors get neither — content just
   swaps instantly, exactly as before.
2. **The account-wide "Category performance" and "Score distribution"
   bars now actually grow in** instead of rendering already at full
   width. Reused the exact `.mini-bar-track`/`.mini-bar-fill` +
   `data-target-width` pattern report-render.js already uses for every
   other bar on the site (render at width:0, set the real width a frame
   later so the CSS transition has something to animate) — these two
   cards were the one place on the site still building bars pre-filled
   with no transition at all.
3. **The score-history and search-clicks sparklines now draw themselves
   in** left to right (`pathLength="100"` + a stroke-dash CSS animation)
   instead of appearing as an already-finished line.
4. **The bulk-action bar and the "no results" message now animate in**
   (a small slide-and-fade for the bar, a fade-up for the empty state)
   instead of snapping from `display:none` to visible with nothing in
   between.

Every new animation has a `prefers-reduced-motion: reduce` guard,
matching the pattern already used elsewhere on the site (the score
gauge's celebration glow, the tab indicator, etc.).

Report-detail.html/report-render.js were deliberately left alone this
round — that page already carries a lot of animation from earlier
rounds (the score gauge's fill/celebrate/sparkle sequence, per-category
fade-ins, the same mini-bar-fill grow-in used here, tab transitions) and
a survey of it didn't turn up a comparable gap; the Reports *list* page
was where the real rough edges were.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched this round — zero backend changes, same
as every round since 121). CSS brace-balance check (554 → 570 open/close,
matching the 16 new braces added). New isolated unit test (17
assertions, no DOM, no live calls — the animation logic itself is CSS
that Node can't execute, so this exercises the JS-side decisions that
drive it): the crossfade-vs-full-entrance choice resolves correctly for
first load, filter changes, and reduced motion; each call site requests
the animateEntrance value it's supposed to (the actual regression this
round fixes — first load animates, typing in search does not replay
it); the two account-wide bars' target-width math is unchanged by the
animation change; and every sparkline's markup carries what the CSS
draw-in animation needs regardless of point count.

### Needs a deploy
None — entirely CSS/JS, zero new backend fields, zero markup requiring
new browser features (CSS animations, `pathLength`, and
`prefers-reduced-motion` are all long-supported). Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=123` → `?v=124` across every frontend HTML/JS/CSS
file (59 files).

## Round 135 — Report detail page: fixing two real animation/feedback gaps, not the Reports list this time

### What was asked
"now work on the ui animations and report visiual properly take your
time 20 to 25 min but work completely" — the same instruction as Round
134, repeated. Round 134 covered the Reports *list* page and explicitly
noted it had deliberately left report-detail.html/report-render.js
alone, having found no comparable gap on a first pass. Taking the
repeated instruction as the cue to go back and look harder at that page
specifically.

### What changed
A closer read of report-render.js (4,000+ lines, ~40 render functions)
confirmed most of it already reuses the same well-animated shared
components (`.category-card`, `.findings-list .finding`, `.metric-card`,
`.mini-bar-fill`, the tab-switcher) — genuinely mature. Two real,
narrow gaps turned up on a closer pass, not invented busywork:

1. **The "Export JSON" button gave zero on-screen feedback.** Its four
   sibling buttons in the same row (Track this site weekly, Share
   report, Copy summary, Download PDF report) all confirm themselves —
   a status message or a button-text change. Export JSON just silently
   triggered a browser download and left the page exactly as it looked
   before the click, which reads as "did that actually do anything?" on
   a slow connection. Now calls the same `setStatus()` its neighbor Copy
   summary already uses.
2. **Every expandable finding on the entire report — checklist items,
   GEO signals, backlinks, duplicate-content pairs, everything
   `expandableFinding()` builds, which is dozens of `<details>` elements
   per report — faded its content in on open (`.finding-expand-body`'s
   own `fadeInUp`) but snapped shut instantly on close, because
   `<details>` gives browsers no native transition for that. A new
   `wireFindingExpandClose()` intercepts the closing click, lets the
   body fade out first, then actually closes it — wired on both render
   paths (the normal report and a failed report's own "How to fix"
   details). Skipped entirely for reduced-motion visitors, who keep the
   original instant close.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched — zero backend changes, same as every
round since 121). CSS brace-balance check (570 → 571 open/close, the
one new rule added). New isolated unit test (11 assertions, no DOM, no
live calls): the Export JSON handler now calls `setStatus()` with a
message that actually names what happened; the close-interception logic
correctly skips wiring under reduced motion and only intercepts a click
that's actually closing (not opening) a details element; and — the
real regression guard here — the test reads both actual source files
and asserts the JS's close delay (currently 130ms) exactly matches the
CSS fade-out's own duration, since a mismatch would either cut the fade
off partway through or leave the finding sitting transparent-but-still-
open for a beat. Also confirms the wiring call is present on both
render paths (success and failed-report), not just one.

### Needs a deploy
None — entirely frontend JS/CSS, zero new backend fields. Just
re-upload `frontend/` to Hostinger.

Cache-bust bumped `?v=124` → `?v=125` across every frontend HTML/JS/CSS
file (59 files).

## Round 136 — the PDF export was silently dropping content, not an animation gap

### What was asked
"now work on the ui animations and report visiual properly take your
time 20 to 25 min but work completely" — the same instruction a third
time. Rounds 134 and 135 covered the Reports list page and the report
detail page's on-screen animations respectively; this round surveyed
the two remaining "report" surfaces (compare.html and dashboard.html)
for anything comparable.

### What changed
Read through compare.js/compare.html and dashboard.js/dashboard.html in
full. Both check out clean: every conditionally-shown element on either
page (`#compare-warning`, `#compare-chart-card`, the quota gauge, the
recent-report shortcuts) already inherits its entrance animation from a
shared class (`.placeholder-card`, `.category-card`) or an explicit
helper (`revealResults()`, `animateNumber()`) — confirmed by reading the
actual CSS/JS, not assumed. No manufactured changes on either page.

Instead, re-reading report-detail.js's PDF export function
(`downloadPdf`, wired to the "Download PDF report" button) surfaced a
real bug that has nothing to do with animation timing but everything to
do with what the *exported report itself* actually looks like:

`downloadPdf` builds its export container from `bodyEl.innerHTML` — a
plain HTML **string**, not the live page — so anything whose visibility
depends on interaction that may never have happened clones in whatever
state it happened to be in on screen, not its "real" content:
- A finding the person never clicked open (any `<details class=
  "finding-expand">` — used for every checklist item, GEO signal,
  backlink, duplicate-content pair on the whole report) has no rendered
  body for html2canvas to capture — its "why/how to fix" text is just
  gone from the PDF, not merely collapsed.
- A Content Inventory page card the person never scrolled to (these
  render at `opacity:0` until `wireContentPageReveal`'s
  IntersectionObserver marks them `.is-revealed`) clones at that same
  `opacity:0` — a blank white box in the PDF, for every page the person
  hadn't happened to scroll past before clicking export.

The browser's own native print path (Cmd/Ctrl+P) already has a
`beforeprint`/`afterprint` listener that force-opens every finding for
exactly this reason — it just never occurred to anyone that the
separate html2pdf-based "Download PDF report" button needed the same
treatment, since it doesn't go through the browser's print pipeline at
all. Fixed by forcing every closed finding open and every un-revealed
content card (plus its score ring's real final `stroke-dashoffset`)
right before the export container is handed to html2canvas — there's
nothing to restore afterward, since the whole container is discarded
once the export finishes.

Flagging honestly rather than quietly leaving it: canvas-based mini
charts elsewhere in the report (per-category score gauges, pass/warn/
fail donuts, the Lighthouse/backlinks/CrUX trend charts) don't survive
this same clone-to-string step either — a `<canvas>`'s drawn pixels
aren't part of its HTML serialization at all. The existing code already
knew this for the one main score gauge (swapped for a plain number) but
never extended that to the many smaller canvases sprinkled through the
rest of the report. That's a real, separate gap, bigger than this
round's time budget — worth a dedicated round of its own, not something
to paper over here.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched — zero backend changes). CSS unchanged
this round (no new rules needed — both fixes are pure JS), brace balance
re-confirmed at 571/571. New isolated unit test (10 assertions, no DOM,
no live calls — html2canvas/PDF rendering can't be exercised in Node):
the force-open logic only touches closed findings and leaves an already-
open one alone; the force-reveal logic only touches un-revealed content
cards, sets the real final stroke-dashoffset (not a placeholder), and
doesn't throw on a card with no score ring at all; and a source-level
regression guard confirms both querySelectorAll calls actually shipped
in `downloadPdf()`, positioned before `.save()` actually captures the
container (fixing visibility after the snapshot was taken would do
nothing).

### Needs a deploy
None — entirely frontend JS, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=125` → `?v=126` across every frontend HTML/JS/CSS
file (59 files).

## Round 137 — closing the gap Round 136 flagged: every chart in the exported PDF, not just the score gauge

### What was asked
"work on the ui animations and effects" — a shorter version of the same
ongoing instruction, no time budget stated this time.

### What changed
Round 136 fixed two real bugs in "Download PDF report" (collapsed
findings, un-revealed Content Inventory cards) and explicitly flagged a
third, bigger one as deliberately out of scope for that round's time
budget: every canvas-based chart in the report *except* the one main
score gauge — every per-category score gauge, every pass/warn/fail
donut, the CTR gauge, the Lighthouse gauges, and the backlinks/CrUX/
Content-Inventory trend charts — exports as a blank rectangle, because
a `<canvas>` element's drawn pixels are never part of its HTML, and the
export container is built from `bodyEl.innerHTML` (a plain string, not
the live page).

Closed that gap this round. `downloadPdf()` now sweeps every id'd
canvas still on the live page, captures its actual drawn bitmap via
`toDataURL()` (this only works on a canvas that's genuinely been
painted — the clone's copy never has been), and swaps the container's
matching canvas for a plain `<img>` at the same on-screen size. Matched
by element id, so the one canvas already handled by the existing
score-gauge fix (removed entirely by that point, replaced with a text
score-badge) is silently skipped rather than double-handled or erroring
on a clone that no longer has it.

One limitation carried over honestly rather than solved: a chart living
on a report tab the person never opened before clicking export may have
been sized at 0×0 by Chart.js (a responsive canvas only gets its real
size once its tab panel is actually visible — see `activateTab`'s own
resize-on-switch handling in report-render.js) and can still export
blank or tiny. The fix falls back to the canvas's own `width`/`height`
attribute when its live bounding rect comes back empty, which helps in
some cases, but doesn't fully solve a genuinely zero-sized canvas.
Visiting each tab once before exporting works around it; resizing every
chart before export regardless of which tab is active would be the
real fix, and is more invasive than this round's scope.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched — zero backend changes). CSS unchanged
this round (pure JS fix), brace balance re-confirmed at 571/571. New
isolated unit test (11 assertions, no DOM, no live `<canvas>` — Node
has none, so the swap decision logic is re-implemented against plain
mock objects standing in for canvas/img elements): a normal chart with
a matching id in the clone gets swapped; the already-handled score
gauge is skipped rather than erroring on a clone that no longer has it;
a canvas whose `toDataURL()` throws is caught and doesn't take the rest
of the export down with it; a never-visited-tab chart with an empty
live bounding rect still gets swapped, correctly falling back to its
own width/height attribute; and a source-level check confirms the fix
shipped in the right place — after the score-gauge swap (so it finds
that canvas already gone, not racing it) and before the container is
even appended to the document (well before html2pdf captures it).

### Needs a deploy
None — entirely frontend JS, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=126` → `?v=127` across every frontend HTML/JS/CSS
file (59 files).

## Round 138 — data visualization audit: one real color-consistency bug, using the dataviz skill's checklist

### What was asked
"work more on the data visiual" — narrower than the previous few
rounds' "ui animations," specifically about the charts and data
visualization themselves.

### What changed
Loaded the dataviz skill and used its procedure to audit every Chart.js
call site in the app (22 charts across 9 files) rather than eyeballing
colors:

- **No dual-axis charts anywhere** — checked (grep for `yAxisID`/a
  second `y1` scale came back empty). This is the skill's #1 flagged
  anti-pattern and the app was already clean of it.
- **Every hand-picked doughnut palette turned out to already be
  correct and deliberate**: Cited/Not cited and Dofollow/Nofollow both
  use pass-green for the "good" side and neutral gray for the other
  (a fair characterization, not a status color misapplied to something
  neutral); Organic/Paid keywords uses accent/amber, neither implying
  good or bad; Passed/Warnings/Errors uses pass/amber/fail directly —
  because that data genuinely *is* status, which is exactly when the
  skill says those colors belong.
- **One real, provable bug**: `seriesColors(4)`, a generic categorical
  palette (indigo/green/amber/red, cycling through the app's accent and
  status colors with no particular meaning), was being used for the
  "Top 3 / 4-10 / 11-20 / Beyond 20" keyword-position bar chart on
  *both* position-tracking.html and seo-dashboard.html. But those exact
  same four tiers are ALSO drawn as leaderboard rows directly below
  each chart, using hardcoded tier colors already defined in
  styles.css: gold, `var(--pass)`, `var(--amber-deep)`, `var(--ink-soft)`.
  Same data, two different color codings stacked on the same screen —
  "Top 3" read as indigo in the chart and gold in the table right below
  it; "Beyond 20" read as red in the chart (implying a failure, which
  ranking beyond position 20 isn't) and neutral gray in the table.
  `position-tracking.js`'s own top-of-file comment even says these tiers
  are meant to be "shared by the bucket tiles, the chart, the
  leaderboard" — the chart just never actually matched.

  Fixed with a new `tierColors()` export in chart-helpers.js, matching
  the CSS rules exactly (including using `--amber-deep`, not the
  lighter `--amber` a status-queued pill uses elsewhere — a subtler,
  easy-to-miss-if-guessed distinction). Both chart call sites now use
  it instead of the generic palette. Validated the resulting 4-color
  set with the dataviz skill's own colorblind-safety script before
  committing to the gold shade — the pill's existing lighter gold
  (`#E8B23D`) failed the lightness-band check as a solid bar fill, so
  its own deeper gold text color (`#9A6B1E`) was used instead, which
  passes.

### Verification
`node --check` on every touched file (repo-wide sweep, all pass) and
`functions/index.js` (untouched — zero backend changes). CSS unchanged
this round (no new rules — reused existing CSS values), brace balance
re-confirmed at 571/571. New isolated unit test (13 assertions, no DOM,
no live Chart.js): `tierColors()` returns exactly 4 colors in the right
order, matching the real CSS rule's hex/variable values (not a
misremembered or approximated color); both real call sites now call
`tierColors()` with no remaining functional `seriesColors()` call; and
a regression guard confirms the genuinely-correct existing doughnut
palettes (Passed/Warnings/Errors) were left untouched — this fix only
ever repaints the one chart that was actually wrong.

### Needs a deploy
None — entirely frontend JS, zero new backend fields. Just re-upload
`frontend/` to Hostinger.

Cache-bust bumped `?v=127` → `?v=128` across every frontend HTML/JS/CSS
file (59 files).

## Round 166 — fixes found by running the real app with sample data
Built a test harness (real app JS, stubbed Firebase, real fonts, sample report) and fixed what it showed:
- Overview empty-state card stacked/displayed wrongly (CSS specificity bug, pre-existing; likely behind the earlier "nothing changed here" report).
- Sites overview metric tiles: text collided; now sized and wrapped properly.
- Section headings were tiny; now readable.
- Score history chart was flat/squashed; taller (150px) with an axis fitted to the data.
- Seventh category tile orphaned on its own row; tile grid now 138px minimum.
- Report header: score now leads in a "score hero" with a Healthy / Needs work / At risk verdict; private note collapsed into a details block (auto-opens when a note exists).
- CLS headline tile printed "80" for 0.08; now shows 0.08.
Cache-bust v154. Test: test-round166-harness-fixes.js.

## Round 167 — full error sweep (pages, tools, tabs, clicks)
Ran every page (29 × desktop/mobile, light/dark), all 15 tool pages with realistic data (forms filled and submitted), every report tab, and 66 real button clicks, watching for JS errors, "undefined/NaN" text, horizontal overflow and broken images.
Real bugs found and fixed:
- **Position Tracking crashed** for anyone with Search Console data: `TIER_LABEL` was used before it was defined (const temporal-dead-zone). Moved above first use.
- **"undefined" in number tiles**: the shared `animateNumber` helper printed raw `undefined`/`null`/`NaN` when a field was missing (e.g. Broken backlinks on older reports). Now shows an em dash.
- **Fractional axis ticks** (0.2, 0.4…) on whole-number bar charts (Position distribution); now integers.
- **Domain Overview**: Organic/Paid tiles wrapped 3+1 leaving dead space; now a 2×2 grid.
Result after fixes: 0 errors across all sweeps. Cache-bust v155. Test: test-round167-sweep-fixes.js.
Not covered: real Firebase/DataForSEO calls (stubbed), so backend behavior is verified by code reading only.

## Round 168 — failure-mode sweep, accessibility audit, durable tests
Ran every tool page in four backend modes (normal / backend error / "unavailable" / empty), a full axe-core WCAG 2 A/AA audit (all pages, light + dark, plus the report page on a full and a thin old-style report), a contrast breakdown, and 55 real clicks.
Real bugs fixed:
- **Keyword Overview was completely broken** (shipped in earlier rounds): an inner `const keywords` shadowed the function parameter, so every lookup threw "Cannot access 'keywords' before initialization". My Round 167 note that all tool pages worked was wrong for this page — the error is caught and shown as text, which my check then missed. Found by an ESLint use-before-define pass; the harness now also flags error text on the page.
- **Subscription "Free" Select button was unreadable in dark mode** (hardcoded dark text, 1.04:1).
- **Empty results drew empty charts** (0–1 axis, no bars) on Keyword Gap and other tools; now a plain "Nothing to chart yet" note.
- **Bare backend error words** ("internal", "unavailable") now read as sentences.
- Accessibility: account link no longer overrides its visible name (WCAG 2.5.3); Reports sort select has an accessible name; 14 colour-contrast failures fixed (opacity on small grey labels, raw amber/red/teal text now uses the ink tokens, insight-line bold text, tool breadcrumb, delta text, "Needs attention" heading). Axe now reports 0 violations across all pages.
Process: tests and the harness now live in the project under tests/ (see tests/harness/README.md) so a container reset cannot lose them again. Earlier per-round test files from Rounds 139-167 were lost in a container reset and are not included.
Cache-bust v156. Test: tests/test-round168.js.
Not covered: real Firebase / DataForSEO / Claude calls (stubbed); keyboard-only flows and screen-reader testing by hand.

## Round 169 — sign-in, keyboard, backend security (deploy FUNCTIONS as well as the frontend)
New checks this round: link/id integrity, sign-in flow (17 browser checks), axe on the sign-in page in all states (it was never actually audited before — the earlier stub redirected it), keyboard focus visibility (596 stops), delete-dialog behaviour (11 checks), and unit tests that run real functions extracted from functions/index.js (139 checks).
**Security / data-safety fixes**
- **Redirect SSRF (functions/index.js):** `isUrlSafeToFetch` only validated the URL the user typed; every fetch then followed redirects natively, so a public page answering `302 -> http://169.254.169.254/…` (cloud metadata) or an internal address would be fetched and parsed. `fetchWithTimeout` now follows redirects itself, re-validating every hop (max 5), strips Authorization/Cookie on cross-origin hops, converts POST->GET on 301/302/303 per spec, and keeps `res.url` / `res.redirected` correct. Callers needed no change.
- **IP blocklist gaps closed:** expanded IPv6 forms (`0:0:0:0:0:0:0:1`, `::`) were not blocked; multicast/reserved/broadcast IPv4, 198.18/15, 192.0.0/24, NAT64 (`64:ff9b::/96`), 6to4 (`2002::/16`), site-local, multicast and documentation IPv6 ranges are now blocked. IPv6 handling now parses to 8 groups instead of string prefixes.
- **Host-name checks:** `[::1]`-style IPv6 literals (brackets) and `localhost.` (trailing dot) no longer skip the literal-IP / name checks; `*.localhost` and `*.internal` (e.g. metadata.google.internal) blocked.
- **Delete confirmation:** pressing Enter always confirmed, even with focus on Cancel — Tab to Cancel + Enter deleted the report. Enter now activates the focused button, and destructive dialogs open focused on Cancel.
**Other fixes**
- Sign-in form: `novalidate` meant required/minlength were never enforced (empty or 3-character entries went to Firebase; sign-up name wasn't required). Real validation added, focus moves to the offending field with aria-invalid; error box is `role="alert"`; "Reset link sent" now shows as success, not an error; raw "Firebase: Error (…)" text never shown; the rotating checklist ticker stops under prefers-reduced-motion.
- `normalizeDomain` kept ports/queries/hashes/userinfo (`example.com:8080`, `example.com?utm=1`); now reduced to the bare host. `escapeHtmlServer` now escapes quotes (safe in attributes too).
**Deploy note:** the backend changes need `firebase deploy --only functions`; uploading the frontend alone does not apply them.
Cache-bust v157. Tests: tests/run-all.sh (fast), tests/harness/ (browser).
Not covered: real Firebase / DataForSEO / Claude calls; DNS-rebinding between the safety check and the actual fetch (a known limit of check-then-fetch); screen-reader testing by hand.

## Round 169b — deploy fixes
- functions/package.json: Node runtime 20 -> 22 (Node 20 can no longer be deployed after 2026-10-30). firebase-functions intentionally left on ^5 (a major upgrade has breaking changes).
- Deploy error "secretmanager … 403 … requires billing to be enabled" is a project-billing issue (Blaze plan), not a code issue.

## Round 170 — Reports page rework (v158)
Feedback: the Reports redesign made things worse. Reviewed with realistic data; real problems: the report list sat below four chart/stat sections; Overview was crowded with zero-value tiles; Trend/Distribution cards left blank half-rows; the red banner dominated; every row looked identical.
- Report list moved up directly under Overview (HTML blocks reordered; all ids unchanged).
- Overview shows 4 headline stats; the other 5–12 fold behind "Show N more metrics" (still in DOM, same ids).
- Rows: colour tone stripe (good/mid/bad/failed), host-first URL, "3 days ago · Oct 18, 2026", ▲/▼ change vs the previous report of the same site, larger score pill.
- Attention banner slimmed; trend chart full width; insight cards fill the row.
- Contrast fixes (site-card delta colours); seo-dashboard site picker got an accessible name.
- Verified: fast checks, run_clicks (0 errors), run_keyboard (0), run_axe (0), mobile + dark screenshots.

## Round 171 — Report overview visuals (v159)
- Hero: pass/warn/error composition bar with legend, plus Strongest/Weakest category chips (fills the previously empty right half).
- New "Profile shape" radar chart beside the category bar chart (accessible label lists every score).
- New "Fix these first" list: errors before warnings, weakest category first, same check across categories merged, with the existing how-to-fix tip, and a link to the Full checklist.
- Bug fix: "+N vs your last check" showed a bogus delta (e.g. +71) when the previous report had no reliable score; now only shown when both are real.
- Verified: fast checks, run_clicks 0 errors, run_keyboard 0, run_axe 0, report tabs axe clean.

## Round 172 — Flow diagram, checks-by-category, motion (v160)
- "How this score was built" flow diagram (pages crawled → checks run → errors/warnings/passed → overall score), stacks vertically on mobile.
- "Checks by category" stacked bars (errors/warnings/passed per category) that grow in on load.
- Motion: overview cards fade/rise on scroll, composition bars grow, tab panels fade in, hover lift on flow nodes and fix rows. All disabled under prefers-reduced-motion; content is visible without JS.
- Verified: fast checks, run_clicks 0 errors, run_keyboard 0, run_axe 0, report tabs clean.

## Round 173 — Action plan tab + checklist filter (v161)
- New "Action plan" tab: every error/warning merged and ordered (errors first, weakest category first), with impact pill, how-to-fix tip, affected pages, and categories. Animated tick boxes, progress bar + count, "Hide completed", "Copy plan", "Download CSV", "Reset progress"; progress saved per report in this browser (localStorage, guarded). All-clear state when done.
- Full checklist: sticky search box + status chips (All / Errors / Warnings / Passed with counts); empty-result message.
- Fix: `hidden` attribute now actually hides checklist rows/cards/plan groups (CSS display rules were overriding it).
- New harness test tests/harness/run_plan.py (15 assertions: tick, aria, persistence across reload, hide, CSV, reset, all-clear, filter, search, no page errors). Other suites unchanged and clean.

## Round 174 — Organizing reports + smoother actions (v162)
- Reports list: status chips with live counts (All / Complete / In progress / Failed / Starred), star/unstar any report (saved in this browser), and a List / By site layout toggle (choice remembered). By-site groups are collapsible and show each site's latest score and change vs its previous report.
- Delete is now instant with a 6-second Undo toast (the real delete runs only after the window). Bulk delete and the attention-banner delete still ask first. Toasts support an optional action button.
- Harness test run_organize.py (14 assertions). Click/keyboard/axe/plan suites clean.
- Known limit: closing the tab during the 6-second undo window leaves that report undeleted.

## Round 175 — Section-by-section report layout pass (v164)
Reviewed every report tab with a fully populated test report (new `rich` fixture in the harness) and fixed what was messy:
- Performance: Core Web Vitals now four status tiles (Good / Needs improvement / Poor against Google's thresholds); compact mobile-vs-desktop table; the three Lighthouse cards became one compact row of score rings.
- Technical & Issues: problems first (errors, then warnings); passed checks fold into a two-column "N checks passed" group (count matches the card's X/Y pill, with a note for background checks that only list when they fail).
- Backlinks & Search: big cards span the row, distribution cards (browsers, countries, channels, new/returning, rich results, cannibalization) sit in a two-column grid; single column on mobile.
- Content: the ~19 tiles that read "0" fold behind "Show N checks with nothing to fix"; problem tiles lead.
- GEO: new AI-crawler access grid (Allowed / Blocked / Not mentioned per bot) above the checks.
- Full checklist: category cards in two columns (group headings span the row).
- Contrast fixes found on the richer data (page-type scores, rank-tier pills); mobile overflow fix in Mobile vs desktop.
- Harness: `rich` fixture, tabs.py (screenshots every tab), run_report now covers rich. All suites clean.
- Known: Readability / Keyword-focus mini charts looked empty in the fixture (fixture shape); not confirmed on real data.

## Round 176
- Every issue now expands into a structured panel: **Where it happens** (clickable page URLs, or the analysed page for homepage-level checks), **Why it matters**, **numbered How-to-fix steps** and **Check it worked**. Guides cover orphan pages (with suggested most-linked pages to link from), noindex, H1 problems, image dimensions, duplicate/refresh meta, placeholder text, multiple analytics IDs, JS-rendered pages, title/description/alt text, security headers, Twitter cards, manifest, structured data. Issues with no guide keep the previous one-line fix.
- Content tab: each per-page issue has an inline "How to fix this on this page" with the page link, why and steps.
- Country flags in "Clicks by country" (flagcdn.com image, falls back to a 2-letter badge if it cannot load); inline-SVG browser logos in "Browsers" (Chrome, Safari, Firefox, Edge, Opera, Samsung, globe fallback).
- Panel open animation (respects reduced motion). Test: tests/harness/run_issues.py.

## Round 177
- Fix guides now cover every issue type seen in a full report (broken assets, 404s, accessible names, DOM size, caching, keyword cannibalisation, blocked AI crawlers, authorship, privacy/terms, mixed content, canonical, robots, sitemap, HTTPS, redirects, render-blocking, images, LCP/CLS, viewport, Open Graph, hreflang, thin content, readability, FAQ/llms.txt, backlinks). Matching ignores URLs inside the issue text.
- "Copy steps" button on each fix (copies the page list + numbered steps) and "Expand all / Collapse all" on any card with 2+ expandable issues.
- Narrowed over-broad matchers (JS-rendered, CSP). Tests: run_issues.py extended (14 checks).

## Round 178
- Every issue panel now opens with **What we found**: the exact measured result (current title/meta description and length, Cache-Control value, missing headers, blocked AI bots, canonical target, schema errors, image/link counts, Lighthouse time saved…), then the exact pages, why, numbered steps, and a **Ready-to-paste fix** code block (meta tags, Twitter cards, manifest, robots.txt bot rules, .htaccess headers/caching/compression, canonical, JSON-LD, llms.txt, labels, image dimensions) filled with the site's own URL, title and name, with a Copy code button.
- Per-page checks now list each page with its exact value (title/description length, alt images, word count, Flesch score, internal links, days since update, missing schema/OG tags).
- Performance: "Biggest speed wins", Lighthouse diagnostics and category issues are expandable with exact figures/files and fix steps. Content tab: per-page issue shows exact error, title, description, words, H1, links.
- Homepage-level evidence is hidden when a list of other pages is shown, so it never contradicts the list.

## Round 179
- New "Search, traffic & backlink issues" card at the top of Backlinks & Search. Built only from the report's own Search Console / Analytics / backlink numbers, each item shows exact figures, the exact phrases/pages involved, and numbered fixes: low-CTR page-1 phrases (with estimated clicks missed), phrases just off page 1, pages seen but rarely clicked, click decline vs previous period, mobile engagement gap, low-engagement pages, channel dependence, sitemap errors/warnings, weak browsers, few referring domains, broken backlinks, concentrated links, nofollow share, anchor-text concentration, low-authority linking sites, AI answers that don't cite the site.
- Urgent domain/SSL renewal and third-party script rows are now expandable with exact dates/figures and steps.
- Test fixture now sets domain/SSL `available`; run_issues.py has 3 more assertions.

## Round 180
- Report left panel (sidebar) reworked: report summary card (score ring, site, errors/warnings, date); issue-count badges on every section (red when errors, amber for warnings); action-plan progress badge (done/total, live); number keys 1–9 jump between sections (hints shown, ignored while typing); "On this page" outline for the active section with scroll-spy and click-to-scroll; quick actions (All reports, Share report, Back to top). Hidden on narrow screens where the panel becomes a strip.
- New test tests/harness/sb.py (12 checks). axe: badges use opaque backgrounds for contrast; outline sits outside the tablist.

## Round 181
- New report page: live URL feedback ("Will audit https://…", flags non-website/private addresses before sending, clears when corrected), "What every report checks" cards, Recent reports list with score ring and one-click "Run again", busy spinner on submit; quota ring text no longer overflows.
- Report page: compact sticky summary bar (score, site, errors/warnings, Action plan / Top) appears after scrolling past the hero.
- Subscription: usage meter, feature lists per plan (only facts already stated), "Most chosen" flag, aligned buttons.
- Live data: "Last refreshed: Invalid Date" fixed (falls back to "just now").
- Smoothness: press feedback on buttons, smooth anchor scrolling (respects reduced motion).
- Tests: tests/harness/nr.py (8 checks), sb.py extended (14).

## Round 182
- Profile: Plan card no longer stretches to the height of the Account card; adds usage meter and Used / Left / Limit tiles.
- AI chat: removed the doubled focus ring around the message box.
- SEO Dashboard: the headline no longer says "no errors" when the report has no scored findings to judge (says "open the full report for details").
- Verified dark mode of the report (issue panels, sidebar, sticky bar). Tests extended (nr.py 10 checks).

## Round 183
- Research-tool pages (Domain Overview, Backlink Audit, Organic Rankings, Top Pages, Referring Domains, Compare, Keyword/Backlink Gap, Traffic, Ad Research, Keyword Magic/Strategy/Topic/Writing): new shared js/tool-assist.js (loaded from dashboard-common). One-click chips for the user's audited sites, competitor quick-picks, search phrases from their latest report's Search Console data, "Recently used" (localStorage); first domain field prefilled with the latest audited site when no ?domain= is given. Never submits; no-op on other pages.
- Printing a report now prints every section (all tabs), opens all fix panels and hides app chrome/sticky bar/buttons; code blocks print legibly.
- Tests: ta.py (9), pr.py (3).

## Round 184 — Report UI redesign (every section)
- Report header: favicon tile, muted scheme/path URL, status/date/pages chips, primary Share button.
- Each tab opens with an intro header (icon, what it covers, error/warning chips).
- Softer card system, accent-barred section titles (shared `.ov-title`), tinted urgent banner, gradient score hero, hover states.
- Overview status tiles compacted into one slim row; sidebar "On this page" outline fixed (no concatenated or duplicate labels).
- Additive only; favicon (Google s2) and flags load externally with local fallbacks.

## Round 185 — Report tabs: content first
- On every tab except Overview, the big score banner and urgent SSL/domain card collapse into compact versions (same data, still expandable) so each tab's own content starts above the fold.
- Content tab inventory tiles now form a balanced grid (no lone orphan tile); GEO citation tiles get proper spacing.
- Chat input gets a visible keyboard focus ring.

## Round 186 — Report polish
- Checklist: categories with only "needs more data" now show recommendations as a numbered list instead of one run-together sentence.
- Action plan: removed the duplicated intro paragraph, thicker progress bar.
- Mobile: compact score banner on non-Overview tabs no longer indented.

## Round 187 — Tool pages: no more blank starts
- All 16 research-tool pages (Domain Overview, Keyword Magic Tool, Backlink Audit, Traffic Analytics, etc.) show a "What you'll get" panel under the form until results appear; it hides itself on submit or when results render.

## Round 188 — Errors and missing reports
- New shared state card (what happened / error detail / numbered steps / buttons) for: failed analysis, report not found, no report selected, no access (permission denied), can't load (connection), still analysing; and for the public share page: incomplete link, not found, not shared, unavailable.
- report-detail now handles Firestore listener errors (previously a dropped connection left a blank page).
- Reports list: failed rows show a one-line "Why it failed" reason.
- New test tests/harness/st.py (6 states × light/dark × desktop/mobile); lib.py fixture now returns failed (id r5) and missing (id zzz) reports.

## Round 189 — Phone layout + state pages
- Phone: "How this score was built" boxes were ~150px tall each (flex-basis applied to height) → compact 2-column grid; Overview score gauge smaller with verdict beside it.
- Private-note toggle hidden on failed/missing/no-access pages.
- New tests/harness/axe_st.py (axe on all error/missing states, light + dark): 0 violations.

## Round 190 — Motion polish
- Cards inside each report tab enter with a short staggered fade/slide; buttons press down and primary buttons lift on hover; cards/rows ease on hover.
- Finding <details> expand/collapse animates smoothly (Chromium; others snap as before); smooth anchor scrolling.
- "How this score was built" numbers count up on first view; error-state icon pops in.
- Everything is inside prefers-reduced-motion: no-preference; print rules force final state.

## Round 191 — Graphs
- New js/chart-polish.js (shared by every Chart.js chart): body font + theme-coloured text/grid, roomier rounded tooltips, round legend dots, hover crosshair on line charts, "No data to show yet" empty state, and live re-colouring of on-screen charts when the theme is switched.
- Opt-in value labels at the end of bars: Category scores, Page weight (KB), Backlinks.
- LCP trend: dashed "Good ≤ 2.5s" reference line, taller chart (70→130px), axis starts at 2000ms so the line is visible.

## Round 192 — Chart pages
- Shared bar chart (SEO Dashboard, tool pages): value labels on bars, long x-axis labels wrap onto two lines instead of rotating, value axis gets headroom so labels never clip.
- SEO Dashboard: spacing under widget titles; shorter Position Tracking chart.

## Round 193 — Phone layouts for report tabs
- Backlinks tab: bar chart and trend stack; dofollow donut sits above the link list (URLs were truncated to "ht…"); chart labels no longer clipped.
- Content tab: inventory tiles two per row instead of one tall tile each; card-header pills wrap instead of overflowing.
- Non-Overview tabs: the compact score banner keeps just gauge + verdict on phones.

## Round 194 — Tool pages while loading
- While a lookup runs (submit button disabled) tool pages now show a shimmering placeholder where results will land, and the button reports aria-busy; both clear automatically when the lookup ends or fails.

## Round 195
- Report fixes: added step-by-step why/steps/verify guides for heading hierarchy, compression, favicon, URL structure, noindex/X-Robots-Tag, accessibility (contrast, labels, keyboard), schema types (FAQ, Breadcrumb, LocalBusiness) and redirect chains/pagination. Additive only.
- Verified all suites plus 390px dark checks of Issues, GEO and Checklist tabs; 0 click errors.

## Round 196
- Speed: Google Fonts now load via <link> (not a render-blocking CSS @import); Chart.js is deferred; .htaccess adds GZIP/Brotli, 1-year caching for versioned CSS/JS (HTML always revalidated), security headers, no directory listing. App pages get noindex; login page gets description + Open Graph tags.
- Profile: profile-strength meter, account facts (member since, sign-in method, email verified, last sign-in), Google status banner (not connected / partly / fully), Disconnect Google, link to Google permissions.
- Subscription: usage meters (reports this month, today's tool lookups, today's AI chat), pending plan request with Cancel, plan comparison table with current plan highlighted, "what happens when…" notes, next reset date, "Unlimited" wording for Agency (dashboard/profile too).
- Backend: createReport limit = max(stored reportsLimit, plan's limit) so a hand-upgraded plan is not stuck at the old cap (needs functions deploy).
- New harness test ps.py (profile + subscription, 1440 + 390 dark).

## Round 197 — speed
- Minified build (build.sh): JS+CSS 958 KB -> 585 KB raw, about 40% smaller over the wire after gzip (report-render.js 112 -> 77 KB, styles.css 43 -> 23 KB). Deliver dist/frontend/ to the server; frontend/ keeps readable sources. Suites re-run against the minified build: all pass, 0 click errors.
- modulepreload for each page's full script chain + preconnect to www.gstatic.com (Firebase SDK host): scripts download in parallel instead of a waterfall.
- Firebase Analytics now loads after page load when the browser is idle; the Storage SDK loads only on the Profile page.

## Round 198 — clean-ups
- Removed developer-speak from customer-facing text: the New report note ("Once queued, a Cloud Function…") and Subscription note ("Stripe billing is built and ready in the code…") are now plain, with a new compact .info-note style.
- Rewrote the intro lines on 11 SEO tool pages to drop vendor names and defensive wording ("no fabricated toxicity score", "not a generated guess").
- All suites re-run against the minified build: pass, 0 click errors across 107 pages.

## Round 199 — dead-code clean-up
- Removed code nothing used: JS functions perPageEvidence, renderGroupedBarChart, scorePillClass, formatDate; unused variables chartTrackColor, noAnalyticsPagesList; CSS rules .sub-wrap, .leaderboard-score selector, --radius-sm variable.
- Checked and kept (looked unused but are used): enhanceToolInputs (loaded dynamically), DEFAULT_PROFILE, stripePriceIds (billing placeholder), and CSS classes built in JS (e.g. state-card--error, sb-score--good).
- Verified with eslint no-unused-vars over all JS and functions, an unused-CSS scan (purgecss, reviewed by hand) and a 70-screenshot before/after comparison (differences only in chart animation timing, same as run-to-run noise).

## Round 200 — report upgrades
- Action plan: every item now shows a typical-effort pill (Quick ~15–30 min / Medium ~1–3 h / Big job 1 day+); a one-line total-effort estimate and quick-win count; filter chips (All / Quick wins / Errors / Warnings); and an "Impact vs effort" 2×2 board (Do first / Schedule it / Easy extras / Later) whose chips jump to the item. Effort ranges are typical estimates, labelled as such.
- Re-scan: new "Re-scan this site" button on every report (uses one report from the allowance; quota errors shown inline), plus a "Re-scan to confirm the score moved" button on the plan's all-done card.
- Harness: new kind "many" fixture (about 10 issues) and fx.py test.

## Round 201 — motion & UI polish (js/motion.js)
- Thin top progress bar while a page loads (internal link click) or a tool lookup runs; hides itself when done, with safety timeouts.
- Smooth light/dark cross-fade instead of a hard snap.
- Floating "back to top" button on long pages (hidden on AI chat).
- Content settles in with a short staggered entrance on every page (backwards fill, so sticky/fixed elements are unaffected); soft hover lift on report rows, recent-report links, plan cards.
- Smooth scrolling. All motion is behind prefers-reduced-motion: no-preference; print hides the new controls.
- Tried cross-document View Transitions and removed them: they threw an abort error in testing.

## Round 202 — six free tools + report links
- New "Free SEO Tools" hub (free-tools.html) and six browser-only tools — instant, no report allowance used, nothing you type is sent to a server:
  - SERP & Social Preview: Google desktop/mobile preview with pixel-width meters, keyword checks, Facebook/LinkedIn and X cards.
  - Schema Generator: JSON-LD for FAQ, LocalBusiness (with opening-hours parsing), Organization, Article, Breadcrumbs, Product; required-field checks; copy.
  - robots.txt & llms.txt: per-bot allow/block for 12 AI crawlers (training vs search), paths, sitemap; llms.txt builder; copy/download.
  - Text Analyzer: words, reading time, Flesch score and grade, keyword density, top 1/2/3-word phrases, long-sentence finder.
  - UTM Builder: presets, tidy-values option, saved list (this browser), CSV export.
  - SEO Content Template (replaces the "coming soon" placeholder): keyword + intent -> titles, metas, outline, FAQs, schema suggestion, checklist, copy as Markdown. Template-based; no live search data (labelled on the page).
- Nav: new "Free Tools" section on every page with a side panel.
- Reports: failing findings now show a "Try the tool" link where a free tool helps (title/meta/social -> SERP Preview, schema -> Schema Generator, robots/llms -> crawler files, thin content -> Text Analyzer, UTM).
- Source for the generated pages: tools-src/gen_pages.py. New harness test ft.py.

## Round 203 — UI & animation polish per section
- Layout: plan cards fill the row on Subscription; New-report form and "what every report checks" grid share one width; Profile grid widened.
- Subscription: FAQ rows get an animated chevron and open-state border; comparison table row hover; Pro card glow.
- Motion (all behind prefers-reduced-motion): progress/usage bars grow from the left, plan cards, usage meters, check grid, chat suggestions and free-tool cards cascade in, chat spark floats, side-nav links nudge on hover, FAQ answers fade in.
- Buttons: press feedback and hover glow; chat composer focus ring; free-tool icons invert on hover.
- Cache version bumped to 193.

## Round 204 — free tool reports
- Every free tool now builds a live **Report** card under its output: score out of 100, passed / to improve / to fix counts, key facts, a "Fix first" list, and the full checks.
- Tools covered: SERP preview, Text analyzer, robots.txt & llms.txt (AI crawler access), Schema generator (per type), UTM builder, Content brief.
- Export: Copy as Markdown, Download .md, Download .html (standalone page), Print / Save PDF (print view hides everything but the report).
- Hidden until there is something to report (e.g. empty text or no keyword). Browser-only; nothing is uploaded.
- New shared helper in `ft-common.js` (`mountReport`, `scoreRows`); new test `tests/harness/fr.py`.
- Cache version 194.

## Round 205 — four more free tools
- **Sitemap Generator** (`sitemap-generator.html`): URLs → valid sitemap.xml; resolves relative paths, strips #fragments, removes duplicates, flags invalid lines, mixed hosts/protocols, query strings, trailing-slash mix and size limits. lastmod/changefreq/priority are opt-in (Google ignores them).
- **Hreflang Generator** (`hreflang-generator.html`): HTML tags, XML sitemap or HTTP header; catches bad codes (en-UK, uk, jp), duplicates, relative URLs, missing x-default.
- **robots.txt Tester** (`robots-tester.html`): paste robots.txt, pick a crawler (Googlebot, Bingbot, GPTBot, ClaudeBot…), test URLs. Google rules: longest match wins, Allow wins ties, `*` and `$`. Shows the deciding rule.
- **Headline Analyzer** (`headline-analyzer.html`): length, words, power words, numbers, format, keyword position, caps/punctuation/clickbait, pixel fit in Google, rewrite ideas.
- All four have the Round 204 Report card, nav entries on every page and hub cards (hub now lists 10 tools).
- Fix: wide output (e.g. an HTTP header line) no longer stretches the page — `.ft-out` columns are `minmax(0,1fr)`.
- New test `tests/harness/newtools.py`; `ft.py` hub count updated to 10. Cache version 195.

## Round 206 — four more tools + tool UI
- **Meta Tag Generator** (`meta-tag-generator.html`): title, description, canonical, robots, Open Graph, X card, theme colour in one head block; flags relative image URLs, noindex, bad canonical, lengths.
- **Redirect Generator** (`redirect-generator.html`): old→new list to Apache (`RedirectMatch`), Nginx or `_redirects`; detects loops, self-redirects, duplicates, missing destinations; optional chain flattening; warns on temporary codes.
- **Slug & URL Optimizer** (`slug-optimizer.html`): title → clean slug options (full, no filler, ≤5 words, keyword-first); paste a URL to audit case, underscores, parameters, depth, extensions, filler words.
- **Web Vitals Checker** (`web-vitals-checker.html`): LCP / INP / CLS (+ FCP, TTFB) against web.dev thresholds, scale bars, pass/fail verdict and the fix per metric.
- Hub: category filter chips (combine with search). Every tool page: "More free tools" strip under the report (hidden in print).
- Reports: a hard failure (✕) now caps the score at 74 so it can't read "Good"; Web Vitals shows "Not passing" when a core metric fails.
- Hub now lists 14 tools. New test `tests/harness/tools3.py`. Cache version 196.

## Round 207 — four more tools + hub UI
- **Keyword Grouper** (`keyword-grouper.html`): clusters a keyword list by shared (stemmed) terms; per-keyword intent tags; volumes summed per group; copy as TSV / download CSV; warns on oversized, mixed-intent and ungrouped lists.
- **JSON-LD Validator** (`jsonld-validator.html`): parses pasted structured data (with or without script tags, @graph supported); checks required/recommended properties for Article, FAQPage, Organization, LocalBusiness (+subtypes), Product, BreadcrumbList, WebSite, Person, Event, Service, VideoObject; flags relative URLs, non-ISO dates, FAQ/breadcrumb/offer mistakes; Format button.
- **NAP Consistency Checker** (`nap-checker.html`): compares name/address/phone across listings against a master record; understands St/Street, Pty Ltd, phone formats; matrix with exact / equivalent / different / missing.
- **Cannibalization Finder** (`cannibalization-finder.html`): paste a Search Console query+page export; lists queries answered by several pages, marks the page to keep, optional brand exclusion and impression threshold, CSV export.
- Hub: favourites (star, pinned first, saved in this browser, "★ Favourites" chip), "New" badges, 18 tools.
- Every tool page: "← All free tools" link above the title.
- Fixes: single-column tool grids no longer stretch on phones; table screen-reader text no longer causes sideways scroll.
- New test `tests/harness/tools4.py`; hub-count assertions updated to 18. Cache version 197.

## Round 208 — four more tools, saved inputs, recent tools
- **On-Page HTML Checker** (`onpage-checker.html`): paste page source → title, description, canonical, robots/noindex, viewport, lang; H1 count, skipped levels, empty headings (with outline); image alt/filenames/dimensions/lazy-loading; internal/external links, generic and empty anchors, missing rel=noopener; Open Graph, twitter:card, JSON-LD validity; visible word count.
- **Anchor Text Analyzer** (`anchor-text-analyzer.html`): classifies backlink anchors as branded, naked URL, generic, exact, partial, descriptive or empty; shows the distribution and flags over-optimised profiles (rule-of-thumb ranges, labelled as such).
- **Keyword Prioritizer** (`keyword-prioritizer.html`): ranks keywords by opportunity (log volume × (1 − KD), +25% if already ranking 4–20) with Quick win / Striking distance / Strategic / Easy filler / Low priority tags; CSV export.
- **Click Forecaster** (`ctr-forecaster.html`): estimated extra clicks (and optional value) from reaching a target position, using an average CTR curve; clearly labelled as an estimate.
- Free tools remember your inputs in this browser (per tool, with a "Clear saved inputs" link) and the hub shows a "Recently used" row.
- Hub now lists 22 tools; new test `tests/harness/tools5.py`; hub-count assertions updated. Cache version 198.

## Round 209 — report sections: design + content
- Overview: the "errors · warnings · passed" step now labels each coloured number (red/amber/green words).
- Performance: Lighthouse category cards show a score-band explanation (Good / Needs improvement / Poor) instead of identical filler text.
- Content tab: new page filter (All / With issues / Clean) and "Collapse details" toggle; click a page header to fold/unfold it. Clean pages are separated from pages that need work, so the tab is far shorter to scan (fixture: ~12,800px → ~3,750px when collapsed).
- Backlinks & Search: empty "Will chart once 2 reports…" placeholders collapse to a single italic line (empty canvas hidden).
- Additive only; print restores all details. Cache version 199. New test: tests/harness/r209.py.

## Round 209b — Content page cards redesigned
- Per-page card: the wall of ~34 floating chips is replaced by four signal panels (Content & copy / Links & URL / Technical & indexing / Media & structured data). Each panel leads with what needs attention (red rows: label left, value right) and folds the passing signals into a "N passing signals" disclosure; clean panels collapse to "All N signals look good".
- Header shows a health badge ("1 issue to fix" / "No issues found"); the page's actual issues are surfaced as red pills under the title instead of hiding in a closed fold.
- 2-column panel grid on desktop, 1 column on mobile; dark mode and print supported. Cache version 200.

## Round 210 — Content page cards, body redesign
- The long run-on verdict paragraph is split into a lead sentence plus a "What to know" bullet list (each finding its own item).
- New Google-style SERP preview (URL, blue title, description) with title/description length meters against ideal ranges; replaces the separate "Meta description:" line (same data).
- Two-column on desktop, stacked on mobile; dark-mode colours for the snippet. Cache version 201.

## Round 211 — Overview + checklist polish
- Overview: Errors / Warnings / Passed tiles are now clickable shortcuts that open the Full checklist filtered to that status (keyboard accessible).
- Overview: category score tiles gain a progress bar and a status word (Good / Needs work / Critical) with a "view checks →" hint on hover.
- Overview: the closing summary becomes an "In plain English" callout card.
- Full checklist: categories are grouped stably, so each section heading ("Content & Performance" etc.) appears once instead of repeating.
- Cache version 202. New test: tests/harness/r211.py.

## Round 212 — Full UI redesign (dashboard skin)
Based on the Revyl / TestMonitor / WareHub / Warevix references.
- Light theme: soft blue-lilac gradient ground, white rounded 20px cards with soft shadows, blue gradient active pills (rail + side panel), glass header, gradient primary buttons with glow.
- Dark theme: near-black cards, lime (#D6F36B) accent, glowing lime active tile, hairline borders.
- Token-driven (accent/bg/card/ink/line/radius), so every page — dashboard, reports, report detail, 22 free tools, keyword/competitive tools, AI chat, profile, subscription — picks it up. Old teal hard-codes in CSS/JS swapped to the new blue.
- Display font: Plus Jakarta Sans (was Bricolage Grotesque) on all pages.
- KPI/feature cards get colour-circle icons (Errors/Warnings/Passed; "What every report checks").
- Animations (reduced-motion gated): staggered page rise, pop-in icons, hover lift on cards, sliding nav hover, pulsing active-nav glow, drifting background orb, growing bars, scroll-driven card reveal (Chromium).
- Cache version 203. New test: tests/harness/r212.py (9 pages x light/dark x desktop/mobile).

## Round 213 — Dashboard home + chart skin
- Home is now a real dashboard: "Welcome back, <name>", 4 KPI cards (sites audited, average score with trend, open errors, best site) with colour-circle icons and trend pills, a gradient/lime "Audit any website" promo card (the report form, same IDs), a Plan-usage card with WareHub-style segmented tick bar, Score-trend area chart, Issue-mix donut and a "Your sites" table with Revyl-style last-runs bar strips. Computed from the user's own reports.
- Charts everywhere (shared chart-polish.js "scSkin" plugin): smooth curves with gradient area fills, rounded bars (radius 9), thick rounded donuts, dashed soft grid with no border, dark pill tooltips. Applied only where a chart did not set the option itself. dashboard.js and live-data.js now load chart-polish.
- Report overview: rounded segmented "Checks by category" and hero bars.
- Cache version 204. New test: tests/harness/r213.py.

## Round 214 — floating app frame + report list as a table
- Desktop shell is now a floating frame (Warevix style): rail + panel read as one rounded sidebar card, header is a rounded floating bar, content sits on the gradient ground.
- Reports list rows: coloured status tile (✓ / ! / ✕), Revyl-style "last runs" bar strip per site (up to 14 scored reports), bolder score pills. Cache version 205.

## Round 215
- Report Overview rebuilt as a dashboard: KPI cards with icon tiles, % pills and progress bars; vertical rounded category columns on tracks; check-mix donut with pass-rate centre; radar + checks-by-category side by side; gradient hero; brighter chart palette. Cache v206.

## Round 216
- Dashboard look rolled out beyond the report: every tool page's input is now a gradient promo panel (lime in dark mode); Free Tools hub gets coloured icon tiles and lift/arrow motion; Subscription "Pro" plan is a gradient highlight card; shared bar charts (SEO dashboard, domain overview, position tracking, backlinks) are rounded columns on tracks with a brighter palette; report chart colours brightened. Cache v207.

## Round 217
- Every tool page now has its own identity: per-tool accent hue, icon header with category chip (new js/tool-skin.js, loaded via dashboard-common), form panel in the tool's own gradient with the submit button inside it.
- Alignment pass: tables get one header/cell rhythm with numeric columns right-aligned in tabular figures (auto-detected); stat tiles equal height, centred on one baseline; card headings share one style; report metric tiles, Core Web Vitals tiles (tinted by verdict) and section headings unified; blue-bar headings removed.
- Fix: Schema Generator showed "NaN" score for FAQ type. Cache v208.

## Round 218
- Left navigation redesigned (all pages): coloured icon tile per link, "Find a tool…" filter, collapsible groups (state remembered), active link with icon chip, sticky "Audit a new site" card; works in light and dark. Cache v209.

## Round 219
- One KPI-card language across all SEO tools (left accent bar, label above value, left aligned) and free-tool stat tiles; table links no longer underlined; Top Pages duplicate heading fixed; SEO Writing Assistant form is now a full-width promo panel with the draft box on its own row; narrow-card tiles go 2-up; free-tool form cards get a hue strip, bigger fields with focus ring. Cache v210.

## Round 220
- Free Tools hub hero banner (live tool count); Profile plan card as gradient/lime promo; AI chat starter cards with lift/arrow and gradient spark; sidebar "Free Tools" group closed by default (opens when you're inside it). Cache v211.

## Round 221
- Reports list: overview KPIs aligned on one baseline, attention banner restyled, rows lift on hover; dark-mode tool submit buttons now dark-on-lime. Cache v212.

## Round 222
- Dashboard "What every report checks" grid now fills the row evenly with hover lift. Dark-mode review of free tools (no changes needed). Cache v213.

## Round 223
- Report tabs redesigned: gradient tab banners with icon tile; findings are now severity cards (tinted icon tile, coloured rail, hover lift) instead of thin rows; Action plan items as bigger cards with large progress number; Content tab charts each in their own card, signal tiles with colour rails, page cards/serp previews softened; consistent KPI tiles across tabs. Cache v214.

## Round 224
- Per-tab report layouts: Performance (hero vitals tiles with verdict chips, Lighthouse ring cards), Backlinks & search (ranked keyword cards with gradient rank badges, stat chips), Checklist (sticky pill toolbar, category header bands, section dividers, numbered suggestions). Cache v215.

## Round 225
- GEO / AI search tab: AI-crawler cards with status bars and chips, findings in two columns, citation check as a promo panel, KPI-style citation tiles. Cache v216.

## Round 226
- Phone pass on the new report layouts (tab banners stack, checklist toolbar static, leaderboard rows wrap, vitals tiles scale); fixed insight line breaking into columns; verified report tabs in dark mode. Cache v217.

## Round 227
- Phones: tool input panels stack (full-width field + button instead of a tall empty gradient), sidebar groups collapse by default except the current one, "Audit a new site" card hidden on small screens. Cache v218.

## Round 228
- Phones: sidebar tool list now sits behind a "Browse all tools" menu button showing the current page, instead of filling the first screen. Cache v219.
- Fix: the phone menu button no longer hides the report page's section navigation; AI-crawler status chips now meet colour-contrast (dot indicates state). Cache v220.

## Round 229 — six new free tools (cache v221)
- **SEO ROI Calculator** (`seo-roi-calculator.html`): sessions × conversion × value, linear growth ramp, monthly cumulative profit, ROI and break-even month.
- **Image SEO Checker**: paste HTML; checks alt text (missing/empty/generic/long), file names, width/height, modern formats and lazy-loading.
- **Bulk Title & Meta Checker**: URL | title | description per line; length, missing and duplicate checks.
- **URL & UTM Parser**: splits URLs, reads UTM tags, strips tracking params (utm_*, gclid, fbclid…), de-duplicates, copy clean list.
- **Content Decay Finder**: earlier vs recent clicks per page, configurable drop threshold, ranked by clicks lost.
- **Search Intent Classifier**: rule-based informational / commercial / transactional / navigational / local labels with suggested page type and CSV copy.
- All six: Report panel (copy/.md/.html/print), hub cards + "New" badges, related-tools pills, per-tool colour/icon, sidebar links on every page. Hub now lists 28 tools. Removed a duplicate `#ft-chips` element from the hub markup.
- Tests: new `tools6.py` suite; hub-count assertions updated 22 → 28.

## Round 230 — six more free tools + tool UI polish (cache v222)
- **Heading Structure Checker** (outline H1–H6; multiple/missing H1, skipped levels, empty/overlong headings).
- **Link Extractor & Auditor** (internal vs external, nofollow/sponsored/ugc, empty/generic/uncrawlable anchors, rel=noopener).
- **Redirect Map Validator** (chains, loops, conflicting rules, self-redirects, hop counts).
- **Organic Traffic Value Calculator** (CTR-curve click estimate × CPC, upside if moved to position 3).
- **Googlebot & AI Bot Log Analyzer** (combined-format logs; Googlebot/Bingbot/GPTBot/ClaudeBot/PerplexityBot…; error URLs, parameter waste).
- **Content Calendar Generator** (topics → dated schedule, skip weekends, CSV copy).
- Registered in hub (now 34 tools, 16 "New"), related-tools pills, nav on all pages, tool-skin colours/icons.
- UI: status cells in tool tables become coloured pills (`pillify()` in tool-skin.js), sticky table headers + bordered scroll area, row hover, dashed empty states, monospace textareas, accent focus rings, tables fit their card (no clipped columns), skip-weekends checkbox styling.
- Tests: new `tools7.py`; hub counts updated.

## Round 231 — six more free tools + table/form tools (cache v223)
- **Internal Link Opportunity Finder** (unlinked mentions of target keywords, with context snippet; detects already-linked targets).
- **Keyword Overlap Finder** (shared / gap / yours-only, copy gap list).
- **Indexability Checker** (meta robots, googlebot meta, X-Robots-Tag header, canonical mismatch, hreflang, verdict).
- **Page Weight Budget** (KB budget, transfer time at chosen Mbps, share bars, JS/image warnings).
- **Keyword List Cleaner** (lowercase, strip punctuation, dedupe, sort, minimum words; copy result).
- **E-E-A-T Checklist** (16 signals across 4 pillars, per-pillar score and fixes).
- Hub now 40 tools / 22 "New". Registered in related-tools, nav (all pages), tool-skin colours.
- UI (all tool pages, via tool-skin.js): every result table gets a "N rows · Copy table · Download CSV" bar; every tool form gets a Clear button beside Load example; more status pills (Add a link, Blocked, At risk…); share bars; checkbox rows aligned; tighter stat-tile numbers.
- Tests: new `tools8.py` (adds Clear / table-tools checks); hub counts updated.

## Round 232 — redesigned the 18 newer tool pages (cache v224)
Applies to ROI, Image SEO, Bulk Meta, URL Parser, Content Decay, Intent, Headings, Links, Redirects, Traffic Value, Bot Log, Calendar, Internal Links, Keyword Overlap, Indexability, Page Weight, Keyword Cleaner, E-E-A-T (flag `html[data-nt]`, set by tool-skin.js).
- Layout: narrow sticky input card (380px) beside a wide results card; no more empty gap under the form.
- Stat tiles: first tile is a gradient hero in the tool's colour, others soft neutral; label above value; removed the clashing coloured edges.
- Tables: tinted header, roomier rows, rounded bordered scroll area.
- Report: one verdict band; removed duplicated "Fix first" box and facts strip; findings as a two-column card grid; actions separated by a rule.
- Form: uppercase field labels, divider under the header, gradient "Load example", Clear as ghost button.
- Responsive: single column ≤1100px, hero tile spans full width on phones.

## Round 233 — newer tool pages, second pass (cache v225)
- Pages now open with the worked example auto-loaded (no more blank dashed box) unless the user has started typing; Clear still empties.
- Report card moves into the results column under the table (one stacked column beside the sticky form) instead of a separate block far below.
- Stat tiles: columns match tile count (no orphan row); table last column no longer right-aligned text; URL cells break at / ? & = (no mid-word breaks); URL parser drops the redundant Host column; report subtitle no longer styled as an empty-state box; duplicate "Copy as CSV" buttons hidden where Download CSV exists.
- Tests: first-view assertion now checks the auto-loaded example.
- Fix (cache v226): generator now escapes quotes in placeholders — Image SEO Checker, Indexability and Bot Log textareas no longer start with stray `">` text; Indexability label no longer swallows `<head>`.

## Round 234 — visuals, honest reports and help cards for the 18 newer tools (cache v227)
- New `js/ft-viz.js` (HTML/SVG, no chart library): stacked share bars, ranked/diverging bars, area line chart, status chips. Each tool now shows a visual above its table: ROI cumulative-profit curve with break-even marker; image/link/URL/redirect/meta health bars; intent mix; page-weight breakdown + budget bars; decay movers (diverging); traffic value by keyword; bot mix + response codes; weekday spread; overlap; keyword-cleaner outcome; E-E-A-T pillar meters; indexability check chips.
- Reports: removed the invented "x / 100" score where it has no meaning (ROI, traffic value, intent, calendar, cleaner, overlap, page weight, decay, bot log). Audit-style tools keep a score; E-E-A-T now shows its real coverage %.
- Left column: "What this checks" help card + tip under every form (fills the dead space, explains each tool).
- Fix: ROI chart axis shows −$540 rather than $-540.
- Tests: new `tools9.py` (visual present, help card, score ring shown/hidden, no overflow, 18 pages × light/phone).

## Round 235 — more depth in each of the 18 recent tools (cache v228)
- ROI: scenario comparison (bar + line), negative-safe money format. Image SEO: filter pills, suggested file names and alt text. Bulk Meta: pixel width + "what Google shows" cut-off preview. URL Parser: custom parameters to strip, parameter-frequency bars. Content Decay: "Next step" per page. Intent: signal + filters.
- Headings: outline table with skipped-level fixes and Copy outline. Links: filter pills and top anchor-text bars. Redirects: fixed map plus Apache and Nginx rules with copy. Traffic Value: "move up N positions" what-if. Bot Log: crawls by site section. Calendar: Download .ics.
- Internal Links: ready-to-paste `<a href>` per opportunity. Keyword Overlap: filters and gap themes. Indexability: optional robots.txt rule check (longest match). Page Weight: after-optimisation estimate. Keyword Cleaner: stop-word removal and common-word bars. E-E-A-T: "Do next" top-3 priorities.
- New suite tools10.py (20 → 21 suites).

## Round 236 — accuracy + redesigned reports for the 18 recent tools (cache v229)
Accuracy fixes (found by auditing each tool's logic):
- Content Calendar: dates no longer shift a day back in timezones east of UTC (e.g. India); .ics text is properly escaped.
- Search Intent: "how to build a website" / "best website builder" are no longer called navigational; question openers win, mixed signals show "also …" and Medium confidence.
- Redirect Validator: trailing slashes, fragments and absolute vs relative URLs are normalised; each chain shows its full path, loops show the cycle; Apache/Nginx rules use paths; 5+ hop chains flagged.
- Bulk Meta: titles containing "|" parse correctly, header rows skipped, title length judged by rendered pixel width; Google preview card.
- Indexability: relative canonicals resolved, multiple canonicals flagged, other-bot X-Robots-Tag ignored, noindex + robots.txt block conflict explained.
- Bot Log: more bots (AI crawlers, Bytespider, CCBot…), fake-Googlebot IP check, smartphone-crawler share, redirect hits.
- URL Parser: no longer strips legitimate `ref`; optional parameter sorting finds hidden duplicates; trailing-slash removal is now opt-in.
- Content Decay: ignores <10-click noise, labels new pages. Traffic Value: CTR interpolated for fractional positions. Keyword Cleaner keeps c++ / node.js. Internal Links matches absolute vs relative hrefs. Image SEO flags lazy-loaded first image, alt = filename, very short alt. Headings flags a non-H1 start. Links handles protocol-relative and empty hrefs.
UI / reports:
- New action-plan report: verdict hero with Fix / Improve / Passed counts, numbered "Fix first" and "Improve next" cards each with a "How to fix" line, passed checks collapsed; fix advice included in Markdown / HTML exports.
- Table cells (title, description, intent, type, change) are now coloured pills; wrapped pills no longer clip.
- New suite tools11.py (22 suites).

## Round 237 — mobile cards, honest report counts (cache v230)
- Mobile: result tables of the 18 recent tools become labelled cards instead of clipping columns off-screen.
- Reports: permanent caveats (e.g. "intent is guessed", "planning model", "bots can be faked") are now notes at the bottom of the report instead of counting as "improvements", so verdicts and scores are no longer dragged down by disclaimers.
- Bot Log: smartphone-crawler share only judged with 20+ Googlebot requests.
- tools11.py extended (disclaimers, mobile cards).

## Round 238 — load files straight in (cache v231)
- Every input box on the 18 recent tools now has "Upload a file" and drag-and-drop (.csv, .tsv, .txt, .log, .html, .xml, .json; up to 8 MB). The line count is shown after loading.
- Traffic Value and Content Decay read quoted CSV fields ("keyword, with comma") and tab-separated exports, header rows are skipped.
- Result panels are aria-live so screen readers announce new results.
- New suite tools12.py (23 suites).

## Round 239 — modern workspace redesign for the 18 recent tools (cache v233)
- Insight-first layout: the verdict/summary hero now sits at the top of the results (with the lead finding as its sub-line); tools that are calculators or classifiers (ROI, intent, traffic value, calendar, cleaner, overlap) show a plain "what you got" headline instead of "Nothing to fix".
- Input panel: two-column grid for numeric fields, white bordered inputs with accent focus ring, monospace text areas, bottom-aligned labels, non-wrapping header buttons.
- Long tables (>8 rows) are collapsed with a fade and a "Show all N rows" toggle (kept open across re-renders).
- Softer elevation on cards, white chart/viz cards, larger radius, container-query hero that reflows under 760px, upload chip restyled.
- Tests updated for the new summary location (tools6, tools9, tools11).

## Round 240 — fit, phone and import polish (cache v235)
- Tables no longer clip their last column: cell minimum widths relaxed, Notes cells split into separate wrapping pills; verified no table overflow at 1440 and 1100 px on all 18 tools.
- Phone: chart label rows stack label above bar so labels are no longer cut ("Cautious (half…"), long tables show more before collapsing, numeric first columns keep their label.
- Bulk Meta: reads Screaming Frog / Sitebulb CSV exports by header name (Address, Title 1, Meta Description 1); pixel-cut preview moved to a tooltip.

## Round 241 (v236) — design polish on the 18 recent tools
- Score ring is now a real progress arc (was a flat coloured circle); colour follows pass/warn/fail.
- Data inputs use a monospace, no-wrap code style (logs/HTML/CSV stay one line per row, scroll sideways) instead of wrapped sans text.
- Upload chip restyled (sentence case, aligned with its hint).
- Result tables no longer show a clipped last row with an inner scrollbar; first column is wider.
- Phones: new floating "Jump to report" button (shown only while the report is below the fold); numeric tables (e.g. ROI months) become compact 3-column cards instead of tall stacked cards.
- Search Intent report headline now says what the mix is ("Mostly informational (25%), 3 with buying intent") plus Top intent / Buying intent facts.

## Round 242 (v237) — pricing model, plan limits, pricing page
Brief from Rohan: Starter 1 site ($149 / $129 annual), Growth up to 6 sites ($320 / $299 annual), Enterprise 7+ sites = contact sales, $5 for a 7-day trial on every plan. Limits were sized so we do not lose money.
- **pricing/plans.json** is the single source of truth (prices, limits, unit costs, targets). `python3 tools-src/gen_plans.py` writes `functions/plans.js` and `frontend/js/pricing-config.js` so server, pages and model cannot disagree. `tests/pricing.test.js` fails if they drift or if any plan drops below 60% gross margin at 100% use of every limit.
- **Limits** (monthly reports / lookups per day / AI chat per day / websites / weekly audits): Free preview 1/3/5/1/0; Starter 12/20/25/1/1; Growth 48/45/50/6/6; trial 3 reports, 8/10 per day, 1 site (2 on Growth). Enterprise = custom limits set per account (defaults to Growth until set), never "unlimited".
- **Margins (estimated)**: worst case (every limit fully used every day) Starter 62% annual / 67% monthly, Growth 63% / 66%; at typical 25% use ~89-91%. Trial worst case is break-even (+$0.11), typical +$3.95. Unit costs are estimates; check them against the first month's Anthropic + DataForSEO invoices and edit plans.json.
- **Server** (`functions/index.js`): plan limits enforced (ENFORCE_PLAN_LIMITS now true); website registry per account (hostname, www ignored) checked inside the createReport transaction; weekly tracked audits capped per plan; trial caps; `removeSite` callable (2 swaps / month); `expireTrials` daily job returns unpaid trials to Free; monthly reset skips active trials. `firestore.rules` protects the new server-only fields.
- **Activation while payments are paused**: `node functions/scripts/activate-plan.js <email> <plan> [--trial] [--annual] [--sites=.. --reports=..]` after the money arrives.
- **UI**: new public `pricing.html` (3 packages, monthly/annual toggle, trial box, comparison table, FAQ, enterprise sales dialog with indicative quote) and the in-app Subscription page rebuilt on the same component (`js/pricing-ui.js`), with websites list + swap, trial countdown and a 4th usage meter. Sign-in page links to pricing; pricing CTAs carry the chosen plan through sign-up to the Subscription page. White-label PDF is now a Growth/Enterprise feature.


## Round 243 (v238) — AI Visibility Tracker, Local / Social / AI PR
- **AI Visibility Tracker** (`ai-visibility.html`, `js/ai-visibility.js`, callable `runAiVisibility`): prompts × ChatGPT / Claude / Gemini with web search; visibility, position, share of voice, citations, competitor mentions, recommended-brand leaderboard, cited sources, gaps, history, CSV. Metered by AI checks per plan; atomic reservation, refund on failure. Backend logic fixture-tested (`tests/ai-visibility.test.js`); not exercised against live APIs.
- **Hubs** `local.html`, `social.html`, `ai-pr.html` replace placeholders; the rail links now work with their own panels.
- **9 free tools**: Local Keyword Builder, GBP Checklist, Citation Tracker, Social Post Checker, Hashtag Builder, Social Planner, Press Release Builder, Journalist Pitch Builder, Brand Fact Sheet Builder (`js/ft-lsa.js`).
- Pricing: AI checks added to plans, trial and enterprise quote (worst-case margin >= 60.7%); pricing page shows them.
- Tests: `tests/harness/tools13.py` (57 checks).


## Round 244 (v239) — AI Search suite, report v2, SEO workflow tools
- **AI Visibility Tracker v2**: Perplexity added (4 engines); sentiment per brand (positive/neutral/negative with the AI's own reason); net sentiment and share of voice vs competitors; the real searches each engine ran (query fan-out); trend vs the previous run; auto-written summary; prioritised action list (cited-source targets, prompt gaps, negative framing); tabbed report (Overview, Sentiment, Prompts with each AI's answer, Sources, Actions); print/PDF; CSV. Google AI Overviews are shown as "soon": there is no official API and it needs a SERP data provider.
- **Query Fan-Out & Prompt Explorer** (`ai-prompt-explorer.html`, callable `exploreAiPrompts`): real sub-queries from ChatGPT, Claude and Gemini plus 12 related buyer prompts; one click sends the chosen prompts to the tracker. 1 AI check per platform, failures refunded.
- **AI Citation Source Gap Finder** (`ai-citation-gaps.html`): combines all tracker runs per site, classifies cited domains (forum, review site, publication…) and ranks where you are missing.
- **AI Bot Access & Render Tester** (`ai-bot-access.html`): RFC 9309 robots.txt matching for 17 AI and search crawlers, per path, plus a raw-vs-rendered HTML comparison for JavaScript-dependent content.
- **7 workflow tools**: Indexation & Crawl Budget Analyzer, SERP Feature & AI Overview Tracker, Competitor Velocity Tracker, Local Rank Grid Analyzer, Internal Link Graph & Linker, White-Label Client Report, CMS Fix & Schema Exporter (WordPress mu-plugin, .htaccess, Nginx, Netlify, Shopify, Vercel, JSON-LD, llms.txt). They analyse exports you paste in; they do not fetch live rankings or backlinks.
- Secrets: `PERPLEXITY_API_KEY` added. Tests: `tests/ai-visibility.test.js` extended, `tests/harness/tools14.py` added.


## Round 245 (v240) — live SERP / local grid / competitor snapshots, Sensor, Apps
- `functions/serp.js` (pure, fixture-tested in `tests/serp.test.js`): `parseSerp` (organic, SERP features, who owns them, AI Overview citations), `volatility`, `diffSerp`, `buildGrid`, `parseMaps`.
- New callables `runSerpTracker`, `runLocalGrid`, `snapshotCompetitors` (DataForSEO). They share the monthly AI-checks pool (1 per keyword, 1 per 9 grid points, 1 per competitor); failures are refunded. Results saved to `serpSnapshots` / `localGrids` / `competitorSnapshots` (owner read/delete rules + indexes added).
- Live-check cards on SERP Feature Tracker, Local Rank Grid and Competitor Velocity pages; each can feed the existing paste-data analyser.
- **Sensor** (`sensor.html`): volatility trend, what moved per keyword, AI Overview prevalence, AI Visibility trend, actions; reading costs nothing, re-check is metered.
- **Apps** (`apps.html`): searchable, grouped catalogue of all 76 tools. Rail/panel links no longer go to the placeholder page.
- Pricing text relabelled "AI visibility & SERP checks".
- Not verified against live APIs: DataForSEO response shapes follow the docs but were only tested with fixtures.

## Round 246 (v241) — usage & limits, sign-in redesign, security hardening, tool search
**Usage & limits**
- New `usage.html`: every allowance (reports, AI visibility & SERP checks, daily lookups, daily chat, websites, weekly tracked sites) with progress, state, reset time, month-end pace projection and run-out date, a plain recommendation when a limit is close (shows what the next plan gives), a "what counts as one" table, an owner cost estimate from `pricing/plans.json`, CSV and print.
- Header usage chip on every dashboard page (most-used allowance, links to Usage & Limits). Subscription page now also shows the AI & SERP checks meter.
- Live SERP / grid / competitor cards show checks needed vs. left before running and update after.
- **Bug fixed:** `checkAiCitations` (up to 3 paid web searches per call) was not metered at all. It now draws 1 check from the monthly pool and refunds on failure.
**Sign-in / create account (full redesign of `index.html`, `js/auth.js`)**
- Split layout with sample report, tabbed Sign in / Create account, Google sign-in, show/hide password, Caps Lock hint, password strength meter and rules for new accounts (8+ chars, letter + number, no common passwords, not your email), keep-me-signed-in (session vs. local persistence), email verification sent on sign-up plus a dismissible resend banner in the app, client-side lockout after repeated failures (30 s / 2 min / 5 min), honeypot, account-enumeration-safe reset message, `?next=` restricted to same-folder pages (no open redirect).
**Security**
- `firestore.rules`: profile updates are now an **allowlist** (display name, company, phone, photo, GA property, plan *request* fields) with type/size checks; previously a denylist.
- `storage.rules`: avatars limited to JPEG/PNG/WebP/GIF (no SVG).
- `.htaccess`: Content-Security-Policy (inline script by hash, no unsafe-eval), HSTS, COOP/CORP, no-store + frame deny on the sign-in page, TRACE blocked, dotfiles/source/docs/rules files denied, server signature off.
- Chart.js and html2pdf now self-hosted in `js/vendor/` (no third-party script CDN).
- Callable input lengths capped; AI-chat error text escaped.
- `tests/security_check.py` checks CSP coverage, inline handlers, script hosts, rule allowlist, callable auth and metering.
**Search**
- Nav "Search tools": live filter with highlighting, "/" shortcut, Esc/clear, arrow keys and Enter, result count, and "Search all tools" (Apps page, `?q=`).

## Round 247 (v242) — limits enforcement, sign-in/account linking, security

- **Burst limits** (`functions/limits.js`, `throttle()` on `rate_limits/{uid}_{key}`): fixed-window per-user throttles on report creation and every metered callable; `cleanRateLimits` scheduled job prunes old docs.
- **Verified-email gate**: password sign-ins must verify their email before AI/SERP/grid/competitor/citation checks (`assertVerified`). Google/email-link users are verified by default. Existing unverified password users see a banner (Resend / "I've verified").
- **Monthly history**: `resetMonthlyUsage` now writes `usageHistory.<YYYY-MM>` (chunked ≤400 writes per batch); the usage page charts it.
- **Account linking** (profile → Security card, `account-security.js`): see methods, link/unlink Google (unlink blocked when it is the only method), add/change password with re-authentication, resend/refresh verification.
- **Delete account**: type DELETE + re-authenticate → `deleteMyAccount` callable removes user data, storage and the Auth user.
- **Idle sign-out** now checks the stored last-activity stamp *before* refreshing it (previously reopening a stale tab reset the timer).
- **Dialog fix**: stale `close` event from one confirm dialog could cancel the next.
- Tests: `acct2.py`, `limits.test.js` added to the regression runner.

## Round 248 (v243) — Usage & Limits redesign: AI tokens, activity ledger

- **No dollars on the user's usage page.** AI & SERP checks are shown as **AI tokens** (1 check = 10 tokens; `TOKENS_PER_CHECK` in `pricing-config.js`/`plans.js`; the server still counts checks, so plans and enforcement are unchanged). A full site scan is always **1 report**. The old cost-estimate section is removed from the user page (provider costs stay in `pricing/plans.json` and `OPERATIONS.md` for you).
- **Hero + rings**: tokens left, reports you can still generate, reset countdown, and a usage level (Light / Steady / Heavy / At your limit).
- **Pace tools**: daily token budget to last until the reset, tokens per day, projected total, run-out date, reports per day.
- **Activity ledger**: new server-written `usageEvents` collection (owner-read, no client writes). Every report and AI/SERP/grid/competitor/citation action logs its action, tokens and any automatic refund. Page shows breakdown by action, 14-day chart, filterable recent-activity table, "what your tokens can do", and CSV of both.
- Chip, limit banner and Subscription card now speak in tokens.
- Backend: `logUsage`, `refundChecks` updates the ledger row, `cleanUsageEvents` (daily, deletes >400 days), `deleteMyAccount` wipes `usageEvents`. Needs `firestore.rules` + `firestore.indexes.json` deploy (new composite index ownerId+createdAt).
- Honest note: usage before this deploy has no ledger rows, so it appears as "Earlier usage".

## Round 249 (v244) — hard limit lock, Razorpay payments, invoices, billing UI

- **Limits now lock the feature in the UI** (`limit-gate.js`): when the allowance behind a page's action is used up (AI tokens, reports, daily tool lookups, daily chat) or the paid plan has ended, a banner explains why and the run buttons are disabled with an Upgrade/Renew link. The server already refused these calls; this stops the click into an error.
- **Expiry-aware limits** (`effectiveLimits`): a paid plan past `planExpiresAt`, or an unconverted trial past its end, behaves as Free immediately (previously until a nightly job). Header bar warns 7 days before the end and when it has ended.
- **Razorpay checkout** (`functions/billing.js` + callables `getBillingQuote`, `createPaymentOrder`, `confirmPayment`, `saveBillingDetails`, webhook `razorpayWebhook`, nightly `expireSubscriptions`): server-priced orders, signature + payment re-fetch, capture, idempotent settlement in one transaction, proration credit on upgrade, downgrade refused until period end, early renewal extends, coupons (`LAUNCH20`), optional tax, $5 trial through checkout, refunds via webhook.
- **Invoices**: numbered, owner-readable, printable and downloadable as PDF (`invoice.html`), with billing details (name, company, address, GSTIN) snapshotted at payment.
- **Billing page** (`billing.html`): current plan and expiry, plan cards, monthly/annual, live order summary from the server, coupon, billing details, invoices list. Subscription page routes to it when payments are on, and falls back to the old request flow when they aren't.
- AI tool pages (visibility, explorer, SERP/grid/competitor) now speak in tokens and link to Billing when short.
- Security: CSP allows Razorpay only for script/frame/connect; `payments`/`invoices` server-write-only; 8 new static checks. Tests: `billing.test.js` (20), `billing2.py` (both viewports).

## Round 250 (v245) — Admin console, invoice redesign, AI Visibility Tracker UI

- **Admin console** (`admin.html`, `css/admin.css`, `js/admin.js`), backed by one server-checked callable `adminApi` (`functions/admin.js` + `index.js`). The page shows only what the server returns, so non-admins see an "Administrators only" screen.
  - Overview: KPIs (users, paying, MRR, revenue this month), revenue chart, users-by-plan donut, ending-soon plans, plan requests, recent payments, quick actions.
  - Users: search by email, plan/status filters, create user (plan, trial or complimentary period, optional password, verified flag, reset link), suspend/reactivate, password reset link, sign out everywhere, delete (type the email), make/remove admin, internal note.
  - Per account: set plan and days, **custom limits on any plan** (reports, AI tokens, SEO lookups/day, chat/day, websites, tracked sites; blank = plan default, ∞ button), reset usage, **per-account tool switches**, usage meters, reports, AI activity ledger, invoices, billing details.
  - Subscriptions: invoices with filter and refund through Razorpay, plan requests.
  - Tools & features: switch any of 10 tools off for everyone, message shown when off, site-wide banner. Enforced **server-side** (`assertToolOn` on 22 callables) and in the UI (`limit-gate.js` → `applyToolGate`).
  - Reports across all accounts, audit log of every admin action (`adminAudit`), admins & setup page.
- **Invoice redesign**: gradient header with a PAID/REFUNDED stamp, meta strip with amount paid, From / Billed to, numbered line items with qty and unit price, subtotal / tax / total, payment method (card brand + last 4, UPI, net banking; never a full number or UPI id), notes from `pricing/plans.json → billing.invoiceNotes`. Billing page: invoice filter, totals line, View / PDF links.
- **AI Visibility Tracker**: stepped wide setup (brand, prompts with counter, competitors, platform cards), sticky "This run" summary with tokens, token meter and a run button that names the cost.
- New: `functions/scripts/make-admin.js`; tests `admin.test.js`, `admin2.py`, `toolgate.py`.

### Round 251 (v246) — admin portal, part 2
- **Analytics page**: signups per day (30 days), runs and AI tokens by tool, heaviest AI users, most reports (`adminApi` → `analytics`).
- **Bulk actions on Users**: tick rows (or select all shown), then set plan, replace tool switches, reset usage, suspend or reactivate up to 50 accounts at once (`bulk`; per-account success/failure reported; one audit entry).
- **CSV export** for users (respects search/filters) and invoices. Cells starting with `=`, `+`, `-`, `@` are neutralised against spreadsheet formula injection.

### Round 252 (v247) — admin portal, part 3
- **Coupons** (Subscriptions → Coupons): create, edit, switch off or delete coupons without a deploy. Discount 1–90%, optional expiry, max redemptions, first-purchase-only. Stored in `config/coupons` (server-only), merged over the built-in `LAUNCH20` in `getBillingQuote`/`createPaymentOrder` (cached up to a minute). Redemptions are counted when a payment settles. Built-in coupons can be switched off but not deleted.
- **Audit log filter** (admin, action or detail) and **Reports status filter** (failed / queued / complete).
- Tests: coupon rules in `billing.test.js`, coupon/audit/report filters in `admin2.py`.

## Round 253 (v248) — Admin roles, admin accounts, MFA, password reset

- **Admin accounts section** (`#admins`): list admins, add by email (creates the account + reset link if new), change role, reset password, reset 2-step, remove. Guards: no self-demote/remove, never the last owner.
- **Roles** (custom claim `adminRole`): owner (everything), billing (payments, plans, coupons), support (view + usage/verify/extend), viewer (read-only). Legacy claim-only admins resolve to owner. Enforced server-side (`ACTION_ROLES` in `functions/admin.js`); the UI also hides/locks controls by role.
- **Admin sign-in** built into `admin.html` (email + password + TOTP), 15-min idle sign-out, 12 h max session.
- **Server-enforced 2-step**: `ADMIN_REQUIRE_MFA` (default `true`). Sensitive actions need a sign-in within 15 min; the UI opens a re-auth dialog and retries.
- **More user controls**: extend plan, change email, mark verified, reset user 2-step, export user data (JSON), role pill.
- **My security** page for admins: details, 2-step on/off, email me a reset link.
- **Two-step verification (TOTP)** for all users: sign-in prompt (`js/mfa.js`), Turn on/off in Profile > Security, locally drawn QR (no third-party service).
- **Password reset**: branded `auth-action.html` (reset / verify email / recover email) with strength meter and confirm field; forgot-password returns to `index.html?reset=1` with a success banner.
- `functions/scripts/make-admin.js` to grant/remove admin by email.
- New tests: `admin3.py`, `mfa2.py`, role/MFA/session cases in `admin.test.js`.

## Round 254 (v249) — Code split, clean-up

- `functions/index.js` (6,159 lines) split into `functions/handlers/*` (deployed functions by area) and `functions/lib/*` (shared helpers). Same 49 exported functions (verified against the old file). Cache variables that admin actions reset are now reset through `resetFeatureCache()` / `resetCouponCache()`.
- `frontend/js/report-render.js` (5,877 lines) split into `js/report/*` (22 files); it stays as the entry point with the same exports. Shared report state is on `state` (`report/state.js`).
- `frontend/js/reports.js` (2,002 lines) split into `js/reports/*`; page state is on `S` (`reports/state.js`).
- `frontend/css/styles.css` is now built from `css-src/*.css` (18 files, byte-identical output apart from a header line).
- Removed: the disabled Stripe block (comments), an unused `listCompetitorSnapshots`, unused variables/imports, two stale legacy test files. `tests/run-all.sh` rewritten; tests read the split functions source via `tests/fn-src.js`.
- `build.sh` also minifies the new js sub-folders and rebuilds the CSS first.

## Round 264 (v261) — PDF on every tool report

- Every free-tool report (all tools that use the shared report, both layouts) now has **Download PDF**: cover, summary with counts, key figures, "Fix first", then each section with status dots and how-to-fix text, branded from Profile > Report branding. Growth and Enterprise download it; Starter sees "White-label PDF (Growth plan)" which goes to the plans page, matching the audit report. The old "Print / Save PDF" button is now just "Print".
- `dashboard-common.js` exports `session` ({ user, profile }) so shared modules can read the plan; the PDF toolkit is loaded on first use instead of on every page.
- `report-pdf-model.js` gained `buildToolModel`; `report-pdf.js` gained `createToolPdf`. Tests: `pdf2.py` (two tools, both plans), more unit tests in `pdf.test.js`.

## Round 263 (v260) — Real PDF reports with white-label branding

- **New PDF engine** (`report-pdf.js` + pure `report-pdf-model.js`): the report is drawn as real text instead of a screenshot of the page, so it is crisp, selectable, small (about 20-60 KB) and never cut mid-block. Contents: cover page (logo or monogram, business name, contact line, big score ring, date), executive summary with pass/warn/fail counts and change since the last audit, score by area, prioritised action plan (impact, effort and time, how to fix, pages affected), detailed findings per area, page speed with Core Web Vitals graded, backlinks and the pages scanned. Header and footer on every page with page numbers.
- **Report branding** (Profile > Report branding, Growth and Enterprise): business name, accent colour, contact line and footer note, with a live cover preview. The logo is the profile photo (falls back to a monogram when it cannot be read). Stored in `users.reportBrand`; `firestore.rules` validates it (four short strings, colour `#rrggbb`). **Deploy `firestore.rules` for saving to work.**
- White-label means the PDF never mentions SiteAudit (text and file metadata). Starter keeps the upgrade prompt, as on the plan table. "Edit branding" link next to the download button.
- Removed the old html2pdf screenshot export from the report page (html2pdf is still loaded as the PDF toolkit and for invoices).
- Tests: `pdf.test.js` (14 unit), `pdf1.py` (download, `pdftotext` content check, white-label, branding card, plan gating), security check for the rule.

## Round 262 (v258) — CSV export on every data tool

- New `table-export.js`: every results table on the data tools (Domain Overview, Keyword Gap, Organic Rankings, Backlink Gap and Audit, Top Pages, Compare Domains, Keyword Overview, Magic Tool and Strategy Builder, Referring Domains, Topic Research, Ad Research, Traffic & Market, Position Tracking) gets **Download CSV** and **Copy**. It reads the table on screen, so filters and sorting are respected. Cells that start like a spreadsheet formula are prefixed with ' (negative numbers are left alone). Capped at 5,000 rows.
- Websites page: the "last audit" date now also reads Timestamp objects that only expose `toDate()`.
- Tests: `te.test.js` (unit), `te1.py` (11 tools: download, copy, no errors).

## Round 261 (v257) — UI polish, Websites page, view-source deterrent

- **Websites page** (`websites.html`, rail item "Sites"): plan allowance meter, add a website (runs its first audit), per-site cards with latest score, change since the last audit, reports, open checklist fixes, weekly auto-audit toggle (limited by the plan) and remove. Growth gets up to 6 websites, Enterprise unlimited; limits were already enforced on the server (`createReport`, `trackSite`, `removeSite`) and the page explains them. Checklist accepts `?site=`. Subscription page links to it.
- **UI fixes:** pricing cards share row heights (subgrid) so prices, notes, lists and buttons line up; comparison table columns centred; AI platform pickers are proper pills; a run button disabled for validation no longer shows a spinner over its label; empty status bars on Profile no longer render as coloured boxes; spacing between the progress chips and the photo row.
- **Deterrent:** `guard.js` blocks F12, Ctrl/Cmd+Shift+I/J/C, Cmd+Opt+I/J/C/U, Ctrl+U and the right-click menu outside form fields. It is only a deterrent; set `localStorage sa.devtools = "1"` to turn it off for debugging. No secrets may live in front-end code; protection is the server checks and `firestore.rules`.
- Tests: `ws1.py`, `guard1.py`. Only affected suites were run this round.

## Round 260 (v255) — Writing Assistant edits, keyword sites in the checklist

- SEO Writing Assistant: Claude's suggestions become an "Edits to make" list with Add to checklist.
- Fix: when the "site" is a keyword phrase (Keyword Magic, Keyword Overview, Topic Research, Writing Assistant) it was stored URL-encoded ("maxi%20taxi"). `normHost` now keeps phrases as readable lowercase text; unit test added.
- AI Chat and Live Data do not get a panel: their output is free-form.

## Round 259 (v254) — Strategy plan, Referring Domains, Topic Research, Ad Research

- Keyword Strategy Builder: "Content plan from your shortlist" ranks shortlisted keywords by volume against difficulty, with Add to checklist. It follows the shortlist as keywords are removed.
- Referring Domains (spammy-looking links, best link to nurture, thin profile), Topic Research (content hubs per cluster) and Ad Research (paid keywords worth targeting organically) get the next-steps panel.
- Tests: `ck2.py` now covers fifteen tools; new `ck3.py` for the strategy plan.

## Round 258 (v253) — Traffic & Market, Keyword Overview, copy tasks

- Next-steps panel added to Traffic & Market (paid dependence, traffic value, thin rankings, no rankings) and Keyword Overview (page tasks for the best keywords; hard keywords get a long-term plan).
- Every next-steps panel has **Copy as Markdown**.
- `ck2.py` covers twelve data tools including the copy button. Keyword Strategy Builder keeps its own shortlist and has no panel.

## Round 257 (v252) — Next steps on the rest of the data tools

- `tool-actions.js` panel now also on Domain Overview (top-10 and top-3 share, paid vs organic, broken backlinks, thin link profile), Top Pages (traffic concentration, refresh top pages, weak snippets), Keyword Magic Tool (low-difficulty keywords, high-CPC keyword) and Compare Domains (keyword and link gaps against each competitor).
- `ck2.py` covers all ten data tools at 1440 and 390 px; the Compare Domains mock now has one stronger competitor.
- Tasks are rule-of-thumb heuristics on live result data, tested on mocks only.

## Round 256 (v251) — Next steps and Add to checklist on the data tools

- New shared panel `frontend/js/tool-actions.js`: "Suggested next steps" with impact and effort chips, per-task **Add to checklist**, **Add all**, and a link to the Checklist.
- Wired into Keyword Gap, Organic Rankings, Backlink Gap, Backlink Audit and Position Tracking. Tasks come from the live result data (competitor-only keywords, page-two and positions 4–10 keywords, link opportunities, low-authority or nofollow-heavy links, striking-distance queries).
- AI Visibility Tracker: every recommendation has an add button, plus an "Add all" bar.
- Items reuse the existing checklist rules and deterministic ids, so repeat clicks never duplicate.
- Tests: `tests/harness/ck2.py` (all six tools at 1440 and 390 px). Mock data only.

## Round 255 (v250) — Checklist, richer reports

- **Checklist page** (`checklist.html`, nav rail + SEO panel): every item you add from a report or tool plus your own tasks. Status (to do / in progress / done), priority, effort, due date, notes, site and tool. Search, filters (status, priority, tool, site, overdue), sort, group-by, list and drag-and-drop board views, bulk actions, delete with undo, remove completed, CSV / Markdown / copy / print export, progress bar and stats. Saved per account in Firestore (`checklist`), so it follows you across devices.
- **Add to checklist** on every fix/improve finding in all free-tool reports, with **Add all**, and on every Site Audit action-plan item. Buttons remember what is already on your list (and what is done). Same finding + same site never duplicates.
- **Richer reports (all free tools):** each finding now shows impact, typical effort/time and a "Why it matters" line; a summary strip shows checks run, estimated time to fix everything, quick wins, what changed since your last run on this device (with a mini trend after 3 runs) and checklist progress.
- Shared judgement lives in `js/fix-meta.js` (effort, impact, why, time) and is also used by the audit action plan.
- Security: `firestore.rules` gets a `checklist` collection — owner-only, field allowlist, enum and size limits (deploy the rules).
- Tests: `tests/harness/ck1.py` (tool reports, history, checklist page at 1440/390, drag/drop, export, failures, audit plan), `tests/checklist.test.js` (20 unit tests), security check for the new rules.

## Round 265 (v262) — Attached sidebar, Subscription and Profile redesign
- **Sidebar attached**: the floating rounded rail/panel/header cards from Round 214 are gone. The icon rail and tool panel are now one full-height sidebar flush with the left and top of the window, the header is a solid square bar attached to it, and the active item is a calm tint with a left marker instead of a glowing block. Applies to every page (css-src/20).
- **Subscription**: new plan hero (plan, usage meter, Compare plans / Manage websites), a single "Your usage" row of five cards, websites card, plans, comparison table with the Growth column highlighted and centred values, and ONE merged FAQ in two columns (the page used to show two stacked FAQ blocks). `renderPricing` takes an optional `faq` list; the public pricing page is unchanged.
- **Profile**: full-width page with a sticky section nav (Account, Plan, Report branding, Sign-in & security, Data sources; highlights while scrolling), equal-width cards, 2-column account form, avatar row, facts grid, horizontal plan card, inline GA4 field. All element ids kept.
- **Fixes**: AI platform pills had the checkbox overlapping the label (an old absolute-position rule); Checklist and Websites now have proper sidebar icons.
- Tests: `shell1.py` (sidebar attached on 5 pages, subscription, profile, dark mode, mobile overflow).
- Not deployed. Pages that read Firestore collections (Checklist, Usage activity log) still show their "could not be loaded" notes until `firestore.rules` is deployed.

## Round 266 (v263) — Design system across the whole app
- **One design system** (`css-src/21-r266-design-system.css`): tokens for brand indigo, neutrals, status colours, type scale, spacing, radii, shadows, control heights, layout widths, breakpoints and motion. Light and dark use the same tokens; dark mode's lime accent is replaced by the indigo brand.
- **Shell**: sidebar brand and section title sit in a 64px row aligned with the header; calmer nav (neutral icons, tint + marker for the active item, ellipsis for long labels); header controls all 38px and vertically centred; content has one max width and padding at every size.
- **Tablet (641–900px) rebuilt**: the icon rail stays on the left and the tool list opens from the menu bar (it used to squeeze into a column and overflow). Phone header is one row.
- **Components**: one primary and one secondary button style (44/38px), one input style (44px, focus ring), cards with a hairline border and quiet shadow, tables, chips, badges, accordions (animated open/close), dialogs, toasts, skeleton shimmer and progress bars.
- **Fewer gradients and glows**: page background is flat, tool input panels are clean cards, heroes use one indigo panel, KPI icons are soft tints, glow pulse and drifting orb removed, scroll-fade on cards removed.
- `tool-skin.js`: the per-tool hue no longer recolours buttons and links; it only tints the tool icon.
- Admin console (`admin.css`, `admin.html`) aligned to the same colours, font, radii and KPI cards.
- No business logic, Firebase or backend changes. Not deployed.
- **Visual quality pass** (same round): type scale normalised (210 off-scale sizes such as 9/10/12.5/13.5px mapped to the 11–15px scale, in CSS and JS inline styles); one vertical rhythm between page sections (24px, 8px after the title/back link, 40px before section headings); two-column tool cards share a row height; empty-state previews span the content width; site shortcut chips look the same on every tool; "saved" button state readable; every enabled control shows a pointer; dark-mode "Load example" and tool submit buttons fixed (were near-invisible).
- Checks: colour-contrast failures across all pages, light and dark, down from 404 to about 50 (the rest pre-date this round); `shell1.py` rail width updated to the 72px token.

## Round 267 (v264): premium visual redesign
- New `css-src/22-r267-premium.css` and `js/premium-ui.js` (KPI strip, interactive tabbed/sortable/searchable table with CSV export, overlap diagram, distribution bar, position/volume/KD/opportunity cells). No new dependencies.
- Research tools: tool header, search form and saved-site chips sit in one workspace hero (`tool-skin.js` `heroWrap()`); the "What you'll get" box is now numbered feature cards plus a wireframe of the results layout (no numbers).
- Keyword Gap: domain vs competitor header, four KPIs, keyword overlap diagram, biggest gaps list and one table with Missing / Shared / Yours only / All tabs, search, sorting and CSV. KD shows only when the API returns it; "Opportunity" is derived from returned volume and competitor position and says so in its tooltip.
- Domain Overview: KPIs, organic vs paid footprint table, ranking distribution, backlink profile, top landing pages (grouped from returned keywords) and a sortable keyword table. No historical trend: the API does not return history.
- Reports: analytics (score trend with average line and per-report tooltips, headline stats, distribution columns, category performance) now sit above the report list.
- AI Visibility: steps as a checked timeline, platform cards with brand tiles, stronger run summary, connected report tiles and segmented tabs.
- Shared: bar charts drop the full-height track, stat tiles become one divided strip, older result tables get the same header style.
- No business logic, Firebase or backend changes. Not deployed. Backup: `Siteaudit-backup-2026-12-08-pre-r267`.

## Round 267 pass 2 (v265): navigation, tool-specific result layouts, states

- **Navigation:** compact 32px nav rows with plain line icons (no boxed tiles), a neutral active row with an accent icon and a 2px marker, quieter group labels, smaller rail. Edited in place in `css-src/21-r266-design-system.css`, not overridden.
- **Breadcrumbs:** `tool-skin.js` `crumbs()` turns plain "SiteAudit / Page" crumbs into a trail (SiteAudit › section › group › page) from the nav already on the page. Laptop and tablet show only SiteAudit › page; phones show the SA mark and the page. Pages that fill their own breadcrumb (tool-placeholder) are untouched. The header email hides between 901px and 1279px so the header never overflows.
- **Tool-specific result layouts** (all from the same API responses, nothing invented):
  - Organic Rankings: KPI strip (ranked, top 3, top 10 with share, page two, est. traffic), position distribution with "closest to page one", top ranking pages, tabbed table (All / Top 3 / 4–10 / Page two / 21–100). The filter keeps the `or-filter` id.
  - Top Pages: ranked traffic bars with share, traffic concentration (top page / 2–5 / rest), table with share and visits per keyword, "Low-click pages" tab.
  - Compare Domains: contender strip with metrics led, head-to-head matrix with per-row bars and the leader marked (ties not marked), keyword and referring-domain bars relative to your domain.
  - Backlink Gap: you-vs-them header, KPI strip with the referring-domain gap, best outreach targets, tabbed table (opportunities / your unique domains).
  - Traffic & Market: traffic mix (organic vs paid), efficiency stats derived from the estimates, keywords and pages driving traffic.
  - Keyword Overview: volume bars with KD, intent and competition mix, metrics table with difficulty and competition tags.
  - Keyword Magic Tool: keyword groups (recurring modifier words, click to filter), top ideas, tabs for easier / questions / commercial. The filter keeps the `km-filter` id.
  - Referring Domains: authority bands, most links from, tabs by rank band. The filter keeps the `rd-filter` id.
  - Backlink Audit: link attributes (follow, anchor text), health checks, tabbed weakest-links table.
- **New shared pieces** in `js/premium-ui.js`: `rankBars()` and `compCell()`; the table search also matches `domain` and `urlFrom`.
- **States:** tool loading notices are full-width cards with a spinner and an indeterminate progress line; errors get a red mark, bold message and the "How to fix" steps. `[hidden]` inside results now always hides (fixes "Show all" showing with fewer rows than a page).
- **KPI strip:** coloured top tabs replaced by tinted icons; icons stay on phones.
- **Websites:** card stats are a hairline-divided strip with short labels ("Score change").

## Round 268 (v266): diagnostic reports, Link Extractor & Auditor rebuild, semantic icons

- **Shared diagnostic report** (`js/diag-report.js`, styles in `css-src/23-r268-diagnostics.css`) now renders every free tool's report: KPI strip, severity distribution, a summary written from the actual results (analysed / found / working / do first / not checked), filters (severity, category, search, expand all), and finding cards with what's wrong, why it matters, evidence table (source line, element, destination, attribute, current and recommended value), fix steps, before/after code from the user's own input with Copy, alternative, how to verify, Mark as fixed (tracked per site; findings that disappear move to "Resolved"), Copy fix and Open URL. Then informational items, passed checks, notes, coverage and limitations, and an action plan.
- **Confidence labels:** findings are marked "Verified in your input", "Probable" or advice. Suggested wording (alt text, anchor text from a URL path) is labelled as a suggestion; bracketed placeholders are used where a real value isn't known (image dimensions, your domain). Nothing is fetched or invented.
- **Exports:** Markdown, HTML, CSV (one row per affected item), JSON (findings, evidence, limitations), Print and PDF. All five downloads were checked to produce valid files.
- **Link Extractor & Auditor rebuilt** as the reference report: resolves links against the page URL or `<base>`, computes accessible names (text, image alt, aria-label, aria-labelledby, title), keeps the exact source tag and line. Checks: no accessible name, image links without alt, generic anchors (worse when the same text points to different pages), `javascript:` and `#` links, jump links to missing ids, `<a>` without href, onclick navigation, link text showing a different domain, new tab without noopener (low: modern browsers imply it), internal http on an https site, internal nofollow, www/non-www mix, spaces in URLs, malformed mailto. External nofollow/sponsored/ugc is reported as correct, not a problem. Limits stated: no HTTP status, redirects or broken-link checks (Site Audit does that), no orphans/canonicals, no JavaScript-inserted links. Link table gains Line and rel columns, issue tags, an issue-type filter and search. New optional Page URL field.
- **In-depth findings** for Heading Structure, Image SEO, On-Page, JSON-LD, Robots.txt Tester, Redirect Map, Hreflang and Indexability (severity, category, evidence, corrected code, verification, limitations). Other free tools use the shared report with categories taken from their report sections.
- **Wording corrected where it overstated:** word count is no longer called a ranking requirement; backlink tools no longer imply low-authority links are spam or suggest disavowing without evidence; anchor-text advice no longer cites backlinks as "the strongest ranking signal"; hreflang reminders and robots Crawl-delay are notes/informational, not warnings.
- **Semantic icon colours** in the rail and sidebar (`css-src/24-r268-semantic-icons.css`, tones set by `tool-skin.js`): indigo core, purple AI, teal analytics, green success. Amber and red stay reserved for warnings and errors.
- **CSS hygiene:** the old `.rp-group` rules in file 15 now target direct children only, so they no longer leak into the new cards (removed the `!important` workarounds that needed). On tool pages with a report, the form card no longer stretches into an empty column.
- Nothing removed: all tools, routes, ids and exports kept.
