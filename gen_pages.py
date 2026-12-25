# Builds the free-tool pages from the shell of domain-overview.html.
# Run from /home/claude/w:  python3 tools-src/gen_pages.py
import re,sys
FE='frontend/'
src=open(FE+'domain-overview.html').read()
head=src[:src.index('<link rel="stylesheet" href="css/styles.css')]
ver=262
rail=src[src.index('<nav class="nav-rail">'):src.index('</nav>',src.index('<nav class="nav-rail">'))+6]
panel=src[src.index('<nav class="nav-panel">'):src.index('</nav>',src.index('<nav class="nav-panel">'))+6]
tail=src[src.index('</main>'):]
tail=re.sub(r'<script type="module" src="js/[^"]+"></script>','@@SCRIPT@@',tail)

def page(fname,title,crumb,main,js,active,desc,section=None,back=None):
    h=re.sub(r'<title>.*?</title>',f'<title>{title} — SiteAudit</title>',head)
    p=panel.replace(' class="is-active"','')
    p=re.sub(r'(<a href="'+re.escape(active)+r'")',r'\1 class="is-active"',p,1)
    r=rail
    if section:
        p=secpanel(section,active)
        r=r.replace('seo-dashboard.html" class="nav-rail-item is-active"','seo-dashboard.html" class="nav-rail-item"')
        r=re.sub(r'(<a href="'+SECT[section][1]+r'" class="nav-rail-item)',r'\1 is-active',r,1)
    out=h+f'<link rel="stylesheet" href="css/styles.css?v={ver}">\n<link rel="modulepreload" href="js/{js}?v={ver}">\n<link rel="modulepreload" href="js/dashboard-common.js?v={ver}">\n<link rel="modulepreload" href="js/ft-common.js?v={ver}">\n</head>\n'
    body=src[src.index('<body>'):src.index('<nav class="nav-rail">')]
    body=body.replace('Domain Overview',crumb)
    out+=body+r+'\n\n    '+p+f'\n\n    <main id="main-content" class="dash-main">\n      {'' if (fname=='free-tools.html' or back=='') else (f'<a class="ft-back" href="{back[0]}">{back[1]}</a>' if back else '<a class="ft-back" href="free-tools.html">← All free tools</a>')}<h1>{title}</h1>\n      <p class="lede">{desc}</p>\n{main}\n    '
    out+=tail.replace('@@SCRIPT@@',f'<script type="module" src="js/{js}?v={ver}"></script>')
    open(FE+fname,'w').write(out)

def field(id,label,ph='',typ='text',extra=''):
    return f'<div class="field"><label for="{id}">{label}</label><input type="{typ}" id="{id}" placeholder="{ph.replace(chr(34),'&quot;')}" {extra}></div>'
def area(id,label,ph='',rows=4):
    return f'<div class="field"><label for="{id}">{label}</label><textarea id="{id}" rows="{rows}" placeholder="{ph.replace(chr(34),'&quot;')}"></textarea></div>'


SECT={
 'local':('Local','local.html',['local-keyword-builder.html','gbp-checklist.html','citation-tracker.html','local-rank-grid.html','nap-checker.html','search-intent-classifier.html'],'Rank in the map pack and "near me" searches.'),
 'social':('Social','social.html',['social-post-checker.html','hashtag-builder.html','social-planner.html','url-parser.html','content-calendar-generator.html'],'Plan, write and check posts that fit each network.'),
 'aipr':('AI PR','ai-pr.html',['press-release-builder.html','pitch-builder.html','brand-fact-sheet.html','crawler-files.html','jsonld-validator.html'],'Earn the mentions and citations AI answers are built from.'),
}
def secpanel(key,active):
    t,home,items,_=SECT[key]
    names={h:n for h,n,*_ in tools}
    a=lambda h,n:f'<a href="{h}"'+(' class="is-active"' if h==active else '')+f'>{n}</a>'
    out=f'<nav class="nav-panel">\n      <div class="nav-panel-header">{t}</div>\n      '+a(home,'Overview')+'\n      <div class="dash-nav-label">Tools</div>\n      '
    out+='\n      '.join(a(h,names[h]) for h in items)
    if key=='aipr': out+='\n      <div class="dash-nav-label">AI search</div>\n      '+'\n      '.join(a(h,n) for h,n in (('ai-visibility.html','AI Visibility Tracker'),('ai-prompt-explorer.html','Prompt Explorer'),('ai-citation-gaps.html','Citation Gap Finder'),('ai-bot-access.html','AI Bot Access Tester')))
    out+='\n    </nav>'
    return out

# ---------------- SERP preview ----------------
serp=f'''
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Your page</h3></div>
          {field("sp-url","Page URL","https://example.com/blog/seo-checklist","url")}
          {field("sp-title","Title tag","SEO Checklist: 25 Fixes That Move Rankings | Example")}
          <div class="ft-meter" id="sp-title-meter"></div>
          {area("sp-desc","Meta description","A short, specific summary that earns the click.",3)}
          <div class="ft-meter" id="sp-desc-meter"></div>
          {field("sp-kw","Target keyword (optional)","seo checklist")}
          {field("sp-img","Social image URL (optional)","https://example.com/og.jpg","url")}
          {field("sp-site","Site name (optional)","Example")}
        </section>
        <section class="ft-out">
          <div class="category-card">
            <div class="category-head"><h3>Google result</h3>
              <div class="ft-seg" role="group" aria-label="Device"><button type="button" class="cl-chip is-on" data-dev="desktop" aria-pressed="true">Desktop</button><button type="button" class="cl-chip" data-dev="mobile" aria-pressed="false">Mobile</button></div></div>
            <div class="serp" id="sp-serp"></div>
            <p class="ft-note">Pixel limits are approximate — Google changes them without notice. Use this to catch obvious truncation, not as a guarantee.</p>
          </div>
          <div class="category-card"><div class="category-head"><h3>Checks</h3></div><ul class="ft-checks" id="sp-checks"></ul></div>
          <div class="category-card"><div class="category-head"><h3>Social cards</h3></div>
            <div class="ft-cards"><div><div class="ft-cap">Facebook / LinkedIn</div><div class="og-card" id="sp-og"></div></div>
            <div><div class="ft-cap">X (large summary)</div><div class="og-card is-x" id="sp-x"></div></div></div>
            <p class="ft-note">Set the image with <code>og:image</code> (1200×630 px is the safe size). The preview loads your image from your browser; nothing is sent to us.</p></div>
        </section>
      </div>'''
page('serp-preview.html','SERP &amp; Social Preview','SERP Preview',serp,'ft-serp.js','serp-preview.html','See how your title and description look in Google and on social networks before you publish — with live length checks.')

# ---------------- Schema generator ----------------
schema=f'''
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Markup type</h3></div>
          <div class="field"><label for="sg-type">What are you marking up?</label>
            <select id="sg-type"><option value="FAQPage">FAQ page</option><option value="LocalBusiness">Local business</option><option value="Organization">Organization</option><option value="Article">Article / blog post</option><option value="BreadcrumbList">Breadcrumbs</option><option value="Product">Product</option></select></div>
          <p class="ft-note" id="sg-hint"></p>
          <div id="sg-fields"></div>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>JSON-LD</h3><div class="ft-actions"><button type="button" class="logout-btn" id="sg-copy">Copy code</button></div></div>
            <ul class="ft-checks" id="sg-issues"></ul>
            <pre class="ft-code" id="sg-out" tabindex="0"></pre>
            <p class="ft-note">Paste this into the <code>&lt;head&gt;</code> of the page (or use your SEO plugin's custom-schema box), then validate it with Google's <a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener">Rich Results Test</a>. Only mark up what is visible on the page.</p></div>
        </section>
      </div>'''
page('schema-generator.html','Schema Generator','Schema Generator',schema,'ft-schema.js','schema-generator.html','Generate valid JSON-LD structured data for FAQs, local businesses, articles, products and more — copy, paste, done.')

# ---------------- Crawler files ----------------
crawl=f'''
      <div class="ft-tabs" role="tablist" aria-label="File type"><button type="button" class="cl-chip is-on" role="tab" aria-selected="true" data-tab="robots">robots.txt</button><button type="button" class="cl-chip" role="tab" aria-selected="false" data-tab="llms">llms.txt</button></div>
      <div class="ft-grid" id="cf-robots">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Rules</h3></div>
          <div class="field"><label for="rb-default">Search engines (all other bots)</label><select id="rb-default"><option value="allow">Allow everything</option><option value="block">Block everything (staging site)</option></select></div>
          {area("rb-paths","Block these paths (one per line)","/admin/\\n/cart/\\n/search?",4)}
          {field("rb-sitemap","Sitemap URL","https://example.com/sitemap.xml","url")}
          <div class="category-head" style="margin-top:18px"><h3>AI crawlers</h3></div>
          <p class="ft-note">Blocking a <em>training</em> bot keeps your content out of model training. Blocking a <em>search</em> bot can keep you out of AI answers. Pick per bot.</p>
          <div id="rb-bots"></div>
        </section>
        <section class="ft-out"><div class="category-card"><div class="category-head"><h3>robots.txt</h3><div class="ft-actions"><button type="button" class="logout-btn" id="rb-copy">Copy</button><button type="button" class="logout-btn" id="rb-dl">Download</button></div></div>
          <pre class="ft-code" id="rb-out" tabindex="0"></pre>
          <p class="ft-note">Upload as <code>robots.txt</code> in the root of your domain (<code>example.com/robots.txt</code>). robots.txt asks well-behaved bots to stay away — it does not password-protect anything. Blocking Google-Extended does not affect your Google Search ranking.</p></div></section>
      </div>
      <div class="ft-grid" id="cf-llms" hidden>
        <section class="category-card ft-form">
          <div class="category-head"><h3>Your site</h3></div>
          {field("ll-name","Site or company name","Example Co")}
          {area("ll-summary","One-paragraph summary","What you do, who you serve, where.",3)}
          <div class="category-head" style="margin-top:18px"><h3>Sections</h3></div>
          <p class="ft-note">One link per line: <code>Title | URL | short description</code> (description optional).</p>
          <div id="ll-sections"></div>
          <button type="button" class="logout-btn" id="ll-add">+ Add section</button>
        </section>
        <section class="ft-out"><div class="category-card"><div class="category-head"><h3>llms.txt</h3><div class="ft-actions"><button type="button" class="logout-btn" id="ll-copy">Copy</button><button type="button" class="logout-btn" id="ll-dl">Download</button></div></div>
          <pre class="ft-code" id="ll-out" tabindex="0"></pre>
          <p class="ft-note">Upload as <code>llms.txt</code> in your domain root. It is a proposed convention that gives AI tools a clean, curated map of your best pages. Support varies by AI product, so treat it as low-cost groundwork rather than a ranking lever.</p></div></section>
      </div>'''
page('crawler-files.html','robots.txt &amp; llms.txt','Crawler Files',crawl,'ft-crawl.js','crawler-files.html','Build a robots.txt with per-bot control over AI crawlers, and an llms.txt that points AI tools at your best pages.')

# ---------------- Text analyzer ----------------
ta=f'''
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Your text</h3><button type="button" class="logout-btn" id="tx-clear">Clear</button></div>
          {area("tx-in","Paste your draft","Paste an article, product page or email…",14)}
          {field("tx-kw","Target keyword (optional)","seo checklist")}
        </section>
        <section class="ft-out">
          <div class="ft-stats" id="tx-stats"></div>
          <div class="category-card"><div class="category-head"><h3>Readability</h3></div><div id="tx-read"></div></div>
          <div class="category-card" id="tx-kw-card" hidden><div class="category-head"><h3>Target keyword</h3></div><div id="tx-kwout"></div></div>
          <div class="category-card"><div class="category-head"><h3>Most-used words &amp; phrases</h3><div class="ft-seg" role="group" aria-label="Phrase length"><button type="button" class="cl-chip is-on" data-n="1" aria-pressed="true">1 word</button><button type="button" class="cl-chip" data-n="2" aria-pressed="false">2 words</button><button type="button" class="cl-chip" data-n="3" aria-pressed="false">3 words</button></div></div><div id="tx-top"></div></div>
          <div class="category-card" id="tx-long-card" hidden><div class="category-head"><h3>Long sentences</h3></div><ul class="ft-checks" id="tx-long"></ul></div>
        </section>
      </div>'''
page('text-analyzer.html','Text Analyzer','Text Analyzer',ta,'ft-text.js','text-analyzer.html','Check readability, length and keyword use of any draft. Everything runs in your browser — your text never leaves it.')

# ---------------- UTM builder ----------------
utm=f'''
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Campaign link</h3></div>
          {field("ut-url","Website URL","https://example.com/offer","url")}
          <div class="ft-cap">Quick presets</div><div class="ft-presets" id="ut-presets"></div>
          {field("ut-source","Source (where it comes from)","newsletter")}
          {field("ut-medium","Medium (how it was sent)","email")}
          {field("ut-campaign","Campaign name","diwali-sale")}
          <details class="ft-more"><summary>More (optional)</summary>
            {field("ut-term","Term (paid keyword)","running-shoes")}
            {field("ut-content","Content (A/B variant or link)","hero-button")}
            {field("ut-id","Campaign ID","2026-q4")}
          </details>
          <label class="ft-check"><input type="checkbox" id="ut-clean" checked> Tidy values (lowercase, spaces → hyphens) so reports don't split into duplicates</label>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Your tagged link</h3><div class="ft-actions"><button type="button" class="logout-btn" id="ut-copy">Copy link</button><button type="button" class="logout-btn" id="ut-save">Save</button></div></div>
            <ul class="ft-checks" id="ut-issues"></ul>
            <pre class="ft-code is-wrap" id="ut-out" tabindex="0"></pre></div>
          <div class="category-card"><div class="category-head"><h3>Saved links</h3><button type="button" class="logout-btn" id="ut-csv">Download CSV</button></div><div id="ut-saved"></div>
            <p class="ft-note">Saved in this browser only.</p></div>
        </section>
      </div>'''
page('utm-builder.html','UTM Builder','UTM Builder',utm,'ft-utm.js','utm-builder.html','Tag campaign links with UTM parameters so Google Analytics shows exactly which post, email or ad brought each visit.')

# ---------------- Content brief ----------------
brief=f'''
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Topic</h3></div>
          {field("cb-kw","Primary keyword","best crm for small business")}
          <div class="field"><label for="cb-intent">Search intent</label><select id="cb-intent"><option value="info">Informational — learn / how-to</option><option value="comm">Commercial — compare / best</option><option value="trans">Transactional — buy / hire</option><option value="local">Local — near me / city</option></select></div>
          {field("cb-aud","Audience (optional)","owners of 5–50 person companies")}
          {field("cb-loc","City / region (optional)","Delhi")}
          {field("cb-brand","Brand name (optional)","Example Co")}
          {area("cb-rel","Related keywords (one per line, optional)","crm pricing\\ncrm features\\ncrm vs spreadsheet",4)}
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Content brief</h3><div class="ft-actions"><button type="button" class="logout-btn" id="cb-copy">Copy as Markdown</button></div></div>
            <p class="ft-note ft-note-top">A structured template built from your inputs — it does not use live search data or competitor pages. Check the top results yourself before writing.</p>
            <div id="cb-out"></div></div>
        </section>
      </div>'''
page('seo-content-template.html','SEO Content Template','SEO Content Template',brief,'ft-brief.js','seo-content-template.html','Turn a keyword and intent into a ready-to-write brief: title options, outline, FAQs, schema and an on-page checklist.')

# ---------------- Sitemap generator ----------------
sm=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Your pages</h3><span class="ft-rep-date" id="sm-count"></span></div>
          {area("sm-urls","Page URLs (one per line)","https://example.com/\\nhttps://example.com/services/\\nhttps://example.com/contact/",9)}
          {field("sm-base","Site address (optional)","https://example.com")}
          <p class="ft-note">If you set a site address, lines that start with “/” are added to it.</p>
          <div class="field"><label for="sm-freq">Change frequency</label><select id="sm-freq"><option value="">Leave out (recommended)</option><option>always</option><option>hourly</option><option>daily</option><option>weekly</option><option>monthly</option><option>yearly</option></select></div>
          <div class="field"><label for="sm-prio">Priority</label><select id="sm-prio"><option value="">Leave out (recommended)</option><option>1.0</option><option>0.8</option><option>0.5</option><option>0.3</option></select></div>
          <label class="ft-check"><input type="checkbox" id="sm-lastmod"> Add today's date as lastmod (only if accurate)</label>
          <label class="ft-check"><input type="checkbox" id="sm-strip" checked> Remove #fragments from URLs</label>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>sitemap.xml</h3><div class="ft-actions"><button type="button" class="logout-btn" id="sm-copy">Copy XML</button><button type="button" class="logout-btn" id="sm-dl">Download</button></div></div>
            <ul class="ft-checks" id="sm-issues"></ul>
            <pre class="ft-code" id="sm-out" tabindex="0"></pre></div>
        </section>
      </div>"""
page('sitemap-generator.html','Sitemap Generator','Sitemap Generator',sm,'ft-sitemap.js','sitemap-generator.html','Turn a list of URLs into a valid sitemap.xml, with checks for duplicates, mixed hosts and size limits.')

# ---------------- Hreflang generator ----------------
hl=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Language versions</h3><button type="button" class="logout-btn" id="hl-sample">Load example</button></div>
          {area("hl-in","One per line: language-region | URL","en-au | https://example.com/au/\\nen-us | https://example.com/us/\\nfr-ca | https://example.com/fr-ca/",8)}
          {field("hl-xdef","x-default URL (optional)","https://example.com/","url")}
          <p class="ft-note">Use codes like <code>en</code>, <code>en-GB</code>, <code>fr-CA</code>. The same set must appear on every version.</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Output</h3><div class="ft-seg" role="group" aria-label="Format"><button type="button" class="cl-chip is-on" data-f="html" aria-pressed="true">HTML tags</button><button type="button" class="cl-chip" data-f="xml" aria-pressed="false">XML sitemap</button><button type="button" class="cl-chip" data-f="header" aria-pressed="false">HTTP header</button></div></div>
            <ul class="ft-checks" id="hl-issues"></ul>
            <pre class="ft-code" id="hl-out" tabindex="0"></pre>
            <p class="ft-note" id="hl-where"></p>
            <div class="ft-actions"><button type="button" class="logout-btn" id="hl-copy">Copy</button><button type="button" class="logout-btn" id="hl-dl">Download</button></div></div>
        </section>
      </div>"""
page('hreflang-generator.html','Hreflang Generator','Hreflang Generator',hl,'ft-hreflang.js','hreflang-generator.html','Tell Google which page to show in which language or country — HTML tags, XML sitemap or HTTP header, with the usual mistakes caught.')

# ---------------- robots.txt tester ----------------
rt=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Test setup</h3><button type="button" class="logout-btn" id="rt-sample">Load example</button></div>
          {area("rt-txt","robots.txt contents","User-agent: *\\nDisallow: /admin/",9)}
          <div class="field"><label for="rt-ua">Test as crawler</label><select id="rt-ua"><option>Googlebot</option><option>Bingbot</option><option>GPTBot</option><option>OAI-SearchBot</option><option>ClaudeBot</option><option>PerplexityBot</option><option>Google-Extended</option><option>CCBot</option><option>*</option></select></div>
          {area("rt-urls","URLs or paths to test (one per line)","https://example.com/admin/users\\n/blog/post",5)}
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Results</h3></div><div id="rt-res"></div>
            <ul class="ft-checks" id="rt-issues"></ul>
            <p class="ft-note">Follows Google's rules: the longest matching path wins, Allow beats Disallow on a tie, <code>*</code> matches anything and <code>$</code> anchors the end. Other crawlers can differ slightly.</p></div>
        </section>
      </div>"""
page('robots-tester.html','robots.txt Tester','robots.txt Tester',rt,'ft-robots.js','robots-tester.html','Paste a robots.txt, pick a crawler and see which URLs are allowed or blocked — and which rule decided it.')

# ---------------- Headline analyzer ----------------
hd=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Your headline</h3><span class="ft-rep-date" id="hd-count"></span></div>
          {area("hd-in","Title or headline","How to Choose the Right CRM for a Small Business (2026 Guide)",3)}
          {field("hd-kw","Target keyword (optional)","crm for small business")}
          <div class="ft-actions"><button type="button" class="logout-btn" id="hd-copy">Copy headline</button></div>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Checks</h3></div><ul class="ft-checks" id="hd-issues"></ul></div>
          <div class="category-card"><div class="category-head"><h3>In Google</h3></div><div id="hd-serp"></div></div>
          <div class="category-card"><div class="category-head"><h3>Rewrite ideas</h3></div><div id="hd-var"></div></div>
        </section>
      </div>"""
page('headline-analyzer.html','Headline Analyzer','Headline Analyzer',hd,'ft-headline.js','headline-analyzer.html','Score a title for length, clarity, power words and Google fit, then try rewrite ideas.')

# ---------------- Meta tag generator ----------------
mg=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Page details</h3></div>
          {field("mg-title","Title","Best CRM for Small Business (2026 Guide) | Example")}
          {area("mg-desc","Meta description","A specific summary of the page that earns the click.",3)}
          {field("mg-url","Canonical URL","https://example.com/crm-guide/","url")}
          {field("mg-site","Site name","Example")}
          {field("mg-img","Social image URL (1200×630)","https://example.com/og.jpg","url")}
          <div class="ft-pairrow"><div class="field"><label for="mg-index">Indexing</label><select id="mg-index"><option value="index">index</option><option value="noindex">noindex</option></select></div>
          <div class="field"><label for="mg-follow">Links</label><select id="mg-follow"><option value="follow">follow</option><option value="nofollow">nofollow</option></select></div></div>
          <div class="ft-pairrow"><div class="field"><label for="mg-og">Page type</label><select id="mg-og"><option>website</option><option>article</option><option>product</option><option>profile</option></select></div>
          <div class="field"><label for="mg-card">X card</label><select id="mg-card"><option>summary_large_image</option><option>summary</option></select></div></div>
          {field("mg-lang","Language (optional)","en-AU")}
          {field("mg-handle","X / Twitter handle (optional)","@example")}
          {field("mg-color","Theme colour (optional)","#0b6f8e")}
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Head tags</h3><div class="ft-actions"><button type="button" class="logout-btn" id="mg-copy">Copy</button><button type="button" class="logout-btn" id="mg-dl">Download</button></div></div>
            <ul class="ft-checks" id="mg-issues"></ul>
            <pre class="ft-code" id="mg-out" tabindex="0"></pre>
            <p class="ft-note">Paste inside <code>&lt;head&gt;</code>. Preview it first in the <a href="serp-preview.html">SERP &amp; Social Preview</a>.</p></div>
        </section>
      </div>"""
page('meta-tag-generator.html','Meta Tag Generator','Meta Tag Generator',mg,'ft-meta.js','meta-tag-generator.html','Generate the title, description, canonical, robots, Open Graph and X tags for any page — with checks before you paste.')

# ---------------- Redirect generator ----------------
rd=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Redirect map</h3><button type="button" class="logout-btn" id="rd-sample">Load example</button></div>
          {area("rd-in","One per line: old -> new","/old-page -> /new-page\\n/blog/2019/post -> /blog/post",10)}
          <div class="field"><label for="rd-code">Status code</label><select id="rd-code"><option value="301">301 — moved permanently</option><option value="308">308 — permanent (keeps method)</option><option value="302">302 — temporary</option><option value="307">307 — temporary (keeps method)</option></select></div>
          <label class="ft-check"><input type="checkbox" id="rd-fix" checked> Flatten chains (A→B→C becomes A→C)</label>
          <p class="ft-note">Old addresses can be full URLs or paths. Destinations can be paths or full URLs.</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Rules</h3><div class="ft-seg" role="group" aria-label="Format"><button type="button" class="cl-chip is-on" data-f="apache" aria-pressed="true">Apache</button><button type="button" class="cl-chip" data-f="nginx" aria-pressed="false">Nginx</button><button type="button" class="cl-chip" data-f="netlify" aria-pressed="false">_redirects</button></div></div>
            <ul class="ft-checks" id="rd-issues"></ul>
            <pre class="ft-code" id="rd-out" tabindex="0"></pre>
            <div class="ft-actions"><button type="button" class="logout-btn" id="rd-copy">Copy</button><button type="button" class="logout-btn" id="rd-dl">Download</button></div></div>
        </section>
      </div>"""
page('redirect-generator.html','Redirect Generator','Redirect Generator',rd,'ft-redirect.js','redirect-generator.html','Turn an old-to-new URL list into Apache, Nginx or _redirects rules — catching loops, chains and self-redirects.')

# ---------------- Slug optimizer ----------------
sl=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Title or URL</h3><span class="ft-rep-date" id="sl-count"></span></div>
          {area("sl-in","A page title to turn into a slug, or an existing URL to check","10 Best Ways to Fix a Slow WordPress Site (And Why It Matters)",3)}
          {field("sl-kw","Target keyword (optional)","slow wordpress site")}
          <p class="ft-note">Paste a full URL such as <code>https://example.com/Blog/My_Post.html</code> to audit it instead.</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Suggested slugs</h3></div><div id="sl-out"></div></div>
          <div class="category-card"><div class="category-head"><h3>Checks</h3></div><ul class="ft-checks" id="sl-issues"></ul></div>
        </section>
      </div>"""
page('slug-optimizer.html','Slug &amp; URL Optimizer','Slug Optimizer',sl,'ft-slug.js','slug-optimizer.html','Turn titles into clean, short URL slugs — or paste a URL to check length, case, underscores, parameters and depth.')

# ---------------- Web vitals checker ----------------
wv=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Your numbers</h3><button type="button" class="logout-btn" id="wv-sample">Load example</button></div>
          {field("wv-lcp","LCP — Largest Contentful Paint (seconds)","2.4","number",'step="any" min="0"')}
          {field("wv-inp","INP — Interaction to Next Paint (ms)","180","number",'step="any" min="0"')}
          {field("wv-cls","CLS — Cumulative Layout Shift","0.05","number",'step="any" min="0"')}
          {field("wv-fcp","FCP — First Contentful Paint (seconds, optional)","1.6","number",'step="any" min="0"')}
          {field("wv-ttfb","TTFB — Time to First Byte (ms, optional)","600","number",'step="any" min="0"')}
          <p class="ft-note">Use the 75th-percentile field values from PageSpeed Insights (“Discover what your real users are experiencing”) or Search Console.</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Result</h3></div><div id="wv-verdict"></div><div id="wv-res"></div></div>
        </section>
      </div>"""
page('web-vitals-checker.html','Web Vitals Checker','Web Vitals Checker',wv,'ft-vitals.js','web-vitals-checker.html','Check LCP, INP and CLS against Google thresholds and get the fix that matters for each one.')

# ---------------- Keyword grouper ----------------
kg=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Keywords</h3><div class="ft-actions"><span class="ft-rep-date" id="kg-count"></span><button type="button" class="logout-btn" id="kg-sample">Load example</button></div></div>
          {area("kg-in","One keyword per line (optional: , volume)","taxi melbourne, 1900\\nairport transfer, 880",12)}
          <div class="field"><label for="kg-min">Smallest group</label><select id="kg-min"><option value="2">2 keywords</option><option value="3">3 keywords</option><option value="4">4 keywords</option></select></div>
          <p class="ft-note">Groups by the most shared word. Handles plurals (taxi / taxis). Paste up to a few thousand keywords.</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Groups</h3><div class="ft-actions"><button type="button" class="logout-btn" id="kg-copy">Copy (TSV)</button><button type="button" class="logout-btn" id="kg-csv">Download CSV</button></div></div>
            <ul class="ft-checks" id="kg-issues"></ul><div id="kg-out"></div></div>
        </section>
      </div>"""
page('keyword-grouper.html','Keyword Grouper','Keyword Grouper',kg,'ft-kwgroup.js','keyword-grouper.html','Cluster a keyword list into topic groups by shared terms, with intent tags and CSV export.')

# ---------------- JSON-LD validator ----------------
jl=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Your JSON-LD</h3><div class="ft-actions"><button type="button" class="logout-btn" id="jl-fmt">Format</button><button type="button" class="logout-btn" id="jl-sample">Load example</button></div></div>
          {area("jl-in","Paste JSON-LD, with or without the script tag",'{{"@context":"https://schema.org","@type":"Organization","name":"Example","url":"https://example.com"}}',16)}
          <p class="ft-note">Checks required and recommended properties for Article, FAQ, Organization, Local Business, Product, Breadcrumb, Event, Service, Video and more.</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Validation</h3></div><ul class="ft-checks" id="jl-issues"></ul></div>
        </section>
      </div>"""
page('jsonld-validator.html','JSON-LD Validator','JSON-LD Validator',jl,'ft-jsonld.js','jsonld-validator.html','Paste structured data and catch syntax errors, missing required properties and bad URLs or dates before you publish.')

# ---------------- NAP checker ----------------
np_=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Your listings</h3><button type="button" class="logout-btn" id="np-sample">Load example</button></div>
          {area("np-in","One per line: Source | Business name | Address | Phone","Website | Example Pty Ltd | 12 Smith St, Melbourne VIC 3000 | 03 9000 1234\\nGoogle Business Profile | Example Pty Ltd | 12 Smith Street, Melbourne VIC 3000 | (03) 9000 1234",9)}
          <p class="ft-note">The first line is your master record (usually your website). Every other line is compared against it. Abbreviations (St / Street) and phone formatting are understood.</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Comparison</h3></div><div id="np-out"></div><ul class="ft-checks" id="np-issues"></ul></div>
        </section>
      </div>"""
page('nap-checker.html','NAP Consistency Checker','NAP Checker',np_,'ft-nap.js','nap-checker.html','Compare your business name, address and phone across directories to find the mismatches that confuse local rankings.')

# ---------------- Cannibalization ----------------
cn=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Search Console export</h3><button type="button" class="logout-btn" id="cn-sample">Load example</button></div>
          {area("cn-in","Rows: query, page, clicks, impressions, position","query,page,clicks,impressions,position\\ntaxi melbourne,https://example.com/,120,4000,4.2\\ntaxi melbourne,https://example.com/services/,30,2500,9.8",10)}
          {field("cn-brand","Brand term to ignore (optional)","example")}
          <div class="field"><label for="cn-min">Hide overlaps below</label><select id="cn-min"><option value="0">No minimum</option><option value="50" selected>50 impressions</option><option value="200">200 impressions</option><option value="1000">1,000 impressions</option></select></div>
          <p class="ft-note">In Search Console open Performance, add the Queries and Pages views (filter by query to get the pair), export, then paste the rows. Comma or tab separated.</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Overlapping queries</h3><button type="button" class="logout-btn" id="cn-csv">Download CSV</button></div>
            <ul class="ft-checks" id="cn-issues"></ul><div id="cn-out"></div></div>
        </section>
      </div>"""
page('cannibalization-finder.html','Cannibalization Finder','Cannibalization Finder',cn,'ft-cannibal.js','cannibalization-finder.html','Find queries where several of your pages compete, see which page is winning and what to merge or redirect.')

# ---------------- On-page HTML checker ----------------
op=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Page HTML</h3><div class="ft-actions"><span class="ft-rep-date" id="op-count"></span><button type="button" class="logout-btn" id="op-sample">Load example</button></div></div>
          {area("op-in","Paste the page's HTML source","<!doctype html>\\n<html lang=&quot;en&quot;>\\n<head>…",14)}
          <p class="ft-note">Right-click the page → <em>View page source</em> → select all → copy. Runs entirely in your browser; the page is never uploaded.</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Heading outline</h3></div><div id="op-outline"></div>
            <p class="ft-note">The full checks for meta tags, headings, images, links, social tags and content are in the report below.</p></div>
        </section>
      </div>"""
page('onpage-checker.html','On-Page HTML Checker','On-Page Checker',op,'ft-onpage.js','onpage-checker.html','Paste the HTML of a page to check title, meta, headings, images, links, social tags and structured data in one go.')

# ---------------- Anchor text analyzer ----------------
an=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Backlink anchors</h3><div class="ft-actions"><span class="ft-rep-date" id="an-total"></span><button type="button" class="logout-btn" id="an-sample">Load example</button></div></div>
          {area("an-in","One anchor per line, optional count after a comma","Example Co, 40\\nhttps://example.com, 25\\nbest widgets, 12",10)}
          {field("an-brand","Your brand name(s), comma separated","Example Co, example")}
          {field("an-kw","Target keyword(s), comma separated","best widgets, buy widgets")}
          <p class="ft-note">Export anchor texts from Ahrefs, Semrush, Search Console (Links → top linking text) or Majestic.</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Distribution</h3></div><div id="an-out"></div><ul class="ft-checks" id="an-issues"></ul></div>
        </section>
      </div>"""
page('anchor-text-analyzer.html','Anchor Text Analyzer','Anchor Text Analyzer',an,'ft-anchor.js','anchor-text-analyzer.html','See your backlink anchor mix — branded, naked URL, generic, exact and partial match — and spot over-optimisation.')

# ---------------- Keyword prioritizer ----------------
pr=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Keyword list</h3><button type="button" class="logout-btn" id="pr-sample">Load example</button></div>
          {area("pr-in","keyword, volume, difficulty, position (optional)","keyword,volume,difficulty,position\\nmaxi taxi melbourne,1300,28,12",12)}
          <p class="ft-note">Difficulty is 0–100 from your keyword tool. Add your current position to flag “striking distance” keywords (ranking 4–20).</p>
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Ranked by opportunity</h3><div class="ft-actions"><button type="button" class="logout-btn" id="pr-copy">Copy (TSV)</button><button type="button" class="logout-btn" id="pr-csv">Download CSV</button></div></div><div id="pr-out"></div></div>
        </section>
      </div>"""
page('keyword-prioritizer.html','Keyword Prioritizer','Keyword Prioritizer',pr,'ft-prioritize.js','keyword-prioritizer.html','Rank a keyword list by opportunity — high volume, low difficulty, already close to page one — and see what to write first.')

# ---------------- CTR forecaster ----------------
ct=f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>Your rankings</h3><button type="button" class="logout-btn" id="ct-sample">Load example</button></div>
          {area("ct-in","keyword, position, monthly impressions","taxi melbourne, 8, 5400\\nmaxi taxi, 12, 1300",8)}
          <div class="field"><label for="ct-target">If you reach position</label><select id="ct-target"><option value="1">1</option><option value="2">2</option><option value="3" selected>3</option><option value="5">5</option><option value="10">10</option></select></div>
          {field("ct-value","Value of one click (optional)","2","number",'step="any" min="0"')}
          {field("ct-cur","Currency symbol","$")}
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>Estimated clicks</h3></div><div id="ct-sum"></div><div id="ct-out"></div></div>
        </section>
      </div>"""
page('ctr-forecaster.html','Click Forecaster','Click Forecaster',ct,'ft-ctr.js','ctr-forecaster.html','Estimate the extra monthly clicks (and value) from moving keywords up the results, using average click-through rates.')

# ---------------- Round 229 tools ----------------
def two(pfx,title_in,inner,title_out,outs=''):
    return f"""
      <div class="ft-grid">
        <section class="category-card ft-form">
          <div class="category-head"><h3>{title_in}</h3><button type="button" class="logout-btn" id="{pfx}-sample">Load example</button></div>
          {inner}
        </section>
        <section class="ft-out">
          <div class="category-card"><div class="category-head"><h3>{title_out}</h3></div><div id="{pfx}-sum"></div><div id="{pfx}-out"></div></div>
        </section>
      </div>"""
ro=two('ro','Your numbers',field("ro-sess","Organic sessions per month","8000","number",'min="0" value="8000"')+field("ro-cr","Conversion rate (%)","2","number",'step="any" min="0" value="2"')+field("ro-val","Value per conversion","120","number",'step="any" min="0" value="120"')+field("ro-cost","SEO cost per month","1500","number",'step="any" min="0" value="1500"')+field("ro-g","Traffic growth by the end (%)","60","number",'step="any" min="0" value="60"')+field("ro-m","Months","12","number",'min="1" max="60" value="12"')+field("ro-cur","Currency symbol","$",'text','value="$"'),'Projection')
page('seo-roi-calculator.html','SEO ROI Calculator','SEO ROI Calculator',ro,'ft-roi.js','seo-roi-calculator.html','Model extra revenue, ROI and break-even month from organic traffic growth, conversion rate and SEO spend.')
im=two('im','Page HTML',area("im-in","Paste HTML or img tags",'<img src="/img/blue-widget.webp" alt="Blue widget" width="400" height="300">',10),'Image checks')
page('image-seo-checker.html','Image SEO Checker','Image SEO Checker',im,'ft-imgseo.js','image-seo-checker.html','Check alt text, file names, dimensions, formats and lazy-loading for every image in a page.')
bm=two('bm','Pages',area("bm-in","One page per line: URL | title | description","/about | About us | We make widgets.",10),'Title & meta checks')
page('bulk-meta-checker.html','Bulk Title &amp; Meta Checker','Bulk Meta Checker',bm,'ft-bulkmeta.js','bulk-meta-checker.html','Check title and description length, missing tags and duplicates across many pages at once.')
up=two('up','URLs',area("up-in","One URL per line","https://example.com/shop/?utm_source=news&gclid=abc",10)+field("up-strip","Also strip these parameters (comma-separated)","sessionid, ref_code","text",'')+'<label class="ft-skip"><input type="checkbox" id="up-sort" checked> Sort parameters (finds hidden duplicates)</label><label class="ft-skip"><input type="checkbox" id="up-slash"> Remove trailing slash</label>','Parsed URLs')
page('url-parser.html','URL &amp; UTM Parser','URL Parser',up,'ft-urlparse.js','url-parser.html','Break URLs into parts, read UTM parameters and strip tracking to get clean, deduplicated links.')
dc=two('dc','Page clicks',area("dc-in","page, earlier clicks, recent clicks","/blog/seo-checklist, 1200, 640",10)+field("dc-th","Flag drops bigger than (%)","20","number",'min="5" value="20"'),'Content decay')
page('content-decay-finder.html','Content Decay Finder','Content Decay Finder',dc,'ft-decay.js','content-decay-finder.html','Compare two periods of clicks per page to find content that is losing traffic and needs a refresh.')
it=two('in','Keywords',area("in-in","One keyword per line","best crm software\nhow to fix crawl errors",10),'Intent')
page('search-intent-classifier.html','Search Intent Classifier','Search Intent Classifier',it,'ft-intent.js','search-intent-classifier.html','Label keywords as informational, commercial, transactional, navigational or local and see which page type fits.')

# ---------------- Round 230 tools ----------------
hs=two('hs','Page HTML',area("hs-in","Paste HTML or heading tags","<h1>Title</h1>\n<h2>Section</h2>",10),'Heading outline')
page('heading-structure-checker.html','Heading Structure Checker','Heading Checker',hs,'ft-headings.js','heading-structure-checker.html','Outline every H1–H6, and catch multiple H1s, skipped levels, empty and overlong headings.')
lk=two('lk','Page HTML',field("lk-dom","Your domain (optional)","example.com","text",'')+area("lk-in","Paste HTML or link tags",'<a href="/pricing">Pricing</a>',9),'Link audit')
page('link-extractor.html','Link Extractor &amp; Auditor','Link Extractor',lk,'ft-links.js','link-extractor.html','List every link, split internal and external, and flag empty, generic and uncrawlable anchors.')
rm=two('rm','Redirect rules',area("rm-in","One per line: from -> to","/old -> /new",10),'Redirect checks')
page('redirect-map-validator.html','Redirect Map Validator','Redirect Validator',rm,'ft-redirmap.js','redirect-map-validator.html','Find redirect chains, loops, conflicting rules and self-redirects before you ship a migration.')
tv=two('tv','Keywords',field("tv-cur","Currency symbol","$","text",'value="$"')+field("tv-up","What-if: move every keyword up (positions)","0","number",'min="0" max="10" value="0"')+area("tv-in","keyword, volume, position, CPC","best crm, 5400, 4, 12.5",9),'Traffic value')
page('traffic-value-calculator.html','Organic Traffic Value Calculator','Traffic Value',tv,'ft-trafficvalue.js','traffic-value-calculator.html','Estimate what your organic rankings are worth in ad spend and where moving up pays most.')
lg=two('lg','Access log',area("lg-in","Paste Apache/Nginx combined log lines","66.249.66.1 - - [..] \"GET / HTTP/1.1\" 200 ...",10),'Bot activity')
page('bot-log-analyzer.html','Googlebot &amp; AI Bot Log Analyzer','Bot Log Analyzer',lg,'ft-botlog.js','bot-log-analyzer.html','Read server logs to see Googlebot, Bingbot and AI crawlers, their errors and parameter waste.')
cc=two('cc','Plan',area("cc-in","Topics, one per line (optional: topic | keyword)","How to write meta descriptions | meta description",8)+field("cc-start","Start date","","date",'')+field("cc-step","Publish every (days)","7","number",'min="1" value="7"')+'<label class="ft-skip"><input type="checkbox" id="cc-wk" checked> Skip weekends</label>','Calendar')
page('content-calendar-generator.html','Content Calendar Generator','Content Calendar',cc,'ft-calendar.js','content-calendar-generator.html','Turn a topic list into a dated publishing schedule you can copy as CSV.')

chk=lambda i,t,c='checked':f'<label class="ft-skip"><input type="checkbox" id="{i}" {c}> {t}</label>'
EE_HTML='<label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Experience" data-t="Shows first-hand experience (own photos, tests, results)"> Shows first-hand experience (own photos, tests, results)</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Experience" data-t="Includes real examples or a case study"> Includes real examples or a case study</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Experience" data-t="Written from direct use or practice, not summaries"> Written from direct use or practice, not summaries</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Experience" data-t="Original media: screenshots, video or data"> Original media: screenshots, video or data</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Expertise" data-t="Named author with a bio and relevant credentials"> Named author with a bio and relevant credentials</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Expertise" data-t="Facts are cited to reliable sources"> Facts are cited to reliable sources</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Expertise" data-t="Content reviewed by a subject expert"> Content reviewed by a subject expert</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Expertise" data-t="Covers the topic in depth, not just basics"> Covers the topic in depth, not just basics</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Authoritativeness" data-t="Mentioned or linked by respected sites in the field"> Mentioned or linked by respected sites in the field</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Authoritativeness" data-t="Brand has a clear About page and track record"> Brand has a clear About page and track record</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Authoritativeness" data-t="Author or brand is cited or quoted elsewhere"> Author or brand is cited or quoted elsewhere</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Authoritativeness" data-t="Awards, memberships or certifications shown"> Awards, memberships or certifications shown</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Trust" data-t="HTTPS and no intrusive ads or pop-ups"> HTTPS and no intrusive ads or pop-ups</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Trust" data-t="Contact details and company info are easy to find"> Contact details and company info are easy to find</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Trust" data-t="Privacy, returns or editorial policies are published"> Privacy, returns or editorial policies are published</label><label class="ft-skip"><input type="checkbox" class="ee-c" data-p="Trust" data-t="Reviews or testimonials are real and visible"> Reviews or testimonials are real and visible</label>'
# ---------------- Round 231 tools ----------------
il=two('il','Content and targets',area("il-text","Page content (HTML or plain text)","<p>Our SEO guide covers…</p>",6)+area("il-map","Targets: url | keyword","/keyword-research | keyword research",5),'Link opportunities')
page('internal-link-finder.html','Internal Link Opportunity Finder','Internal Link Finder',il,'ft-intlinks.js','internal-link-finder.html','Find unlinked mentions of your target keywords in a page and see which internal links to add.')
ko=two('ko','Keyword lists',area("ko-a","Your keywords","best crm software",6)+area("ko-b","Competitor keywords","crm for startups",6),'Overlap and gaps')
page('keyword-overlap-finder.html','Keyword Overlap Finder','Keyword Overlap',ko,'ft-kwoverlap.js','keyword-overlap-finder.html','Compare your keyword list with a competitor’s to see shared terms and the gap you can target.')
ix=two('ix','Page source',field("ix-url","Page URL (optional)","https://example.com/page","text",'')+area("ix-in","Paste &lt;head&gt; HTML and any X-Robots-Tag header","<meta name=\"robots\" content=\"noindex\">",9)+area("ix-robots","robots.txt (optional — checks if the URL is blocked)","User-agent: *\nDisallow: /cart/",4),'Indexability')
page('indexability-checker.html','Indexability Checker','Indexability',ix,'ft-indexability.js','indexability-checker.html','Check meta robots, X-Robots-Tag and canonical tags to see if a page can be indexed.')
pw=two('pw','Page resources',field("pw-b","Budget (KB)","1500","number",'min="50" value="1500"')+field("pw-s","Connection (Mbps)","4","number",'step="any" min="0.1" value="4"')+area("pw-in","Resource type, KB","JavaScript, 780",7),'Weight breakdown')
page('page-weight-budget.html','Page Weight Budget','Page Weight',pw,'ft-pageweight.js','page-weight-budget.html','Set a page-weight budget, see transfer time on a slow connection and which resource types to trim.')
kc=two('kc','Keyword list',area("kc-in","One keyword per line","Best CRM Software!",8)+chk('kc-lc','Lowercase')+chk('kc-pu','Strip punctuation')+chk('kc-dd','Remove duplicates')+chk('kc-so','Sort A–Z','')+chk('kc-sw','Remove stop-words (a, the, for…)','')+field("kc-mw","Minimum words per keyword","1","number",'min="1" max="6" value="1"'),'Cleaned list')
page('keyword-list-cleaner.html','Keyword List Cleaner','Keyword Cleaner',kc,'ft-kwclean.js','keyword-list-cleaner.html','Lowercase, strip punctuation, dedupe, sort and filter a keyword list in one pass.')
ee=two('ee','Tick what your page does',EE_HTML,'E-E-A-T coverage')
page('eeat-checklist.html','E-E-A-T Checklist','E-E-A-T Checklist',ee,'ft-eeat.js','eeat-checklist.html','Score a page on Experience, Expertise, Authoritativeness and Trust signals with fixes for the gaps.')

# ---------------- Hub ----------------
tools=[
 ('serp-preview.html','SERP &amp; Social Preview','See your title and description in Google and on social cards, with live length checks.','Meta tags','M3 5h18v14H3zM3 9h18'),
 ('schema-generator.html','Schema Generator','Create valid JSON-LD for FAQs, local businesses, articles, products and breadcrumbs.','Structured data','M8 7L3 12l5 5M16 7l5 5-5 5'),
 ('crawler-files.html','robots.txt &amp; llms.txt','Control AI crawlers per bot and give AI tools a curated map of your best pages.','AI &amp; crawling','M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z'),
 ('text-analyzer.html','Text Analyzer','Readability, reading time, keyword density and the most-used phrases in any draft.','Content','M4 6h16M4 12h16M4 18h10'),
 ('utm-builder.html','UTM Builder','Tag campaign links, keep a saved list, export to CSV.','Analytics','M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1'),
 ('sitemap-generator.html','Sitemap Generator','Turn a list of URLs into a valid sitemap.xml with duplicate, host and size checks.','Crawling','M12 3v6M12 9H5v5M12 9h7v5M3 14h4v5H3zM10 14h4v5h-4zM17 14h4v5h-4z'),
 ('hreflang-generator.html','Hreflang Generator','Show Google the right page per language or country — HTML, XML or HTTP header.','International','M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'),
 ('robots-tester.html','robots.txt Tester','Check which URLs a crawler may fetch and which rule decides it.','AI &amp; crawling','M9 12l2 2 4-4M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z'),
 ('headline-analyzer.html','Headline Analyzer','Score a title for length, clarity and Google fit, with rewrite ideas.','Content','M5 5h14M12 5v14M8 19h8'),
 ('meta-tag-generator.html','Meta Tag Generator','Title, description, canonical, robots, Open Graph and X tags in one copy-ready block.','Meta tags','M4 4h16v16H4zM8 9h8M8 13h8M8 17h5'),
 ('redirect-generator.html','Redirect Generator','Old → new URL list to Apache, Nginx or _redirects rules; catches loops and chains.','Crawling','M5 12h14M13 6l6 6-6 6'),
 ('slug-optimizer.html','Slug &amp; URL Optimizer','Clean short slugs from titles, or audit an existing URL.','Crawling','M4 12h6M14 12h6M10 8l4 8'),
 ('web-vitals-checker.html','Web Vitals Checker','Check LCP, INP and CLS against Google thresholds, with the fix for each.','Performance','M3 17l5-6 4 4 8-10M3 21h18'),
 ('keyword-grouper.html','Keyword Grouper','Cluster a keyword list into topic groups with intent tags and CSV export.','Keywords','M4 6h6v6H4zM14 6h6v6h-6zM9 14h6v6H9z'),
 ('jsonld-validator.html','JSON-LD Validator','Catch syntax errors, missing properties and bad URLs or dates in structured data.','Structured data','M9 12l2 2 4-4M5 4h14v16H5z'),
 ('nap-checker.html','NAP Consistency Checker','Compare name, address and phone across directories for local SEO.','Local SEO','M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 7v6M9 10h6'),
 ('cannibalization-finder.html','Cannibalization Finder','Find queries where several of your pages compete, from a Search Console export.','Keywords','M7 7h10v10H7zM3 3l4 4M21 3l-4 4M3 21l4-4M21 21l-4-4'),
 ('onpage-checker.html','On-Page HTML Checker','Paste page source: meta, headings, images, links, social and schema in one check.','On-page','M4 4h16v16H4zM4 9h16M9 9v11'),
 ('anchor-text-analyzer.html','Anchor Text Analyzer','Branded, naked, generic, exact and partial anchor mix — spot over-optimisation.','Backlinks','M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1'),
 ('keyword-prioritizer.html','Keyword Prioritizer','Rank keywords by volume, difficulty and current position to see what to write first.','Keywords','M4 20V10M10 20V4M16 20v-8M22 20H2'),
 ('ctr-forecaster.html','Click Forecaster','Estimate extra clicks and value from moving keywords up the results.','Performance','M3 17l6-6 4 4 8-9M15 6h6v6'),
 ('seo-roi-calculator.html','SEO ROI Calculator','Model extra revenue, ROI and break-even from organic growth and SEO spend.','Performance','M12 2v20M17 6H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6'),
 ('image-seo-checker.html','Image SEO Checker','Alt text, file names, dimensions, formats and lazy-loading for every image.','On-page','M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M8 9h.01'),
 ('bulk-meta-checker.html','Bulk Title &amp; Meta Checker','Title and description length, missing tags and duplicates across many pages.','Meta tags','M4 6h16M4 12h16M4 18h16M8 3v6'),
 ('url-parser.html','URL &amp; UTM Parser','Split URLs, read UTM tags and strip tracking for clean, deduplicated links.','Analytics','M10 13a5 5 0 007 0l3-3M4 4l16 16'),
 ('content-decay-finder.html','Content Decay Finder','Compare two periods of clicks to find pages losing traffic and due a refresh.','Content','M3 7l6 6 4-4 8 8M21 11v6h-6'),
 ('search-intent-classifier.html','Search Intent Classifier','Label keywords informational, commercial, transactional, navigational or local.','Keywords','M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5M9 11h4'),
 ('heading-structure-checker.html','Heading Structure Checker','Outline H1–H6 and catch multiple H1s, skipped levels and empty headings.','On-page','M4 6h16M4 12h10M4 18h6'),
 ('link-extractor.html','Link Extractor &amp; Auditor','List links, split internal and external, flag empty and generic anchors.','Links','M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1'),
 ('redirect-map-validator.html','Redirect Map Validator','Find chains, loops and conflicting rules before a migration ships.','Technical','M4 12h13M13 6l6 6-6 6'),
 ('traffic-value-calculator.html','Organic Traffic Value Calculator','What your rankings are worth in ad spend, and where moving up pays most.','Performance','M3 17l6-6 4 4 8-8M15 7h6v6'),
 ('bot-log-analyzer.html','Googlebot &amp; AI Bot Log Analyzer','Read server logs for Googlebot, Bingbot and AI crawlers, errors and waste.','Technical','M4 4h16v16H4zM8 9l3 3-3 3M13 15h4'),
 ('content-calendar-generator.html','Content Calendar Generator','Turn a topic list into a dated publishing schedule, copy as CSV.','Content','M3 5h18v16H3zM3 10h18M8 3v4M16 3v4'),
 ('internal-link-finder.html','Internal Link Opportunity Finder','Find unlinked mentions of target keywords and the internal links to add.','Links','M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1'),
 ('keyword-overlap-finder.html','Keyword Overlap Finder','Compare your keywords with a competitor’s: shared terms and the gap to target.','Keywords','M9 6a6 6 0 100 12 6 6 0 000-12zM15 6a6 6 0 110 12'),
 ('indexability-checker.html','Indexability Checker','Meta robots, X-Robots-Tag and canonical checks: can this page be indexed?','Technical','M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7zM9 12l2 2 4-4'),
 ('page-weight-budget.html','Page Weight Budget','Set a KB budget, see slow-connection load time and what to trim.','Performance','M4 20h16M6 20V10M12 20V4M18 20v-7'),
 ('keyword-list-cleaner.html','Keyword List Cleaner','Lowercase, strip punctuation, dedupe, sort and filter keyword lists.','Keywords','M4 6h16M7 12h10M10 18h4'),
 ('eeat-checklist.html','E-E-A-T Checklist','Score Experience, Expertise, Authoritativeness and Trust signals with fixes.','Content','M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z'),
 ('seo-content-template.html','Content Brief Builder','A keyword and intent in, a structured writing brief out — titles, outline, FAQs, schema.','Content','M6 3h9l4 4v14H6zM14 3v5h5'),
]
NEWT=[
 ('local-keyword-builder.html','Local Keyword Builder','Cross services with towns and “near me” modifiers into a tagged local keyword list.','Local SEO','M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 7v6M9 10h6'),
 ('gbp-checklist.html','Google Business Profile Checklist','Score your listing on categories, photos, reviews, posts and Q&amp;A, with fixes.','Local SEO','M9 12l2 2 4-4M5 4h14v16H5z'),
 ('citation-tracker.html','Citation Tracker','Tick off the directories you are listed in and see which high-value ones are missing.','Local SEO','M4 6h16M4 12h16M4 18h10'),
 ('social-post-checker.html','Social Post Checker','Check length, hook, hashtags, links and call to action against each network.','Social','M4 4h16v12H8l-4 4z'),
 ('hashtag-builder.html','Hashtag Builder','Turn topics into a balanced set of broad, niche and branded hashtags.','Social','M5 9h14M5 15h14M10 4L8 20M16 4l-2 16'),
 ('social-planner.html','Social Post Planner','Spread topics across networks and weeks with a recommended slot for each post.','Social','M3 5h18v16H3zM3 10h18M8 3v4M16 3v4'),
 ('press-release-builder.html','Press Release Builder','Fill in the facts and get a correctly structured release with headline and lede checks.','AI PR','M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6'),
 ('pitch-builder.html','Journalist Pitch Builder','Draft a short, specific pitch email with subject-line options and a length check.','AI PR','M3 6h18v12H3zM3 7l9 7 9-7'),
 ('brand-fact-sheet.html','Brand Fact Sheet Builder','One page of verified facts and Organization schema that AI tools and journalists can quote.','AI PR','M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7zM9 12l2 2 4-4'),
]
NEWT+=[
 ('indexation-crawl-analyzer.html','Indexation &amp; Crawl Budget Analyzer','Find orphan pages, soft 404s, canonical conflicts and crawl waste from a crawl export, sitemap and logs.','Technical','M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7zM9 12l2 2 4-4'),
 ('serp-feature-tracker.html','SERP Feature &amp; AI Overview Tracker','See which keywords trigger snippets, People Also Ask, local packs and AI Overviews, and who owns them.','Performance','M3 5h18v14H3zM3 10h18M9 10v9'),
 ('competitor-velocity-tracker.html','Competitor Velocity Tracker','Spot rivals publishing fast or gaining referring domains from snapshot exports.','Backlinks','M3 17l6-6 4 4 8-9M15 6h6v6'),
 ('local-rank-grid.html','Local Rank Grid Analyzer','Turn a geo-grid ranking export into a heatmap with average rank, local share of voice and weak zones.','Local SEO','M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16'),
 ('link-graph-visualizer.html','Internal Link Graph &amp; Linker','Map clusters, find orphans and get exact anchor and source-page suggestions for money pages.','Links','M6 6a2 2 0 100 .01M18 6a2 2 0 100 .01M12 18a2 2 0 100 .01M7.5 7.5l3.5 9M16.5 7.5l-3.5 9M8 6h8'),
 ('client-report-generator.html','Client Report &amp; Executive Summary','Turn before-and-after metrics into a white-label client report with an auto-written summary.','Content','M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6'),
 ('cms-fix-exporter.html','CMS Fix &amp; Schema Exporter','Export titles, descriptions, redirects, JSON-LD and llms.txt as ready-to-apply WordPress, Apache, Nginx, Shopify and Netlify files.','Technical','M12 3v12M7 10l5 5 5-5M4 21h16'),
]
tools+=NEWT
cards=''.join(f'''<a class="ft-tool" href="{h}" data-tag="{t.replace("&amp;","&").lower()}" data-name="{n.lower()} {d.lower()} {t.lower()}"><span class="ft-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{i}"/></svg></span><span class="ft-tag">{t}</span><strong>{n}</strong><span>{d}</span><em>Open tool →</em></a>''' for h,n,d,t,i in tools)
hub=f'''
      <div class="field ft-search"><label for="ft-q" class="sr-only">Search tools</label><input type="search" id="ft-q" placeholder="Search free tools…"></div>
      <div class="ft-chips" id="ft-chips" role="group" aria-label="Filter by category"></div>
      <div class="ft-hub" id="ft-hub">{cards}</div>
      <p class="ft-note" id="ft-none" hidden>No tool matches that search.</p>
      <p class="ft-note">These tools run entirely in your browser: they are instant, don't use your report allowance and never send what you type to a server.</p>'''
page('free-tools.html','Free SEO Tools','Free Tools',hub,'ft-hub.js','free-tools.html','Quick, no-quota helpers for the jobs that come up in every audit.')

# ---------------- Round 243: Local / Social / AI PR ----------------
def sel(id,label,opts):
    return f'<div class="field"><label for="{id}">{label}</label><select id="{id}">'+''.join(f'<option value="{v}">{t}</option>' for v,t in opts)+'</select></div>'
def checks(pfx,items):
    return ''.join(f'<label class="ft-skip"><input type="checkbox" data-{pfx}="{i}"> {t}</label>' for i,t in enumerate(items))
GBP=["Primary category matches what you mainly do","2–5 relevant secondary categories added","Business name matches your signage (no keyword stuffing)","Address or service area is accurate and verified","Phone number is a local number and matches your website","Website link points to a relevant landing page","Opening hours are set, including holidays","Business description uses all 750 characters naturally","Services or products are listed with descriptions","10+ real photos (exterior, interior, team, work)","Logo and cover photo uploaded","A short intro video is uploaded","You reply to every review within a few days","20+ reviews and a 4.0+ rating","A new Google post is published at least monthly","Q&A section has your own seeded answers","Booking or appointment link is added","Attributes (accessibility, payments, amenities) are filled in"]
CIT=["Google Business Profile","Apple Business Connect","Bing Places","Yelp","Facebook Business Page","LinkedIn Company Page","Trustpilot","BBB / local trade body","Yellow Pages","Foursquare","Nextdoor","Angi / HomeAdvisor","Thumbtack","Chamber of Commerce","TripAdvisor (if relevant)","Industry directory in your niche","Local newspaper or council business listing","Data aggregators (Data Axle, Neustar Localeze)"]
lkb=two('lkb','Services and places',area("lkb-svc","Services (one per line)","plumber\nemergency plumber",5)+area("lkb-loc","Locations (one per line)","Austin\nRound Rock\nCedar Park",5)+chk('lkb-near','Add “near me” versions')+chk('lkb-best','Add “best” and “cheap” modifiers')+chk('lkb-q','Add question forms (“who is the best …”)','')+field("lkb-max","Maximum keywords","300","number",'min="10" max="2000" value="300"'),'Local keywords')
gbp=two('gbp','Tick what is done',checks('gbp',GBP),'Profile score')
cit=two('cit','Tick the directories you are in',checks('cit',CIT)+area("cit-extra","Other directories (one per line)","Local trade association",3),'Citation coverage')
spc=two('spc','Your post',sel("spc-net","Network",[("x","X (Twitter)"),("linkedin","LinkedIn"),("instagram","Instagram"),("facebook","Facebook"),("threads","Threads"),("tiktok","TikTok caption")])+area("spc-in","Post text","We just shipped a faster way to audit your site. Here is what changed…",8),'Post checks')
hsh=two('hsh','Topics',area("hsh-in","Topics, one per line","local seo\nsmall business marketing",5)+field("hsh-brand","Brand name (optional)","Acme Plumbing","text",'')+sel("hsh-net","Network",[("instagram","Instagram (up to 5 recommended)"),("linkedin","LinkedIn (3–5)"),("x","X (1–2)"),("tiktok","TikTok (3–5)")]),'Hashtags')
spl=two('spl','Plan',area("spl-in","Topics, one per line","Customer story\nBehind the scenes\nTip of the week",6)+checks('spl',["LinkedIn","X (Twitter)","Instagram","Facebook"])+field("spl-start","Start date","","date",'')+field("spl-wk","Posts per week, per network","3","number",'min="1" max="14" value="3"')+field("spl-weeks","Weeks","4","number",'min="1" max="12" value="4"'),'Schedule')
prb=two('prb','Release details',field("prb-co","Company","Acme Plumbing","text",'')+field("prb-head","Headline (what happened)","Acme Plumbing opens 24-hour emergency service across Austin","text",'')+field("prb-city","City, State/Country","Austin, TX","text",'')+field("prb-date","Release date","","date",'')+area("prb-lede","Key facts: who, what, when, where, why (2–3 sentences)","Acme Plumbing today launched…",4)+area("prb-quote","Quote","“We built this because…”",3)+field("prb-qn","Quote attributed to (name, title)","Jane Doe, CEO","text",'')+area("prb-boiler","About the company","Acme Plumbing has served Austin since 2009…",3)+field("prb-contact","Media contact (name, email, phone)","Sam Lee, press@acme.com, 555-0100","text",''),'Press release')
ptb=two('ptb','Pitch details',field("ptb-name","Journalist first name","Alex","text",'')+field("ptb-outlet","Outlet or beat","Austin Business Journal","text",'')+field("ptb-hook","Why now (news hook or their recent article)","Your piece on rising home repair costs","text",'')+area("ptb-story","Your story in one or two sentences","We analysed 4,000 repair quotes and found…",3)+field("ptb-stat","One proof point or statistic","Quotes are up 18% since 2023","text",'')+field("ptb-who","You (name, role, company)","Sam Lee, Head of Marketing, Acme Plumbing","text",'')+field("ptb-ask","Your ask","Would you like the full data set?","text",''),'Pitch')
bfs=two('bfs','Brand facts',field("bfs-name","Brand name","Acme Plumbing","text",'')+field("bfs-url","Official website","https://acme.com","url",'')+field("bfs-found","Founded (year)","2009","text",'')+field("bfs-founder","Founder(s)","Jane Doe","text",'')+field("bfs-hq","Headquarters","Austin, TX","text",'')+area("bfs-what","What you do (one sentence)","Acme Plumbing is a licensed plumbing company serving Greater Austin.",2)+area("bfs-prod","Products or services (one per line)","Emergency repairs\nWater heater installation",4)+area("bfs-stats","Key facts and numbers (one per line)","12,000 jobs completed\n4.8 average rating",4)+area("bfs-links","Official profiles (one URL per line)","https://www.linkedin.com/company/acme\nhttps://www.facebook.com/acme",3)+field("bfs-email","Press contact email","press@acme.com","email",''),'Fact sheet')
page('local-keyword-builder.html','Local Keyword Builder','Local Keyword Builder',lkb,'ft-lsa.js','local-keyword-builder.html','Cross your services with towns and “near me” modifiers to get a tagged local keyword list.',section='local',back=('local.html','← Local'))
page('gbp-checklist.html','Google Business Profile Checklist','GBP Checklist',gbp,'ft-lsa.js','gbp-checklist.html','Score your Google Business Profile across the signals that decide map-pack visibility.',section='local',back=('local.html','← Local'))
page('citation-tracker.html','Citation Tracker','Citation Tracker',cit,'ft-lsa.js','citation-tracker.html','Track which business directories list you and which high-value ones are still missing.',section='local',back=('local.html','← Local'))
page('social-post-checker.html','Social Post Checker','Social Post Checker',spc,'ft-lsa.js','social-post-checker.html','Check a draft against the length, hook, hashtag and link norms of each network.',section='social',back=('social.html','← Social'))
page('hashtag-builder.html','Hashtag Builder','Hashtag Builder',hsh,'ft-lsa.js','hashtag-builder.html','Build a balanced hashtag set of broad, niche and branded tags for each network.',section='social',back=('social.html','← Social'))
page('social-planner.html','Social Post Planner','Social Planner',spl,'ft-lsa.js','social-planner.html','Spread your topics over networks and weeks with a suggested posting slot for each.',section='social',back=('social.html','← Social'))
page('press-release-builder.html','Press Release Builder','Press Release Builder',prb,'ft-lsa.js','press-release-builder.html','Turn the facts into a correctly structured press release, with checks on headline and lede.',section='aipr',back=('ai-pr.html','← AI PR'))
page('pitch-builder.html','Journalist Pitch Builder','Pitch Builder',ptb,'ft-lsa.js','pitch-builder.html','Draft a short, specific pitch for a journalist, with subject-line options.',section='aipr',back=('ai-pr.html','← AI PR'))
page('brand-fact-sheet.html','Brand Fact Sheet Builder','Brand Fact Sheet',bfs,'ft-lsa.js','brand-fact-sheet.html','Publish one page of verified facts plus Organization schema that AI assistants and journalists can quote.',section='aipr',back=('ai-pr.html','← AI PR'))

def hubcards(keys,extra=''):
    m={h:(h,n,d,t,pth) for h,n,d,t,pth in tools}
    return ''.join(f'<a class="ft-tool" href="{h}"><span class="ft-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{pth}"/></svg></span><span class="ft-tag">{t}</span><strong>{n}</strong><span>{d}</span><em>Open tool →</em></a>' for h,n,d,t,pth in (m[k] for k in keys))+extra
AIT=[('ai-visibility.html','AI Visibility Tracker','Run prompts across ChatGPT, Claude, Gemini and Perplexity: who is recommended, how you are described, who is cited.','AI search','M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z'),
 ('ai-prompt-explorer.html','Query Fan-Out &amp; Prompt Explorer','See the searches AI engines run behind a prompt and find related buyer prompts to track.','AI search','M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5'),
 ('ai-citation-gaps.html','AI Citation Source Gap Finder','Sites and forums AI engines cite for your topics while you are missing.','AI search','M4 6h16M4 12h10M4 18h6'),
 ('ai-bot-access.html','AI Bot Access &amp; Render Tester','Are AI crawlers blocked, and does your content exist without JavaScript?','AI search','M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z')]
tools+=AIT
for key,(t,home,items,desc) in SECT.items():
    ks=([a[0] for a in AIT] if key=='aipr' else [])+items
    body=f'<div class="ft-hub" id="ft-hub">{hubcards(ks)}</div>\n      <p class="ft-note">Every tool here runs in your browser and does not use your report allowance'+(' — except the AI Visibility Tracker and Prompt Explorer, which query live AI assistants and use AI checks from your plan.' if key=='aipr' else '.')+'</p>'
    page(home,t,t,body,'ft-section.js',home,desc,section=key,back='')


# ---------------- AI Visibility Tracker ----------------
aiv=f"""
      <section class="category-card ft-form aiv-form" id="aiv-form">
        <div class="category-head"><h3>What to track</h3><div class="aiv-head-actions"><button type="button" class="logout-btn" id="aiv-sample">Load example</button><button type="button" class="logout-btn" id="aiv-toggle" hidden aria-expanded="true">Hide setup</button></div></div>
        <div class="aiv-form-body" id="aiv-form-body">
          <div class="aiv-layout">
            <div class="aiv-steps">
              <div class="aiv-step"><div class="aiv-step-h"><span class="aiv-n">1</span><div><strong>Your brand</strong><small>Who should the AIs recommend?</small></div></div>
                <div class="aiv-row2">{field("aiv-brand","Brand name","Acme Plumbing")}{field("aiv-domain","Website","acme.com")}</div></div>
              <div class="aiv-step"><div class="aiv-step-h"><span class="aiv-n">2</span><div><strong>Buyer prompts</strong><small>What would a customer ask an AI? One per line.</small></div><span class="aiv-count" id="aiv-qn" aria-live="polite">0 / 10</span></div>
                {area("aiv-q","Prompts","best plumber in Austin\nwho can fix a burst pipe at night in Austin",6)}
                <p class="ft-note"><a href="ai-prompt-explorer.html">Need ideas? Open the Prompt Explorer →</a></p></div>
              <div class="aiv-step"><div class="aiv-step-h"><span class="aiv-n">3</span><div><strong>Competitors</strong><small>Optional. Format: name | domain</small></div><span class="aiv-count" id="aiv-cn">0 / 5</span></div>
                {area("aiv-comp","Competitors","Roto-Rooter | rotorooter.com\nMr. Rooter | mrrooter.com",3)}</div>
              <div class="aiv-step"><div class="aiv-step-h"><span class="aiv-n">4</span><div><strong>AI platforms</strong><small>Each platform you tick adds one check per prompt.</small></div></div>
                <div class="aiv-plats" role="group" aria-label="AI platforms">
                  <label class="aiv-pick"><input type="checkbox" data-aivp="chatgpt" checked><span class="aiv-pn">ChatGPT</span><small>OpenAI</small></label>
                  <label class="aiv-pick"><input type="checkbox" data-aivp="claude" checked><span class="aiv-pn">Claude</span><small>Anthropic</small></label>
                  <label class="aiv-pick"><input type="checkbox" data-aivp="gemini" checked><span class="aiv-pn">Gemini</span><small>Google</small></label>
                  <label class="aiv-pick"><input type="checkbox" data-aivp="perplexity" checked><span class="aiv-pn">Perplexity</span><small>Live web answers</small></label>
                  <label class="aiv-pick aiv-soon" title="Google does not offer an official API for AI Overviews. This needs a SERP data provider and is not included yet."><input type="checkbox" disabled><span class="aiv-pn">Google AI Overviews</span><small>Coming soon</small></label>
                </div></div>
            </div>
            <aside class="aiv-aside" aria-label="Run summary"><div class="aiv-sumcard">
              <h4>This run</h4>
              <dl class="aiv-dl"><div><dt>Prompts</dt><dd id="aiv-s-p">0</dd></div><div><dt>Platforms</dt><dd id="aiv-s-pl">0</dd></div><div><dt>Checks</dt><dd id="aiv-s-c">0</dd></div></dl>
              <div class="aiv-tok"><span>AI tokens this run</span><b id="aiv-s-t">0</b></div>
              <div class="aiv-meter" id="aiv-meter" role="progressbar" aria-label="AI tokens left this month" aria-valuemin="0" aria-valuemax="100"><i id="aiv-meter-i"></i></div>
              <div class="aiv-cost" id="aiv-cost" aria-live="polite"></div>
              <button type="button" class="submit-btn aiv-run" id="aiv-run">Run visibility check</button>
              <div class="aiv-err" id="aiv-err" role="alert" hidden></div>
              <p class="ft-note">Failed checks are refunded. Answers use live web search, so results vary between runs: track trends, not single answers.</p>
            </div></aside>
          </div>
        </div>
      </section>
      <section class="category-card aiv-results" id="aiv-results">
        <div class="category-head"><h3>Report</h3><div class="aiv-head-actions"><span class="ft-rep-date" id="aiv-when"></span><button type="button" class="logout-btn" id="aiv-print" hidden>Print / save PDF</button></div></div>
        <div id="aiv-sum"></div><div id="aiv-out"><p class="ft-note">Run a check to see how ChatGPT, Claude, Gemini and Perplexity answer your prompts, who they recommend, how they describe you and which sites they cite.</p></div>
      </section>
      <section class="category-card aiv-hist" id="aiv-histcard" hidden><div class="category-head"><h3>Past runs</h3></div><div id="aiv-hist"></div></section>"""
page('ai-visibility.html','AI Visibility Tracker','AI Visibility',aiv,'ai-visibility.js','ai-visibility.html','Run your buyers’ questions across ChatGPT, Claude, Gemini and Perplexity, and see who gets recommended, how you are described, where you rank and which sites are cited.',back='')


# ---------------- Prompt Explorer / Citation Gap Finder / AI Bot Access Tester ----------------
pe=f"""
      <section class="category-card ft-form aiv-form">
        <div class="category-head"><h3>Seed prompt</h3><button type="button" class="logout-btn" id="pe-sample">Load example</button></div>
        <div class="aiv-cols"><div>
          {area("pe-q","A question a buyer would ask an AI assistant","best CRM software for a 10-person sales team",3)}
          {field("pe-ind","Industry or niche (optional, sharpens the ideas)","B2B SaaS")}
        </div><div>
          <div class="field"><label>Ask these AI platforms</label>
            <div class="aiv-plats" role="group" aria-label="AI platforms">
              <label class="ft-skip"><input type="checkbox" data-pep="chatgpt" checked> ChatGPT</label>
              <label class="ft-skip"><input type="checkbox" data-pep="claude" checked> Claude</label>
              <label class="ft-skip"><input type="checkbox" data-pep="gemini" checked> Gemini</label>
              <label class="ft-skip"><input type="checkbox" data-pep="perplexity"> Perplexity</label>
            </div></div>
          <p class="ft-note">Reads the searches each engine really runs while answering (ChatGPT, Claude and Gemini expose them; Perplexity does not), then suggests related buyer prompts.</p>
        </div></div>
        <div class="aiv-runrow"><div class="aiv-cost" id="pe-cost" aria-live="polite"></div><button type="button" class="submit-btn aiv-run" id="pe-run">Explore this prompt</button></div>
        <div class="aiv-err" id="pe-err" role="alert" hidden></div>
      </section>
      <section class="category-card aiv-results"><div class="category-head"><h3>Results</h3></div><div id="pe-sum"></div><div id="pe-out"><p class="ft-note">Enter a prompt and explore it to see the sub-queries behind the answer and the adjacent prompts worth tracking.</p></div></section>"""
page('ai-prompt-explorer.html','Query Fan-Out &amp; Prompt Explorer','Prompt Explorer',pe,'ai-explorer.js','ai-prompt-explorer.html','See the searches AI engines run behind a buyer prompt, and discover the related prompts worth tracking.',back='')
cg=f"""
      <section class="category-card aiv-form">
        <div class="category-head"><h3>Source gaps from your tracker runs</h3><button type="button" class="logout-btn" id="cg-csv" hidden>Download CSV</button></div>
        <div class="aiv-cols"><div><div class="field"><label for="cg-site">Website</label><select id="cg-site"></select></div></div>
        <div><div class="field"><label>Show</label><div class="aiv-plats" id="cg-types" role="group" aria-label="Filter by source type"></div></div></div></div>
      </section>
      <section class="category-card aiv-results"><div class="category-head"><h3>Where AI engines cite others instead of you</h3></div><div id="cg-sum"></div><div id="cg-out"><p class="ft-note">Loading your runs…</p></div></section>"""
page('ai-citation-gaps.html','AI Citation Source Gap Finder','Citation Gaps',cg,'ai-gaps.js','ai-citation-gaps.html','Third-party sites, review platforms and forums that AI engines cite for your topics when you are missing.',back='')
ba=two('ba','robots.txt and page source',area("ba-robots","Paste your robots.txt","User-agent: GPTBot\nDisallow: /\n\nUser-agent: *\nAllow: /",8)+field("ba-paths","Paths to test (comma-separated)","/, /pricing, /blog/","text",'value="/"')+area("ba-raw","Raw HTML (View source) — optional, to test JavaScript rendering","<html><body><div id=\"root\"></div>…",5)+area("ba-rend","Rendered HTML (DevTools → Elements → copy outerHTML) — optional","<html><body><h1>Pricing</h1>…",5),'AI crawler access')
page('ai-bot-access.html','AI Bot Access &amp; Render Tester','AI Bot Access',ba,'ft-aibots.js','ai-bot-access.html','Check whether AI crawlers can fetch your pages (robots.txt) and whether your content exists without JavaScript.',back='')


# ---------------- Round 244: data-driven AI / SEO workflow tools ----------------

def livecard(idv,title,blurb,body,cost):
    return f"""
      <section class="category-card aiv-form" id="{idv}">
        <div class="category-head"><h3>{title} <span class="ft-pill is-ok">Live</span></h3></div>
        <p class="ft-note">{blurb}</p>
        <div class="aiv-form-body">{body}</div>
        <div class="ft-actions"><button type="button" class="submit-btn" id="live-go">Run live check</button><span class="ft-sub" id="live-cost" aria-live="polite">{cost}</span></div>
        <div id="live-out" aria-live="polite"></div>
      </section>
      <h2 class="ft-or">Or analyse data you already have</h2>"""
LIVEJS=f'<script type="module" src="js/live-seo.js?v={ver}"></script>'

idx=two('idx','Your exports',area("idx-sm","XML sitemap URLs (one per line)","https://example.com/\nhttps://example.com/pricing",6)+area("idx-cr","Crawl export: url, status, canonical, indexable, inlinks, words (header row optional)","url,status,canonical,indexable,inlinks,words\nhttps://example.com/,200,https://example.com/,yes,40,820",8)+area("idx-lg","Googlebot hits from logs: url, hits (optional)","https://example.com/?s=x,120",4),'Index and crawl health')
page('indexation-crawl-analyzer.html','Indexation &amp; Crawl Budget Analyzer','Indexation Analyzer',idx,'ft-seo2.js','indexation-crawl-analyzer.html','Cross-check your sitemap, a crawl export and log hits to find orphan pages, soft 404s, canonical conflicts and wasted crawl budget.')
srp=two('srp','SERP snapshots',field("srp-dom","Your domain (for reference)","example.com","text",'')+area("srp-cur","Current: keyword | features present | features you own","best crm | AI Overview; Featured snippet; People Also Ask | People Also Ask",8)+area("srp-prev","Previous snapshot, same format (optional, to see gains and losses)","best crm | Featured snippet; People Also Ask | Featured snippet; People Also Ask",5),'SERP features')
srp=livecard('live-srp','Check live Google results',"Enter your domain and up to 15 keywords. We fetch the real top 10, the SERP features on the page, who owns them, and whether Google's AI Overview cites you.",field("live-dom","Your domain","example.com","text",'')+area("live-kw","Keywords (one per line, up to 15)","best crm software\ncrm for small business",5)+sel("live-dev","Device",[("desktop","Desktop"),("mobile","Mobile")]),"Uses 1 AI &amp; SERP check per keyword. Results are saved so the next run shows what changed.")+srp+LIVEJS
page('serp-feature-tracker.html','SERP Feature &amp; AI Overview Tracker','SERP Feature Tracker',srp,'ft-seo2.js','serp-feature-tracker.html','Find which keywords trigger snippets, People Also Ask, local packs and AI Overviews, and whether you own or lost them.')
vel=two('vel','Snapshots',area("vel-in","competitor, date, referring domains, indexed pages (optional)","Rival A, 2026-09-01, 410, 120\nRival A, 2026-10-01, 455, 131",10)+field("vel-me","Your own name in the list (optional)","Us","text",''),'Velocity')
vel=livecard('live-vel','Snapshot competitors now',"Add up to 6 competitor domains. We record their backlinks, referring domains, ranking keywords and estimated traffic, then show growth since your last snapshot.",area("live-dom","Competitor domains (one per line)","rival-a.com\nrival-b.com",4),"Uses 1 AI &amp; SERP check per domain. Snapshot weekly to build a growth curve.")+vel+LIVEJS
page('competitor-velocity-tracker.html','Competitor Content &amp; Backlink Velocity Tracker','Competitor Velocity',vel,'ft-seo2.js','competitor-velocity-tracker.html','Turn periodic referring-domain and page-count snapshots into growth rates and spike alerts for each competitor.')
grd=two('grd','Grid',field("grd-kw","Keyword","emergency plumber","text",'')+area("grd-cur","Ranks, one grid row per line (use - or 20+ for not ranking)","3 2 4 6 9\n2 1 3 5 8\n4 3 2 6 12\n7 5 6 9 15\n11 9 12 18 -",7)+area("grd-prev","Previous grid, same shape (optional)","4 3 5 7 10\n3 2 4 6 9\n5 4 3 7 14\n8 6 8 11 18\n13 11 15 - -",7),'Local visibility')
grd=livecard('live-grd','Scan your local map ranking',"We search Google Maps from a grid of points around your business and record where you rank at each one.",field("live-kw","Keyword","emergency plumber","text",'')+field("live-name","Business name","Acme Plumbing","text",'')+field("live-dom","Website (optional, helps matching)","acme.com","text",'')+field("live-lat","Latitude","30.2672","text",'inputmode="decimal"')+field("live-lng","Longitude","-97.7431","text",'inputmode="decimal"')+sel("live-size","Grid size",[("3","3 × 3 (9 points)"),("5","5 × 5 (25 points)"),("7","7 × 7 (49 points)")])+field("live-rad","Radius (km)","5","text",'value="5" inputmode="decimal"'),"Uses 1 AI &amp; SERP check per 9 grid points (a 5 × 5 scan is 3).")+grd+LIVEJS
page('local-rank-grid.html','Local Rank Grid Analyzer','Local Rank Grid',grd,'ft-seo2.js','local-rank-grid.html','Visualise a geo-grid ranking export as a heatmap with average rank, local share of voice and weak zones.',section='local',back=('local.html','← Local'))
lgv=two('lgv','Site structure',field("lgv-home","Homepage path","/","text",'value="/"')+area("lgv-edges","Internal links: from -> to (one per line, or CSV from,to)","/ -> /services\n/services -> /services/seo\n/blog/seo-tips -> /services/seo",8)+area("lgv-money","Money pages (one path per line)","/services/seo\n/pricing",3)+area("lgv-pages","All known pages (optional, finds orphans)","/orphan-page",3),'Link graph')
page('link-graph-visualizer.html','Internal Link Graph &amp; Linker','Link Graph',lgv,'ft-seo2.js','link-graph-visualizer.html','Map topic clusters, spot orphans and deep pages, and get exact source-page and anchor suggestions that pass authority to money pages.')
crp=two('crp','Report details',field("crp-client","Client name","Acme Plumbing","text",'')+field("crp-agency","Your agency or brand (white-label)","Your Agency","text",'')+field("crp-period","Period","October 2026","text",'')+area("crp-m","Metrics: name, previous, current (add ,lower if lower is better)","Organic clicks, 4200, 5100\nAverage position, 14.2, 11.8, lower\nAI visibility %, 18, 31",8)+area("crp-w","Wins (one per line)","Ranked #3 for emergency plumber austin",3)+area("crp-f","Fixes shipped (one per line)","Fixed 42 broken internal links",3)+area("crp-n","Next steps (one per line)","Publish three comparison pages",3),'Client report')
page('client-report-generator.html','White-Label Client Report &amp; Executive Summary','Client Report',crp,'ft-seo2.js','client-report-generator.html','Turn before-and-after metrics, wins and fixes into a client-ready report with an automatically written executive summary.')
cms=two('cms','Fixes to export',field("cms-site","Site name","Acme Plumbing","text",'')+field("cms-sum","One-line site summary (for llms.txt)","Licensed plumbers serving Greater Austin.","text",'')+area("cms-pages","Pages: path | title | description | canonical (optional)","/ | Acme Plumbing Austin | 24-hour emergency plumbers in Austin. Book online.\n/pricing | Plumbing prices | See transparent prices for common jobs.",6)+area("cms-red","Redirects: from -> to","/old-page -> /pricing",3)+area("cms-ld","JSON-LD: path | json (use * for every page)","* | {\"@context\":\"https://schema.org\",\"@type\":\"Organization\",\"name\":\"Acme Plumbing\"}",4)+sel("cms-fmt","Export format",[("csv","Metadata CSV"),("wp","WordPress mu-plugin (PHP)"),("htaccess","Apache .htaccess redirects"),("nginx","Nginx redirects"),("netlify","Netlify / Cloudflare _redirects"),("shopify","Shopify redirects CSV"),("vercel","Vercel redirects (JSON)"),("jsonld","JSON-LD script tags"),("llms","llms.txt")]),'Export')
page('cms-fix-exporter.html','CMS Fix &amp; Schema Push Exporter','CMS Fix Exporter',cms,'ft-seo2.js','cms-fix-exporter.html','Turn your fixes into ready-to-apply files: metadata, redirects, JSON-LD and llms.txt for WordPress, Apache, Nginx, Shopify, Netlify and Vercel.')



# ---------------- Round 245: Sensor + Apps ----------------
sn=f"""
      <section class="category-card aiv-form"><div class="category-head"><h3>Site</h3><select id="sn-site" aria-label="Site"></select></div>
        <p class="ft-note">Sensor measures how much the Google results you track are moving, using the live checks you have already saved. It never spends checks unless you press Re-check.</p></section>
      <section class="category-card aiv-results"><div class="category-head"><h3>SERP and AI volatility</h3></div><div id="sn-sum"></div><div id="sn-out"><p class="ft-note">Loading your runs…</p></div></section>"""
page('sensor.html','Sensor: SERP &amp; AI Volatility','Sensor',sn,'sensor.js','sensor.html','See how much your tracked search results are shifting, which keywords moved, and whether AI Overviews are appearing or citing you.',back='')

SEOAPPS=[('domain-overview.html','Domain Overview','Traffic, keywords and backlink snapshot for any domain.'),('reports.html','Site Audit','Crawl a site and get a prioritised fix list.'),('position-tracking.html','Position Tracking','Track keyword rankings over time.'),('organic-rankings.html','Organic Rankings','Keywords a domain ranks for.'),('top-pages.html','Top Pages','Pages that bring the most organic traffic.'),('compare-domains.html','Compare Domains','Side-by-side visibility of several sites.'),('keyword-gap.html','Keyword Gap','Keywords competitors rank for and you do not.'),('backlink-gap.html','Backlink Gap','Sites linking to rivals but not to you.'),('keyword-overview.html','Keyword Overview','Volume, difficulty and intent for a keyword.'),('keyword-magic-tool.html','Keyword Magic Tool','Thousands of related keyword ideas.'),('keyword-strategy-builder.html','Keyword Strategy Builder','Group keywords into a plan.'),('seo-writing-assistant.html','SEO Writing Assistant','Score and improve a draft against search intent.'),('topic-research.html','Topic Research','Subtopics and questions people search for.'),('seo-content-template.html','SEO Content Template','Brief for a page that can rank.'),('referring-domains.html','Referring Domains','Sites that link to a domain.'),('backlink-audit.html','Backlink Audit','Spot toxic or risky links.'),('sensor.html','Sensor','How much your tracked SERPs and AI Overviews are moving.')]
def appsec(g,title,items):
    cs=''.join(f'<a class="ft-tool" href="{h}" data-name="{(n+" "+d+" "+title).lower()}"><span class="ft-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{pth}"/></svg></span><span class="ft-tag">{title}</span><strong>{n}</strong><span>{d}</span><em>Open tool →</em></a>' for h,n,d,pth in items)
    return f'<section class="ap-sec" data-g="{g}" data-title="{title}"><h2 class="ap-h">{title}</h2><div class="ft-hub">{cs}</div></section>'
M={h:(n,d,pth) for h,n,d,t,pth in tools}
used=set(); secs=[]
SEOP='M3 17l5-5 4 4 8-9'
secs.append(appsec('seo','SEO suite',[(h,n,d,SEOP) for h,n,d in SEOAPPS])); used|={h for h,_,_ in SEOAPPS}
secs.append(appsec('ai','AI search',[(h,)+M[h] for h in [a[0] for a in AIT]])); used|={a[0] for a in AIT}
for key,(t,home,items,_) in SECT.items():
    secs.append(appsec(key,t,[(h,)+M[h] for h in items])); used|=set(items)
rest=[(h,)+M[h] for h,n,d,t,pth in tools if h not in used]
secs.append(appsec('free','Free tools',rest))
ACC='M12 8v4l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
secs.append(appsec('account','Account',[('usage.html','Usage &amp; Limits','Allowances, pace, resets and what each action costs.',ACC),('billing.html','Billing &amp; Invoices','Pay with Razorpay, billing details and invoices.','M3 7h18v10H3zM3 11h18'),('subscription.html','Subscription','Your plan, websites and upgrade options.','M3 7h18v10H3zM3 11h18'),('profile.html','Profile','Name, photo, company and sites.','M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0')]))
apps=f"""
      <div class="field ft-search"><label for="ap-q" class="sr-only">Search apps</label><input type="search" id="ap-q" placeholder="Search every SiteAudit tool…"></div>
      <div class="ft-chips" id="ap-chips" role="group" aria-label="Filter by group"></div>
      {''.join(secs)}
      <p class="ft-note" id="ap-none" hidden>No tool matches that search.</p>"""
page('apps.html','Apps','Apps',apps,'apps.js','apps.html','Every SiteAudit tool in one place. Search, or browse by group.',back='')
_a=open(FE+'apps.html').read()
_a=_a.replace('nav-rail-item"><svg','nav-rail-item"><svg')  # rail marked below
_a=re.sub(r'(<a href="apps.html" class="nav-rail-item)',r'\1 is-active',_a,1)
open(FE+'apps.html','w').write(_a)

# ---------------- Round 246: Usage & limits ----------------
us="""
      <section class="us-hero" id="us-hero" aria-live="polite"></section>
      <div class="stat-tiles ft-stats" id="us-tiles"></div>
      <div id="us-rec"></div>
      <h2 class="ap-h">Your allowances</h2>
      <div class="us-grid" id="us-meters"></div>
      <h2 class="ap-h">Where your tokens went</h2>
      <div class="us-two"><div class="category-card"><h3 class="us-h3">This month by action</h3><div id="us-break"></div></div><div class="category-card"><h3 class="us-h3">Last 14 days</h3><div class="us-spark" id="us-spark" role="img" aria-label="Tokens used per day over the last 14 days"></div></div></div>
      <h2 class="ap-h">What your tokens can do</h2>
      <div class="us-buy" id="us-buy"></div>
      <div class="us-ledger-head"><h2 class="ap-h">Recent activity</h2><div class="us-filter" role="group" aria-label="Filter activity"><button type="button" class="is-on" data-uf="all" aria-pressed="true">All</button><button type="button" data-uf="tokens" aria-pressed="false">AI tokens</button><button type="button" data-uf="report" aria-pressed="false">Reports</button></div></div>
      <div class="np-wrap"><table class="np pr us-led"><thead><tr><th>Action</th><th>When</th><th>Used</th></tr></thead><tbody id="us-ledger"></tbody></table></div>
      <section id="us-hist-wrap" hidden><h2 class="ap-h">Previous months</h2><div class="category-card"><div class="us-hist" id="us-hist" role="img" aria-label="Reports and AI tokens used in previous months"></div><div class="us-legend"><span><i></i>Reports</span><span><i class="b"></i>AI tokens</span></div></div></section>
      <h2 class="ap-h">What counts as one</h2>
      <div class="np-wrap"><table class="np pr"><thead><tr><th>Action</th><th>Uses</th><th>Allowance</th></tr></thead><tbody id="us-counts"></tbody></table></div>
      <div class="ft-actions us-actions"><button type="button" class="logout-btn" id="us-csv">Download CSV</button><button type="button" class="logout-btn" id="us-print">Print</button><a class="logout-btn" href="billing.html">Billing &amp; plan</a></div>"""
page('usage.html','Usage &amp; Limits','Usage &amp; Limits',us,'usage.js','usage.html','Everything your plan includes, your AI tokens and reports, how fast you are using them, and where they went.',back=('subscription.html','← Subscription'))

# ---------------- Round 255: Checklist ----------------
ck="""
      <div id="ck-root">
      <section class="category-card ck-top" aria-label="Checklist progress">
        <div class="ck-top-l"><h2 class="ck-h">Your checklist</h2><p class="ck-sub" id="ck-sum">Loading…</p>
          <div class="ck-bar" id="ck-progress" role="progressbar" aria-label="Checklist progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="ck-fill"></span></div></div>
        <div class="ck-pct" id="ck-pct" aria-hidden="true">0%</div>
      </section>
      <div class="ck-stats" id="ck-stats"></div>
      <p class="ck-note" id="ck-load-err" role="alert" hidden>Your checklist could not be loaded. Check your connection and refresh. If this keeps happening, the checklist rules may not be deployed yet.</p>
      <details class="category-card ck-add" id="ck-add"><summary>＋ Add your own task</summary>
        <form id="ck-add-form" novalidate>
          <div class="ck-add-grid">
            <div class="field ck-wide"><label for="ck-new-title">Task</label><input id="ck-new-title" maxlength="240" placeholder="e.g. Rewrite the title tag on the pricing page" autocomplete="off"></div>
            <div class="field"><label for="ck-new-pri">Priority</label><select id="ck-new-pri"><option value="high">High</option><option value="medium" selected>Medium</option><option value="low">Low</option></select></div>
            <div class="field"><label for="ck-new-effort">Effort</label><select id="ck-new-effort"><option value="quick">Quick</option><option value="medium" selected>Medium</option><option value="heavy">Big job</option></select></div>
            <div class="field"><label for="ck-new-due">Due</label><input type="date" id="ck-new-due"></div>
            <div class="field"><label for="ck-new-site">Site (optional)</label><input id="ck-new-site" maxlength="200" placeholder="example.com"></div>
            <div class="field ck-wide"><label for="ck-new-note">Note (optional)</label><textarea id="ck-new-note" rows="2" maxlength="2000"></textarea></div>
          </div>
          <p class="ck-err" id="ck-add-err" role="alert"></p>
          <button type="submit" class="btn" id="ck-add-go">Add task</button>
        </form>
      </details>
      <section class="category-card ck-tools" aria-label="Filters">
        <div class="ck-seg" role="group" aria-label="Show">
          <button type="button" data-st="open" class="is-on" aria-pressed="true">Open <b>0</b></button><button type="button" data-st="todo" aria-pressed="false">To do <b>0</b></button><button type="button" data-st="doing" aria-pressed="false">In progress <b>0</b></button><button type="button" data-st="done" aria-pressed="false">Done <b>0</b></button><button type="button" data-st="all" aria-pressed="false">All <b>0</b></button>
        </div>
        <div class="ck-filters">
          <input type="search" id="ck-q" placeholder="Search tasks, tools, sites" aria-label="Search the checklist" autocomplete="off">
          <select id="ck-pri" aria-label="Priority"><option value="all">All priorities</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select>
          <select id="ck-tool" aria-label="Tool"><option value="all">All tools</option></select>
          <select id="ck-site" aria-label="Site"><option value="all">All sites</option></select>
          <label class="ck-check"><input type="checkbox" id="ck-overdue"> Overdue only</label>
          <label class="ck-sel-l">Sort<select id="ck-sort"><option value="priority">Priority</option><option value="due">Due date</option><option value="effort">Quickest first</option><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="title">A–Z</option></select></label>
          <label class="ck-sel-l" id="ck-group-wrap">Group<select id="ck-group"><option value="none">None</option><option value="tool">Tool</option><option value="site">Site</option><option value="status">Status</option><option value="priority">Priority</option></select></label>
          <div class="ck-seg ck-view" role="group" aria-label="View"><button type="button" data-view="list" class="is-on" aria-pressed="true">List</button><button type="button" data-view="board" aria-pressed="false">Board</button></div>
          <button type="button" class="ft-link" id="ck-reset">Reset filters</button>
        </div>
      </section>
      <div class="ck-bulk" id="ck-bulk" hidden role="region" aria-label="Bulk actions"><strong id="ck-bulk-n">0 selected</strong>
        <button type="button" class="logout-btn" id="ck-bulk-done">Mark done</button><button type="button" class="logout-btn" id="ck-bulk-todo">Reopen</button><button type="button" class="logout-btn" id="ck-bulk-high">Set high priority</button><button type="button" class="logout-btn" id="ck-bulk-del">Delete</button><button type="button" class="ft-link" id="ck-bulk-clear">Clear selection</button></div>
      <p class="ck-loading" id="ck-loading">Loading your checklist…</p>
      <section class="category-card ck-emptyst" id="ck-empty" hidden><h3>Nothing on your checklist yet</h3><p>Run any report or free tool and press <b>＋ Add to checklist</b> next to a finding, or use <b>Add all</b> to bring in every fix at once. You can also add your own tasks above.</p><div class="ft-actions"><a class="btn" href="reports.html">Run a site audit</a><a class="logout-btn" href="free-tools.html">Browse free tools</a></div></section>
      <p class="ck-none" id="ck-none" hidden>No tasks match these filters. <button type="button" class="ft-link" id="ck-reset2">Reset filters</button></p>
      <div id="ck-list"></div>
      <div id="ck-board" class="ck-board" hidden></div>
      <div class="ft-actions ck-actions"><button type="button" class="logout-btn" id="ck-select-all">Select all shown</button><button type="button" class="logout-btn" id="ck-csv">Download CSV</button><button type="button" class="logout-btn" id="ck-md">Download .md</button><button type="button" class="logout-btn" id="ck-copy">Copy as Markdown</button><button type="button" class="logout-btn" id="ck-print">Print</button><button type="button" class="logout-btn" id="ck-clear-done" hidden>Remove completed</button></div>
      </div>"""
page('checklist.html','Checklist','Checklist',ck,'checklist.js','checklist.html','Every fix you added from reports and tools, plus your own tasks, with priority, due dates and progress.',back='')
_c=open(FE+'checklist.html').read()
_c=_c.replace('seo-dashboard.html" class="nav-rail-item is-active"','seo-dashboard.html" class="nav-rail-item"').replace('href="checklist.html" class="nav-rail-item"','href="checklist.html" class="nav-rail-item is-active"')
open(FE+'checklist.html','w').write(_c)

ws="""
      <div class="ws-top">
        <section class="category-card ws-meter" aria-label="Website allowance">
          <h3>Websites on your plan</h3>
          <div class="ws-big" id="ws-count">–<small id="ws-limit"></small></div>
          <div class="ws-bar" id="ws-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Websites used"><span id="ws-fill"></span></div>
          <p class="ws-note" id="ws-plan">Loading your plan…</p>
        </section>
        <section class="category-card ws-add" aria-label="Add a website">
          <h3>Add a website</h3>
          <p class="ws-note">Adding a website runs its first full audit, which uses one report.</p>
          <form id="ws-form" novalidate><input type="text" id="ws-url" placeholder="example.com" aria-label="Website address" autocomplete="off" spellcheck="false"><button type="submit" class="submit-btn" id="ws-submit">Add and audit</button></form>
          <p class="ws-msg" id="ws-msg" role="status" aria-live="polite"></p>
        </section>
      </div>
      <p class="ck-loading" id="ws-loading">Loading your websites…</p>
      <section class="category-card ws-empty" id="ws-empty" hidden><h3>No websites yet</h3><p>Add your first website above. Each site gets its own score history, checklist and weekly audit.</p></section>
      <div class="ws-grid" id="ws-grid"></div>"""
page('websites.html','Websites','Websites',ws,'websites.js','websites.html','Every website on your plan with its score, open fixes and weekly audit, plus add and remove.',back='')
_w=open(FE+'websites.html').read()
_w=_w.replace('seo-dashboard.html" class="nav-rail-item is-active"','seo-dashboard.html" class="nav-rail-item"').replace('href="websites.html" class="nav-rail-item"','href="websites.html" class="nav-rail-item is-active"')
open(FE+'websites.html','w').write(_w)

print('pages written')


# ---------------- Round 249: Billing and invoices ----------------
def _countries():
    return "".join(f'<option value="{c}">' for c in ["India","United States","United Kingdom","United Arab Emirates","Singapore","Australia","Canada","Germany","France","Saudi Arabia","Netherlands","Ireland","New Zealand"])
bl=f"""
      <div id="bl-status"></div>
      <div id="bl-need"></div>
      <div id="bl-done" hidden></div>
      <h2 class="ap-h">Choose a plan</h2>
      <div class="bl-toggle" role="group" aria-label="Billing period"><button type="button" data-bill="monthly">Monthly</button><button type="button" data-bill="annual">Annual <small>cheaper per month</small></button></div>
      <div class="bl-plans" id="bl-plans"></div>
      <label class="bl-trial" id="bl-trial" hidden><input type="checkbox" id="bl-trial-cb"> <span id="bl-trial-txt"></span></label>
      <div class="bl-grid">
        <section class="category-card bl-order" aria-labelledby="bl-h-order">
          <h3 class="us-h3" id="bl-h-order">Order summary</h3>
          <div id="bl-summary" aria-live="polite"></div>
          <div class="bl-coupon"><input id="bl-coupon" type="text" placeholder="Coupon code" autocomplete="off" aria-label="Coupon code" maxlength="40"><button type="button" class="logout-btn" id="bl-coupon-apply">Apply</button></div>
          <p id="bl-err" role="alert"></p>
          <p class="ft-note" id="bl-off" hidden>Online payments aren't switched on yet. Choosing a plan sends us a request and we'll activate it and send your invoice.</p>
          <button type="button" class="submit-btn bl-pay" id="bl-pay" disabled>Pay</button>
          <p class="bl-secure">Payments are processed by Razorpay (cards, UPI, netbanking, wallets). We never see or store your card details.</p>
        </section>
        <section class="category-card" aria-labelledby="bl-h-bd">
          <h3 class="us-h3" id="bl-h-bd">Billing details for your invoice</h3>
          <form id="bl-form" novalidate class="bl-form">
            <div class="field"><label for="bd-name">Name</label><input id="bd-name" autocomplete="name" maxlength="100"></div>
            <div class="field"><label for="bd-company">Company (optional)</label><input id="bd-company" autocomplete="organization" maxlength="120"></div>
            <div class="field"><label for="bd-address">Address</label><input id="bd-address" autocomplete="street-address" maxlength="300"></div>
            <div class="bl-row"><div class="field"><label for="bd-city">City</label><input id="bd-city" autocomplete="address-level2" maxlength="80"></div><div class="field"><label for="bd-state">State</label><input id="bd-state" autocomplete="address-level1" maxlength="80"></div></div>
            <div class="bl-row"><div class="field"><label for="bd-postal">Postal code</label><input id="bd-postal" autocomplete="postal-code" maxlength="20"></div><div class="field"><label for="bd-country">Country</label><input id="bd-country" list="bd-countries" autocomplete="country-name" maxlength="60"><datalist id="bd-countries">{_countries()}</datalist></div></div>
            <div class="bl-row"><div class="field"><label for="bd-gstin">GSTIN (optional)</label><input id="bd-gstin" maxlength="15" autocapitalize="characters" placeholder="22AAAAA0000A1Z5"></div><div class="field"><label for="bd-phone">Phone (optional)</label><input id="bd-phone" autocomplete="tel" maxlength="24"></div></div>
            <div class="ft-actions"><button type="submit" class="logout-btn" id="bd-save">Save details</button></div><div class="form-status" id="bd-status" role="status"></div>
          </form>
        </section>
      </div>
      <h2 class="ap-h">Invoices</h2>
      <div class="bl-invbar"><p class="bl-invsum" id="bl-invsum" aria-live="polite"></p><label class="bl-invf"><span class="sr-only">Filter invoices</span><select id="bl-invf" aria-label="Filter invoices"><option value="">All invoices</option><option value="paid">Paid</option><option value="refunded">Refunded</option></select></label></div>
      <div class="np-wrap"><table class="np pr"><thead><tr><th>Invoice</th><th>Date</th><th>Plan</th><th class="r">Total</th><th>Status</th><th class="r">Receipt</th></tr></thead><tbody id="bl-inv"></tbody></table></div>
      <p class="ft-note">Plans are prepaid for the period you choose and don't renew by themselves. Upgrading mid-period credits your unused time. Questions about a charge? Contact us with the invoice number.</p>"""
page('billing.html','Billing &amp; Invoices','Billing',bl,'billing.js','billing.html','Choose a plan, pay securely with Razorpay, and keep your invoices.',back=('subscription.html','← Subscription'))
inv="""
      <div class="inv-bar"><a class="logout-btn" href="billing.html">All invoices</a><button type="button" class="logout-btn" id="inv-print">Print</button><button type="button" class="submit-btn" id="inv-pdf">Download PDF</button></div>
      <div id="inv-doc" class="inv-doc" aria-live="polite"><p class="ft-note">Loading invoice…</p></div>"""
page('invoice.html','Invoice','Invoice',inv,'invoice.js','billing.html','',back=('billing.html','← Billing'))
_i=open(FE+'invoice.html').read()
_i=_i.replace('<script type="module" src="js/invoice.js','<script src="js/vendor/html2pdf.bundle.min.js?v='+str(ver)+'"></script>\n<script type="module" src="js/invoice.js',1)
open(FE+'invoice.html','w').write(_i)
