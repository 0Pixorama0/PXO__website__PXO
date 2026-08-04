/* Clicks every sidebar item in the hero mock and confirms the panel changes. */
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const CH="C:/Program Files/Google/Chrome/Application/chrome.exe", PORT=9410;
const p=spawn(CH,["--headless=new","--disable-gpu","--hide-scrollbars",`--remote-debugging-port=${PORT}`,"--user-data-dir=C:/Users/udesh/AppData/Local/Temp/claude/pxv","--window-size=1440,900","about:blank"],{stdio:"ignore"});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let u; for(let i=0;i<60;i++){try{const l=await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();const pg=l.find(t=>t.type==="page");if(pg){u=pg.webSocketDebuggerUrl;break}}catch{} await sleep(250)}
const ws=new WebSocket(u); await new Promise(r=>ws.onopen=r);
let id=0; const pend=new Map(); const errs=[];
ws.onmessage=e=>{const m=JSON.parse(e.data);
 if(m.id&&pend.has(m.id)){pend.get(m.id)(m.result);pend.delete(m.id)}
 if(m.method==="Runtime.exceptionThrown")errs.push(String(m.params.exceptionDetails.exception?.description||"").split("\n")[0]);
 if(m.method==="Log.entryAdded"&&m.params.entry.level==="error"&&!/favicon/.test(m.params.entry.text))errs.push(m.params.entry.text);};
const send=(me,pa={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method:me,params:pa}))});
const ev=async x=>(await send("Runtime.evaluate",{expression:x,returnByValue:true,awaitPromise:true})).result?.value;
await send("Runtime.enable"); await send("Log.enable"); await send("Page.enable");
await send("Page.navigate",{url:"http://127.0.0.1:3401/"}); await sleep(4000);

console.log("sidebar buttons :", await ev(`document.querySelectorAll('.mock__nav').length`));
console.log("logo has frame  :", await ev(`!!document.querySelector('.logo svg rect[stroke]')`), "(expected false)");
console.log("nav logo aspect :", await ev(`document.querySelector('.logo svg')?.getAttribute('viewBox')`));

for (const label of ["Analytics","Projects","AI Models","Security","Settings","Overview"]) {
  await ev(`[...document.querySelectorAll('.mock__nav')].find(b=>b.textContent.trim()==='${label}').click()`);
  await sleep(420);
  const active = await ev(`document.querySelector('.mock__nav.is-on')?.textContent.trim()`);
  const heading = await ev(`document.querySelector('.mock__hi')?.textContent`);
  const eyebrow = await ev(`document.querySelector('.mock__eyebrow')?.textContent`);
  console.log(`  ${label.padEnd(10)} -> active=${active === label ? "ok" : "FAIL("+active+")"}  eyebrow=${eyebrow}  heading="${heading}"`);
}
const {data}=await send("Page.captureScreenshot",{format:"png"});
writeFileSync("hero-new.png",Buffer.from(data,"base64"));
console.log("errors:", errs.length?[...new Set(errs)].join(" | "):"none");
ws.close(); p.kill(); process.exit(0);
