// Rohdateien → logos.js: Rand abschneiden, auf höchstens 260×130 verkleinern, WebP
// Aufruf: node tools/logos.mjs <Ordner mit Rohdateien> [Ziel, sonst logos.js]
import { chromium } from "/opt/node22/lib/node_modules/playwright/index.mjs"; import fs from "fs";
const ROH = process.argv[2], ZIEL = process.argv[3] || new URL("../logos.js", import.meta.url).pathname;
const L=fs.readFileSync(new URL("logos.txt", import.meta.url),"utf8").trim().split("\n").map(z=>z.split("|"));const b=await chromium.launch(),p=await b.newPage();const out=[],fehlt=[];
for(const [k,a,f] of L){const ext=f.split(".").pop().toLowerCase(),d=`${ROH}/${k}.${ext}`;if(!fs.existsSync(d)||!fs.statSync(d).size){fehlt.push(k);continue;}
 let buf=fs.readFileSync(d);const mime={svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg"}[ext];
 const r=await p.evaluate(async([u,anteil])=>{const i=new Image();i.src=u;try{await i.decode()}catch(e){return null}
  const nw=i.naturalWidth||300,nh=i.naturalHeight||150,s=900/Math.max(nw,nh),W=Math.round(nw*s),H=Math.round(nh*s),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(i,0,0,W,H);
  const D=x.getImageData(0,0,W,H).data;let l=W,t=H,re=0,bo=0,hell=0,n=0;for(let y=0;y<H;y++)for(let q=0;q<W;q++){const o=(y*W+q)*4,al=D[o+3];if(al<16)continue;n++;if(D[o]>235&&D[o+1]>235&&D[o+2]>235){hell++;continue}l=Math.min(l,q);re=Math.max(re,q);t=Math.min(t,y);bo=Math.max(bo,y);}
  if(re<l)return{leer:1};const w=Math.round((re-l+1)*anteil),h=bo-t+1,f=Math.min(230/w,96/h),o=document.createElement("canvas");o.width=Math.round(w*f);o.height=Math.round(h*f);const z=o.getContext("2d");z.imageSmoothingQuality="high";z.drawImage(c,l,t,w,h,0,0,o.width,o.height);return{d:o.toDataURL("image/webp",.72)}},[`data:${mime};base64,${buf.toString("base64")}`,k==="auchan"?.54:1]) // Auchan ohne „| RETAIL“
;
 if(!r||r.leer){console.log("PROBLEM",k,r);continue;} out.push([a.split(", "),r.d,k]);}
fs.writeFileSync(ZIEL,"// Logos für Kundenkarten, erzeugt mit tools/logos.mjs aus tools/logos.txt (Quelle: Wikimedia Commons, Simple Icons, Webseiten der Geschäfte). Marken gehören ihren Inhabern.\nwindow.LOGOS = [\n"+out.map(([a,d])=>JSON.stringify([a,d])).join(",\n")+"\n];\n");
await p.setViewportSize({width:1200,height:300});await p.setContent(`<body style="margin:8px;background:#ddd;display:grid;grid-template-columns:repeat(8,1fr);gap:6px;font:12px sans-serif">${out.map(([a,d,k])=>`<div style="background:#fff;border-radius:8px;padding:8px;text-align:center"><div style="height:62px;display:flex;align-items:center;justify-content:center"><img src="${d}" style="max-width:100%;max-height:100%"></div>${k}</div>`).join("")}`);await p.screenshot({path:ROH+"/tafel.png",fullPage:true});await b.close();console.log(out.length,"Logos",fs.statSync(ZIEL).size,"Bytes, fehlen:",fehlt.join(" "));
