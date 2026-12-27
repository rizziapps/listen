// node test/worker.mjs — Worker gegen nachgebautes D1. Rückgabewert 1 bei Fehler.
// Gegenprobe: node test/worker.mjs --gegenprobe (baut absichtlich Fehler ein, muss rot werden)
import { fakeD1 } from "./d1.mjs";
import * as W from "../worker/worker.js";

let fehler = 0, n = 0;
const ok = (b, was) => { n++; if (!b) { fehler++; console.log("✗", was); } };
const gleich = (a, b, was) => ok(JSON.stringify(a) === JSON.stringify(b), `${was}: ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`);
async function wirft(p, code, was) {
  try { await p; ok(false, was + " (wirft nicht)"); }
  catch (e) { ok(e.code === code, `${was}: ${e.code || e.message} statt ${code}`); }
}
const GEGEN = process.argv.includes("--gegenprobe");

// Zeit: Mo 14.12.2026 10:00 Luxemburg = 09:00 UTC
let T = Date.UTC(2026, 11, 14, 9, 0);
const env = { DB: fakeD1() };
const api = (was, body = {}) => W.bearbeiten(was, body, env, T);

// --- Zusammenführen (reine Logik) ---
{
  const a = W.zusammenfuehren(null, { name: "Milch", menge: 1 }, 100, "u1", 100).daten;
  gleich([a.name, a._von, a._t.name], ["Milch", "u1", 100], "neu");
  const b = W.zusammenfuehren(a, { name: "Hafermilch" }, 90, "u2", 200);
  gleich(b.daten.name, "Milch", "ältere Änderung verliert");
  ok(!b.geaendert, "ältere Änderung ändert nichts");
  const c = W.zusammenfuehren(a, { menge: 2, _von: "x" }, 150, "u2", 200).daten;
  gleich([c.name, c.menge, c._von], ["Milch", 2, "u1"], "Feld einzeln, _-Felder geschützt");
  const d = W.zusammenfuehren(a, { name: "Milch" }, 100, "u2", 200);
  ok(!d.geaendert, "gleicher Wert, gleiche Zeit = keine Änderung");
}

// --- Konten und Haushalt ---
const laurent = await api("start", { name: " Laurent " });
ok(laurent.token.length > 30, "Token lang");
gleich([laurent.ich.name, laurent.mitglieder.length], ["Laurent", 1], "erstes Konto");
await wirft(api("start", { name: "" }), "name", "leerer Name");
await wirft(api("abgleich", { token: "x".repeat(40) }), "anmelden", "falsches Token");
// Token wird nur als Hash gespeichert
ok(!JSON.stringify(env.DB._db.prepare("SELECT * FROM sitzungen").all()).includes(laurent.token), "Token nur als Hash");

const einl = await api("einladen", { token: laurent.token });
ok(/^[A-HJKMNP-Z2-9]{8}$/.test(einl.code), "Einladungscode 8 Zeichen ohne Verwechsler: " + einl.code);
const anna = await api("start", { name: "Anna", code: einl.code.toLowerCase().slice(0, 4) + "-" + einl.code.slice(4) });
gleich(anna.haushalt.id, laurent.haushalt.id, "Einladung mit Kleinbuchstaben und Strich");
gleich(anna.mitglieder.map(m => m.name), ["Laurent", "Anna"], "zwei Mitglieder");
await wirft(api("start", { name: "X", code: "ABCDEFGH" }), "code_unbekannt", "falscher Code");
T += 49 * 3600e3;
await wirft(api("start", { name: "X", code: einl.code }), "code_abgelaufen", "Einladung nach 48 h");
T -= 49 * 3600e3;

// --- Abgleich ---
const L = laurent.token, A = anna.token;
let r = await api("abgleich", { token: L, seit: 0, aenderungen: [
  { cid: "c1", art: "liste", id: "haupt", felder: { name: "Einkauf", art: "einkauf", einkauf: true }, at: T },
  { cid: "c2", art: "artikel", id: "a1", felder: { liste: "haupt", name: "Milch", menge: "2 l" }, at: T },
  { cid: "c3", art: "liste", id: "priv", felder: { name: "Geschenke", art: "einkauf", privat: true }, at: T },
  { cid: "c4", art: "artikel", id: "a2", felder: { liste: "priv", name: "Parfum" }, at: T },
  { cid: "c5", art: "quatsch", id: "q", felder: {}, at: T },
] });
gleich(r.ok, ["c1", "c2", "c3", "c4"], "angenommen");
gleich(r.abgelehnt.map(x => x.grund), ["ungueltig"], "falsche Art abgelehnt");
ok(r.eintraege.length === 4 && r.stand > 0, "Laurent sieht alles");
const standL = r.stand;

let ra = await api("abgleich", { token: A, seit: 0 });
const sicht = Object.fromEntries(ra.eintraege.map(e => [e.id, e.weg ? "weg" : e.daten.name]));
gleich(sicht, { haupt: "Einkauf", a1: "Milch", priv: "weg", a2: "weg" }, "Anna sieht Privates nicht");
ok(!JSON.stringify(ra).includes("Parfum") && !JSON.stringify(ra).includes("Geschenke"), "kein privater Text bei Anna");
gleich(ra.eintraege.find(e => e.id === "a1").daten._von, laurent.ich.id, "wer hat eingetragen");

// Anna darf fremde private Liste nicht anfassen, auch nicht darauf schreiben
r = await api("abgleich", { token: A, seit: ra.stand, aenderungen: [
  { cid: "x1", art: "liste", id: "priv", felder: { name: "gehackt" }, at: T + 1 },
  { cid: "x2", art: "artikel", id: "a9", felder: { liste: "priv", name: "rein" }, at: T + 1 },
  { cid: "x3", art: "artikel", id: "a2", felder: { name: "um" }, at: T + 1 },
] });
gleich(r.abgelehnt.map(x => x.grund), ["fremd", "fremd", "fremd"], "fremde private Einträge gesperrt");

// Gleichzeitig: Anna hakt ab, Laurent (offline, früher) ändert Menge — beides bleibt
T += 60e3;
await api("abgleich", { token: A, aenderungen: [{ cid: "d1", art: "artikel", id: "a1", felder: { erledigt: T }, at: T }] });
await api("abgleich", { token: L, aenderungen: [{ cid: "d2", art: "artikel", id: "a1", felder: { menge: "3 l", erledigt: null }, at: T - 30e3 }] });
r = await api("abgleich", { token: L, seit: standL });
const a1 = r.eintraege.find(e => e.id === "a1").daten;
gleich([a1.menge, a1.erledigt], ["3 l", T], "Felder einzeln zusammengeführt, später gewinnt");
ok(r.eintraege.every(e => e.id !== "haupt"), "nur Geändertes seit Stand");

// Nur Anna darf „privat“ an Laurents Liste nicht ändern
await api("abgleich", { token: A, aenderungen: [{ cid: "p1", art: "liste", id: "haupt", felder: { privat: true }, at: T + 5 }] });
ra = await api("abgleich", { token: A, seit: 0 });
ok(!ra.eintraege.find(e => e.id === "haupt").weg, "privat nur durch Besitzer");

// Laurent macht die Hauptliste privat → Artikel verschwinden bei Anna, und zurück
T += 60e3;
const vorher = ra.stand;
await api("abgleich", { token: L, aenderungen: [{ cid: "p2", art: "liste", id: "haupt", felder: { privat: true }, at: T }] });
ra = await api("abgleich", { token: A, seit: vorher });
gleich(ra.eintraege.map(e => e.id + (e.weg ? ":weg" : "")).sort(), ["a1:weg", "haupt:weg"], "privat geschaltet: weg bei Anna");
T += 60e3;
await api("abgleich", { token: L, aenderungen: [{ cid: "p3", art: "liste", id: "haupt", felder: { privat: false }, at: T }] });
ra = await api("abgleich", { token: A, seit: ra.stand });
gleich(ra.eintraege.map(e => e.id + (e.weg ? ":weg" : "")).sort(), ["a1", "haupt"], "wieder geteilt: zurück bei Anna");

// Artikel in eine private Liste verschieben → weg bei Anna
T += 60e3;
await api("abgleich", { token: L, aenderungen: [{ cid: "m1", art: "artikel", id: "a1", felder: { liste: "priv" }, at: T }] });
ra = await api("abgleich", { token: A, seit: ra.stand });
gleich(ra.eintraege.map(e => e.id + (e.weg ? ":weg" : "")), ["a1:weg"], "verschoben in private Liste");
await api("abgleich", { token: L, aenderungen: [{ cid: "m2", art: "artikel", id: "a1", felder: { liste: "haupt" }, at: T + 1 }] });

// Zu große Änderung
r = await api("abgleich", { token: L, aenderungen: [{ cid: "g", art: "artikel", id: "gross", felder: { notiz: "x".repeat(7000) }, at: T }] });
gleich(r.abgelehnt.map(x => x.grund), ["zu_gross"], "zu groß");

// Zukunftszeit wird gedeckelt (falsche Uhr am Handy darf nicht ewig gewinnen)
await api("abgleich", { token: A, aenderungen: [{ cid: "z1", art: "artikel", id: "a1", felder: { notiz: "Zukunft" }, at: T + 365 * 86400e3 }] });
T += 120e3;
await api("abgleich", { token: L, aenderungen: [{ cid: "z2", art: "artikel", id: "a1", felder: { notiz: "jetzt" }, at: T }] });
r = await api("abgleich", { token: L, seit: 0 });
gleich(r.eintraege.find(e => e.id === "a1").daten.notiz, "jetzt", "Zukunftszeit gedeckelt");

// --- Handy verbinden ---
const g = await api("geraet", { token: A, fuer: laurent.ich.id });
ok(/^\d{6}$/.test(g.code), "Gerätecode 6 Ziffern");
const neuesHandy = await api("verbinden", { code: g.code });
gleich(neuesHandy.ich.id, laurent.ich.id, "neues Handy ist Laurent");
r = await api("abgleich", { token: neuesHandy.token, seit: 0 });
ok(r.eintraege.some(e => e.id === "priv" && !e.weg), "neues Handy sieht Laurents private Liste");
await wirft(api("verbinden", { code: g.code }), "code_unbekannt", "Gerätecode nur einmal");
const g2 = await api("geraet", { token: L });
T += 6 * 60e3;
await wirft(api("verbinden", { code: g2.code }), "code_abgelaufen", "Gerätecode nach 5 min");
await wirft(api("geraet", { token: L, fuer: "fremd" }), "fremd", "Gerätecode nur für Mitglieder");

// --- Rettungscode ---
const ret = (await api("rettung", { token: L })).code;
ok(/^[A-Z2-9]{16}$/.test(ret), "Rettungscode 16 Zeichen");
T += 400 * 86400e3;
for (const c of [ret, ret.toLowerCase().match(/.{4}/g).join("-")]) gleich((await api("verbinden", { code: c })).ich.id, laurent.ich.id, "Rettungscode gilt dauerhaft und mehrmals");
r = await api("abgleich", { token: (await api("verbinden", { code: ret })).token, seit: 0 });
ok(r.eintraege.some(e => e.id === "priv" && !e.weg), "Rettungscode holt auch die private Liste");
const ret2 = (await api("rettung", { token: L })).code;
await wirft(api("verbinden", { code: ret }), "code_unbekannt", "alter Rettungscode ungültig");
gleich((await api("verbinden", { code: ret2 })).ich.id, laurent.ich.id, "neuer Rettungscode gilt");
await wirft(api("verbinden", { code: "A".repeat(16) }), "code_unbekannt", "falscher Rettungscode");
await wirft(api("rettung", { token: "x".repeat(43) }), "anmelden", "Rettungscode nur angemeldet");
const weg = await api("start", { name: "Weg" }), wegCode = (await api("rettung", { token: weg.token })).code;
await api("loeschen", { token: weg.token });
await wirft(api("verbinden", { code: wegCode }), "code_unbekannt", "nach Konto löschen gilt der Code nicht mehr");
T -= 400 * 86400e3;

// --- Beitreten mit Umzug ---
const tom = await api("start", { name: "Tom" });
await api("abgleich", { token: tom.token, aenderungen: [
  { cid: "t1", art: "liste", id: "tomliste", felder: { name: "Toms geteilte" }, at: T },
  { cid: "t2", art: "liste", id: "tomprivat", felder: { name: "Toms private", privat: true }, at: T },
  { cid: "t3", art: "artikel", id: "t3", felder: { liste: "tomprivat", name: "Schraube" }, at: T },
  { cid: "t4", art: "liste", id: "haupt", felder: { name: "Einkauf", art: "einkauf" }, at: T },
  { cid: "t5", art: "artikel", id: "t5", felder: { liste: "haupt", name: "Bier" }, at: T },
] });
const e2 = await api("einladen", { token: L });
const tomNeu = await api("beitreten", { token: tom.token, code: e2.code });
gleich(tomNeu.haushalt.id, laurent.haushalt.id, "Tom beigetreten");
r = await api("abgleich", { token: tom.token, seit: 0 });
ok(r.eintraege.some(e => e.id === "tomprivat" && !e.weg) && r.eintraege.some(e => e.id === "t3"), "Privates zieht mit");
ok(r.eintraege.some(e => e.id === "tomliste" && !e.weg), "war allein: Geteiltes zieht auch mit");
ok(!env.DB._db.prepare("SELECT 1 FROM haushalte WHERE id = ?").get(tom.haushalt.id), "leerer Haushalt gelöscht");
ok(r.eintraege.some(e => e.id === "haupt"), "Tom sieht gemeinsame Liste");
gleich(r.eintraege.find(e => e.id === "t5")?.daten.liste, "haupt", "Toms Hauptliste geht in der gemeinsamen auf");
gleich(r.eintraege.filter(e => e.id === "haupt").length, 1, "nur eine Hauptliste");
gleich(r.eintraege.find(e => e.id === "haupt").daten._von, laurent.ich.id, "gemeinsame Hauptliste bleibt");
// Anna sieht Toms private Liste nicht
ra = await api("abgleich", { token: A, seit: 0 });
ok(ra.eintraege.find(e => e.id === "tomprivat").weg, "Toms Privates bleibt privat");

// Beitreten, wenn man schon mit anderen zusammen ist → Nachfrage
const fremd = await api("start", { name: "Fremd" });
const ef = await api("einladen", { token: fremd.token });
await wirft(api("beitreten", { token: A, code: ef.code }), "schon_im_haushalt", "Nachfrage beim Wechsel");

// Entfernen: nur wer angelegt hat
await wirft(api("entfernen", { token: A, wen: tom.ich.id }), "nicht_erlaubt", "Anna darf nicht entfernen");
await api("entfernen", { token: L, wen: tom.ich.id });
r = await api("abgleich", { token: tom.token, seit: 0 });
ok(r.mitglieder.length === 1 && r.haushalt.id !== laurent.haushalt.id, "Tom entfernt, eigener Haushalt");
ok(r.eintraege.some(e => e.id === "tomprivat"), "Tom behält Privates");

// Verlassen
const annaAllein = await api("verlassen", { token: A });
ok(annaAllein.haushalt.id !== laurent.haushalt.id && annaAllein.mitglieder.length === 1, "Anna verlässt");
await wirft(api("verlassen", { token: A }), "allein", "allein kann man nicht verlassen");
const rl = await api("abgleich", { token: L, seit: 0 });
gleich(rl.mitglieder.map(m => m.name), ["Laurent"], "Laurent allein");

// Konto löschen
await api("loeschen", { token: tom.token });
await wirft(api("abgleich", { token: tom.token }), "anmelden", "gelöschtes Konto");
ok(!env.DB._db.prepare("SELECT 1 FROM ents WHERE id = 'tomprivat'").get(), "Privates gelöscht");

// Namen
gleich((await api("name", { token: L, name: "Lolo" })).ich.name, "Lolo", "Name ändern");
gleich((await api("haushaltname", { token: L, name: "Rizzi" })).haushalt.name, "Rizzi", "Haushalt umbenennen");

// --- Mitteilungen ---
gleich(W.stundeLux(Date.UTC(2026, 6, 1, 20, 30)), 22, "Sommerzeit");
gleich(W.stundeLux(Date.UTC(2026, 11, 1, 20, 30)), 21, "Winterzeit");
const schl = await api("push_schluessel", { token: L });
ok(schl.schluessel.length > 80, "VAPID-Schlüssel");
gleich((await api("push_schluessel", { token: L })).schluessel, schl.schluessel, "Schlüssel bleibt");
await wirft(api("push_an", { token: L, abo: { endpoint: "https://boese.example/x", keys: { p256dh: "a", auth: "b" } } }), "abo", "nur bekannte Push-Dienste");

// Echte Verschlüsselung gegen eigenen Entschlüssler (RFC 8291)
const ua = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
const uaPub = new Uint8Array(await crypto.subtle.exportKey("raw", ua.publicKey));
const auth = crypto.getRandomValues(new Uint8Array(16));
const b64u = b => Buffer.from(b).toString("base64url");
const abo = { endpoint: "https://web.push.apple.com/abc", keys: { p256dh: b64u(uaPub), auth: b64u(auth) } };
{
  const body = await W.verschluesseln(abo, "Hallo Welt");
  const salz = body.slice(0, 16), asPub = body.slice(21, 86), inhalt = body.slice(86);
  const te = new TextEncoder();
  const hm = async (k, d) => new Uint8Array(await crypto.subtle.sign("HMAC", await crypto.subtle.importKey("raw", k, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]), d));
  const cat = (...t) => Buffer.concat(t.map(x => Buffer.from(x)));
  const as = await crypto.subtle.importKey("raw", asPub, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const geheim = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: as }, ua.privateKey, 256));
  const ikm = await hm(await hm(GEGEN ? new Uint8Array(16) : auth, geheim), cat(te.encode("WebPush: info\0"), uaPub, asPub, [1]));
  const prk = await hm(salz, ikm);
  const cek = (await hm(prk, cat(te.encode("Content-Encoding: aes128gcm\0"), [1]))).slice(0, 16);
  const nonce = (await hm(prk, cat(te.encode("Content-Encoding: nonce\0"), [1]))).slice(0, 12);
  let klar = "";
  try {
    klar = new TextDecoder().decode(new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce }, await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["decrypt"]), inhalt))).slice(0, -1);
  } catch (e) { klar = "(entschlüsseln fehlgeschlagen)"; }
  gleich(klar, "Hallo Welt", "Push entschlüsselt");
}
// VAPID-Unterschrift prüfen
{
  const z = await W.vapid(env.DB);
  const kopf = await W.vapidKopf(z, abo.endpoint, T);
  const [, jwt, k] = kopf.match(/^vapid t=([^,]+), k=(.+)$/);
  const [h, p, s] = jwt.split(".");
  const pub = await crypto.subtle.importKey("raw", Buffer.from(k, "base64url"), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
  ok(await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, pub, Buffer.from(s, "base64url"), new TextEncoder().encode(h + "." + p)), "VAPID-Unterschrift gültig");
  gleich(JSON.parse(Buffer.from(p, "base64url")).aud, "https://web.push.apple.com", "VAPID aud");
}

// Versand mit nachgebautem Push-Dienst
const gesendet = [];
globalThis.fetch = async (url, opt) => { gesendet.push(url); return new Response("", { status: url.includes("weg") ? 410 : 201 }); };
// Anna zurück zu Laurent, beide mit Abo
const e3 = await api("einladen", { token: L });
await api("beitreten", { token: A, code: e3.code });
await api("push_an", { token: A, abo });
await api("push_an", { token: L, abo: { ...abo, endpoint: "https://web.push.apple.com/weg" } });
// 10:00 Lux (T ist ~ Mo 10:xx)
T = Date.UTC(2026, 11, 14, 9, 30);
r = await api("melden", { token: L, was: "einkaufen" });
gleich([r.gesendet, gesendet], [1, [abo.endpoint]], "Einkaufen an Anna");
r = await api("melden", { token: L, was: "einkaufen" });
ok(r.gesperrt, "Einkaufen nicht zweimal in 30 min");
r = await api("melden", { token: L, was: "test" });
gleich(r.gesendet, 0, "Abo 410 → 0");
ok(!env.DB._db.prepare("SELECT 1 FROM abos WHERE endpoint LIKE '%weg'").get(), "Abo 410 gelöscht");
T = Date.UTC(2026, 11, 14, 22, 0); // 23 Uhr
r = await api("melden", { token: L, was: "dringend", text: "Windeln" });
ok(r.nacht, "nachts keine Mitteilung");

// Erinnerung zum Listendatum
gesendet.length = 0;
T = Date.UTC(2026, 11, 20, 8, 0); // So 20.12. 9:00
await api("abgleich", { token: L, aenderungen: [{ cid: "e1", art: "liste", id: "ferien", felder: { name: "Ferien", erinnern: "2026-12-20" }, at: T }] });
gleich(await W.erinnern(env.DB, T - 3600e3), 0, "vor 9 Uhr nicht");
gleich(await W.erinnern(env.DB, T), 1, "Erinnerung am Tag");
gleich(gesendet.length, 1, "an Anna (Laurents Abo ist weg)");
gleich(await W.erinnern(env.DB, T + 3600e3), 0, "nur einmal");
r = await api("abgleich", { token: L, seit: 0 });
gleich(r.eintraege.find(e => e.id === "ferien").daten.erinnert, "2026-12-20", "erinnert vermerkt");

// „bis“ morgen → Mitteilung am Vortag, einmal
gesendet.length = 0;
await api("abgleich", { token: L, aenderungen: [{ cid: "b1", art: "artikel", id: "torte", felder: { liste: "haupt", name: "Torte", bis: "2026-12-21" }, at: T }] });
gleich(await W.erinnern(env.DB, T + 2 * 3600e3), 1, "bis-Artikel am Vortag");
gleich(await W.erinnern(env.DB, T + 3 * 3600e3), 0, "bis-Artikel nur einmal");

// --- fetch-Rahmen ---
const res = await W.default.fetch(new Request("https://x/api/abgleich", { method: "POST", body: "{kaputt" }), env);
gleich(res.status, 400, "kaputtes JSON");
const res2 = await W.default.fetch(new Request("https://x/api/abgleich", { method: "POST", body: JSON.stringify({ token: "x".repeat(40) }) }), env);
gleich([res2.status, res2.headers.get("access-control-allow-origin")], [401, "*"], "401 mit CORS");
const res3 = await W.default.fetch(new Request("https://x/api/start", { method: "POST", body: "{}" }), {});
gleich(res3.status, 500, "ohne Datenbank");

console.log(`${n - fehler}/${n} in Ordnung`);
if (GEGEN) { console.log(fehler ? "Gegenprobe: schlägt an ✓" : "Gegenprobe: schlägt NICHT an ✗"); process.exit(fehler ? 0 : 1); }
process.exit(fehler ? 1 : 0);
