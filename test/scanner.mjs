// node test/scanner.mjs — Scanner im Browser mit Kamera-Attrappe: Chromium spielt ein Bild mit einem
// EAN-13-Strichcode als Kamera ab, der echte Leser (vendor/, zxing-cpp als WebAssembly) liest es,
// Open Food Facts & Co. sind nachgebaut. Prüft Lesen, zweite Datenbank, Katalogname, Marke als Notiz,
// gemerkten Code und dass die Kamera beim zweiten Scan nicht neu geöffnet wird. Rückgabewert 1 bei Fehler.
// --gegenprobe: Prüfziffer im Bild falsch → darf nichts lesen.
import { createServer } from "node:http";
import { readFile, writeFile, mkdtemp } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { chromium } from "/opt/node22/lib/node_modules/playwright/index.mjs";

const GEGEN = process.argv.includes("--gegenprobe");
const WURZEL = fileURLToPath(new URL("..", import.meta.url));
const html = readFileSync(join(WURZEL, "index.html"), "utf8");
const ctx = vm.createContext({});
vm.runInContext(html.slice(html.indexOf("/* ===================== Logik"), html.indexOf("/* ===================== Oberfläche")) + ";globalThis.__L={ean13Muster};", ctx);
const CODE = "4006381333931";

// Kamerabild: 1280×720, weiß, Strichcode in der Mitte (dort, wo der Rahmen liegt), als Y4M
const B = 1280, H = 720, Y = Buffer.alloc(B * H, 235);
let muster = ctx.__L.ean13Muster(CODE);
if (GEGEN) muster = muster.slice(0, 50) + [...muster.slice(50, 57)].map(c => c === "1" ? "0" : "1").join("") + muster.slice(57);   // eine Ziffer kaputt
const skala = 3, x0 = Math.round(B / 2 - muster.length * skala / 2);
for (let x = 0; x < muster.length; x++) if (muster[x] === "1") for (let s = 0; s < skala; s++) for (let y = 250; y < 400; y++) Y[y * B + x0 + x * skala + s] = 16;
const UV = Buffer.alloc(B * H / 2, 128);
const ordner = await mkdtemp(join(tmpdir(), "scan-"));
const y4m = join(ordner, "kamera.y4m");
const bild = Buffer.concat([Buffer.from("FRAME\n"), Y, UV]);
await writeFile(y4m, Buffer.concat([Buffer.from(`YUV4MPEG2 W${B} H${H} F10:1 Ip A1:1 C420jpeg\n`), bild, bild]));

const TYPEN = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".png": "image/png", ".webmanifest": "application/manifest+json", ".json": "application/json", ".wasm": "application/wasm" };
const server = createServer(async (req, res) => {
  const pfad = new URL(req.url, "http://x").pathname.replace(/^\/$/, "/index.html");
  try {
    let inhalt = await readFile(join(WURZEL, pfad));
    if (pfad === "/index.html") inhalt = Buffer.from(inhalt.toString().replace(/const WORKER_URL = ".*?";/, 'const WORKER_URL = "";'));
    res.writeHead(200, { "content-type": TYPEN[extname(pfad)] || "application/octet-stream" }); res.end(inhalt);
  } catch (e) { res.writeHead(404); res.end(); }
});
await new Promise(ok => server.listen(0, ok));

let fehler = 0, n = 0;
const ok = (b, was) => { n++; if (!b) { fehler++; console.log("✗", was); } else if (process.argv.includes("-v")) console.log("✓", was); };
const browser = await chromium.launch({ args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--use-file-for-fake-video-capture=" + y4m] });
const kontext = await browser.newContext({ viewport: { width: 390, height: 844 }, permissions: ["camera"] });
const p = await kontext.newPage();
const konsole = [];
p.on("console", m => { if (m.type() === "error" && !/favicon|Failed to load resource/.test(m.text())) konsole.push(m.text()); });
p.on("pageerror", e => konsole.push(e.message));
await p.addInitScript(() => {   // zählt, wie oft die Kamera geöffnet wird
  window.__kamera = 0;
  const alt = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  navigator.mediaDevices.getUserMedia = c => { window.__kamera++; window.__wunsch = c; return alt(c); };
});
const gefragt = [];
await p.route(/open(food|beauty|products|petfood)facts\.org/, (route) => {
  const u = route.request().url(); gefragt.push(new URL(u).host);
  const hier = /openbeautyfacts/.test(u) && u.includes(CODE);
  route.fulfill({ status: hier ? 200 : 404, contentType: "application/json", headers: { "access-control-allow-origin": "*" },
    body: JSON.stringify(hier ? { status: 1, product: { product_name_de: "Kinder Zahnpasta Erdbeere", brands: "Elmex, Colgate-Palmolive", categories_tags: ["en:toothpastes"] } } : { status: 0 }) });
});
await p.goto(`http://localhost:${server.address().port}/`);

await p.click("[data-act=scanArtikel]");
ok(await p.locator("#scanner .strich").isVisible(), "grüner Strich läuft");
if (process.argv.includes("--bild")) { await p.waitForTimeout(600); await p.screenshot({ path: process.argv[process.argv.indexOf("--bild") + 1] }); }
const wunsch = await p.evaluate(() => window.__wunsch);
ok(wunsch && wunsch.video.width.ideal === 1280 && wunsch.video.height.ideal === 720, "Kamera mit 1280×720 angefragt");
const gelesen = await p.waitForSelector("#blatt #sName", { timeout: GEGEN ? 6000 : 15000 }).then(() => true, () => false);
ok(gelesen, "Strichcode gelesen und Blatt offen");
if (gelesen) {
  ok(!(await p.locator("#scanner").isVisible()), "Scanner zu");
  ok((await p.textContent("#blatt .status")).includes("Open Beauty Facts"), "in der zweiten Datenbank gefunden: " + await p.textContent("#blatt .status"));
  ok(gefragt[0] === "world.openfoodfacts.org" && gefragt.length === 4, "erst Open Food Facts, dann die drei anderen: " + gefragt.join(", "));
  ok(await p.inputValue("#sName") === "Zännseef", "Katalogname (luxemburgisch) statt Markenname: " + await p.inputValue("#sName"));
  ok(await p.inputValue("#sNotiz") === "Elmex Kinder Zahnpasta Erdbeere", "Marke und voller Name als Notiz: " + await p.inputValue("#sNotiz"));
  await p.click("[data-act=scanEintragen]");
  ok((await p.locator("#koerper .zeile .name").allInnerTexts()).some(t => t.includes("Zännseef")), "eingetragen");
  // zweiter Scan: Code bekannt, Kamera noch offen
  await p.click("[data-act=scanArtikel]");
  await p.waitForFunction(() => !document.querySelector("#scanner").classList.contains("da"), null, { timeout: 15000 }).catch(() => {});
  ok((await p.textContent("#toast")).includes("opgeschriwwen"), "gemerkter Code direkt eingetragen");
  ok(await p.evaluate(() => window.__kamera) === 1, "Kamera nicht neu geöffnet (iPhone fragt sonst jedes Mal)");
}
// Nummer tippen
if (await p.locator("#scanner").isVisible()) await p.click("[data-act=scanZu]");
p.once("dialog", d => d.accept("4006381 333931"));
await p.click("[data-act=scanArtikel]");
await p.click("[data-act=scanTippen]").catch(() => {});
await p.waitForTimeout(500);
ok(!(await p.locator("#scanner").isVisible()), "Nummer tippen schließt den Scanner");

// Kundenkarte scannen: Art der echten Karte wird gemerkt (vom Nutzer, 17.12.2026)
if (await p.locator("#blatt.da, #blatt.offen").count()) await p.click("#blatt [data-act=blattZu]").catch(() => {});
await p.evaluate(() => { E.tab = "karten"; render(); });
await p.click("[data-act=karteNeu]");
await p.click("#kFormat [data-w=code128]");
await p.click("[data-act=scanKarte]");
await p.waitForFunction(() => document.getElementById("kNummer").value.length > 0, null, { timeout: 15000 }).catch(() => {});
ok(await p.inputValue("#kNummer") === CODE, "Kartennummer gescannt: " + await p.inputValue("#kNummer"));
ok(await p.locator("#kFormat .chip.an[data-w=ean13]").count() === 1, "Art EAN-13 von der Karte übernommen (vorher Code 128 gewählt)");
ok((await p.textContent("#toast")).includes("EAN-13 erkannt"), "Meldung nennt die Art");

ok(!konsole.length, "keine Fehler in der Konsole: " + konsole.join(" | "));
await browser.close();
server.close();
console.log(`${n - fehler}/${n} in Ordnung`);
if (GEGEN) { console.log(fehler ? "Gegenprobe: schlägt an ✓" : "Gegenprobe: schlägt NICHT an ✗"); process.exit(fehler ? 0 : 1); }
process.exit(fehler ? 1 : 0);
