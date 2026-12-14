import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9700+width%100;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  check(`${width} title`,await ev(`document.title.includes("Langur BD")`));
  check(`${width} 6 tabs`,await ev(`document.querySelectorAll("#tabs button").length===6`));
  check(`${width} guide facts+timeline 11`,await ev(`document.querySelectorAll(".card .big").length===11`));
  check(`${width} hybrid fact`,await ev(`document.body.textContent.includes("Satchari")`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} species 3`,await ev(`document.querySelectorAll("#list .card").length===3`));
  await ev(`document.getElementById("q").value="capped";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} search filters to 1`,await ev(`document.querySelectorAll("#list .card").length===1`));
  await ev(`document.querySelectorAll("#tabs button")[2].click();document.getElementById("face").value="spectacles";document.getElementById("face").dispatchEvent(new Event("change"));document.getElementById("check").click()`);
  check(`${width} identify phayre first`,await ev(`document.querySelector("#res .card").textContent.includes("Phayre")`));
  await ev(`document.querySelectorAll("#tabs button")[3].click();document.getElementById("calcMixed").click()`);
  check(`${width} mixed calc 8.2`,await ev(`document.getElementById("mixedOut").textContent.includes("8.2")`));
  await ev(`document.querySelectorAll("#tabs button")[4].click();document.getElementById("place").value="Satchari";document.getElementById("add").click()`);
  check(`${width} log adds`,await ev(`document.querySelectorAll("#list .card").length>=1&&document.body.textContent.includes("Satchari")`));
  await ev(`document.querySelectorAll("#tabs button")[5].click()`);
  check(`${width} quiz 10`,await ev(`document.querySelectorAll(".q").length===10`));
  await ev(`document.getElementById("langBtn").click()`);
  check(`${width} bn toggle`,await ev(`document.body.textContent.includes("কুইজ")||document.body.textContent.includes("প্রশ্ন")`));
  check(`${width} no page errors`,errors.length===0);
  check(`${width} zero http requests`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} passed`);process.exit(fail?1:0);
