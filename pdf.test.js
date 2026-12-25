const fs=require("fs"),assert=require("assert");
const b64=(f)=>"data:text/javascript;base64,"+Buffer.from(f).toString("base64");
(async()=>{const fm=b64(fs.readFileSync(__dirname+"/../frontend/js/fix-meta.js","utf8"));
const src=fs.readFileSync(__dirname+"/../frontend/js/report-pdf-model.js","utf8").replace(/"\.\/fix-meta\.js\?v=\d+"/,JSON.stringify(fm));
const M=await import(b64(src));let p=0,f=0;const ck=(n,fn)=>{try{fn();p++}catch(e){f++;console.error("FAIL:",n,e.message)}};
const rep={url:"https://www.Example.com/",overallScore:71.4,completedAt:null,categories:[
 {name:"On-Page",score:78,findings:[{item:"Title <b>tag</b>",status:"pass",note:"OK ✓"},{item:"Alt text",status:"fail",note:"6 images — missing"}],recommendations:["Add alt text"]},
 {name:"Local",score:null,needsMoreData:true,findings:[]},{name:"Tech",score:40,findings:[{item:"HTTPS",status:"warn",note:"x"}]}],
 pageSpeed:{performanceScore:64,lcpMs:3100,clsScore:0.08},backlinks:{available:true,backlinks:4120,referringDomains:86},pages:Array.from({length:40},(_, i)=>({url:"https://example.com/"+i,title:"T",wordCount:10,status:200}))};
ck("pdfText maps and strips",()=>assert.strictEqual(M.pdfText("a “b” — ₹ <i>x</i>"),'a "b" - ? x'));
ck("hexToRgb falls back to the accent",()=>{assert.deepStrictEqual(M.hexToRgb("#ff8000"),[255,128,0]);assert.deepStrictEqual(M.hexToRgb("bad"),[53,99,233])});
const m=M.buildPdfModel(rep,{brand:{name:"Acme",whiteLabel:true},planItems:[{item:"Alt text",status:"fail",effort:"quick",note:"n",tip:"t",cats:["On-Page"],urls:["a","b"]}]});
ck("host without www",()=>assert.strictEqual(m.host,"example.com"));
ck("score rounded, tier",()=>{assert.strictEqual(m.score,71);assert.strictEqual(m.tier,"warn")});
ck("needs-more-data category has no score",()=>assert.strictEqual(m.cats[1].score,null));
ck("counts",()=>assert.deepStrictEqual(m.counts,{pass:1,warn:1,fail:1}));
ck("summary names strongest and weakest",()=>assert.ok(m.summary[0].includes("On-Page is the strongest")&&m.summary[0].includes("Tech needs the most")));
ck("plan item has effort time and url count",()=>{assert.strictEqual(m.plan[0].impact,"High impact");assert.strictEqual(m.plan[0].effort,"Quick");assert.strictEqual(m.plan[0].urls,2)});
ck("vitals graded",()=>{const l=m.speed.vitals.find(v=>v[0].startsWith("Largest"));assert.strictEqual(l[2],"warn");assert.strictEqual(m.speed.vitals.find(v=>v[0].startsWith("Cumul"))[2],"good")});
ck("links formatted",()=>assert.deepStrictEqual(m.links[0],["Backlinks","4,120"]));
ck("pages capped at 25",()=>assert.strictEqual(m.pages.length,25));
ck("no score when nothing scored",()=>{const e=M.buildPdfModel({url:"https://a.com",overallScore:50,categories:[{name:"x",score:null,needsMoreData:true,findings:[]}]});assert.strictEqual(e.score,null);assert.ok(/not enough data/.test(e.summary[0]))});
ck("change since last audit",()=>{const c=M.buildPdfModel(rep,{previous:{overallScore:60,categories:[{name:"On-Page",findings:[{item:"Alt text",status:"pass"}]}]}});assert.strictEqual(c.changes.delta,11);assert.ok(/up 11 points/.test(c.summary.join(" ")))});
ck("brand defaults",()=>{const d=M.buildPdfModel(rep,{});assert.strictEqual(d.brand.name,"SiteAudit");assert.strictEqual(d.brand.whiteLabel,false)});
const t=M.buildToolModel({title:"On-Page Checker",verdict:"Good",subtitle:"example.com",facts:[["Words","820"]],next:["Fix A"],sections:[{title:"Title",rows:[{level:"ok",text:"Title present"},{level:"bad",text:"No meta",fix:"Add one"},{text:"plain note"}]}]},{score:82,site:"example.com",brand:{name:"Acme",whiteLabel:true}});
ck("tool model counts and summary",()=>{assert.deepStrictEqual(t.counts,{pass:1,warn:0,fail:1});assert.ok(t.summary[0].includes("82/100")&&t.summary[0].includes("Good"));assert.strictEqual(t.host,"example.com")});
ck("tool model rows map levels",()=>{const r=t.sections[0].rows;assert.strictEqual(r[0].status,"pass");assert.strictEqual(r[1].status,"fail");assert.strictEqual(r[1].fix,"Add one");assert.strictEqual(r[2].plain,true)});
ck("tool model: site, else subtitle, else empty",()=>{assert.strictEqual(M.buildToolModel({title:"T",subtitle:"Sub",sections:[]},{}).host,"Sub");assert.strictEqual(M.buildToolModel({title:"T",sections:[]},{}).host,"")});
console.log(f?`FAIL ${f}`:`ALL PASS (${p})`);process.exit(f?1:0)})();
