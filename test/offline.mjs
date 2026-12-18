// node test/offline.mjs — Service Worker: App lädt ohne Netz und in einem Netz, das hängt (WLAN ohne Anmeldung).
// Vom Nutzer, 18.12.2026: in Deutschland ohne Netz lud die App nicht. Rückgabewert 1 bei Fehler.
// --gegenprobe: alter SW ohne Zeitgrenze → „hängendes Netz“ muss scheitern.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "/opt/node22/lib/node_modules/playwright/index.mjs";

const GEGEN = process.argv.includes("--gegenprobe");
const WURZEL = fileURLToPath(new URL("..", import.meta.url));
const TYPEN = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".png": "image/png", ".webmanifest": "application/manifest+json" };
let haengen = false;
const server = createServer(async (req, res) => {
  if (haengen) return;                       // antwortet nie, wie ein WLAN vor der Anmeldung
  const pfad = new URL(req.url, "http://x").pathname.replace(/\/$/, "/index.html");
  try {
    let inhalt = await readFile(join(WURZEL, pfad));
    if (pfad === "/index.html") inhalt = Buffer.from(inhalt.toString()
      .replace(/const WORKER_URL = ".*?";/, 'const WORKER_URL = "";')
      .replace('location.protocol === "https:"', 'true'));   // localhost ist für Service Worker sicher genug
    if (pfad === "/sw.js" && GEGEN) inhalt = Buffer.from(inhalt.toString().replace("const WARTEN_MS = 3000;", "const WARTEN_MS = 1e9;"));
    res.writeHead(200, { "content-type": TYPEN[extname(pfad)] || "application/octet-stream" }); res.end(inhalt);
  } catch (e) { res.writeHead(404); res.end(); }
});
await new Promise(ok => server.listen(0, ok));
const BASIS = `http://localhost:${server.address().port}/`;

let fehler = 0, n = 0;
const ok = (b, was) => { n++; if (!b) { fehler++; console.log("✗", was); } else if (process.argv.includes("-v")) console.log("✓", was); };
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const p = await ctx.newPage();
await p.goto(BASIS);
await p.evaluate(() => navigator.serviceWorker.ready);
await p.reload();                                        // jetzt vom Service Worker gesteuert, Dateien im Speicher
ok(await p.evaluate(() => !!navigator.serviceWorker.controller), "Service Worker steuert die Seite");
await p.waitForTimeout(500);

// 1) Netz hängt
haengen = true;
let t0 = Date.now();
const geladen = await p.goto(BASIS, { timeout: 8000, waitUntil: "domcontentloaded" }).then(() => true, () => false);
const dauer = Date.now() - t0;
ok(geladen && dauer < 6000, `hängendes Netz: App lädt aus dem Speicher (${dauer} ms)`);
if (geladen) ok(await p.locator("#app, #start").first().count() === 1 && (await p.content()).includes("FASSUNG"), "es ist die App");

// 2) gar kein Netz
haengen = false;
await p.waitForTimeout(15500);                           // die 15 s „Netz hing eben“ ablaufen lassen
await ctx.setOffline(true);
t0 = Date.now();
const offline = await p.goto(BASIS, { timeout: 8000, waitUntil: "domcontentloaded" }).then(() => true, () => false);
ok(offline && Date.now() - t0 < 4500, `ohne Netz: App lädt spätestens nach 3 s (${Date.now() - t0} ms)`);
ok(offline && await p.evaluate(() => typeof qrcode === "function" && typeof KATALOG !== "undefined"), "Katalog und QR-Zeichner auch ohne Netz da");
await ctx.setOffline(false);

server.closeAllConnections(); await browser.close(); server.close();
console.log(`${n - fehler}/${n} in Ordnung`);
process.exit(fehler ? 1 : 0);
