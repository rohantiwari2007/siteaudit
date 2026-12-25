# One-off helper: inserts the Checklist rail icon + SEO-panel link into every page that has the app nav (idempotent).
import re, glob
ICON = '<a href="checklist.html" class="nav-rail-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12l3 3 5-6"/></svg><span>Checklist</span></a>'
n = 0
for f in glob.glob("frontend/*.html"):
    s = open(f).read()
    if 'href="checklist.html" class="nav-rail-item' in s: continue
    m = re.search(r'( *)<a href="reports.html" class="nav-rail-item[^"]*">.*?</a>\n', s, re.S)
    if not m: continue
    s = s[:m.end()] + m.group(1) + ICON + "\n" + s[m.end():]
    if '<a href="checklist.html">Checklist</a>' not in s:
        s = s.replace('      <a href="reports.html">Site Audit</a>\n', '      <a href="reports.html">Site Audit</a>\n      <a href="checklist.html">Checklist</a>\n', 1)
    open(f, "w").write(s); n += 1
print(n, "pages updated")

# Websites rail item, placed after Checklist (idempotent)
ICON2 = '<a href="websites.html" class="nav-rail-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg><span>Sites</span></a>'
m2 = 0
for f in glob.glob("frontend/*.html"):
    s = open(f).read()
    if 'href="websites.html" class="nav-rail-item' in s: continue
    m = re.search(r'( *)<a href="checklist.html" class="nav-rail-item[^"]*">.*?</a>\n', s, re.S)
    if not m: continue
    s = s[:m.end()] + m.group(1) + ICON2 + "\n" + s[m.end():]
    if '<a href="websites.html">Websites</a>' not in s:
        s = s.replace('      <a href="checklist.html">Checklist</a>\n', '      <a href="checklist.html">Checklist</a>\n      <a href="websites.html">Websites</a>\n', 1)
    open(f, "w").write(s); m2 += 1
print(m2, "pages got the Websites item")
