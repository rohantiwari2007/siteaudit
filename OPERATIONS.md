# Pricing operations (while online payments are paused)

1. Customer picks a plan on the Subscription page -> their profile gets `requestedPlan`, `requestedBilling`, `requestedTrial` (Enterprise: `enterpriseRequest`).
2. Collect the money first ($5 trial payment link, or the first plan payment / enterprise invoice).
3. Activate:
   - Trial:      `node functions/scripts/activate-plan.js user@example.com starter --trial`
   - Paid plan:  `node functions/scripts/activate-plan.js user@example.com growth --annual`
   - Enterprise: `node functions/scripts/activate-plan.js user@example.com enterprise --annual --sites=10 --reports=80 --tools=73 --chat=82`
   (needs `GOOGLE_APPLICATION_CREDENTIALS` pointing at a service-account key)
4. A trial ends by itself after 7 days (daily `expireTrials` job). If they pay, run step 3 again without `--trial`; the account is marked converted.
5. Change any price, limit or cost assumption in `pricing/plans.json`, then `python3 tools-src/gen_plans.py && node tests/pricing.test.js`. The test fails if a plan would fall under 60% gross margin at full use.

Enterprise quote floor: Growth annual price ($299) + $45 per extra website per month (annual) or $49 (monthly). Each extra site brings 8 reports/mo, 7 lookups/day and 8 chat messages/day.


## AI Visibility Tracker: secrets and cost

Set before deploying `runAiVisibility`:

```
firebase functions:secrets:set OPENAI_API_KEY
firebase functions:secrets:set GEMINI_API_KEY
firebase functions:secrets:set PERPLEXITY_API_KEY
firebase functions:secrets:set ANTHROPIC_API_KEY   # already used by reports
```

One AI check = one prompt on one platform (≈ $0.035 standard / $0.055 conservative, set in `pricing/plans.json` `costs.aiCheck`). Failed checks are refunded automatically. Quotas live in `aiChecksPerMonth` (Starter 36, Growth 150) and `trial.aiChecks` (3). Verify real per-check cost after the first week of live use and adjust `costs.aiCheck`, then run `python3 tools-src/gen_plans.py` and `node tests/pricing.test.js`.

Perplexity (model `sonar`) is billed per request plus search; if it proves pricier than the other engines, raise `costs.aiCheck` or make it a Growth-only platform. The Prompt Explorer uses 1 check per platform.


## Security deploy notes (Round 246)
1. Deploy `firestore.rules` and `storage.rules` (`firebase deploy --only firestore:rules,storage`). The profile rule is now an allowlist; if you add a new field the Profile/Subscription pages write, add it to the `hasOnly([...])` list.
2. Upload `frontend/.htaccess`. The Content-Security-Policy pins the one inline script by sha256. If you edit the theme snippet in `<head>`, run `python3 tests/security_check.py` (it prints the hash in use) and update the header. New third-party API hosts must be added to `connect-src`.
3. Firebase console: Authentication > Sign-in method > enable **Google**; Settings > Authorized domains must include your site's domain (otherwise Google sign-in returns `auth/unauthorized-domain`). Consider enabling email enumeration protection and, for stronger passwords server-side, the password policy setting (the app enforces 8+ chars with a letter and number in the browser only).
4. Recommended next: Firebase App Check (reCAPTCHA Enterprise) on callables, and a budget alert on Anthropic and DataForSEO accounts.

## Round 247 deploy notes
- Deploy functions (new: `deleteMyAccount`, `cleanRateLimits`; changed: `resetMonthlyUsage`, all metered callables) and firestore rules.
- Firebase console → Authentication → Sign-in method: enable Email/Password, Google, and Email link; add your Hostinger domain under Authorized domains.
- Rate-limit docs live in `rate_limits/` (server-only); `cleanRateLimits` removes stale ones daily.
- `usageHistory.<YYYY-MM>` is written on the 1st by `resetMonthlyUsage`.
- Password strength is enforced in the browser only; set the password policy in the Firebase console for server-side enforcement. App Check is not enabled.

## Round 248 deploy notes
- Deploy `firestore.rules` and `firestore.indexes.json` (new `usageEvents` index) and functions (`cleanUsageEvents` is new). Until the index is built, the activity table shows "log isn't available"; totals are unaffected.
- To change the token scale, edit `TOKENS_PER_CHECK` in `functions/plans.js` and copy the same line into `frontend/js/pricing-config.js` (a test checks they match).

## Round 249: Razorpay payments and invoices
**What it does.** Prepaid periods (30 days monthly, 365 days annual, plus the $5 / 7-day trial) paid through Razorpay Checkout. The server prices every order from `pricing/plans.json` (the browser never sends an amount), verifies the payment (signature, then a fetch of the payment from Razorpay, then capture if it was only authorised), switches the plan on and writes a numbered invoice (`SA-2026-000001`, counter in `counters/invoices`). Plans do **not** auto-renew; a banner appears 7 days before the end and the plan drops to Free when the period ends (`effectiveLimits` does this instantly; `expireSubscriptions` tidies profiles nightly).

**Set up (once).**
1. Razorpay Dashboard → Account & Settings → API Keys → generate Test keys first (`rzp_test_...`).
2. `firebase functions:secrets:set RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`. To deploy with payments still **off**, set `RAZORPAY_KEY_ID` to the word `off`; the Billing page then falls back to "request this plan".
3. Dashboard → Webhooks → add `https://<region>-site-audit-39c8d.cloudfunctions.net/razorpayWebhook` with a secret equal to `RAZORPAY_WEBHOOK_SECRET`; events: `payment.captured`, `order.paid`, `payment.failed`, `refund.processed`.
4. Currency is `USD` in `plans.json` → `billing.currency`. USD needs **International Payments** enabled on your Razorpay account; otherwise set `"currency": "INR"` and put INR prices in `plans.json`.
5. Fill `billing.seller` (name, address, GSTIN, email) in `plans.json`, then `python3 tools-src/gen_plans.py`. Set `billing.taxRatePct` (e.g. 18) only if you must charge GST/VAT; it is added on top of the price and shown on the invoice. I am not a tax adviser, so confirm this with your accountant.
6. Deploy functions, `firestore.rules`, `firestore.indexes.json` (new `invoices`/`payments` indexes) and the frontend (the CSP in `.htaccess` now allows `checkout.razorpay.com`).
7. Test end to end in Test mode with Razorpay's test cards/UPI before switching to live keys.

**Rules of the road.** Upgrades credit unused time; downgrades are refused until the period ends; early renewal adds time on; coupons live in `plans.json` → `billing.coupons`. Refunds are made in the Razorpay Dashboard; the webhook marks the invoice refunded and ends the plan if it was the current period. Invoices and payments are kept when an account is deleted (tax record keeping).

## Round 250: admin console setup

1. Deploy functions, `firestore.rules` and `firestore.indexes.json` (new indexes: users by plan/status + createdAt, invoices by status + createdAt).
2. First admin: either set the `ADMIN_EMAILS` parameter (comma-separated, **verified** email required) when deploying, or run `node functions/scripts/make-admin.js you@company.com` with a service-account key. Then open `/admin.html`. After granting the claim, empty `ADMIN_EMAILS`.
3. More admins: Users → person → Make admin, or the script. They must sign in again for it to apply.
4. Tool switches: global (Tools & features) and per account. Servers refuse the call; pages show "This tool isn't available right now". Changes reach users within about a minute (server config is cached).
5. Suspending disables the Auth user and revokes sessions. An already-issued ID token can live up to an hour, but tool callables are blocked immediately.
6. Plans granted by an admin are complimentary (no invoice). Paid plans come from Razorpay and show under Subscriptions; refunds are issued through Razorpay and the plan ends when Razorpay confirms.
7. Every admin action is written to `adminAudit` (no client access).

## Admin roles, 2-step and password reset (Round 253)

1. Firebase console > Authentication > Sign-in method: upgrade to **Identity Platform** and enable **TOTP** multi-factor.
2. Authentication > Templates > Password reset / Verify email: set the **action URL** to `https://YOUR-DOMAIN/auth-action.html`. Add your domain under Authorized domains.
3. First admin bootstrap: deploy with `ADMIN_REQUIRE_MFA=false`, sign in at `/admin.html`, enrol 2-step under *My security*, then redeploy with `ADMIN_REQUIRE_MFA=true`. (`node functions/scripts/make-admin.js you@x.com` grants the claim.)
4. Roles: owner = all; billing = payments/plans/coupons; support = view + usage/verify/extend; viewer = read-only.
5. Deploy functions, rules and indexes.

## Checklist (Round 255)
Deploy `firestore.rules` (new `checklist` collection). No new function, index or secret is needed. Items are stored per account; a client can only create/edit/delete its own, within the field and size limits in the rules.

## Round 263 deploy note
- Deploy `firestore.rules` (profile allowlist now includes `reportBrand`, validated). No new functions or indexes. Until the rules are deployed, "Save branding" on the Profile page is refused; PDFs still download using the company name and the default colour.
