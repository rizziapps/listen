// Service Worker: offline (erst Netz, sonst Zwischenspeicher) und Mitteilungen.
const SPEICHER = "listen-v3";
const DATEIEN = ["./", "index.html", "katalog.js", "vendor/qrcode.js", "manifest.webmanifest", "bilder/icon-180.png", "bilder/icon-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SPEICHER).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SPEICHER).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Erst Netz, aber höchstens 3 s warten (vom Nutzer, 18.12.2026: in Deutschland ohne Netz lud die App nicht — ein WLAN
// ohne Anmeldung oder schwaches Roaming lässt die Anfrage hängen statt scheitern). Dann der Zwischenspeicher; die
// Anfrage läuft weiter und frischt ihn auf. Ohne gespeicherte Kopie wird weiter aufs Netz gewartet.
const WARTEN_MS = 3000;
// Hing das Netz eben schon, warten die folgenden Dateien (Katalog, Bilder …) nicht noch einmal je 3 s: 15 s lang gleich
// aus dem Speicher, aufgefrischt wird trotzdem.
let haengtSeit = 0;
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;   // Server und Open Food Facts nie aus dem Speicher
  const netz = fetch(e.request).then(r => {
    if (r.ok) { const kopie = r.clone(); return caches.open(SPEICHER).then(c => c.put(e.request, kopie)).then(() => r, () => r); }
    return r;
  });
  const gespeichert = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === "navigate" ? caches.match("index.html") : undefined));
  e.waitUntil(netz.catch(() => {}));
  e.respondWith(new Promise(fertig => {
    let fertigGemacht = false;
    const geben = r => { if (!fertigGemacht && r) { fertigGemacht = true; clearTimeout(uhr); fertig(r); } };
    const warten = Date.now() - haengtSeit < 15000 ? 0 : WARTEN_MS;
    const uhr = setTimeout(() => gespeichert().then(r => { if (r && !fertigGemacht) haengtSeit = Date.now(); geben(r); }), warten);
    netz.then(geben, () => gespeichert().then(r => geben(r || Response.error())));
  }));
});
// iOS verlangt: jede Mitteilung wird angezeigt
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { titel: "Listen", text: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.titel || "Listen", { body: d.text || "", icon: "bilder/icon-192.png", badge: "bilder/icon-192.png", data: d }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) if ("focus" in c) return c.focus();
    return self.clients.openWindow("./");
  }));
});
