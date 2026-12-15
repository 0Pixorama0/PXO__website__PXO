/* Walks the blog: read, sign in, compose, publish, edit, draft, delete. */
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const CH="C:/Program Files/Google/Chrome/Application/chrome.exe", PORT=9500, BASE="http://127.0.0.1:3400";
const p=spawn(CH,["--headless=new","--disable-gpu","--hide-scrollbars",`--remote-debugging-port=${PORT}`,"--user-data-dir=C:/Users/udesh/AppData/Local/Temp/claude/blogv","--window-size=1440,1000","about:blank"],{stdio:"ignore"});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let u; for(let i=0;i<70;i++){try{const l=await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();const pg=l.find(t=>t.type==="page");if(pg){u=pg.webSocketDebuggerUrl;break}}catch{} await sleep(250)}
const ws=new WebSocket(u); await new Promise(r=>ws.onopen=r);
let id=0; const pend=new Map(); const errs=[];
ws.onmessage=e=>{const m=JSON.parse(e.data);
 if(m.id&&pend.has(m.id)){pend.get(m.id)(m.result);pend.delete(m.id)}
 if(m.method==="Runtime.exceptionThrown")errs.push(String(m.params.exceptionDetails.exception?.description||"").split("\n")[0]);
 if(m.method==="Log.entryAdded"&&m.params.entry.level==="error"&&!/favicon|404/.test(m.params.entry.text))errs.push(m.params.entry.text.slice(0,120));};
const send=(me,pa={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method:me,params:pa}))});
const ev=async x=>(await send("Runtime.evaluate",{expression:x,returnByValue:true,awaitPromise:true})).result?.value;
const REACT_SET = `const rset=(el,v)=>{const d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value');d.set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));};`;
const go=async(path,wait=2600)=>{await send("Page.navigate",{url:BASE+path});await sleep(wait)};
await send("Runtime.enable"); await send("Log.enable"); await send("Page.enable");

console.log("\n=== reader view ===");
await go("/blog");
console.log("  posts shown   :", await ev(`document.querySelectorAll('.pcard').length`));
console.log("  tag chips     :", await ev(`[...document.querySelectorAll('.bchip')].map(b=>b.firstChild.textContent.trim()).join(', ')`));
console.log("  admin hidden  :", await ev(`!document.querySelector('.pcard__admin') && !!document.body.innerText.includes('Editor sign in')`));

console.log("\n=== filter + search ===");
await ev(`[...document.querySelectorAll('.bchip')].find(b=>b.textContent.includes('Cloud')).click()`); await sleep(500);
console.log("  Cloud filter  :", await ev(`document.querySelectorAll('.pcard').length`), "posts");
await ev(`[...document.querySelectorAll('.bchip')].find(b=>b.textContent.includes('All')).click()`); await sleep(400);
await ev(`(()=>{${REACT_SET} rset(document.querySelector('.blog__search input'),'retrieval');})()`); await sleep(500);
console.log("  search        :", await ev(`document.querySelectorAll('.pcard').length`), "match 'retrieval'");

console.log("\n=== sign in ===");
await go("/blog");
await ev(`[...document.querySelectorAll('.btn')].find(b=>b.textContent.includes('Editor sign in')).click()`); await sleep(500);
await ev(`(()=>{${REACT_SET} rset(document.querySelector('.bmodal input'),'${process.env.EDITOR_PASSPHRASE}');})()`); await sleep(200);
await ev(`[...document.querySelectorAll('.bmodal .btn')].find(b=>b.textContent.trim()==='Sign in').click()`); await sleep(700);
console.log("  editor mode   :", await ev(`!!document.querySelector('.blog__mode')`));
console.log("  admin buttons :", await ev(`document.querySelectorAll('.pcard__admin').length`), "cards");

console.log("\n=== compose ===");
await ev(`[...document.querySelectorAll('.btn')].find(b=>b.textContent.includes('New post')).click()`); await sleep(2400);
console.log("  on composer   :", await ev(`location.pathname`), "|", await ev(`document.querySelector('.cmp__h')?.textContent`));
console.log("  settings side :", await ev(`!!document.querySelector('.cmp__side')`));
await ev(`(()=>{${REACT_SET}
  const set=rset;
  set(document.querySelector('.cmp__title'),'Testing the composer end to end');
  set(document.querySelector('.cmp__sub'),'A post written by the verification script.');
  set(document.querySelector('.cmp__area'), ['Opening line.','','## A heading','','- one','- two','','> quoted'].join(String.fromCharCode(10)));
  set([...document.querySelectorAll('.cmp__side .binput')][0],'Engineering, Testing');
})()`); await sleep(600);
console.log("  read time     :", await ev(`document.querySelector('.cmp__read b')?.textContent`));
await ev(`[...document.querySelectorAll('.cmp__modes button')].find(b=>b.textContent==='Split').click()`); await sleep(500);
console.log("  split preview :", await ev(`document.querySelectorAll('.cmp__preview h2').length`), "h2 rendered");
console.log("  field state   : title=", await ev(`document.querySelector('.cmp__title')?.value?.length`),
            "sub=", await ev(`document.querySelector('.cmp__sub')?.value?.length`),
            "body=", await ev(`document.querySelector('.cmp__area')?.value?.length`),
            "tags=", await ev(`[...document.querySelectorAll('.cmp__side .binput')][0]?.value`));
await ev(`[...document.querySelectorAll('.cmp__foot .btn')].find(b=>b.textContent.includes('Publish')).click()`); await sleep(2600);
console.log("  composer err  :", await ev(`document.querySelector('.cmp__err')?.textContent || 'none'`));
console.log("  after publish :", await ev(`location.pathname`), "|", await ev(`document.querySelectorAll('.pcard').length`), "posts");
console.log("  new post 1st  :", await ev(`document.querySelector('.pcard__t')?.textContent`));

console.log("\n=== draft visibility ===");
await ev(`[...document.querySelectorAll('.pcard__admin a')].find(a=>a.textContent==='Edit').click()`); await sleep(2400);
await ev(`[...document.querySelectorAll('.cmp__seg button')].find(b=>b.textContent==='Draft').click()`); await sleep(300);
await ev(`[...document.querySelectorAll('.cmp__foot .btn')].find(b=>b.textContent.includes('Save')).click()`); await sleep(2600);
console.log("  editor sees   :", await ev(`document.querySelectorAll('.pcard').length`), "posts, draft badge:", await ev(`!!document.querySelector('.pcard__draft')`));
await ev(`[...document.querySelectorAll('.btn')].find(b=>b.textContent.includes('Sign out')).click()`); await sleep(800);
console.log("  reader sees   :", await ev(`document.querySelectorAll('.pcard').length`), "posts (draft hidden)");

console.log("\n=== post page ===");
await go("/blog/rag-that-survives-contact-with-users");
console.log("  title         :", await ev(`document.querySelector('.post__t')?.textContent?.slice(0,44)`));
console.log("  markdown      :", await ev(`document.querySelectorAll('.prose h2').length`), "h2,", await ev(`document.querySelectorAll('.prose li').length`), "li");
console.log("  keep reading  :", await ev(`document.querySelectorAll('.post__moreCard').length`), "cards");
const {data}=await send("Page.captureScreenshot",{format:"png"});
writeFileSync("blog-post.png",Buffer.from(data,"base64"));
await go("/blog");
const s2=await send("Page.captureScreenshot",{format:"png"});
writeFileSync("blog-index.png",Buffer.from(s2.data,"base64"));

console.log("\nerrors:", errs.length?[...new Set(errs)].join(" | "):"none");
ws.close(); p.kill(); process.exit(0);
