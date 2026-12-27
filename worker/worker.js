// listen — Cloudflare Worker: Konten, Haushalt, Abgleich, Mitteilungen.
// Einrichten: worker/ANLEITUNG.md. Braucht eine D1-Datenbank mit Binding `DB`, sonst nichts.
// Tabellen legt der Worker selbst an. Alle Anfragen: POST /api/<was>, Körper JSON als Text
// (content-type text/plain → keine Vorab-Anfrage im Browser), Schlüssel des Geräts im Körper (`token`).

export const FASSUNG = "2026-12-27 a";
const ARTEN = new Set(["liste", "artikel", "produkt", "karte", "haushalt"]);
const MAX_FELDER = 6000;          // Zeichen je Änderung
const MAX_EINTRAEGE = 30000;      // je Haushalt
const EINLADUNG_MS = 48 * 3600e3;
const GERAET_MS = 5 * 60e3;
const RETTUNG_LAENGE = 16;
const PUSH_DIENST = /^https:\/\/([a-z0-9-]+\.)*(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)\//;
const PUSH_ABSENDER = "https://rizziapps.github.io/listen/";

// ---------- Hilfen ----------
const b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const verbinden = (...t) => { const r = new Uint8Array(t.reduce((n, x) => n + x.length, 0)); let o = 0; for (const x of t) { r.set(x, o); o += x.length; } return r; };
const zufall = n => b64u(crypto.getRandomValues(new Uint8Array(n)));
const neueId = () => zufall(12);
async function sha(text) { return b64u(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))); }
// Einladungscode: 8 Zeichen ohne Verwechsler (0/O, 1/I/L)
const CODE_ZEICHEN = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function einladungsCode(laenge = 8) {
  const z = crypto.getRandomValues(new Uint8Array(laenge));
  return [...z].map(b => CODE_ZEICHEN[b % CODE_ZEICHEN.length]).join("");
}
function geraeteCode() { return String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0"); }
export const codeNorm = s => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const nameOk = s => typeof s === "string" && s.trim().length >= 1 && s.trim().length <= 40;

function antwort(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*", "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type", "cache-control": "no-store" },
  });
}
class Fehler extends Error { constructor(code, status = 400) { super(code); this.code = code; this.status = status; } }

// ---------- Tabellen ----------
const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS zaehler (id INTEGER PRIMARY KEY, n INTEGER NOT NULL)",
  "INSERT OR IGNORE INTO zaehler (id, n) VALUES (1, 0)",
  "CREATE TABLE IF NOT EXISTS haushalte (id TEXT PRIMARY KEY, name TEXT NOT NULL, von TEXT, seit INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS nutzer (id TEXT PRIMARY KEY, name TEXT NOT NULL, hh TEXT NOT NULL, seit INTEGER NOT NULL)",
  "CREATE INDEX IF NOT EXISTS nutzer_hh ON nutzer (hh)",
  "CREATE TABLE IF NOT EXISTS sitzungen (hash TEXT PRIMARY KEY, nutzer TEXT NOT NULL, seit INTEGER NOT NULL, zuletzt INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS codes (code TEXT PRIMARY KEY, art TEXT NOT NULL, ziel TEXT NOT NULL, bis INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS rettung (nutzer TEXT PRIMARY KEY, hash TEXT NOT NULL, seit INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS ents (hh TEXT NOT NULL, art TEXT NOT NULL, id TEXT NOT NULL, vis TEXT NOT NULL DEFAULT '', daten TEXT NOT NULL, seq INTEGER NOT NULL, PRIMARY KEY (hh, art, id))",
  "CREATE INDEX IF NOT EXISTS ents_seq ON ents (hh, seq)",
  "CREATE TABLE IF NOT EXISTS abos (endpoint TEXT PRIMARY KEY, nutzer TEXT NOT NULL, abo TEXT NOT NULL)",
  "CREATE TABLE IF NOT EXISTS push_schluessel (id INTEGER PRIMARY KEY, privat TEXT NOT NULL, oeffentlich TEXT NOT NULL)",
  "CREATE TABLE IF NOT EXISTS gemeldet (schluessel TEXT PRIMARY KEY, am INTEGER NOT NULL)",
];
let bereit = null;
async function schema(db) {
  if (!bereit) bereit = (async () => { for (const s of SCHEMA) await db.prepare(s).run(); })().catch(e => { bereit = null; throw e; });
  return bereit;
}
async function naechsteSeq(db) {
  const r = await db.prepare("UPDATE zaehler SET n = n + 1 WHERE id = 1 RETURNING n").first();
  return r.n;
}

// ---------- Sitzung ----------
async function sitzungAnlegen(db, nutzerId, jetzt) {
  const token = zufall(32);
  await db.prepare("INSERT INTO sitzungen (hash, nutzer, seit, zuletzt) VALUES (?1, ?2, ?3, ?3)").bind(await sha(token), nutzerId, jetzt).run();
  return token;
}
async function wer(db, token, jetzt) {
  if (typeof token !== "string" || token.length < 20) throw new Fehler("anmelden", 401);
  const h = await sha(token);
  const n = await db.prepare("SELECT n.id, n.name, n.hh FROM sitzungen s JOIN nutzer n ON n.id = s.nutzer WHERE s.hash = ?1").bind(h).first();
  if (!n) throw new Fehler("anmelden", 401);
  // „zuletzt“ höchstens einmal je Stunde schreiben
  await db.prepare("UPDATE sitzungen SET zuletzt = ?2 WHERE hash = ?1 AND zuletzt < ?3").bind(h, jetzt, jetzt - 3600e3).run();
  return n;
}
async function haushaltAnlegen(db, name, von, jetzt) {
  const id = neueId();
  await db.prepare("INSERT INTO haushalte (id, name, von, seit) VALUES (?1, ?2, ?3, ?4)").bind(id, name, von, jetzt).run();
  return id;
}
async function codeEinloesen(db, code, art, jetzt) {
  const c = await db.prepare("SELECT ziel, bis FROM codes WHERE code = ?1 AND art = ?2").bind(code, art).first();
  if (!c) throw new Fehler("code_unbekannt");
  if (c.bis < jetzt) throw new Fehler("code_abgelaufen");
  return c.ziel;
}

// Wechsel in einen anderen Haushalt: was nur dem Nutzer gehört (vis = seine id), zieht mit.
// War er allein, zieht alles mit; was es im Ziel schon gibt (Hauptliste „haupt“, gleiches Produkt),
// bleibt dort — Artikel der alten Hauptliste landen so in der gemeinsamen.
async function umziehen(db, nutzer, neuHh, alles = false) {
  const alt = nutzer.hh;
  if (alt === neuHh) return;
  const seq = await naechsteSeq(db);
  const eigene = alles
    ? await db.prepare("SELECT art, id FROM ents WHERE hh = ?1").bind(alt).all()
    : await db.prepare("SELECT art, id FROM ents WHERE hh = ?1 AND vis = ?2").bind(alt, nutzer.id).all();
  for (const e of eigene.results) {
    // gleiche id im Ziel gibt es praktisch nicht (Zufalls-ids); sicherheitshalber überspringen
    await db.prepare("UPDATE OR IGNORE ents SET hh = ?1, seq = ?2 WHERE hh = ?3 AND art = ?4 AND id = ?5").bind(neuHh, seq, alt, e.art, e.id).run();
  }
  await db.prepare("UPDATE nutzer SET hh = ?1 WHERE id = ?2").bind(neuHh, nutzer.id).run();
  await aufraeumen(db, alt);
}
// Leerer Haushalt → weg. Sonst bekommt er einen neuen Verantwortlichen, falls der alte fehlt.
async function aufraeumen(db, hh) {
  const rest = await db.prepare("SELECT id FROM nutzer WHERE hh = ?1 ORDER BY seit").bind(hh).all();
  if (!rest.results.length) {
    await db.prepare("DELETE FROM ents WHERE hh = ?1").bind(hh).run();
    await db.prepare("DELETE FROM codes WHERE ziel = ?1 AND art = 'einladung'").bind(hh).run();
    await db.prepare("DELETE FROM haushalte WHERE id = ?1").bind(hh).run();
    return;
  }
  const h = await db.prepare("SELECT von FROM haushalte WHERE id = ?1").bind(hh).first();
  if (!rest.results.some(r => r.id === h?.von)) await db.prepare("UPDATE haushalte SET von = ?1 WHERE id = ?2").bind(rest.results[0].id, hh).run();
}

// ---------- Abgleich ----------
// Eine Änderung: { cid, art, id, felder: {…}, at }. Jedes Feld trägt seine Zeit (daten._t[feld]);
// ein Feld wird nur übernommen, wenn es nicht älter ist als das gespeicherte (der spätere gewinnt,
// auch wenn ein Handy offline war und erst später schickt). Felder mit „_“ setzt nur der Server.
export function zusammenfuehren(daten, felder, at, von, jetzt) {
  const d = daten ? { ...daten } : { _von: von, _am: jetzt };
  const t = { ...(d._t || {}) };
  let geaendert = !daten;
  for (const [k, v] of Object.entries(felder)) {
    if (k.startsWith("_")) continue;
    if (t[k] !== undefined && at < t[k]) continue;
    if (d[k] !== v || t[k] !== at) geaendert = true;
    d[k] = v; t[k] = at;
  }
  d._t = t;
  return { daten: d, geaendert };
}
// Wer sieht einen Eintrag? '' = ganzer Haushalt, sonst die id des Besitzers.
function sichtFuer(art, daten, listenSicht) {
  if (art === "liste" || art === "karte") return daten.privat ? daten._von : "";
  if (art === "artikel") return listenSicht ?? "";
  return "";
}

async function abgleich(db, nutzer, body, jetzt) {
  const aenderungen = Array.isArray(body.aenderungen) ? body.aenderungen.slice(0, 500) : [];
  const ok = [], abgelehnt = [];
  if (aenderungen.length) {
    const anzahl = await db.prepare("SELECT COUNT(*) AS n FROM ents WHERE hh = ?1").bind(nutzer.hh).first();
    const seq = await naechsteSeq(db);
    let neu = 0;
    for (const a of aenderungen) {
      try {
        if (!a || typeof a.cid !== "string" || !ARTEN.has(a.art) || typeof a.id !== "string" || !a.id || a.id.length > 60) throw new Fehler("ungueltig");
        if (!a.felder || typeof a.felder !== "object" || JSON.stringify(a.felder).length > MAX_FELDER) throw new Fehler("zu_gross");
        const at = Number.isFinite(a.at) ? Math.min(a.at, jetzt + 60e3) : jetzt;
        const alt = await db.prepare("SELECT vis, daten FROM ents WHERE hh = ?1 AND art = ?2 AND id = ?3").bind(nutzer.hh, a.art, a.id).first();
        if (alt && alt.vis && alt.vis !== nutzer.id) throw new Fehler("fremd");
        if (!alt && anzahl.n + neu >= MAX_EINTRAEGE) throw new Fehler("voll");
        const vorher = alt ? JSON.parse(alt.daten) : null;
        // „privat“ darf nur ändern, wem die Liste/Karte gehört
        const felder = { ...a.felder };
        if (vorher && "privat" in felder && vorher._von !== nutzer.id) delete felder.privat;
        const { daten, geaendert } = zusammenfuehren(vorher, felder, at, nutzer.id, jetzt);
        let listenSicht;
        if (a.art === "artikel") {
          const l = daten.liste ? await db.prepare("SELECT vis FROM ents WHERE hh = ?1 AND art = 'liste' AND id = ?2").bind(nutzer.hh, String(daten.liste)).first() : null;
          if (l && l.vis && l.vis !== nutzer.id) throw new Fehler("fremd");
          listenSicht = l?.vis ?? (alt?.vis || "");
        }
        const vis = sichtFuer(a.art, daten, listenSicht);
        if (geaendert || !alt || alt.vis !== vis) {
          await db.prepare("INSERT INTO ents (hh, art, id, vis, daten, seq) VALUES (?1, ?2, ?3, ?4, ?5, ?6) ON CONFLICT (hh, art, id) DO UPDATE SET vis = excluded.vis, daten = excluded.daten, seq = excluded.seq")
            .bind(nutzer.hh, a.art, a.id, vis, JSON.stringify(daten), seq).run();
          if (!alt) neu++;
          // Liste wird privat oder geteilt: ihre Artikel ziehen mit
          if (a.art === "liste" && (alt?.vis ?? "") !== vis) {
            await db.prepare("UPDATE ents SET vis = ?1, seq = ?2 WHERE hh = ?3 AND art = 'artikel' AND json_extract(daten, '$.liste') = ?4").bind(vis, seq, nutzer.hh, a.id).run();
          }
        }
        ok.push(a.cid);
      } catch (e) {
        if (!(e instanceof Fehler)) throw e;
        abgelehnt.push({ cid: a?.cid, grund: e.code });
      }
    }
  }
  const seit = Number.isFinite(body.seit) ? body.seit : 0;
  const zeilen = await db.prepare("SELECT art, id, vis, daten, seq FROM ents WHERE hh = ?1 AND seq > ?2 ORDER BY seq LIMIT 5001").bind(nutzer.hh, seit).all();
  let liste = zeilen.results, mehr = false;
  if (liste.length > 5000) {
    // nicht mitten in einer seq abschneiden
    const letzte = liste[4999].seq;
    liste = liste.filter(z => z.seq < letzte || z === liste[0]);
    if (!liste.length) liste = zeilen.results.slice(0, 5000);
    mehr = true;
  }
  const eintraege = liste.map(z => (z.vis && z.vis !== nutzer.id)
    ? { art: z.art, id: z.id, weg: true }
    : { art: z.art, id: z.id, vis: z.vis, daten: JSON.parse(z.daten) });
  const stand = liste.length ? Math.max(seit, liste[liste.length - 1].seq) : seit;
  return { ok, abgelehnt, eintraege, stand, mehr, ...(await rahmen(db, nutzer)) };
}
async function rahmen(db, nutzer) {
  const h = await db.prepare("SELECT id, name, von FROM haushalte WHERE id = ?1").bind(nutzer.hh).first();
  const m = await db.prepare("SELECT id, name FROM nutzer WHERE hh = ?1 ORDER BY seit").bind(nutzer.hh).all();
  return { ich: { id: nutzer.id, name: nutzer.name }, haushalt: h, mitglieder: m.results };
}

// ---------- Mitteilungen (Web Push, RFC 8291 + 8292; Verfahren wie im Fußball-Worker, dort gegengeprüft) ----------
async function hmac(schl, daten) {
  const k = await crypto.subtle.importKey("raw", schl, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, daten));
}
export async function vapid(db) {
  const lesen = () => db.prepare("SELECT privat, oeffentlich FROM push_schluessel WHERE id = 1").first();
  let z = await lesen();
  if (!z) {
    const k = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    await db.prepare("INSERT OR IGNORE INTO push_schluessel (id, privat, oeffentlich) VALUES (1, ?1, ?2)")
      .bind(JSON.stringify(await crypto.subtle.exportKey("jwk", k.privateKey)), b64u(await crypto.subtle.exportKey("raw", k.publicKey))).run();
    z = await lesen();
  }
  return z;
}
export async function vapidKopf(z, endpoint, jetzt = Date.now()) {
  const te = new TextEncoder(), teil = o => b64u(te.encode(JSON.stringify(o)));
  const ohne = teil({ typ: "JWT", alg: "ES256" }) + "." + teil({ aud: new URL(endpoint).origin, exp: Math.floor(jetzt / 1000) + 12 * 3600, sub: PUSH_ABSENDER });
  const k = await crypto.subtle.importKey("jwk", JSON.parse(z.privat), { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, te.encode(ohne));
  return `vapid t=${ohne}.${b64u(sig)}, k=${z.oeffentlich}`;
}
export async function verschluesseln(abo, text) {
  const te = new TextEncoder(), eins = new Uint8Array([1]);
  const uaPub = unb64u(abo.keys.p256dh), auth = unb64u(abo.keys.auth);
  const as = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", as.publicKey));
  const ua = await crypto.subtle.importKey("raw", uaPub, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const geheim = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: ua }, as.privateKey, 256));
  const ikm = await hmac(await hmac(auth, geheim), verbinden(te.encode("WebPush: info\0"), uaPub, asPub, eins));
  const salz = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salz, ikm);
  const cek = (await hmac(prk, verbinden(te.encode("Content-Encoding: aes128gcm\0"), eins))).slice(0, 16);
  const nonce = (await hmac(prk, verbinden(te.encode("Content-Encoding: nonce\0"), eins))).slice(0, 12);
  const k = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const inhalt = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, k, verbinden(te.encode(text), new Uint8Array([2]))));
  const kopf = new Uint8Array(21);
  kopf.set(salz); new DataView(kopf.buffer).setUint32(16, 4096); kopf[20] = 65;
  return verbinden(kopf, asPub, inhalt);
}
const aboOk = a => a && typeof a.endpoint === "string" && a.endpoint.length < 1000 && PUSH_DIENST.test(a.endpoint)
  && typeof a.keys?.p256dh === "string" && a.keys.p256dh.length < 200 && typeof a.keys?.auth === "string" && a.keys.auth.length < 100;

// Stunde in Luxemburg (Mitteilungen nur 7–22 Uhr)
export function stundeLux(ms) {
  const t = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Luxembourg", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date(ms));
  return Number(t.find(x => x.type === "hour").value);
}
export function tagLux(ms) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Luxembourg" }).format(new Date(ms)); // JJJJ-MM-TT
}
async function senden(db, empfaenger, nachricht) {
  if (!empfaenger.length) return 0;
  const platz = empfaenger.map(() => "?").join(",");
  const abos = await db.prepare(`SELECT endpoint, abo FROM abos WHERE nutzer IN (${platz})`).bind(...empfaenger).all();
  const z = await vapid(db);
  let n = 0;
  for (const a of abos.results) {
    const abo = JSON.parse(a.abo);
    try {
      const r = await fetch(abo.endpoint, {
        method: "POST",
        headers: { authorization: await vapidKopf(z, abo.endpoint), "content-encoding": "aes128gcm", "content-type": "application/octet-stream", ttl: "21600", urgency: "normal" },
        body: await verschluesseln(abo, JSON.stringify(nachricht)),
      });
      if (r.status === 404 || r.status === 410) await db.prepare("DELETE FROM abos WHERE endpoint = ?1").bind(a.endpoint).run();
      else if (r.ok) n++;
    } catch (e) { /* ein Handy nicht erreichbar: die anderen trotzdem */ }
  }
  return n;
}
// Höchstens eine Meldung je Schlüssel und Zeitraum
async function einmal(db, schluessel, sperreMs, jetzt) {
  await db.prepare("DELETE FROM gemeldet WHERE am < ?1").bind(jetzt - 7 * 86400e3).run();
  const r = await db.prepare("INSERT OR IGNORE INTO gemeldet (schluessel, am) VALUES (?1, ?2)").bind(schluessel, jetzt).run();
  if (r.meta?.changes) return true;
  const alt = await db.prepare("SELECT am FROM gemeldet WHERE schluessel = ?1").bind(schluessel).first();
  if (alt && alt.am < jetzt - sperreMs) { await db.prepare("UPDATE gemeldet SET am = ?2 WHERE schluessel = ?1").bind(schluessel, jetzt).run(); return true; }
  return false;
}

// Erinnerung zum Datum einer Liste (stündlich vom Zeitplan)
export async function erinnern(db, jetzt) {
  await schema(db);
  const h = stundeLux(jetzt);
  if (h < 9 || h > 21) return 0;
  const heute = tagLux(jetzt);
  const zeilen = await db.prepare("SELECT hh, id, vis, daten FROM ents WHERE art = 'liste' AND json_extract(daten, '$.erinnern') IS NOT NULL AND json_extract(daten, '$.erinnern') != '' AND json_extract(daten, '$.erinnern') <= ?1 AND COALESCE(json_extract(daten, '$.erinnert'), '') != json_extract(daten, '$.erinnern') AND COALESCE(json_extract(daten, '$.geloescht'), 0) = 0").bind(heute).all();
  let n = 0;
  for (const z of zeilen.results) {
    const d = JSON.parse(z.daten);
    const wer = z.vis ? [z.vis] : (await db.prepare("SELECT id FROM nutzer WHERE hh = ?1").bind(z.hh).all()).results.map(r => r.id);
    await senden(db, wer, { titel: "Erënnerung: " + d.name, text: "Haut ass den Dag fir dës Lëscht.", liste: z.id });
    const { daten } = zusammenfuehren(d, { erinnert: d.erinnern }, jetzt, null, jetzt);
    await db.prepare("UPDATE ents SET daten = ?1, seq = ?2 WHERE hh = ?3 AND art = 'liste' AND id = ?4").bind(JSON.stringify(daten), await naechsteSeq(db), z.hh, z.id).run();
    n++;
  }
  // Artikel mit „bis“-Datum: am Vortag eine Mitteilung (einmal je Artikel und Datum)
  const morgen = tagLux(jetzt + 86400e3);
  const bis = await db.prepare("SELECT hh, id, vis, daten FROM ents WHERE art = 'artikel' AND json_extract(daten, '$.bis') = ?1 AND COALESCE(json_extract(daten, '$.geloescht'), 0) = 0 AND json_extract(daten, '$.erledigt') IS NULL").bind(morgen).all();
  for (const z of bis.results) {
    if (!(await einmal(db, `bis:${z.hh}:${z.id}:${morgen}`, 1e15, jetzt))) continue;
    const d = JSON.parse(z.daten);
    const wer = z.vis ? [z.vis] : (await db.prepare("SELECT id FROM nutzer WHERE hh = ?1").bind(z.hh).all()).results.map(r => r.id);
    await senden(db, wer, { titel: "Muer gebraucht: " + d.name, text: "Steet elo uewen bei Dréngend." });
    n++;
  }
  return n;
}

// ---------- Anfragen ----------
export async function bearbeiten(was, body, env, jetzt = Date.now()) {
  const db = env.DB;
  await schema(db);
  switch (was) {
    case "start": { // { name, code? } — neues Konto; mit Einladungscode gleich in den Haushalt
      if (!nameOk(body.name)) throw new Fehler("name");
      const name = body.name.trim();
      const code = codeNorm(body.code);
      const id = neueId();
      let hh;
      if (code) hh = await codeEinloesen(db, code, "einladung", jetzt);
      else hh = await haushaltAnlegen(db, "Doheem", id, jetzt);
      await db.prepare("INSERT INTO nutzer (id, name, hh, seit) VALUES (?1, ?2, ?3, ?4)").bind(id, name, hh, jetzt).run();
      const token = await sitzungAnlegen(db, id, jetzt);
      return { token, ...(await rahmen(db, { id, name, hh })) };
    }
    case "verbinden": { // { code } — 6 Ziffern von einem Gerät aus dem Haushalt, oder Rettungscode (16 Zeichen, gilt dauerhaft)
      const code = codeNorm(body.code);
      let nutzerId;
      if (code.length === RETTUNG_LAENGE) {
        nutzerId = (await db.prepare("SELECT nutzer FROM rettung WHERE hash = ?1").bind(await sha(code)).first())?.nutzer;
        if (!nutzerId) throw new Fehler("code_unbekannt");
      } else {
        nutzerId = await codeEinloesen(db, code, "geraet", jetzt);
        await db.prepare("DELETE FROM codes WHERE code = ?1").bind(code).run();
      }
      const n = await db.prepare("SELECT id, name, hh FROM nutzer WHERE id = ?1").bind(nutzerId).first();
      if (!n) throw new Fehler("code_unbekannt");
      const token = await sitzungAnlegen(db, n.id, jetzt);
      return { token, ...(await rahmen(db, n)) };
    }
  }
  const ich = await wer(db, body.token, jetzt);
  switch (was) {
    case "abgleich": return abgleich(db, ich, body, jetzt);
    case "einladen": {
      await db.prepare("DELETE FROM codes WHERE bis < ?1").bind(jetzt).run();
      let code;
      for (let i = 0; i < 5; i++) {
        code = einladungsCode();
        const r = await db.prepare("INSERT OR IGNORE INTO codes (code, art, ziel, bis) VALUES (?1, 'einladung', ?2, ?3)").bind(code, ich.hh, jetzt + EINLADUNG_MS).run();
        if (r.meta?.changes) return { code, bis: jetzt + EINLADUNG_MS };
      }
      throw new Fehler("nochmal", 503);
    }
    case "geraet": { // { fuer } — Code, mit dem sich ein Handy als dieses Mitglied verbindet
      const fuer = body.fuer || ich.id;
      const m = await db.prepare("SELECT id FROM nutzer WHERE id = ?1 AND hh = ?2").bind(fuer, ich.hh).first();
      if (!m) throw new Fehler("fremd", 403);
      await db.prepare("DELETE FROM codes WHERE bis < ?1 OR (art = 'geraet' AND ziel = ?2)").bind(jetzt, fuer).run();
      for (let i = 0; i < 5; i++) {
        const code = geraeteCode();
        const r = await db.prepare("INSERT OR IGNORE INTO codes (code, art, ziel, bis) VALUES (?1, 'geraet', ?2, ?3)").bind(code, fuer, jetzt + GERAET_MS).run();
        if (r.meta?.changes) return { code, bis: jetzt + GERAET_MS };
      }
      throw new Fehler("nochmal", 503);
    }
    case "rettung": { // neuer Rettungscode für mich, der alte gilt dann nicht mehr; in der Datenbank nur die Prüfsumme
      const code = einladungsCode(RETTUNG_LAENGE);
      await db.prepare("INSERT INTO rettung (nutzer, hash, seit) VALUES (?1, ?2, ?3) ON CONFLICT (nutzer) DO UPDATE SET hash = ?2, seit = ?3").bind(ich.id, await sha(code), jetzt).run();
      return { code };
    }
    case "beitreten": { // { code } — in einen anderen Haushalt wechseln
      const hh = await codeEinloesen(db, codeNorm(body.code), "einladung", jetzt);
      if (hh === ich.hh) return rahmen(db, ich);
      const andere = await db.prepare("SELECT COUNT(*) AS n FROM nutzer WHERE hh = ?1 AND id != ?2").bind(ich.hh, ich.id).first();
      if (andere.n > 0 && !body.trotzdem) throw new Fehler("schon_im_haushalt");
      await umziehen(db, ich, hh, andere.n === 0);
      return rahmen(db, { ...ich, hh });
    }
    case "verlassen": { // eigener neuer Haushalt, private Listen ziehen mit
      const andere = await db.prepare("SELECT COUNT(*) AS n FROM nutzer WHERE hh = ?1 AND id != ?2").bind(ich.hh, ich.id).first();
      if (!andere.n) throw new Fehler("allein");
      const hh = await haushaltAnlegen(db, "Doheem", ich.id, jetzt);
      await umziehen(db, ich, hh);
      return rahmen(db, { ...ich, hh });
    }
    case "entfernen": { // { wen } — nur wer den Haushalt angelegt hat
      const h = await db.prepare("SELECT von FROM haushalte WHERE id = ?1").bind(ich.hh).first();
      if (h?.von !== ich.id) throw new Fehler("nicht_erlaubt", 403);
      const w = await db.prepare("SELECT id, name, hh FROM nutzer WHERE id = ?1 AND hh = ?2").bind(body.wen, ich.hh).first();
      if (!w || w.id === ich.id) throw new Fehler("fremd", 403);
      const hh = await haushaltAnlegen(db, "Doheem", w.id, jetzt);
      await umziehen(db, w, hh);
      return rahmen(db, ich);
    }
    case "name": {
      if (!nameOk(body.name)) throw new Fehler("name");
      await db.prepare("UPDATE nutzer SET name = ?1 WHERE id = ?2").bind(body.name.trim(), ich.id).run();
      return rahmen(db, { ...ich, name: body.name.trim() });
    }
    case "haushaltname": {
      if (!nameOk(body.name)) throw new Fehler("name");
      await db.prepare("UPDATE haushalte SET name = ?1 WHERE id = ?2").bind(body.name.trim(), ich.hh).run();
      return rahmen(db, ich);
    }
    case "loeschen": { // Konto weg: Sitzungen, Abos, private Einträge; leerer Haushalt ganz
      await db.prepare("DELETE FROM ents WHERE hh = ?1 AND vis = ?2").bind(ich.hh, ich.id).run();
      await db.prepare("DELETE FROM sitzungen WHERE nutzer = ?1").bind(ich.id).run();
      await db.prepare("DELETE FROM abos WHERE nutzer = ?1").bind(ich.id).run();
      await db.prepare("DELETE FROM codes WHERE art = 'geraet' AND ziel = ?1").bind(ich.id).run();
      await db.prepare("DELETE FROM rettung WHERE nutzer = ?1").bind(ich.id).run();
      await db.prepare("DELETE FROM nutzer WHERE id = ?1").bind(ich.id).run();
      await aufraeumen(db, ich.hh);
      return { geloescht: true };
    }
    case "abmelden": {
      await db.prepare("DELETE FROM sitzungen WHERE hash = ?1").bind(await sha(body.token)).run();
      return { ok: true };
    }
    case "push_schluessel": return { schluessel: (await vapid(db)).oeffentlich };
    case "push_an": {
      if (!aboOk(body.abo)) throw new Fehler("abo");
      await db.prepare("INSERT INTO abos (endpoint, nutzer, abo) VALUES (?1, ?2, ?3) ON CONFLICT (endpoint) DO UPDATE SET nutzer = excluded.nutzer, abo = excluded.abo")
        .bind(body.abo.endpoint, ich.id, JSON.stringify({ endpoint: body.abo.endpoint, keys: body.abo.keys })).run();
      return { ok: true };
    }
    case "push_aus": {
      await db.prepare("DELETE FROM abos WHERE endpoint = ?1 AND nutzer = ?2").bind(String(body.endpoint || ""), ich.id).run();
      return { ok: true };
    }
    case "melden": { // { was: "einkaufen" | "dringend", text } an die anderen im Haushalt
      const art = body.was === "dringend" ? "dringend" : body.was === "test" ? "test" : "einkaufen";
      const text = String(body.text || "").slice(0, 120);
      const andere = (await db.prepare("SELECT id FROM nutzer WHERE hh = ?1 AND id != ?2").bind(ich.hh, ich.id).all()).results.map(r => r.id);
      const ziel = art === "test" ? [ich.id] : andere;
      const sperre = art === "einkaufen" ? 30 * 60e3 : 20e3;
      if (!(await einmal(db, `${art}:${ich.id}:${art === "dringend" ? text : ""}`, sperre, jetzt))) return { gesendet: 0, gesperrt: true };
      const h = stundeLux(jetzt);
      if (art !== "test" && (h < 7 || h >= 22)) return { gesendet: 0, nacht: true };
      const titel = art === "einkaufen" ? `${ich.name} geet akafen` : art === "dringend" ? `${ich.name}: dréngend` : "Test";
      const inhalt = art === "einkaufen" ? (text || "Nach eppes op d'Lëscht?") : (text || "D'Matdeelunge funktionéieren.");
      return { gesendet: await senden(db, ziel, { titel, text: inhalt }) };
    }
  }
  throw new Fehler("unbekannt", 404);
}

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return antwort({});
    const url = new URL(req.url);
    if (req.method === "GET" && (url.pathname === "/" || url.pathname === "")) return antwort({ app: "listen", fassung: FASSUNG, db: !!env.DB });
    const m = url.pathname.match(/^\/api\/([a-z_]+)$/);
    if (!m || req.method !== "POST") return antwort({ fehler: "unbekannt" }, 404);
    if (!env.DB) return antwort({ fehler: "keine_datenbank" }, 500);
    let body;
    try { const t = await req.text(); if (t.length > 400000) throw 0; body = JSON.parse(t || "{}"); } catch (e) { return antwort({ fehler: "json" }, 400); }
    try { return antwort(await bearbeiten(m[1], body, env)); }
    catch (e) {
      if (e instanceof Fehler) return antwort({ fehler: e.code }, e.status);
      console.log("Fehler", e?.stack || e);
      return antwort({ fehler: "server" }, 500);
    }
  },
  async scheduled(ev, env, ctx) {
    if (env.DB) ctx.waitUntil(erinnern(env.DB, Date.now()));
  },
};
