# Stylesheet source

`frontend/css/styles.css` is built from these files (joined in filename order) by `python3 tools-src/gen_css.py`.
Edit a file here, rebuild, and upload `frontend/css/styles.css`. Later files override earlier ones.

| File | What's in it |
|---|---|
| 00-tokens-base | Colour/space tokens, resets, buttons, forms |
| 01-dark-theme | Dark mode overrides |
| 02-auth-pages | Sign-in / create-account layout and card |
| 03-app-shell-nav | Sidebar, icon rail, section panel |
| 04-header-and-reports-list | Top header, reports list rows, skeletons |
| 05-metrics-leaderboard | Metric cards, overview card, ranked rows |
| 06-report-gauge-tabs-skeleton | Score gauge, report tabs, loading skeleton, tables |
| 07-profile-print | Profile photo, print styles |
| 08-ai-chat | AI chat page |
| 09-toast-dialog-details | Toasts, confirm dialog, expandable details |
| 10-content-inventory | Per-page content cards |
| 11-brand-refresh-r161-165 | Brand mark, nav colours, contrast fixes |
| 12-r166-183-report-and-tools | Report header, action plan, tool pages |
| 13-r184-211-report-visuals-free-tools | Report visuals, free tools |
| 14-r212-228-dashboard-look | Dashboard look, per-tab layouts, phone fixes |
| 15-r229-241-tool-pages | Newer tool pages |
| 16-r242-245-pricing-ai-visibility | Pricing, AI Visibility Tracker |
| 17-r246-250-auth-usage-billing | New sign-in, usage and limits, billing, invoices |
| 18-r255-checklist-and-report-detail | Checklist page, report detail additions |
| 19-r261-ui-polish-websites | UI polish, Websites page |
| 20-r265-attached-shell-subscription-profile | Attached sidebar, Subscription, Profile |
| 21-r266-design-system | **The design system**: all tokens (colour, type, spacing, radii, shadows, control heights, motion, breakpoints), shell (sidebar, header, page widths, tablet/phone layouts) and every shared component. Start here for any look change. |
| 22-r267-premium | **Premium product layer** on top of file 21: research workspace hero, pre-results explainer, KPI strips (`.px-kpis`), panels (`.px-panel`), interactive table (`.px-table`, built by `js/premium-ui.js`), data cells, Reports dashboard grid, the AI Visibility workflow, ranked bars (`.px-rbars`), comparison matrix (`.px-cmp`), keyword groups (`.px-groups`), health checks (`.px-checks`) and the tool loading/error notice (section 11). |
| 23-r268-diagnostics | **Diagnostic reports** for every free tool (`js/diag-report.js`): severity colours, KPI strip, distribution, summary, filters, finding cards, evidence table, code panes, limits, action plan, exports, print and phone rules. Also the Link Extractor table tools. |
| 24-r268-semantic-icons | Semantic icon tones for the rail and sidebar (`data-tone` set by `tool-skin.js`): indigo core, purple AI, teal analytics, green success. |
| 25-r269-reports | **Report layer**: SVG charts and tooltip (`js/viz.js`), KPI cards, score ring, report header (`.rh`), score breakdown (`.hs`), run comparison (`.cmp`), in-report nav (`.rnav`), fix status and code highlighting, research action bar (`.rr-*`, `js/research-report.js`). |
| 26-r270-site-audit | **Round 270**: sidebar search focus ring, chat input focus, Site Audit Findings tab (`.sa-fx`) and scan comparison (`.sa-cmp`). |
| 27-r271-agency | **Round 271**: Clients & team (`agency.html`, `.ag-*`), client workspace and client portal (`workspace.html`, `.ws-*`), invitations (`join.html`) and the header notification bell (`.nt-*`, `js/notify.js`). |

`admin.css` (admin console) and `mfa.css` (two-step dialogs) are separate files in `frontend/css/`.

## Design system (Round 266)

Tokens live at the top of `21-r266-design-system.css` and win over every earlier file. Use them in new CSS instead of raw values:

- Colour: `--accent` (brand indigo `--brand-50…700`), `--bg`, `--card`, `--surface-2/3`, `--ink`, `--ink-soft`, `--ink-faint`, `--line`, `--line-strong`, status `--pass/--amber/--fail` with `-ink` (text) and `-bg` (tint).
- Type: `--font-body` (Instrument Sans), `--font-display` (Plus Jakarta Sans), sizes `--fs-2xs…3xl` (11–28px), weights `--fw-*`.
- Space `--sp-1…12` (4px steps), radii `--r-xs…xl`, `--r-pill`; shadows `--sh-xs/sm/md/lg`; focus ring `--ring`.
- Controls: `--ctl-sm` 32, `--ctl-md` 38 (secondary buttons, header), `--ctl-lg` 44 (inputs, primary buttons).
- Layout: `--header-h` 64, `--rail-w` 72, `--panel-w` 248 (224 on laptops), `--page-max` 1320, `--page-pad`.
- Motion: `--dur-fast/--dur/--dur-slow` (120/180/280ms), `--ease`, `--ease-out`. Everything is off under `prefers-reduced-motion`.
- Breakpoints: phone ≤640, tablet 641–900 (sidebar collapses; `tool-skin.js` uses the same 900px), laptop 901–1279, desktop ≥1280.

Buttons: `.submit-btn` / `.btn-solid` (primary), `.btn-ghost` / `.logout-btn` (secondary). Per-tool hues (`--tool-a`) only tint the tool's header icon; buttons and links always use the brand accent.
