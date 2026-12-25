#!/bin/sh
# Fast checks, no browser needed. Browser suites: see tests/harness/README.md
cd "$(dirname "$0")/.." || exit 1
rc=0
for f in frontend/js/*.js frontend/js/report/*.js frontend/js/reports/*.js; do node --check "$f" 2>/dev/null || { echo "SYNTAX: $f"; rc=1; }; done
for f in functions/index.js functions/lib/*.js functions/handlers/*.js functions/*.js; do node --check "$f" || { echo "SYNTAX: $f"; rc=1; }; done
for t in backend-unit pricing.test billing.test admin.test limits.test serp.test ai-visibility.test checklist.test orgs.test score-consistency.test score-tiers.test; do echo "== $t"; node tests/$t.js | grep -E "FAIL|ALL PASS|passed" || rc=1; done
echo "== security"; python3 tests/security_check.py | grep -E "FAIL|ALL PASS" || rc=1
echo "== integrity (informational)"; python3 tests/check-integrity.py | tail -1
[ $rc -eq 0 ] && echo "ALL FAST CHECKS PASSED" || echo "SOME CHECKS FAILED"
exit $rc
