#!/usr/bin/env python3
"""Static integrity check: broken links/assets, JS element-ID lookups with no matching HTML id,
duplicate ids, <label for> targets. Run: python3 tests/check-integrity.py"""
import re, os, glob, sys
FE=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","frontend")
pages={os.path.basename(f):open(f).read() for f in glob.glob(FE+"/*.html")}
ALLJS="\n".join(open(f).read() for f in glob.glob(FE+"/js/*.js"))
# ids built from templates, e.g. id="tab-panel-${t.id}"  -> prefix "tab-panel-"
TEMPLATE_PREFIXES=set(re.findall(r'id="([A-Za-z0-9_-]+)-?\$\{',ALLJS))|set(m+"-" for m in re.findall(r'id="([A-Za-z0-9_-]+-)\$\{',ALLJS))
def created_elsewhere(i):
    # created as id="x" in any JS template, built from a template prefix, or passed around as a string literal (e.g. into a builder fn)
    if re.search(r'id=\\?"'+re.escape(i)+r'\\?"',ALLJS): return True
    if any(i.startswith(pref) for pref in TEMPLATE_PREFIXES if len(pref)>3): return True
    return len(re.findall(r'"'+re.escape(i)+r'"',ALLJS))>len(re.findall(r'getElementById\("'+re.escape(i)+r'"\)',ALLJS))
problems=[]
def ids(h): return set(re.findall(r'\sid="([^"]+)"',h))
# 1. links / assets
for n,h in pages.items():
    for m in re.finditer(r'(?:href|src)="([^"#?][^"]*)"',h):
        u=m.group(1)
        if re.match(r"(https?:|mailto:|tel:|data:|javascript:)",u): continue
        path=u.split("?")[0].split("#")[0]
        if path and not os.path.exists(os.path.join(FE,path)): problems.append(f"{n}: missing file {u}")
    for m in re.finditer(r'href="([^"]*\.html)#([^"]+)"',h):
        t=os.path.basename(m.group(1))
        if t in pages and m.group(2) not in ids(pages[t]): problems.append(f"{n}: link to {t}#{m.group(2)} has no such id")
    for m in re.finditer(r'href="#([^"]+)"',h):
        if m.group(1) not in ids(h): problems.append(f"{n}: in-page anchor #{m.group(1)} has no target")
    d=[i for i in re.findall(r'\sid="([^"]+)"',h)]
    for i in set(d):
        if d.count(i)>1: problems.append(f"{n}: duplicate id {i}")
    for m in re.finditer(r'<label[^>]*\sfor="([^"]+)"',h):
        if m.group(1) not in ids(h): problems.append(f"{n}: <label for={m.group(1)}> has no target")
# 2. module scripts -> which JS modules each page loads (incl. one level of static imports)
def imports(js,seen):
    p=os.path.join(FE,"js",js)
    if js in seen or not os.path.exists(p): return
    seen.add(js)
    for m in re.finditer(r'from\s+"\./([^"?]+)',open(p).read()): imports(m.group(1),seen)
for n,h in pages.items():
    loaded=set()
    for m in re.finditer(r'<script[^>]*src="js/([^"?]+)',h): imports(m.group(1),loaded)
    pageids=ids(h)
    for js in sorted(loaded):
        src=open(os.path.join(FE,"js",js)).read()
        # only the page's own entry modules look up page ids; shared modules (dashboard-common, ui-helpers) look up optional ones with guards
        entry=("js/"+js) in h or re.search(r'src="js/'+re.escape(js),h)
        if not entry: continue
        for m in re.finditer(r'getElementById\("([^"]+)"\)(\.|\s*;|\))?',src):
            i=m.group(1); tail=src[m.end():m.end()+1]
            if i in pageids: continue
            # created dynamically in this JS? (id="x" inside a template string)
            if re.search(r'id="'+re.escape(i)+r'"|id=\\"'+re.escape(i),src) or re.search(r"\.id\s*=\s*[\"']"+re.escape(i),src): continue
            if src[m.end()-1:m.end()+1]=="?." or created_elsewhere(i): continue
            problems.append(f"{n} <- {js}: getElementById('{i}') but no #{i} in page (null if used unguarded)")
for p in sorted(set(problems)): print(p)
print(f"{len(set(problems))} problem(s) across {len(pages)} pages")
sys.exit(1 if problems else 0)
