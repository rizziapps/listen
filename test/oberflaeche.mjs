// node test/oberflaeche.mjs — Browser (Playwright, 390 px): zwei Handys gegen den echten Worker-Code
// auf nachgebautem D1, offline, Gerät verbinden, Karten, ohne Server. Rückgabewert 1 bei Fehler.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "/opt/node22/lib/node_modules/playwright/index.mjs";
import { fakeD1 } from "./d1.mjs";
import worker from "../worker/worker.js";

const GEGEN = process.argv.includes("--gegenprobe");
const BILDER = process.argv.includes("--bilder") ? process.argv[process.argv.indexOf("--bilder") + 1] : "";
const WURZEL = fileURLToPath(new URL("..", import.meta.url));
const env = { DB: fakeD1() };
let mitServer = true;
const TYPEN = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".png": "image/png", ".webmanifest": "application/manifest+json", ".json": "application/json" };
const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname.startsWith("/api/")) {
    const body = await new Promise(ok => { let b = ""; req.on("data", c => b += c); req.on("end", () => ok(b)); });
    const r = await worker.fetch(new Request("http://x" + url.pathname, { method: req.method, body: req.method === "POST" ? body : undefined }), env);
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(await r.text()); return;
  }
  const pfad = url.pathname === "/" ? "/index.html" : url.pathname;
  try {
    let inhalt = await readFile(join(WURZEL, pfad));
    if (pfad === "/index.html" && GEGEN) inhalt = Buffer.from(inhalt.toString().replace("if (t[k] !== undefined && at < t[k]) continue;", "if (t[k] !== undefined && at > t[k]) continue;").replace("if (!aus[id]) delete E.aus[id];", "E.aus = {};"));
    // Nie den echten Worker: mit Server der Worker-Code hier im Test, sonst ohne Server
    if (pfad === "/index.html") inhalt = Buffer.from(inhalt.toString().replace(/const WORKER_URL = ".*?";/, `const WORKER_URL = "${mitServer ? "http://localhost:" + server.address().port : ""}";`));
    res.writeHead(200, { "content-type": TYPEN[extname(pfad)] || "application/octet-stream" }); res.end(inhalt);
  } catch (e) { res.writeHead(404); res.end(); }
});
await new Promise(ok => server.listen(0, ok));
const BASIS = `http://localhost:${server.address().port}/`;

let fehler = 0, n = 0;
const ok = (b, was) => { n++; if (!b) { fehler++; console.log("✗", was); } else if (process.argv.includes("-v")) console.log("✓", was); };
const browser = await chromium.launch();
const konsole = [];
async function handy(name) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  p.on("console", m => { if (m.type() === "error" && !/favicon|Failed to load resource.*404|ERR_INTERNET_DISCONNECTED/.test(m.text())) konsole.push(name + ": " + m.text()); });
  p.on("pageerror", e => konsole.push(name + ": " + e.message));
  p.on("dialog", d => d.accept(p.__antwort || ""));
  p.ctx = ctx;
  return p;
}
const sync = p => p.evaluate(async () => { while (SYNC.laeuft) await new Promise(r => setTimeout(r, 20)); await abgleichen(); });   // sonst kehrt abgleichen() sofort zurück
const texte = async (p, sel) => (await p.locator(sel).allInnerTexts()).map(t => t.trim());
const namen = p => texte(p, "#koerper .zeile .name");
async function tippen(p, text) { await p.click("#neu"); await p.locator("#neu").pressSequentially(text, { delay: 5 }); await p.keyboard.press("Enter"); }

// ---------- Handy A: Laurent legt an ----------
const A = await handy("A");
await A.goto(BASIS);
ok(await A.locator("#start").isVisible(), "Startseite beim ersten Öffnen");
await A.locator("#startName").pressSequentially("Laurent");
await A.click("[data-act=startLos]");
await A.waitForSelector("#app h1");
ok((await A.textContent("#app h1")).includes("Akafen"), "nach dem Start: Einkaufen");
ok(await A.locator("#startSafari").count() === 1, "Safari-Hinweis vorhanden");

// Tippen, während der Abgleich neu zeichnet: Feld behält Text und Fokus
await A.click("#neu");
for (const c of "2 l Milch, Gromp") { await A.keyboard.type(c); await sync(A); }
ok(await A.inputValue("#neu") === "2 l Milch, Gromp", "Text bleibt beim Neuzeichnen");
ok(await A.evaluate(() => document.activeElement.id) === "neu", "Fokus bleibt");
ok((await texte(A, "#vorschlag .vzeile")).some(t => /^\P{L}*Gromperen\b/u.test(t)), "Vorschlag Luxemburgisch (wie in der Vorlage Wochenakaf)");
await A.locator("#vorschlag .vzeile", { hasText: /^\P{L}*Gromperen/u }).first().click();
ok(await A.evaluate(() => document.activeElement.id) === "neu", "nach Vorschlag weitertippen");
// Ganz getippt bleibt der Vorschlag stehen (vom Nutzer, 16.12.2026: „Seef“ verschwand beim letzten Buchstaben)
await A.keyboard.type("Seef");
{ const vz = await texte(A, "#vorschlag .vzeile");
  ok(vz.some(t => /^\P{L}*Seef\b/u.test(t)) && !vz.some(t => t.includes("opschreiwen")), "ganz getippt: Vorschlag bleibt, ohne doppelte Eintragen-Zeile: " + vz.join(" | ")); }
await A.locator("#neu").fill(""); await A.keyboard.type("x");  await A.keyboard.press("Backspace");
let nm = await namen(A);
ok(nm.includes("Milch") && nm.includes("Gromperen"), "Milch und Gromperen eingetragen: " + nm);
ok((await A.textContent("#koerper")).includes("2 l"), "Menge erkannt");
await tippen(A, "Kartoffeln");
ok((await A.textContent("#toastText")).includes("Steet schonn drop: Gromper"), "Doppelt über Sprachen erkannt");
await tippen(A, "Zahnpasta, Brot");
await A.click("[data-act=eingabeZu]");

// Artikel-Blatt: Laden DM → Block „Bei DM“, Laden wird gemerkt
await A.click("#koerper .zeile:has-text('Zahnpasta') .name");
await A.waitForSelector("#blatt #bLaden");
await A.click("#bLaden [data-w=DM]");
await A.click("#bEile [data-w=dringend]");
await A.click("#blatt [data-act=blattZu]");
ok((await A.textContent("#koerper")).includes("Bei DM"), "Block Bei DM");
ok((await texte(A, ".abschnitt.rot")).length === 1, "Dringend oben");
await A.click("#koerper .zeile:has-text('Brot') .haken");
ok(await A.locator("#unten [data-act=fertig]").isVisible(), "Fertig-Knopf");
await A.click("#unten [data-act=fertig]");
ok(!(await namen(A)).includes("Brot"), "Fertig räumt weg");
await A.click("#koerper .zeile:has-text('Zahnpasta') .name");
await A.click("[data-act=artikelWeg]");
await tippen(A, "Zahnpasta");
await A.click("[data-act=eingabeZu]");
ok((await A.textContent("#koerper")).includes("Bei DM"), "Laden je Produkt gemerkt");
ok((await A.textContent("[data-block='laden:DM'] .abtkopf")).includes("Drogerie"), "Bei DM nach Abteilung unterteilt");
if (!(await A.$eval("[data-block='laden:DM']", d => d.open))) await A.click("[data-block='laden:DM'] summary");
await A.click("[data-block='laden:DM'] .zeile:has-text('Zahnpasta') .name");
await A.click("#bEile [data-w=irgendwann]");
await A.click("#blatt [data-act=blattZu]");
ok((await A.textContent("[data-block='laden:DM'] .zeile:has-text('Zahnpasta')")).includes("bei Geleeënheet"), "Bei DM: graues Schildchen bei Gelegenheit");
// Laden-Block: bleibt offen (auch nach Neuaufbau), nach 6 h zu (vom Nutzer, 16.12.2026)
const dmOffen = () => A.$eval("[data-block='laden:DM']", d => d.open);
await A.evaluate(() => render());
ok(await dmOffen(), "Bei DM bleibt offen");
await A.evaluate(() => { E.offen["laden:DM"] = Date.now() - 7 * 3600e3; render(); });
ok(!(await dmOffen()), "Bei DM nach 6 h von selbst zu");
await A.click("[data-block='laden:DM'] summary");
ok(await dmOffen(), "wieder aufklappbar");
const dmIds = await A.$$eval("[data-block='laden:DM'] .zeile:not(.weg)", z => z.map(x => x.dataset.id));
for (const id of dmIds) { if (!(await dmOffen())) break; await A.click(`[data-block='laden:DM'] .zeile[data-id='${id}'] .haken`); }
ok(dmIds.length > 0 && !(await dmOffen()), "letzter Artikel bei DM abgehakt → Block zu");
await A.click("[data-block='laden:DM'] summary");
ok(await dmOffen(), "danach wieder aufklappbar (Haken zurücknehmen)");
for (const id of dmIds) await A.click(`[data-block='laden:DM'] .zeile[data-id='${id}'] .haken`);
ok(await dmOffen() && (await A.$$eval("[data-block='laden:DM'] .zeile.weg", z => z.length)) === 0, "Haken zurückgenommen, Block bleibt offen");
// Eigenes Wort schon vorgeschlagen, solange es auf der Liste steht; „jogurt“ findet auch Trinkjoghurt (vom Nutzer, 16.12.2026)
await tippen(A, "Äerdbiersjogurt");
await A.click("#neu"); await A.fill("#neu", ""); await A.locator("#neu").pressSequentially("jogurt");
{ const vz = (await A.textContent("#vorschlag")); ok(vz.includes("Äerdbiersjogurt") && vz.includes("steet schonn drop"), "eigenes Wort auf der Liste wird vorgeschlagen"); ok(vz.includes("Trinkjoghurt"), "„jogurt“ findet Trinkjoghurt"); }
await A.fill("#neu", ""); await A.click("[data-act=eingabeZu]");
await A.click("[data-block='laden:DM'] .zeile:has-text('Zahnpasta') .name");
await A.click("#bEile [data-w=normal]");
await A.click("#blatt [data-act=blattZu]");
// Schnellleiste nach dem Eintragen (vom Nutzer, 16.12.2026)
await tippen(A, "Zucker");
ok((await A.textContent("#vorschlag .schnell")).includes("Zucker"), "Schnellleiste für den eben eingetragenen");
await A.click("#vorschlag .schnell [data-act=menge][data-w='1']");
await A.click("#vorschlag .schnell [data-act=einheit][data-w=kg]");
await A.click("#vorschlag .schnell [data-act=eile][data-w=dringend]");
ok(await A.evaluate(() => document.activeElement.id) === "neu", "Tastatur bleibt (Fokus im Feld)");
const zucker = await A.evaluate(() => Object.values(D.ents.artikel).find(a => a.name === "Zucker" && !a.geloescht));
ok(zucker && zucker.menge === "2 kg" && zucker.eile === "dringend", "Menge und dringend aus der Leiste: " + JSON.stringify(zucker && [zucker.menge, zucker.eile]));
if (BILDER) await A.screenshot({ path: BILDER + "/7-schnell.png" });
await tippen(A, "Salz");
ok((await A.textContent("#vorschlag .schnell")).includes("Salz") && !(await A.textContent("#vorschlag .schnell")).includes("Zucker"), "Leiste gilt für den nächsten");
await A.click("#vorschlag .schnell [data-act=schnellMehr]");
ok(await A.evaluate(() => document.body.classList.contains("offen") && BLATT.art === "artikel"), "„mehr …“ öffnet das Blatt");
await A.click("#blatt [data-act=blattZu]");
await A.click("[data-act=eingabeZu]");
ok(!(await A.locator("#vorschlag .schnell").count()), "Fertig: Leiste weg");
// Notiz bleibt, auch wenn „change“ nicht kommt (iPhone) — gespeichert beim Schließen (vom Nutzer, 16.12.2026)
await A.click("#koerper .zeile:has-text('Salz') .name");
await A.evaluate(() => { document.getElementById("bNotiz").value = "die mit Fluor"; });
await A.click("#blatt .blattx");
ok((await A.textContent("#koerper .zeile:has-text('Salz')")).includes("die mit Fluor"), "Notiz steht unter dem Artikel");
// Nach links wischen = löschen, mit Rückgängig (vom Nutzer, 16.12.2026)
const wischZeile = (name, dx, dy = 0) => A.evaluate(([name, dx, dy]) => {
  const z = [...document.querySelectorAll("#koerper .zeile")].find(x => x.querySelector(".name").textContent === name);
  const t = (x, y) => new Touch({ identifier: 2, target: z, clientX: x, clientY: y });
  z.dispatchEvent(new TouchEvent("touchstart", { touches: [t(300, 400)], bubbles: true }));
  for (let i = 1; i <= 5; i++) z.dispatchEvent(new TouchEvent("touchmove", { touches: [t(300 + dx * i / 5, 400 + dy * i / 5)], bubbles: true, cancelable: true }));
  z.dispatchEvent(new TouchEvent("touchend", { touches: [], bubbles: true }));
}, [name, dx, dy]);
await wischZeile("Salz", -60);
await A.waitForTimeout(300);
ok((await namen(A)).includes("Salz"), "kurz gewischt: bleibt");
await wischZeile("Salz", -40, 120);
await A.waitForTimeout(300);
ok((await namen(A)).includes("Salz"), "senkrecht: bleibt (scrollen)");
await wischZeile("Salz", -220);
await A.waitForTimeout(400);
ok(!(await namen(A)).includes("Salz"), "nach links gewischt: weg");
ok((await A.textContent("#toastText")).includes("Ewechgeholl"), "Meldung mit Rückgängig");
await A.click("#toast button");
ok((await namen(A)).includes("Salz"), "Rückgängig holt es zurück");
ok(!(await A.evaluate(() => document.body.classList.contains("offen"))), "Wischen öffnet kein Blatt");

// ---------- Einladung → Handy B ----------
await A.click("nav [data-tab=mehr]");
await A.click("[data-act=einladen]");
const code = (await A.textContent("#blatt .code")).trim();
ok(/^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code), "Einladungscode " + code);
await A.click("#blatt [data-act=blattZu]");
const B = await handy("B");
await B.goto(BASIS + "?code=" + code.replace("-", ""));
ok(await B.inputValue("#startCode") === code.replace("-", ""), "Code aus dem Link");
await B.locator("#startName").pressSequentially("Anna");
await B.click("[data-act=startLos]");
await B.waitForSelector("#app h1");
await sync(B);
nm = await namen(B);
ok(nm.includes("Milch") && nm.includes("Gromperen"), "Anna sieht die gemeinsame Liste: " + nm);
await sync(A);
ok((await A.textContent("#koerper")).includes("Anna"), "Laurent sieht Anna im Haushalt");
// Läden mit ＋ und ✕ (vom Nutzer, 16.12.2026)
A.__antwort = "Biocoop";
await A.click("[data-act=ladenPlus]");
A.__antwort = "";
ok((await texte(A, "[data-act=ladenWeg]")).some(t => t.startsWith("Biocoop")), "Laden mit ＋ dazu");
await A.click("[data-act=ladenWeg][data-w=Biocoop]");
ok(!(await texte(A, "[data-act=ladenWeg]")).some(t => t.startsWith("Biocoop")) && (await texte(A, "[data-act=ladenWeg]")).some(t => t.startsWith("Cactus")), "✕ nimmt nur diesen weg");

// B trägt ein → A sieht es mit „von Anna“
await tippen(B, "Windeln");
await B.click("[data-act=eingabeZu]");
await sync(B); await sync(A);
await A.click("nav [data-tab=einkaufen]");
ok((await A.textContent("#koerper .zeile:has-text('Windeln')")).includes("vun Anna"), "von Anna");

// Private Liste bei A
await A.click("nav [data-tab=listen]");
await A.click("[data-act=listeNeu]");
await A.locator("#lName").pressSequentially("Geschenke");
await A.check("#lPrivat");
await A.click("[data-act=listeSpeichern]");
await tippen(A, "Parfum");
await A.click("[data-act=eingabeZu]");
await sync(A); await sync(B);
await B.click("nav [data-tab=listen]");
ok(!(await B.textContent("#koerper")).includes("Geschenke"), "private Liste bei Anna unsichtbar");
await B.click("nav [data-tab=einkaufen]");
ok(!(await B.textContent("#koerper")).includes("Parfum"), "privater Artikel bei Anna unsichtbar");

// Blatt schließen: nach unten wischen und ✕ (vom Nutzer, 16.12.2026: neue Liste ließ sich nicht wegwischen)
await A.click("nav [data-tab=listen]");
await A.click("[data-act=listenZurueck]", { timeout: 800 }).catch(() => {});
await A.click("[data-act=listeNeu]");
const wisch = (dy) => A.evaluate(dy => {
  const b = document.getElementById("blatt"), t = y => new Touch({ identifier: 1, target: b, clientX: 200, clientY: y });
  b.dispatchEvent(new TouchEvent("touchstart", { touches: [t(300)], bubbles: true }));
  b.dispatchEvent(new TouchEvent("touchmove", { touches: [t(300 + dy)], bubbles: true, cancelable: true }));
  b.dispatchEvent(new TouchEvent("touchend", { touches: [], bubbles: true }));
  return document.body.classList.contains("offen");
}, dy);
ok(await wisch(40) === true, "kurz gewischt: Blatt bleibt");
ok(await wisch(160) === false, "nach unten gewischt: Blatt zu");
ok(!(await texte(A, ".listzeile .name")).includes(""), "keine leere Liste angelegt");
await A.click("[data-act=listeNeu]");
await A.click("#blatt .blattx");
ok(!(await A.evaluate(() => document.body.classList.contains("offen"))), "✕ schließt");

// Fertige Listen stehen von Anfang an da, je einmal, auch bei Anna (vom Nutzer, 16.12.2026)
await sync(A); await sync(B); await sync(A);
const lnamen = async p => (await texte(p, ".listzeile .name"));
ok((await lnamen(A)).filter(n => ["Wochenakaf", "Vakanz", "Grillowend"].includes(n)).length === 3, "drei fertige Listen da: " + (await lnamen(A)));
await B.click("nav [data-tab=listen]");
ok((await lnamen(B)).filter(n => ["Wochenakaf", "Vakanz", "Grillowend"].includes(n)).length === 3, "bei Anna dieselben, nicht doppelt: " + (await lnamen(B)));
await B.click("nav [data-tab=einkaufen]");
await A.click(".listzeile:has-text('Grillowend')");
ok((await namen(A)).includes("Holzkuel") && (await namen(A)).length >= 15, "Grillowend mit Einträgen (luxemburgisch)");
await A.click("[data-act=listenZurueck]");
// Vorlage: Notiz sichtbar und geht mit in den Einkauf (vom Nutzer, 16.12.2026: „Tranchen“ am Käse fehlte)
await A.click(".listzeile:has-text('Wochenakaf')");
await A.click("#koerper .zeile:has-text('Kéis') .name");
await A.locator("#bNotiz").pressSequentially("Tranchen");
await A.click("#blatt .blattkopf [data-act=blattZu]");
ok((await A.textContent("#koerper .zeile:has-text('Kéis')")).includes("Tranchen"), "Vorlage zeigt die Notiz");
// Geschäft in der Vorlage wählen (vom Nutzer, 27.12.2026)
await A.click("#koerper .zeile:has-text('Kéis') .name");
ok(await A.locator("#bLaden .chip").count() > 2 && await A.locator("#bEile").count() === 0, "Vorlage: Geschäft wählbar, Eile nicht");
const vLaden = await A.locator("#bLaden .chip[data-act=laden]:not([data-w=''])").first().getAttribute("data-w");
await A.click(`#bLaden [data-w="${vLaden}"]`);
ok(await A.locator(`#bLaden .chip.an[data-w="${vLaden}"]`).count() === 1, "Vorlage: gewähltes Geschäft markiert");
await A.click("#blatt .blattkopf [data-act=blattZu]");
ok((await A.textContent("#koerper .zeile:has-text('Kéis')")).includes("bei " + vLaden), "Vorlage zeigt das Geschäft");
await A.click("#koerper .zeile:has-text('Kéis') [data-act=vorlageWahl]");
await A.click("#unten [data-act=vorlageRein]");
await A.click("nav [data-tab=einkaufen]");
ok((await A.textContent("#koerper .zeile:has-text('Kéis')")).includes("Tranchen"), "Notiz mit in den Einkauf");
ok(await A.evaluate(l => Object.values(D.ents.artikel).some(a => lebt(a) && a.liste === "haupt" && a.name.includes("Kéis") && a.laden === l), vLaden), "Geschäft mit in den Einkauf");
await A.click("nav [data-tab=listen]");
// Nochmal über „Neue Liste“ (z. B. nach dem Löschen): eigener Name
await A.click("[data-act=listeNeu]");
await A.click("[data-act=fertigeNehmen][data-w=grill]");
ok((await A.textContent("#kopf h1")).includes("Grillowend 2"), "nochmal genommen: eigener Name");
await A.click("[data-act=listeBearbeiten]"); await A.click("[data-act=listeLoeschen]");

// Merkliste: ein Eintrag mit Telefon, keine Katalog-Vorschläge (vom Nutzer, 16.12.2026)
await A.click("[data-act=listeNeu]");
await A.locator("#lName").pressSequentially("Ferienideen");
await A.click("[data-act=lArt][data-w=merken]");
await A.click("[data-act=listeSpeichern]");
await A.click("#neu");
await A.locator("#neu").pressSequentially("Pizzeria Da Mario, Westende 058 23 45 67");
ok((await texte(A, "#vorschlag .vzeile")).length === 1 && (await A.textContent("#vorschlag")).includes("☎︎ 058 23 45 67"), "Merk: nur „eintragen“, Telefon erkannt");
await A.keyboard.press("Enter");
await A.click("[data-act=eingabeZu]");
ok((await namen(A)).join("|") === "Pizzeria Da Mario, Westende" && (await A.locator("#koerper a[href^='tel:']").count()) === 1, "Merk: ein Eintrag mit Anrufen");
ok(!(await A.evaluate(() => vorschlaege(D, K, "pizz", new Set()).map(x => x.name))).some(n => n.startsWith("Pizzeria")), "Merklisten-Einträge nicht in den Vorschlägen");
await A.click("[data-act=listeBearbeiten]"); await A.click("[data-act=listeLoeschen]");

// Westende-Liste mit Farbe, Schalter nur auf diesem Handy
await A.click("nav [data-tab=listen]");
await A.click("[data-act=listenZurueck]", { timeout: 800 }).catch(() => {});
await A.click("[data-act=listeNeu]");
await A.locator("#lName").pressSequentially("Westende");
await A.click("[data-act=listeSpeichern]");
await tippen(A, "Kaffee");
await A.click("[data-act=eingabeZu]");
await A.click("nav [data-tab=einkaufen]");
ok((await texte(A, ".chips .chip")).some(t => t.startsWith("Westende")), "Schalter Westende");
await A.click(".chips .chip:has-text('Westende')");
ok(!(await namen(A)).includes("Kaffee"), "ausgeschaltet: Kaffee weg");
await sync(A); await sync(B);
ok((await namen(B)).includes("Kaffee"), "bei Anna weiter an (Schalter nur dieses Handy)");

// ---------- Offline ----------
ok(await B.locator("#kopf .syncpunkt.gruen").count() === 1, "Punkt grün, solange abgeglichen (vom Nutzer, 18.12.2026)");
await B.ctx.setOffline(true);
await tippen(B, "Butter");
await B.click("[data-act=eingabeZu]");
await sync(B);
ok((await B.textContent("#kopf .status")).includes("Offline"), "Offline-Anzeige");
ok(await B.locator("#kopf .syncpunkt.rot").count() === 1, "Punkt rot ohne Verbindung");
await B.click("#kopf .syncpunkt");
ok((await B.textContent("#toastText")).includes("1 Ännerung waart"), "Antippen erklärt: " + await B.textContent("#toastText"));
ok((await namen(B)).includes("Butter"), "offline eingetragen");
await B.reload().catch(() => {});
await B.ctx.setOffline(false);
await B.goto(BASIS);
await sync(B); await sync(A);
await A.click(".chips .chip:has-text('Westende')");
ok((await namen(A)).includes("Butter"), "nach dem Offline kommt es an");
ok((await B.textContent("#kopf .status")).includes("Gedeelt mat Laurent"), "Status wieder online");

// Gleichzeitig abhaken und Menge ändern
await A.click("#koerper .zeile:has-text('Butter') .haken");
await B.click("#koerper .zeile:has-text('Butter') .name");
await B.click("#blatt [data-act=menge][data-w='1']");
await B.click("#blatt [data-act=blattZu]");
await sync(A); await sync(B); await sync(A);
const butterB = await B.textContent("#koerper .zeile:has-text('Butter')");
ok(butterB.includes("2") && (await B.getAttribute("#koerper .zeile:has-text('Butter')", "class")).includes("weg"), "abgehakt (A) und Menge 2 (B) beide da");

// Gekauftes aus Westende: beim Einkaufen weg, in Westende durchgestrichen bis „löschen“ (vom Nutzer, 16.12.2026)
await A.click("nav [data-tab=einkaufen]");
await A.click("#koerper .zeile:has-text('Kaffee') .haken");
await A.click("#unten [data-act=fertig]");
ok((await A.textContent("#toastText")).includes("duerchgestrach op Westende"), "Meldung nennt Westende");
ok(!(await namen(A)).includes("Kaffee") && !(await namen(A)).includes("Butter"), "Fertig: beides beim Einkaufen weg");
await sync(A); await sync(B);
ok(!(await namen(B)).includes("Kaffee"), "auch bei Anna beim Einkaufen weg");
await A.click("nav [data-tab=listen]");
await A.click(".listzeile:has-text('Westende')");
ok((await texte(A, ".abschnitt")).includes("KAAFT") || (await texte(A, ".abschnitt")).includes("Kaaft"), "Abschnitt Gekauft");
ok((await A.getAttribute("#koerper .zeile:has-text('Kaffee')", "class")).includes("weg"), "Kaffee durchgestrichen in Westende");
if (BILDER) await A.screenshot({ path: BILDER + "/6-westende.png" });
ok((await A.textContent("#unten")).includes("läschen"), "Knopf löschen");
await A.click("#unten [data-act=fertigListe]");
ok(!(await namen(A)).includes("Kaffee"), "gelöscht");
await A.click("[data-act=listenZurueck]", { timeout: 800 }).catch(() => {});

if (BILDER) { await A.click("nav [data-tab=einkaufen]"); await A.screenshot({ path: BILDER + "/1-einkaufen.png", fullPage: true }); await A.click("#koerper .zeile:has-text('Milch') .name"); await A.screenshot({ path: BILDER + "/2-artikel.png" }); await A.click("#blatt [data-act=blattZu]"); await A.click("#neu"); await A.keyboard.type("Ka"); await A.screenshot({ path: BILDER + "/3-eintragen.png" }); await A.keyboard.press("Escape"); await A.locator("#neu").fill(""); await A.click("[data-act=eingabeZu]"); await A.click("nav [data-tab=listen]"); await A.screenshot({ path: BILDER + "/4-listen.png" }); await A.click("nav [data-tab=mehr]"); await A.screenshot({ path: BILDER + "/5-haushalt.png", fullPage: true }); }
// ---------- Handy verbinden (neues Handy für Anna) ----------
await A.click("nav [data-tab=mehr]");
await A.click(".ezeile:has-text('Anna') [data-act=geraetCode]");
const sechs = (await A.textContent("#blatt .code")).replace(/\s/g, "");
ok(/^\d{6}$/.test(sechs), "6 Ziffern");
const C = await handy("C");
await C.goto(BASIS);
await C.locator("#startCode").pressSequentially(sechs);
await C.click("[data-act=startLos]");
await C.waitForSelector("#app h1");
await sync(C);
ok((await namen(C)).includes("Windeln") && (await C.textContent("#toastText")).includes("Anna"), "neues Handy ist Anna, Daten da");

// ---------- Rettungscode ----------
await C.click("nav [data-tab=mehr]");
await C.click("[data-act=rettung]");
const rett = (await C.textContent("#blatt .code")).trim();
ok(/^([A-Z2-9]{4}-){3}[A-Z2-9]{4}$/.test(rett), "Rettungscode in Vierergruppen: " + rett);
if (BILDER) { await C.waitForTimeout(400); await C.screenshot({ path: BILDER + "/rettung.png" }); }
const R = await handy("R");
await R.goto(BASIS);
await R.locator("#startCode").pressSequentially(rett);
await R.click("[data-act=startLos]");
await R.waitForSelector("#app h1");
await sync(R);
ok((await namen(R)).includes("Windeln") && (await R.textContent("#toastText")).includes("Anna"), "Rettungscode: neues Handy ist Anna, Daten da");
await R.click("nav [data-tab=mehr]");
ok((await R.textContent("[data-act=rettung]")) === "Weisen", "neues Handy kennt den Code weiter");
if (BILDER) await R.screenshot({ path: BILDER + "/rettung-stot.png", fullPage: true });

// ---------- Kundenkarte ----------
await A.click("#blatt [data-act=blattZu]");
await A.click("nav [data-tab=karten]");
await A.click("[data-act=karteNeu]");
await A.locator("#kLaden").pressSequentially("Cactus");
await A.locator("#kNummer").pressSequentially("4006381333931");
await A.click("[data-act=karteSpeichern]");
await A.click(".kkachel");
ok(await A.locator("#gross.da svg rect").count() > 20, "Karte groß mit Strichcode");
await A.click("[data-act=grossZu]");
await sync(A); await sync(B);
await B.click("nav [data-tab=karten]");
ok((await B.textContent("#koerper")).includes("Cactus"), "Karte geteilt");
// Farbe und Reihenfolge (vom Nutzer, 17.12.2026)
await A.click("[data-act=karteNeu]");
await A.locator("#kLaden").pressSequentially("Aldi");
await A.locator("#kNummer").pressSequentially("12345678");
await A.click("#kFarbe [data-w='#16A34A']");
await A.click("[data-act=karteSpeichern]");
const kreihe = p => p.locator(".kkachel .kname").allInnerTexts();
ok((await kreihe(A)).join() === "Aldi,Cactus", "Karten alphabetisch: " + await kreihe(A));
ok((await A.getAttribute(".kkachel:has-text('Aldi')", "style")).includes("rgb(22, 163, 74)") || (await A.getAttribute(".kkachel:has-text('Aldi')", "style")).includes("#16A34A"), "gewählte Farbe");
await A.click("[data-act=kartenAnordnen]");
await A.click(".kkachel:has-text('Cactus') [data-w='-1']");
ok((await kreihe(A)).join() === "Cactus,Aldi", "Cactus nach vorn: " + await kreihe(A));
ok(await A.locator("#gross.da").count() === 0, "beim Anordnen öffnet keine Karte");
await A.click("[data-act=kartenAnordnen]");
await sync(A); await sync(B); await B.click("nav [data-tab=listen]"); await B.click("nav [data-tab=karten]");
ok((await kreihe(B)).join() === "Cactus,Aldi", "Reihenfolge auf dem anderen Handy: " + await kreihe(B));
// Logo auf der Karte (vom Nutzer, 25.12.2026): nach dem Namen, eigenes Bild, keins
{ const bild = (p, n) => p.locator(`.kkachel:has(.kname:text-is("${n}")) .klogo img`);
  ok(await bild(A, "Cactus").count() === 1 && await bild(A, "Aldi").count() === 1, "Logo automatisch");
  ok(await bild(A, "Cactus").evaluate(async i => { await i.decode(); return i.naturalWidth > 50; }), "Logo lässt sich zeichnen");
  await A.click("[data-act=karteNeu]");
  ok((await A.textContent("#kLogo")).includes("Kee Logo") && await A.locator("#kLogo img").count() === 0, "ohne Namen kein Logo");
  await A.locator("#kLaden").pressSequentially("Lidl");
  ok(await A.locator("#kLogo img").count() === 1 && await A.evaluate(() => document.activeElement.id === "kLaden"), "Logo beim Tippen, Feld behält den Fokus");
  await A.locator("#kLaden").fill("Bäckerei Eck");
  ok(await A.locator("#kLogo img").count() === 0, "unbekanntes Geschäft ohne Logo");
  await A.locator("#kNummer").pressSequentially("99887766");
  // großes, unruhiges Foto: muss unter die Grenze des Servers (6000 Zeichen je Änderung)
  const foto = Buffer.from(await A.evaluate(() => { const c = document.createElement("canvas"); c.width = 1200; c.height = 900; const x = c.getContext("2d"); for (let i = 0; i < 4000; i++) { x.fillStyle = `hsl(${i * 37 % 360} 80% 50%)`; x.fillRect(i * 71 % 1200, i * 53 % 900, 60, 45); } return c.toDataURL("image/png").split(",")[1]; }), "base64");
  const [wahl] = await Promise.all([A.waitForEvent("filechooser"), A.click("[data-act=kLogoBild]")]);
  await wahl.setFiles({ name: "logo.png", mimeType: "image/png", buffer: foto });
  await A.waitForSelector("#kLogo img");
  await A.click("[data-act=karteSpeichern]");
  const eigen = await bild(A, "Bäckerei Eck").getAttribute("src");
  ok(eigen.startsWith("data:image/jpeg") && eigen.length <= 5000, "eigenes Bild verkleinert: " + eigen.length);
  await sync(A); await sync(B); await B.click("nav [data-tab=listen]"); await B.click("nav [data-tab=karten]");
  ok(await bild(B, "Bäckerei Eck").getAttribute("src") === eigen, "eigenes Bild auf dem anderen Handy");
  await A.click(".kkachel:has-text('Cactus')");
  ok(await A.locator("#grossLogo img").count() === 1, "Logo in der großen Ansicht");
  await A.click("[data-act=karteBearbeiten]"); await A.click("[data-act=kLogo][data-w='-']"); await A.click("[data-act=karteSpeichern]");
  ok(await bild(A, "Cactus").count() === 0, "Kee Logo");
  await A.click(".kkachel:has-text('Cactus')"); await A.click("[data-act=karteBearbeiten]"); await A.click("[data-act=kLogo][data-w='']"); await A.click("[data-act=karteSpeichern]");
  ok(await bild(A, "Cactus").count() === 1, "wieder automatisch");
  if (BILDER) await A.screenshot({ path: BILDER + "/5-logos.png" }); }
// QR-Code (vom Nutzer, 17.12.2026: IKEA)
await A.click("[data-act=karteNeu]");
await A.locator("#kLaden").pressSequentially("IKEA");
await A.locator("#kNummer").pressSequentially("6275980123456789");
await A.click("#kFormat [data-w=qr]");
await A.click("[data-act=karteSpeichern]");
await A.click(".kkachel:has-text('IKEA')");
ok(await A.locator("#gross.da svg[data-qr]").count() === 1, "IKEA-Karte als QR-Code");
if (BILDER) await A.screenshot({ path: BILDER + "/6-qr.png" });
await A.click("[data-act=grossZu]");

// ---------- Packliste ----------
await A.click("nav [data-tab=listen]");
await A.click("[data-act=listeNeu]");
await A.locator("#lName").pressSequentially("Ferien");
await A.click("#lArt [data-w=pack]");
await A.click("[data-act=listeSpeichern]");
await tippen(A, "Sonnencreme, Badehose");
await A.click("[data-act=eingabeZu]");
await A.click("#koerper .zeile:has-text('Badehose') .haken");
ok((await A.textContent("#koerper")).includes("Agepaakt 1/2"), "Packliste zählt");
A.__antwort = "";
await A.click("[data-act=packNeu]");
ok(!(await A.textContent("#koerper")).includes("Agepaakt"), "Neu starten");

// ---------- 23.12.2026: Zeilen einfügen, Menge bei Doppeltem, Mitteilung öffnet die Liste, Bescheid geben oben ----------
await A.click("nav [data-tab=einkaufen]");
{ const einf = t => A.evaluate(x => { const d = new DataTransfer(); d.setData("text/plain", x); document.querySelector("#neu").dispatchEvent(new ClipboardEvent("paste", { clipboardData: d, bubbles: true, cancelable: true })); }, t);
  await A.click("#neu"); await einf("Hafermilch\nPaprika\n2 Zitronen");
  ok(await A.inputValue("#neu") === "Hafermilch, Paprika, 2 Zitronen", "eingefügte Zeilen im Feld: " + await A.inputValue("#neu"));
  ok(await A.evaluate(() => document.activeElement.id) === "neu", "Einfügen behält den Fokus");
  await A.keyboard.press("Enter");
  const eintr = n => A.evaluate(n => artikelAlle(D).filter(a => a.liste === "haupt" && a.name === n && !a.erledigt).map(a => a.menge), n);
  ok((await eintr("Paprika")).length === 1 && (await eintr("Zitronen"))[0] === "2", "drei Zeilen, drei Artikel");
  await tippen(A, "3 Paprika");
  ok(await A.textContent("#toastKnopf") === "Quantitéit op 3", "Menge angeboten");
  if (BILDER) await A.screenshot({ path: BILDER + "/20-menge.png" });
  await A.click("#toastKnopf");
  ok(JSON.stringify(await eintr("Paprika")) === '["3"]', "Menge gesetzt, kein zweiter Eintrag");
  await tippen(A, "3 Paprika");
  ok(await A.textContent("#toastKnopf") === "Trotzdeem", "gleiche Menge: wie bisher");
  await tippen(A, "Paprika");
  ok(await A.textContent("#toastKnopf") === "Trotzdeem" && JSON.stringify(await eintr("Paprika")) === '["3"]', "ohne Menge: wie bisher");
  await A.click("[data-act=eingabeZu]");
  ok(await A.evaluate(() => document.querySelector("#koerper").firstElementChild.dataset.act) === "gehe", "Bescheid geben ganz oben");
  if (BILDER) { await A.evaluate(() => { document.querySelector("#toast").style.display = "none"; scrollTo(0, 0); }); await A.screenshot({ path: BILDER + "/21-oben.png" }); }
  // Farbe und Emoji einer Liste (vom Nutzer, 24.12.2026)
  await A.click("nav [data-tab=listen]"); await A.click(".lkarte:has-text('Westende')"); await A.click("[data-act=listeBearbeiten]");
  await A.click("#lFarbe [data-w='#FACC15']"); await A.click("#lIco [data-w='🏖️']");
  if (BILDER) await A.screenshot({ path: BILDER + "/22-wahl.png" });
  A.__antwort = "abc"; await A.click("[data-act=lIcoEigen]");
  ok((await A.textContent("#toastText")).includes("keen Emoji") && await A.locator("#lIco .an").textContent() === "🏖️", "Text ist kein Emoji, Wahl bleibt");
  A.__antwort = ""; await A.click("[data-act=listeSpeichern]"); await sync(A); await sync(B);
  ok(await B.evaluate(() => listen(D).some(l => l.name === "Westende" && l.ico === "🏖️" && l.farbe === "#FACC15")), "Farbe und Emoji auch auf dem anderen Handy");
  await A.click("nav [data-tab=listen]");
  if (await A.locator("[data-act=listenZurueck]").count()) await A.click("[data-act=listenZurueck]");
  ok((await A.textContent(".lkarte:has-text('Westende') .lico")) === "🏖️", "Emoji auf der Listen-Seite");
  if (BILDER) { await A.evaluate(() => { document.querySelector("#toast").style.display = "none"; }); await A.screenshot({ path: BILDER + "/23-listen.png", fullPage: true }); }
  await A.click("nav [data-tab=einkaufen]");
  ok((await A.textContent("#kopf .chip:has-text('Westende')")).includes("🏖️"), "Emoji im Einkaufen");
  if (BILDER) await A.screenshot({ path: BILDER + "/24-einkaufen.png" });
  ok(await A.evaluate(() => { E.tab = "karten"; const id = Object.keys(D.ents.karte).find(k => lebt(D.ents.karte[k])); aendern("karte", id, { farbe: "#FACC15" }); render(); return getComputedStyle(document.querySelector(`.kkachel[data-id="${id}"]`)).color; }) === "rgb(20, 23, 26)", "gelbe Karte: dunkle Schrift");
  if (BILDER) await A.screenshot({ path: BILDER + "/25-karten.png" });
// App teilen (vom Nutzer, 24.12.2026)
  await A.click("nav [data-tab=mehr]");
  await A.evaluate(() => { window.__t = null; Object.defineProperty(navigator, "share", { configurable: true, value: async x => { window.__t = x; } }); });
  await A.click("[data-act=appTeilen]");
  ok(await A.evaluate(() => Object.keys(__t).join() === "text" && __t.text.includes(location.origin + "/") && !__t.text.includes("code=")), "App teilen: Link ohne Einladungscode");
  if (BILDER) { await A.locator("[data-act=appTeilen]").scrollIntoViewIfNeeded(); await A.evaluate(() => { document.querySelector("#toast").style.display = "none"; scrollTo(0, 1e6); }); await A.screenshot({ path: BILDER + "/26-teilen.png" }); }
  const lid = await A.evaluate(() => listen(D).find(l => l.art === "pack").id);
  await A.goto(BASIS + "?liste=" + lid); await A.waitForSelector("#app h1");
  ok(await A.evaluate(() => E.tab + E.liste) === "listen" + lid && !A.url().includes("liste="), "Mitteilung öffnet die Liste (App war zu)");
  await A.evaluate(() => navigator.serviceWorker.dispatchEvent(new MessageEvent("message", { data: { oeffnen: "" } })));
  ok(await A.evaluate(() => E.tab) === "einkaufen", "ohne Liste → Einkaufen (App war offen)");
  await sync(B);
  await B.evaluate(() => { aendern("liste", "neuvonB", { name: "Zahnarzt", art: "merken" }); }); await sync(B);
  await A.evaluate(() => { mitteilungOeffnen("neuvonB"); }); await sync(A); await A.waitForTimeout(600); await sync(A);
  ok(await A.evaluate(() => E.liste) === "neuvonB", "noch unbekannte Liste öffnet nach dem Abgleich"); }

// Umstellung auf Luxemburgisch (vom Nutzer, 24.12.2026): Hauptliste einmal umbenennen, eigener Name bleibt
{ const um = n => A.evaluate(n => { D.ents.liste.haupt.name = n; D.hauptLb = false; grundausstattung(); return D.ents.liste.haupt.name; }, n);
  ok(await um("Einkauf") === "Akaf", "Hauptliste „Einkauf“ heißt jetzt „Akaf“");
  ok(await um("Supermarché") === "Supermarché", "eigener Name der Hauptliste bleibt");
  ok(await A.evaluate(() => mengeEinheit("2 Pkg", "Pak") === "2 Pak" && parseMenge("2 Pak Kaffi").menge === "2 Pak" && parseMenge("3 Fläschen Wäin").name === "Wäin"), "luxemburgische Einheiten"); }

// Nichts seitlich verschiebbar (Video vom Nutzer, 25.12.2026): Datumsfeld im Blatt, langer Listenname, schmales Handy
{ const b = await A.evaluate(() => { E.tab = "listen"; aendern("liste", "breit", { name: "Chrëschtdagsgeschenker", art: "einkauf", ico: "🎁" }); E.liste = "breit"; render(); listeBlatt("breit");
    const c = getComputedStyle(document.querySelector("#lErinnern")); return [c.appearance, c.boxSizing, getComputedStyle(document.querySelector("#blatt")).overflowX]; });
  ok(b.join() === "none,border-box,hidden", "Datumsfeld nicht breiter als das Blatt: " + b);
  await A.evaluate(() => blattZu()); const alt = A.viewportSize(); await A.setViewportSize({ width: 320, height: 700 });
  const w = await A.evaluate(() => { const r = [document.documentElement.scrollWidth]; for (const t of ["einkaufen", "listen", "karten", "mehr"]) { E.liste = null; E.tab = t; render(); r.push(document.documentElement.scrollWidth); } return r; });
  ok(w.every(x => x <= 320), "Seite bei 320 px nicht zu breit: " + w);
  await A.evaluate(() => { aendern("liste", "breit", { geloescht: true }); E.tab = "einkaufen"; render(); }); await A.setViewportSize(alt); }

// ---------- Liste aus der Rezepte-App: Name steht dabei, verschwindet nach „Fäerdeg“, Réckgängeg holt sie zurück ----------
{
  await A.evaluate(() => {
    aendern("liste", "rz1", { name: "Lasagne mit Spinat", art: "einkauf", einkauf: true, farbe: "", ico: "🍳", rezept: "r1" });
    for (const [i, n] of ["Lasagneplatten", "Ricotta"].entries()) aendern("artikel", "rz1-" + i, { liste: "rz1", name: n, menge: "200 g", abt: "vorrat", erledigt: null });
    E.tab = "einkaufen"; E.liste = null; render();
  });
  ok((await texte(A, "#koerper .rez")).filter(t => t === "🍳 Lasagne mit Spinat").length === 2, "Rezeptname unter jedem Artikel");
  const da = () => A.evaluate(() => [lebt(D.ents.liste.rz1), ...[0, 1].map(i => lebt(D.ents.artikel["rz1-" + i]) && !D.ents.artikel["rz1-" + i].geraeumt)].join());
  await A.evaluate(() => { aendern("artikel", "rz1-0", { erledigt: Date.now() }); AKTION.fertig(); });
  ok(await da() === "true,false,true", "eins gekauft: Rezept-Liste bleibt");
  await A.evaluate(() => { aendern("artikel", "rz1-1", { erledigt: Date.now() }); AKTION.fertig(); });
  ok(await da() === "false,false,false" && (await A.textContent("#toastText")).includes("Lasagne mit Spinat fäerdeg"), "alles gekauft: Rezept-Liste weg");
  await A.click("#toastKnopf"); ok(await da() === "true,false,true", "Réckgängeg bringt Liste und letzten Artikel zurück");
  await A.evaluate(() => { aendern("artikel", "rz1-1", { geloescht: true }); rezepteRaeumen(true); }); await sync(A);
}

// ---------- Ohne Server ----------
mitServer = false;
const L = await handy("L");
await L.goto(BASIS);
ok(!(await L.locator("#start").isVisible()), "ohne Server keine Anmeldung");
await tippen(L, "Eier");
ok((await namen(L)).includes("Eier"), "ohne Server eintragen");
ok(await L.locator("[data-act=gehe]").count() === 0, "allein: kein Bescheid-Knopf");
ok((await L.textContent("#kopf .status")).includes("Nëmmen op dësem Handy"), "Status ohne Server");
await L.reload();
ok((await namen(L)).includes("Eier"), "bleibt nach Neuladen");

ok(!konsole.length, "keine Fehler in der Konsole: " + konsole.join(" | "));
await browser.close();
server.close();
console.log(`${n - fehler}/${n} in Ordnung`);
if (GEGEN) { console.log(fehler ? "Gegenprobe: schlägt an ✓" : "Gegenprobe: schlägt NICHT an ✗"); process.exit(fehler ? 0 : 1); }
process.exit(fehler ? 1 : 0);
