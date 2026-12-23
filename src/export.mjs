// drives headless Chrome over CDP and saves the GLB produced by the page
import {spawn} from 'node:child_process';import fs from 'node:fs';
const c=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--user-data-dir=/tmp/orsha_ch_cdp','--no-first-run','--enable-unsafe-swiftshader','--remote-debugging-port=9377','about:blank'],{stdio:'ignore'});
const S=ms=>new Promise(r=>setTimeout(r,ms));let t;for(let i=0;i<40&&!t;i++){await S(250);try{t=(await(await fetch('http://127.0.0.1:9377/json')).json()).find(x=>x.type==='page')}catch{}}
const w=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>w.onopen=r);let n=0;const P={};w.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)P[m.id]?.(m.result);else if(/exception/i.test(m.method))console.log(JSON.stringify(m.params).slice(0,400))};
const go=(method,params={})=>new Promise(r=>{P[++n]=r;w.send(JSON.stringify({id:n,method,params}))});
await go('Runtime.enable');await go('Page.navigate',{url:'file://'+process.cwd()+'/orsha-1778.html#export=1'});
let v;for(let i=0;i<80&&!v;i++){await S(500);v=(await go('Runtime.evaluate',{expression:"document.querySelector('#out')?.textContent||''",returnByValue:true})).result?.value}
if(v){fs.writeFileSync('orsha-1778.glb',Buffer.from(v,'base64'));console.log('saved',v.length)}else console.log('no output');c.kill();process.exit(v?0:1);
