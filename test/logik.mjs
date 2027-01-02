// node test/logik.mjs — Logik der App (Block zwischen „Logik“ und „Oberfläche“ in index.html) und Katalog.
// Gegenprobe: node test/logik.mjs --gegenprobe (verdirbt Code-128-Tabelle und Abteilungsregel, muss rot werden)
import { readFileSync } from "node:fs";
import vm from "node:vm";
import * as W from "../worker/worker.js";

const GEGEN = process.argv.includes("--gegenprobe");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
let code = html.slice(html.indexOf("/* ===================== Logik"), html.indexOf("/* ===================== Oberfläche"));
if (GEGEN) {
  code = code.replace('"212222 222122', '"222122 212222').replace("w.length > t.length && w.endsWith(t)", "false").replace('fisch: "🐟"', 'fisch: "x"').replace('const loeschen = nurListe || l.id === "haupt"', 'const loeschen = true').replace('a.erledigtVon === opt.ich ||', '');
}
const ctx = { window: {}, crypto: globalThis.crypto, btoa, atob, Intl, console };
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../vendor/qrcode.js", import.meta.url), "utf8"), ctx);
vm.runInContext(readFileSync(new URL("../katalog.js", import.meta.url), "utf8"), ctx);
vm.runInContext(code + "\n;globalThis.__L = { rezeptNameLb, rezeptPflege, abtVon, symbolVon, vorlageLaden, logoSuche, logoFuer, norm, katalogBauen, katalogTreffer, produktSchluessel, abteilung, parseEingabe, parseMenge, mengePlus, mengeEinheit, leererStand, mischen, lokalAendern, antwortAnwenden, einkaufsAnsicht, fertigPlan, eintragPlan, vorschlaege, oftGekauft, sicherungBauen, sicherungEinspielen, ean13Muster, ean8Muster, code128Muster, eanGueltig, kartenFormat, strichcodeSvg, offAbteilung, istDringend, tagPlus, tagVon, codeArt, C128, ABTEILUNGEN, ABT_ICO, symbol, FERTIGE, LISTENARTEN, merkEintrag, fertigeAnlegen, fertigeUmstellen, fertigeText, scanGueltig, katalogAusProdukt, offName, SCAN_FORMATE, kartenSortiert, karteVerschieben, FARBEN, karteFormatAusScan, syncZustand, zeilenText, FARBWAHL, schriftAuf, kontrastWeiss, LISTEN_ICO, listenIco, einEmoji };", ctx);
const L = ctx.__L;

let fehler = 0, n = 0;
const ok = (b, was) => { n++; if (!b) { fehler++; console.log("✗", was); } };
const gleich = (a, b, was) => ok(JSON.stringify(a) === JSON.stringify(b), `${was}: ${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`);

// --- Katalog ---
const K = L.katalogBauen(ctx.window.KATALOG);
const abtGueltig = new Set(L.ABTEILUNGEN.map(a => a[0]));
ok(K.eintraege.length >= 450, "Katalog hat " + K.eintraege.length + " Artikel");
ok(K.eintraege.every(e => abtGueltig.has(e.abt)), "Abteilungen gültig");
const ids = K.eintraege.map(e => e.id);
gleich(ids.filter((x, i) => ids.indexOf(x) !== i), [], "Katalog-ids eindeutig");
// Wörter, die in zwei Produkten vorkommen: erlaubt nur, wenn hier bewusst aufgeführt
const ERLAUBT_DOPPELT = new Set(["paprika", "sirop", "noix", "kakao", "dosen", "pizza", "glace", "kekse", "pate a pizza", "biscuits", "hefe"]);
const wo = new Map();
for (const e of K.eintraege) for (const w of new Set([...e.de, ...e.fr, ...e.lb].map(L.norm))) { if (!wo.has(w)) wo.set(w, []); wo.get(w).push(e.id); }
const doppelt = [...wo.entries()].filter(([w, es]) => es.length > 1 && !ERLAUBT_DOPPELT.has(w));
gleich(doppelt.map(([w, es]) => w + "→" + es.join("/")), [], "Wort in zwei Produkten");

const T = name => L.katalogTreffer(K, name)?.id;
gleich([T("Gromperen"), T("Kartoffeln"), T("pommes de terre"), T("Kartoffel"), T("PATATES")], Array(5).fill("obst:kartoffeln"), "drei Sprachen, ein Produkt");
// Emojis neben dem Wort (vom Nutzer, 16.12.2026): je eines, auch auf älteren iPhones (bis Emoji 14, iOS 15.4)
const NEUER = /[\u{1FA75}-\u{1FA77}\u{1FA87}-\u{1FA8F}\u{1FAAD}-\u{1FAAF}\u{1FABB}-\u{1FABF}\u{1FACE}-\u{1FACF}\u{1FADA}-\u{1FADF}\u{1FAE8}-\u{1FAEF}\u{1FAF7}-\u{1FAFF}‍]/u;
const einEmoji = x => typeof x === "string" && /^\p{RGI_Emoji}$/v.test(x) && !NEUER.test(x);
ok(L.ABTEILUNGEN.every(([k]) => einEmoji(L.ABT_ICO[k])), "jede Abteilung hat ein Zeichen");
gleich(K.eintraege.filter(e => e.ico && !einEmoji(e.ico)).map(e => e.id + " " + e.ico), [], "Katalog-Emojis gültig");
ok(K.eintraege.filter(e => e.ico).length >= 300, "Emojis für " + K.eintraege.filter(e => e.ico).length + " Artikel");
gleich([L.symbol(K, {}, "Äpfel"), L.symbol(K, {}, "Gromperen"), L.symbol(K, {}, "Quark"), L.symbol(K, {}, "Spülmaschinentabs"), L.symbol(K, {}, "Schrauben")], ["🍎", "🥔", "🥛", "🧹", "🛒"], "Zeichen: Katalog, Luxemburgisch, Abteilung, eigenes Wort");
gleich(L.symbol(K, { "x:schrauben": { name: "Schrauben", abt: "haushalt" } }, "Schrauben"), "🧹", "eigenes Wort verschoben → Zeichen der Abteilung");
// Fertige Listen (vom Nutzer, 16.12.2026): gültige Art, alles einzeln eintragbar, nichts doppelt
for (const f of L.FERTIGE) {
  const teile = L.parseEingabe(f.text.replace(/ \| /g, " oder "));
  ok(L.LISTENARTEN.some(x => x[0] === f.art) && teile.length >= 10 && teile.every(t => t.name && !t.menge), "Fertige Liste " + f.name + ": " + teile.length);
  const ks = teile.map(t => L.produktSchluessel(K, t.name));
  gleich(ks.filter((x, i) => ks.indexOf(x) !== i), [], "Fertige Liste " + f.name + " ohne Doppelte");
}
// Fertige Listen von Anfang an (vom Nutzer, 16.12.2026): feste ids, nichts doppelt, Gelöschtes kommt nicht wieder
{
  const D4 = L.leererStand();
  const a1 = L.fertigeAnlegen(D4, K, 1);
  gleich(a1.filter(x => x[0] === "liste").map(x => x[1] + ":" + x[2].art), ["f-woche:vorlage", "f-ferien:pack", "f-grill:vorlage"], "drei Listen mit festen ids");
  for (const [art, id, f] of a1) L.lokalAendern(D4, art, id, f, 1);
  gleich(L.fertigeAnlegen(D4, K, 2), [], "zweimal: nichts Neues");
  L.lokalAendern(D4, "liste", "f-grill", { geloescht: true }, 3);
  L.lokalAendern(D4, "liste", "f-woche", { name: "Unser Wocheneinkauf" }, 3);
  gleich(L.fertigeAnlegen(D4, K, 4), [], "gelöscht/umbenannt: kommt nicht wieder");
  const D5 = L.leererStand();
  L.lokalAendern(D5, "liste", "x", { name: "Grillabend", art: "vorlage" }, 1);
  ok(!L.fertigeAnlegen(D5, K, 2).some(x => x[1] === "f-grill"), "eigene Liste gleichen Namens: keine zweite");
}
// Merkliste: ein Eintrag, Telefon und Link heraus (vom Nutzer, 16.12.2026)
gleich(L.merkEintrag("Pizzeria Da Mario, Westende 058 23 45 67"), { tel: "058 23 45 67", name: "Pizzeria Da Mario, Westende" }, "Merk: Name + Telefon, Komma bleibt");
gleich(L.merkEintrag("+352 621 123 456"), { tel: "+352 621 123 456", name: "+352 621 123 456" }, "Merk: nur Nummer");
gleich(L.merkEintrag("Fischrestaurant am Hafen www.zeehaven.be"), { link: "www.zeehaven.be", name: "Fischrestaurant am Hafen" }, "Merk: Link");
gleich(L.merkEintrag("vor 2027 die 3 Fahrräder zur Inspektion"), { name: "Vor 2027 die 3 Fahrräder zur Inspektion" }, "Merk: Satz mit Zahlen bleibt Satz");
gleich(L.merkEintrag("Zahnarzt anrufen Tel: 26 12 34 56"), { tel: "26 12 34 56", name: "Zahnarzt anrufen" }, "Merk: „Tel:“ weg");
{
  const D3 = L.leererStand();
  L.lokalAendern(D3, "liste", "m", { name: "Ferienideen", art: "merken" }, 1);
  const pl = L.eintragPlan(D3, K, "Restaurant Le Homard, 1 rue de la Mer, 059 11 22 33", "m", 2);
  gleich(pl.neu.map(n => [n.felder.name, n.felder.tel, n.felder.menge]), [["Restaurant Le Homard, 1 rue de la Mer", "059 11 22 33", ""]], "Merkliste: ein Eintrag statt drei, keine Menge");
}
gleich([T("réi Ham"), T("gekachten Ham"), T("Ham")], ["fleisch:rohschinken", "fleisch:schinken", "fleisch:schinken"], "Réi Ham / gekachten Ham (vom Nutzer)");
gleich([T("Kinderzahnpasta"), T("Kannerzännseef"), T("Zahnpasta")], ["drogerie:kinderzahnpasta", "drogerie:kinderzahnpasta", "drogerie:zahnpasta"], "Kinderzahnpasta eigenes Produkt (vom Nutzer, 16.12.2026)");
gleich([T("Miel"), T("miel"), T("Mehl")], ["backen:mehl", "backen:mehl", "backen:mehl"], "Miel = Mehl (vom Nutzer, 16.12.2026)");
gleich([T("Milch"), T("Mëllech"), T("lait")], Array(3).fill("milch:milch"), "Milch");
gleich([T("Äpfel"), T("apfel"), T("Äppel")], Array(3).fill("obst:apfel"), "Umlaute egal");
gleich(T("Eis"), "tk:tiefkuhlpizza" === T("Eis") ? "x" : T("Eis"), "Eis ist da");
ok(T("Eis") !== T("Eier"), "Eis ≠ Eier");
gleich(T("Schrauben"), undefined, "Unbekanntes");
const A = (name, P = {}) => L.abteilung(K, P, name);
gleich([A("Vollkornbrot"), A("Roggenbrot"), A("Erdbeerjoghurt"), A("fromage râpé"), A("Bio Hafermilch"), A("Schrauben")],
  ["brot", "brot", "milch", "milch", "milch", "sonstiges"], "Abteilung über Wortteile");
gleich(A("Schrauben", { "x:schrauben": { abt: "haushalt" } }), "haushalt", "eigene Zuordnung gewinnt");
gleich(A("Milch", { "milch:milch": { abt: "getraenke" } }), "getraenke", "eigene Zuordnung auch bei Katalogwort");

// --- Eingabe ---
const P = t => L.parseEingabe(t).map(x => [x.name, x.menge]);
gleich(P("2 l Milch"), [["Milch", "2 l"]], "2 l Milch");
gleich(P("2l Milch"), [["Milch", "2 l"]], "2l Milch");
gleich(P("Milch x2"), [["Milch", "2"]], "Milch x2");
gleich(P("6 Eier"), [["Eier", "6"]], "6 Eier");
gleich(P("2x Butter"), [["Butter", "2"]], "2x Butter");
gleich(P("Mehl 500 g"), [["Mehl", "500 g"]], "Mehl 500 g");
gleich(P("milch, 6 Eier,  brot ,"), [["Milch", ""], ["Eier", "6"], ["Brot", ""]], "mehrere mit Komma");
gleich(P("Tomaten 3"), [["Tomaten", "3"]], "Zahl hinten");
gleich(P("1,5 kg Kartoffeln"), [["Kartoffeln", "1,5 kg"]], "Komma-Zahl");
gleich(P("7up"), [["7up", ""]], "7up bleibt");
gleich([L.mengePlus("", 1), L.mengePlus("2 l", 1), L.mengePlus("2", -1), L.mengePlus("1", -1), L.mengePlus("1,5 kg", 1)], ["2", "3 l", "1", "", "2,5 kg"], "Menge ±");
gleich([L.mengeEinheit("3", "kg"), L.mengeEinheit("3 kg", "Stk"), L.mengeEinheit("", "l")], ["3 kg", "3", "1 l"], "Einheit");

// --- Zusammenführen: App und Worker rechnen gleich ---
for (let i = 0; i < 300; i++) {
  const r = () => Math.floor(Math.random() * 5);
  let a = null, b = null;
  for (let j = 0; j < 6; j++) {
    const felder = { [["name", "menge", "laden"][r() % 3]]: "w" + r(), ...(r() > 2 ? { _von: "x" } : {}) };
    const at = 100 + r() * 10;
    a = L.mischen(a, felder, at, "u", 50).daten;
    b = W.zusammenfuehren(b, felder, at, "u", 50).daten;
  }
  if (JSON.stringify(a) !== JSON.stringify(b)) { ok(false, "mischen ≠ Worker"); break; }
}
ok(true, "mischen = Worker");

// --- Einkaufsansicht ---
const JETZT = new Date(2026, 11, 14, 10, 0).getTime();
const heute = L.tagVon(JETZT);
function stand() {
  const D = L.leererStand();
  D.ich = { id: "u1", name: "Laurent" };
  let t = JETZT - 1000;
  const set = (art, id, f) => L.lokalAendern(D, art, id, f, ++t);
  set("liste", "haupt", { name: "Einkauf", art: "einkauf", einkauf: true, farbe: "" });
  set("liste", "west", { name: "Westende", art: "einkauf", einkauf: true, farbe: "#2563EB" });
  set("liste", "putz", { name: "Putzfrau", art: "einkauf", einkauf: true, farbe: "#16A34A" });
  set("liste", "weih", { name: "Weihnachten", art: "einkauf", einkauf: false });
  set("liste", "ferien", { name: "Ferien", art: "pack" });
  const art = (id, f) => set("artikel", id, { erledigt: null, eile: "normal", laden: "", ...f, p: L.produktSchluessel(K, f.name) });
  art("a1", { liste: "haupt", name: "Milch" });
  art("a2", { liste: "west", name: "Brot" });
  art("a3", { liste: "haupt", name: "Zahnpasta", laden: "DM" });
  art("a4", { liste: "haupt", name: "Windeln", laden: "DM", eile: "dringend" });
  art("a5", { liste: "putz", name: "Spülmittel" });
  art("a6", { liste: "putz", name: "Glasreiniger", eile: "dringend" });
  art("a7", { liste: "weih", name: "Kerzen" });
  art("a8", { liste: "haupt", name: "Grillkohle", eile: "irgendwann" });
  art("a9", { liste: "haupt", name: "Torte", bis: L.tagPlus(heute, 1) });
  art("a10", { liste: "haupt", name: "Sahne", bis: L.tagPlus(heute, 3) });
  art("a11", { liste: "ferien", name: "Sonnencreme" });
  return D;
}
let D = stand();
let v = L.einkaufsAnsicht(D, { putz: true }, K, JETZT);
gleich(v.chips.map(c => c.name + (c.an ? "" : ":aus") + c.offen), ["Einkauf6", "Westende1", "Putzfrau:aus2"], "Schalter (Weihnachten nicht dabei)");
gleich(v.dringend.map(a => a.name), ["Glasreiniger", "Torte", "Windeln"], "Dringend: auch aus ausgeschalteter Liste und „bis morgen“");
gleich(v.abteilungen.map(g => g.abt + ":" + g.artikel.map(a => a.name).join("+")), ["brot:Brot", "milch:Milch+Sahne"], "Abteilungen (Spülmittel aus, Torte nur oben)");
gleich(v.laeden.map(b => [b.laden, b.offen, b.dringend, b.artikel.map(a => a.name)]), [["DM", 2, 1, ["Windeln", "Zahnpasta"]]], "Laden-Block mit Dringendem");
gleich(v.gelegenheit.map(a => a.name), ["Grillkohle"], "Bei Gelegenheit");
v = L.einkaufsAnsicht(D, {}, K, JETZT);
ok(v.abteilungen.some(g => g.abt === "haushalt" && g.artikel.some(a => a.name === "Spülmittel")), "eingeschaltet: Putzfrau dabei");

// Abhaken + Fertig
for (const id of ["a1", "a2", "a6", "a5"]) L.lokalAendern(D, "artikel", id, { erledigt: JETZT }, JETZT);
v = L.einkaufsAnsicht(D, { putz: true }, K, JETZT);
gleich(v.erledigt, 3, "abgehakt gezählt (Spülmittel ist aus)");
const plan = L.fertigPlan(D, { putz: true }, JETZT);
gleich(plan.ids.sort(), ["a1", "a2", "a6"], "Fertig räumt Sichtbares weg");
gleich(plan.gruppen.map(g => g.liste + ":" + g.namen.join("+")), ["Westende:Brot", "Putzfrau:Glasreiniger"], "Fertig: was in anderen Listen bleibt");
for (const [art, id, f] of plan.aend) L.lokalAendern(D, art, id, f, JETZT + 1);
gleich(D.ents.produkt["milch:milch"].n, 1, "Produkt gezählt");
gleich(L.oftGekauft(D, new Set(["haupt"]))[0], "Milch", "Oft gekauft");
// Gekauftes anderer Listen bleibt dort durchgestrichen (vom Nutzer, 16.12.2026), Hauptliste wird gelöscht
ok(D.ents.artikel.a1.geloescht && !D.ents.artikel.a2.geloescht && D.ents.artikel.a2.geraeumt && D.ents.artikel.a2.erledigt, "Hauptliste gelöscht, Westende nur geräumt");
v = L.einkaufsAnsicht(D, {}, K, JETZT);
ok(!JSON.stringify(v).includes('"Brot"') && v.erledigt === 1 && v.chips.find(c => c.id === "west").offen === 0, "Geräumtes nicht mehr beim Einkaufen");
gleich(L.fertigPlan(D, {}, JETZT + 2).ids, ["a5"], "zweites Fertig: Geräumtes nicht nochmal");
const loesch = L.fertigPlan(D, {}, JETZT + 3, "west");
gleich([loesch.ids, loesch.aend.filter(x => x[0] === "produkt").length], [["a2"], 0], "In der Liste löschen, ohne doppelt zu zählen");
// Wegräumen nach 12 h: eigenes ab 12 h, fremdes ab 24 h
{
  const D2 = stand(), H = 3600e3, T0 = JETZT;
  L.lokalAendern(D2, "artikel", "a1", { erledigt: T0, erledigtVon: "ich" }, T0);
  L.lokalAendern(D2, "artikel", "a3", { erledigt: T0, erledigtVon: "anna" }, T0);
  L.lokalAendern(D2, "artikel", "a2", { erledigt: T0 + 2 * H, erledigtVon: "ich" }, T0);
  const auto = jetzt => L.fertigPlan(D2, {}, jetzt, null, { bis: jetzt - 12 * H, ich: "ich", fremdBis: jetzt - 24 * H }).ids.sort();
  gleich([auto(T0 + 11 * H), auto(T0 + 13 * H), auto(T0 + 15 * H), auto(T0 + 25 * H)], [[], ["a1"], ["a1", "a2"], ["a1", "a2", "a3"]], "Wegräumen nach 12 h (fremd 24 h)");
}

// Listen aus der Rezepte-App: Produkt/Geschäft nachtragen, eigene Abteilung, verschwinden erst wenn alles weg ist
{
  const D3 = stand(), T0 = JETZT, tu = (art, id, f, at) => L.lokalAendern(D3, art, id, f, at), alle = (r, at) => r.aend.forEach(x => tu(...x, at));
  tu("produkt", L.produktSchluessel(K, "Milch"), { name: "Milch", laden: "Lidl" }, T0);
  tu("liste", "rz1", { name: "Lasagne", art: "einkauf", einkauf: true, rezept: "r1", ico: "🍳" }, T0);
  gleich(L.rezeptPflege(D3, K, T0 + 9e5, true), { aend: [], weg: [] }, "Rezept-Liste ohne bekannte Artikel bleibt stehen");
  tu("artikel", "z1", { liste: "rz1", name: "Milch", menge: "500 ml", erledigt: null }, T0);
  tu("artikel", "z2", { liste: "rz1", name: "Xyzding", abt: "obst", erledigt: null }, T0);
  alle(L.rezeptPflege(D3, K, T0, true), T0);
  ok(D3.ents.artikel.z1.p === L.produktSchluessel(K, "Milch") && D3.ents.artikel.z1.laden === "Lidl", "Produkt und gemerktes Geschäft nachgetragen");
  gleich([D3.ents.artikel.z1.name, D3.ents.artikel.z1.rezeptName, D3.ents.artikel.z2.name], ["Mëllech", "Milch", "Xyzding"], "Name luxemburgisch, Original gemerkt, Unbekanntes bleibt");
  gleich(["Kartoffeln", "Zwiebel", "Paprika", "Paprikapulver"].map(n => L.rezeptNameLb(K, n)), ["Gromperen", "Ënnen", "Paprika", "Paprikapulver"], "Luxemburgisch nur, wenn eindeutig");
  gleich([L.abtVon(D3, K, D3.ents.artikel.z2), L.symbolVon(D3, K, D3.ents.artikel.z2), L.abtVon(D3, K, { name: "Xyzding" })], ["obst", "🥕", "sonstiges"], "unbekannte Zutat: Abteilung aus dem Rezept");
  tu("artikel", "z1", { geraeumt: T0 }, T0);
  gleich(L.rezeptPflege(D3, K, T0 + 9e5, true).weg.length, 0, "noch etwas offen: Liste bleibt");
  tu("artikel", "z2", { geloescht: true }, T0 + 1000);
  gleich(L.rezeptPflege(D3, K, T0 + 30e3, false).weg.length, 0, "von selbst erst nach einer Minute");
  const r = L.rezeptPflege(D3, K, T0 + 30e3, true); gleich(r.weg, [{ id: "rz1", name: "Lasagne", ids: ["z1"] }], "nach Fertig sofort weg");
  alle(r, T0 + 31e3); ok(D3.ents.liste.rz1.geloescht && D3.ents.artikel.z1.geloescht && !D3.ents.liste.west.geloescht, "Liste und Reste gelöscht, andere Listen nicht");
}

// Eintragen: Doppelte über Sprachen, Laden gemerkt
D = stand();
L.lokalAendern(D, "artikel", "g", { liste: "west", name: "Gromperen", p: L.produktSchluessel(K, "Gromperen"), erledigt: null }, JETZT);
L.lokalAendern(D, "produkt", "drogerie:zahnpasta", { name: "Zahnpasta", laden: "DM" }, JETZT);
let e = L.eintragPlan(D, K, "2 kg Kartoffeln, Eier, eier", "haupt", JETZT, false, true);
gleich(e.doppelt.map(d => d.name + "→" + d.vorhanden.name), ["Kartoffeln→Gromperen", "Eier→Eier"], "Doppelte (auch aus anderer Liste und in der Eingabe)");
gleich(L.eintragPlan(D, K, "Kartoffeln", "haupt", JETZT).doppelt.length, 0, "in der Liste selbst: andere Liste zählt nicht");
gleich(L.eintragPlan(D, K, "Kartoffeln", "west", JETZT).doppelt.length, 1, "in der Liste selbst: dort doppelt");
gleich(e.neu.map(x => [x.felder.name, x.felder.menge]), [["Eier", ""]], "neu");
e = L.eintragPlan(D, K, "Kartoffeln", "haupt", JETZT, true);
gleich(e.neu.length, 1, "Trotzdem");
L.lokalAendern(D, "artikel", "a3", { geloescht: true }, JETZT);
e = L.eintragPlan(D, K, "Zahnpasta", "haupt", JETZT);
gleich(e.neu[0].felder.laden, "DM", "Laden kommt vom Produkt");
e = L.eintragPlan(D, K, "Sonnencreme", "ferien", JETZT);
gleich([e.doppelt.length, e.neu[0]?.felder.laden], [1, undefined], "Packliste: nur in sich doppelt, kein Laden");

// Vorschläge
const vs = L.vorschlaege(D, K, "pom", new Set(["haupt", "west"]));
ok(vs.some(x => x.key === "obst:apfel") && vs.some(x => x.key === "obst:kartoffeln" && x.steht), "Vorschläge in allen Sprachen, „steht schon drauf“");
ok(L.vorschlaege(D, K, "Grom", new Set(["west"]))[0].name.startsWith("Gromper"), "Luxemburgisch vorgeschlagen");
{ const k = L.vorschlaege(L.leererStand(), K, "kartoff", new Set())[0]; gleich([k.name, k.neben], ["Gromperen", "Kartoffeln"], "deutsch getippt: Luxemburgisch vorn, Deutsch daneben"); }
{ const k = L.vorschlaege(L.leererStand(), K, "pommes de t", new Set())[0]; gleich([k.name, k.neben], ["Gromperen", "Kartoffeln"], "französisch getippt: genauso"); }
{ const vj = L.vorschlaege(L.leererStand(), K, "jogurt", new Set()); ok(vj.some(x => x.name === "Drénkyoghurt" && x.neben === "Trinkjoghurt"), "„jogurt“ zeigt Drénkyoghurt · Trinkjoghurt (vom Nutzer, 16.12.2026)"); }
{ const k = L.vorschlaege(L.leererStand(), K, "Okra", new Set())[0]; gleich([k.name, k.neben], ["Okra", ""], "ohne luxemburgisches Wort: Deutsch"); }
{ const vt = L.vorschlaege(L.leererStand(), K, "toilett", new Set()); const t = vt.find(x => x.key.endsWith(":toilettenpapier")); ok(t && t.name === "Toilettëpabeier" && t.neben === "Toilettenpapier" && vt.filter(x => x === t || x.key === t.key).length === 1, "„toilett“: eine Zeile, Luxemburgisch vorn, Deutsch daneben (vom Nutzer, 16.12.2026)"); }
{ const v = q => L.vorschlaege(L.leererStand(), K, q, new Set()).map(x => x.name);
  const kk = q => L.vorschlaege(L.leererStand(), K, q, new Set()).map(x => x.key.split(":")[1]);
  gleich(kk("zahnpasta"), ["zahnpasta", "kinderzahnpasta"], "mitten im Wort: darunter (vom Nutzer, 16.12.2026)");
  gleich(v("zahnpasta")[0], "Zännseef", "Zahnpasta heißt Zännseef (erstes luxemburgisches Wort)");
  gleich(kk("pasta").slice(0, 3), ["nudeln", "zahnpasta", "kinderzahnpasta"], "„pasta“: Anfang zuerst (Pasta = Nudeln)");
  ok(!v("zah").includes("Kinderzahnpasta"), "unter 4 Buchstaben nicht mitten im Wort");
  // Lose Schreibweise (vom Nutzer, 16.12.2026): „jogurt“ findet auch Trink- und Sojajoghurt und Eigenes
  const keys = q => L.vorschlaege(L.leererStand(), K, q, new Set()).map(x => x.key);
  ok(["milch:trinkjoghurt", "milch:sojajoghurt", "milch:fruchtjoghurt"].every(k => keys("jogurt").includes(k) || keys("jogurt").some(x => x.endsWith(k.split(":")[1]))), "„jogurt“ findet Trink-, Soja- und Fruchtjoghurt: " + keys("jogurt"));
  ok(keys("yoghurt").length >= 6, "„yoghurt“ findet die Joghurts");
  ok(!v("sahne").includes("tisane"), "lose Schreibweise nicht unter 6 Buchstaben mitten im Wort (sahne ≠ tisane)");
  const De = L.leererStand(); De.ents.produkt["x:aerdbiersjogurt"] = { name: "Äerdbiersjogurt", n: 1, _t: {} };
  ok(L.vorschlaege(De, K, "jogurt", new Set()).some(x => x.name === "Äerdbiersjogurt"), "eigenes „Äerdbiersjogurt“ bei „jogurt“"); }
{ const vm = L.vorschlaege(L.leererStand(), K, "milch", new Set()).filter(x => x.key === "milch:milch").length; gleich(vm, 1, "„milch“: Milch nur einmal (gleiches Wort)"); }

// --- Abgleich auf dem Handy ---
D = L.leererStand(); D.ich = { id: "u1" };
L.lokalAendern(D, "artikel", "x", { name: "Milch", menge: "1" }, 100);
const cid1 = D.queue[0].cid;
L.lokalAendern(D, "artikel", "x", { menge: "2" }, 200);
L.antwortAnwenden(D, { ok: [cid1], abgelehnt: [], stand: 5, eintraege: [
  { art: "artikel", id: "x", vis: "", daten: { name: "Milch", menge: "1", notiz: "Bio", _t: { name: 100, menge: 100, notiz: 150 } } },
  { art: "artikel", id: "y", weg: true },
] });
gleich([D.ents.artikel.x.menge, D.ents.artikel.x.notiz, D.queue.length, D.stand], ["2", "Bio", 1, 5], "Server-Stand + eigene offene Änderung");
D.ents.artikel.y = { name: "weg" };
L.antwortAnwenden(D, { ok: [D.queue[0].cid], stand: 6, eintraege: [{ art: "artikel", id: "y", weg: true }] });
ok(!D.ents.artikel.y && !D.queue.length, "weg = lokal löschen");
L.antwortAnwenden(D, { ok: [], abgelehnt: [{ cid: "z", grund: "fremd" }], stand: 9, eintraege: [] });
gleich(D.stand, 0, "nach Ablehnung alles neu holen");

// --- Sicherung ---
D = stand();
const s = JSON.parse(JSON.stringify(L.sicherungBauen(D, JETZT)));
ok(!JSON.stringify(s).includes('"_t"'), "Sicherung ohne Zeitstempel");
const D2 = L.leererStand(); D2.ich = { id: "u2" };
const anz = L.sicherungEinspielen(D2, s, JETZT);
gleich([anz, Object.keys(D2.ents.artikel).length, D2.ents.liste.west.name, D2.queue.length], [16, 11, "Westende", 16], "Sicherung eingespielt und unterwegs zum Server");
let wirft = false; try { L.sicherungEinspielen(D2, { app: "x" }, JETZT); } catch (x) { wirft = true; }
ok(wirft, "fremde Datei abgelehnt");

// --- Kleinkram ---
gleich([L.codeArt("123 456"), L.codeArt("k7qm-2xpa"), L.codeArt("12"), L.codeArt(""), L.codeArt("abcd-efgh-jkmn-pqrs")], ["geraet", "einladung", "falsch", "", "rettung"], "Codeart");
gleich(L.offAbteilung(["en:dairies", "en:cheeses"]), "milch", "OFF Käse");
gleich(L.offAbteilung(["en:beverages", "en:sodas"]), "getraenke", "OFF Getränk");
gleich(L.offAbteilung(["en:frozen-foods", "en:pizzas"]), "tk", "OFF TK zuerst");

// --- Strichcodes: zeichnen und mit fremdem Leser (ZXing) zurücklesen ---
ok(L.C128.length === 107 && L.C128.slice(0, 106).every(p => [...p].reduce((s, c) => s + +c, 0) === 11), "Code-128-Tabelle: alle Zeichen 11 Module");
gleich([L.eanGueltig("4006381333931"), L.eanGueltig("4006381333932"), L.eanGueltig("96385074")], [true, false, true], "EAN-Prüfziffer");
gleich(L.ean13Muster("4006381333931").length, 95, "EAN-13 95 Module");
gleich([L.kartenFormat("4006381333931"), L.kartenFormat("96385074"), L.kartenFormat("2900123456789"), L.kartenFormat("ABC-123"), L.kartenFormat("ä")], ["ean13", "ean8", "code128", "code128", "text"], "Format automatisch");
// derselbe Leser wie in der App: zxing-cpp als WebAssembly (vendor/)
const ZW = new Function(readFileSync(new URL("../vendor/zxing-wasm-reader.js", import.meta.url), "utf8") + ";return ZXingWASM;")();
ZW.prepareZXingModule({ overrides: { wasmBinary: readFileSync(new URL("../vendor/zxing_reader.wasm", import.meta.url)).buffer }, fireImmediately: true });
async function lesen(muster, formate) {
  const q = 12, skala = 3, breite = (muster.length + 2 * q) * skala, hoehe = 60;
  const pix = new Uint8ClampedArray(breite * hoehe * 4).fill(255);
  for (let x = 0; x < muster.length; x++) if (muster[x] === "1") for (let s = 0; s < skala; s++) for (let y = 0; y < hoehe; y++) { const o = (y * breite + (x + q) * skala + s) * 4; pix[o] = pix[o + 1] = pix[o + 2] = 0; }
  const r = await ZW.readBarcodes({ width: breite, height: hoehe, data: pix }, { formats: formate, tryHarder: true });
  return r.length ? r[0].text : "(nicht lesbar)";
}
gleich(await lesen(L.ean13Muster("4006381333931"), L.SCAN_FORMATE.artikel), "4006381333931", "EAN-13 lesbar");
gleich(await lesen(L.ean13Muster("5449000000996"), L.SCAN_FORMATE.artikel), "5449000000996", "EAN-13 (Cola) lesbar");
gleich(await lesen(L.ean8Muster("96385074"), L.SCAN_FORMATE.artikel), "96385074", "EAN-8 lesbar");
for (const t of ["2900123456789", "Cactus-0042", "12345678901234567890", "1234567", "ABCdef 99", "~{}|"]) gleich(await lesen(L.code128Muster(t), L.SCAN_FORMATE.karte), t, "Code 128 lesbar: " + t);
gleich(await lesen(L.code128Muster("Cactus-0042"), L.SCAN_FORMATE.artikel), "(nicht lesbar)", "Artikel-Scan nimmt keine Kundenkarte (Code 128)");
// QR-Code (vom Nutzer, 17.12.2026: IKEA): SVG der App in Pixel, mit zxing zurücklesen
async function qrLesen(svg) {
  const g = Number(svg.match(/viewBox="0 0 (\d+)/)[1]), sk = 6, b = g * sk;
  const pix = new Uint8ClampedArray(b * b * 4).fill(255);
  for (const [, x, y, w] of svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="1"\/>/g))
    for (let yy = y * sk; yy < (+y + 1) * sk; yy++) for (let xx = x * sk; xx < (+x + +w) * sk; xx++) { const o = (yy * b + xx) * 4; pix[o] = pix[o + 1] = pix[o + 2] = 0; }
  const r = await ZW.readBarcodes({ width: b, height: b, data: pix }, { formats: ["QRCode"], tryHarder: true });
  return r.length ? r[0].text : "(nicht lesbar)";
}
for (const t of ["6275980123456789", "https://www.ikea.com/lu/fr/ikea-family/?id=12345", "Kéis & Mëllech 42", "0", "007", "0012345678901234567"]) gleich(await qrLesen(L.strichcodeSvg(t, "qr")), t, "QR lesbar: " + t);
ok(["6275980123456789", "https://x.lu", "ä"].every(t => L.kartenFormat(t) !== "qr"), "QR nie automatisch geraten");
ok(!L.strichcodeSvg("6275980123456789").includes("data-qr"), "ohne Wunsch kein QR");
ok(L.strichcodeSvg("6275980123456789012", "qr").includes('data-qr="21"'), "reine Nummer als Zahl gespeichert (21 Kästchen wie das Original)");

// Abgleich-Punkt (vom Nutzer, 18.12.2026)
{ const J = 1e12, f = (lokal, sync, w, t = J) => L.syncZustand(lokal, sync, w, t).farbe;
  gleich([f(true, {}, 0), f(false, { fehler: "offline" }, 2), f(false, { fehler: "Der Server …" }, 0), f(false, { zuletzt: J - 5000 }, 1), f(false, { zuletzt: J - 5000 }, 0), f(false, { zuletzt: J - 300000 }, 0), f(false, {}, 0)],
    ["grau", "rot", "rot", "gelb", "gruen", "gelb", "gelb"], "Punkt: ohne Server, offline, Fehler, wartet, abgeglichen, lange her, noch nie");
  ok(L.syncZustand(false, { fehler: "offline" }, 2, J).text.includes("2 Ännerunge waarden"), "rot nennt, was wartet"); }

// Sicherung holt auch zurück, was seither gelöscht wurde (23.12.2026: Meldung kam, Liste blieb weg)
{ const D = L.leererStand(); D.ich = { id: "u", name: "U" };
  L.lokalAendern(D, "liste", "s1", { name: "Wichtig", art: "merken" }, 1000); L.lokalAendern(D, "artikel", "s1a", { liste: "s1", name: "Notar" }, 1000);
  const sich = JSON.parse(JSON.stringify(L.sicherungBauen(D, 2000)));
  L.lokalAendern(D, "liste", "s1", { geloescht: true }, 3000); L.lokalAendern(D, "artikel", "s1a", { geloescht: true }, 3000);
  L.sicherungEinspielen(D, sich, 4000);
  ok(!D.ents.liste.s1.geloescht && !D.ents.artikel.s1a.geloescht, "Sicherung holt Gelöschtes zurück"); }

// Farben und Emoji der Listen (vom Nutzer, 24.12.2026)
{
  ok(L.FARBWAHL.length === 32 && new Set(L.FARBWAHL).size === 32 && L.FARBWAHL.includes("#FACC15") && L.FARBEN.every(f => L.FARBWAHL.includes(f)), "32 Farben mit Gelb, die alten neun dabei");
  gleich(L.FARBWAHL.filter(f => (L.schriftAuf(f) === "#fff" ? L.kontrastWeiss(f) : 18 / L.kontrastWeiss(f)) < 2.9), [], "Schrift auf jeder Farbe lesbar");
  gleich([L.schriftAuf("#FACC15"), L.schriftAuf("#CA8A04")], ["#14171A", "#fff"], "dunkle Schrift auf Gelb, Gold bleibt weiß");
  ok(new Set(L.LISTEN_ICO).size === 30 && L.LISTEN_ICO.every(x => L.einEmoji(x) === x), "30 Emojis, jedes erkannt");
  gleich(["🏖️ Meer", "a👨‍👩‍👧b", "🇱🇺", "abc", "  "].map(L.einEmoji), ["🏖️", "👨‍👩‍👧", "🇱🇺", "", ""], "erstes Emoji");
  gleich([L.listenIco({}, "f-ferien"), L.listenIco({ ico: "" }, "f-ferien"), L.listenIco({ ico: "🐱" }, "x"), L.listenIco({}, "x")], ["🧳", "", "🐱", ""], "fertige Listen haben ihr Emoji, abwählbar"); }

// Mehrere Zeilen einfügen (vom Nutzer, 23.12.2026)
gleich([["Milch\nEier\r\n\nBrot,\n"], ["- Milch\n• 2 Eier\n☐ Brot\n- [ ] Seife"], ["1. Milch\n2) Eier\n3 Bananen\n1,5 l Cola"], ["[23.12.26, 10:12:33] Anna: Milch\n\u200e[23.12.26, 10:13] Leo: 7-Up"]].map(([t]) => L.zeilenText(t)),
  ["Milch, Eier, Brot", "Milch, 2 Eier, Brot, Seife", "Milch, Eier, 3 Bananen, 1,5 l Cola", "Milch, 7-Up"], "Zeilen → Kommas");
gleich(L.parseEingabe(L.zeilenText("Milch\nEier\nBrot")).length, 3, "drei Zeilen = drei Artikel");
// Doppelt mit Menge: der Plan trägt die Menge und den vorhandenen Eintrag, auch innerhalb einer Eingabe
{ const D = L.leererStand(); D.ich = { id: "u", name: "U" }; L.lokalAendern(D, "liste", "haupt", { name: "Einkauf", art: "einkauf" }, 1);
  const x = L.eintragPlan(D, K, "Milch, 3 Milch", "haupt", 2);
  ok(x.neu.length === 1 && x.doppelt[0].menge === "3" && x.doppelt[0].vorhanden.id === x.neu[0].id && x.doppelt[0].vorhanden.liste === "haupt", "doppelt mit Menge"); }

// Service Worker: Mitteilung antippen → Ziel; fremde Fenster derselben Adresse bleiben in Ruhe
{ const probe = async (fenster, daten) => {
    const h = {}, log = [];
    const self = { addEventListener: (n, f) => { h[n] = f; }, registration: { scope: "https://x.io/listen/" }, clients: { matchAll: async () => fenster.map(url => ({ url, postMessage: m => log.push(["post", url, m.oeffnen]), focus: () => log.push(["fokus"]) })), openWindow: u => log.push(["auf", u]) } };
    vm.runInNewContext(readFileSync(new URL("../sw.js", import.meta.url), "utf8"), { self, caches: {}, location: { origin: "https://x.io" }, URL, Promise, setTimeout, clearTimeout, encodeURIComponent });
    let warte; h.notificationclick({ notification: { close() {}, data: daten }, waitUntil: p => { warte = p; } }); await warte; return JSON.stringify(log); };
  gleich([await probe([], { liste: "a b" }), await probe([], {}), await probe(["https://x.io/andere/", "https://x.io/listen/"], { liste: "w" }), await probe(["https://x.io/andere/"], { liste: "w" })],
    ['[["auf","./?liste=a%20b"]]', '[["auf","./"]]', '[["post","https://x.io/listen/","w"],["fokus"]]', '[["auf","./?liste=w"]]'], "Mitteilung antippen"); }

// Kundenkarte gescannt: Art der echten Karte merken (vom Nutzer, 17.12.2026)
gleich([["QRCode", "6275980123456789012"], ["EAN13", "4006381333931"], ["Code128", "4006381333931"], ["Code128", "Cactus-0042"], ["EAN8", "96385074"], ["ITF", "12345678"], ["EAN13", "4006381333932"]].map(([f, n]) => { const a = L.karteFormatAusScan(f, n); return a.format + (a.fremd ? "!" + a.fremd : ""); }),
  ["qr", "ean13", "code128", "code128", "", "!ITF", "!EAN13"], "Scan-Art → Karten-Art");
gleich(L.kartenFormat("4006381333931", L.karteFormatAusScan("Code128", "4006381333931").format), "code128", "13 Ziffern als Code 128 gescannt bleiben Code 128");

// Scan: Prüfziffer, Kundenkarte, Katalog aus dem Produktnamen
gleich([L.scanGueltig("4006381333931", "EAN13", "artikel"), L.scanGueltig("4006381333932", "EAN13", "artikel"), L.scanGueltig("036000291452", "UPCA", "artikel"), L.scanGueltig("12345", "EAN13", "artikel"), L.scanGueltig("Cactus-0042", "Code128", "karte"), L.scanGueltig(" ", "Code128", "karte")], [true, false, true, false, true, false], "Scan-Prüfung");
const kat = p => (L.katalogAusProdukt(K, p) || { de: ["–"] }).de[0];
gleich(kat({ product_name: "Curry Ketchup Original", brands: "Heinz" }), "Curryketchup", "Heinz Curry Ketchup → Curryketchup (eigener Katalogartikel)");
gleich(kat({ product_name: "Zahnpasta Erdbeere" }), "–", "ohne Sprache, zwei Treffer → keiner");
gleich(kat({ product_name: "Tomato Ketchup", product_name_fr: "Ketchup aux tomates" }), "Ketchup", "Tomato Ketchup → Ketchup");
gleich(kat({ product_name: "Lait demi-écrémé UHT" }), "Fettarme Milch", "Lait demi-écrémé UHT → Fettarme Milch");
gleich(kat({ product_name_de: "Kinder Zahnpasta Erdbeere" }), "Zahnpasta", "Kinder Zahnpasta Erdbeere → Zahnpasta (längstes Wort)");
gleich(kat({ product_name: "Moutarde au miel", categories_tags: ["en:sauces", "fr:moutardes"] }), "Senf", "französisch, zwei Treffer, Kategorie entscheidet");
gleich(kat({ product_name: "Xyzzy Spezial" }), "–", "Unbekanntes → kein Katalogartikel");
gleich(L.offName({ product_name_fr: "  Ketchup   aux tomates " }), "Ketchup aux tomates", "OFF-Name aufgeräumt");
ok(L.strichcodeSvg("4006381333931").startsWith("<svg"), "SVG");
gleich(L.strichcodeSvg("ä"), "", "nicht zeichenbar → leer");

// Fertige Listen luxemburgisch (vom Nutzer, 16.12.2026), alte deutsche einmal umgestellt — Geändertes bleibt
{ const fe = L.FERTIGE.find(f => f.id === "ferien");
  gleich(L.parseEingabe(fe.text).length, L.parseEingabe(fe.textDe).length, "Vakanz: gleich viele Einträge wie die deutsche Fassung");
  gleich(L.parseEingabe(L.fertigeText(L.FERTIGE[0], K)).slice(0, 3).map(x => x.name), ["Mëllech", "Brout", "Eeër"], "Wochenakaf luxemburgisch");
  const Da = L.leererStand(), t0 = 1;
  L.lokalAendern(Da, "liste", "f-woche", { name: "Wocheneinkauf", art: "vorlage" }, t0);
  L.lokalAendern(Da, "artikel", "f-woche-0", { liste: "f-woche", name: "Milch" }, t0);
  L.lokalAendern(Da, "artikel", "f-woche-1", { liste: "f-woche", name: "Vollkornbrot" }, t0);
  L.lokalAendern(Da, "liste", "f-ferien", { name: "Unsere Ferien", art: "pack" }, t0);
  L.lokalAendern(Da, "artikel", "f-ferien-0", { liste: "f-ferien", name: "Ausweis oder Reisepass" }, t0);
  const u = L.fertigeUmstellen(Da, K).map(([art, id, f]) => id + "=" + (f.name));
  gleich(u, ["f-woche=Wochenakaf", "f-woche-0=Mëllech", "f-ferien-0=Identitéitskaart oder Pass"], "Umstellen: nur Unverändertes");
  gleich(L.fertigeAnlegen(Da, K, 2).filter(([art]) => art === "liste").map(([, id]) => id), ["f-grill"], "Anlegen: nur was fehlt");
  const Db = L.leererStand();
  L.lokalAendern(Db, "liste", "f-woche", { name: "Wocheakaf", art: "vorlage" }, t0);
  L.lokalAendern(Db, "artikel", "f-woche-0", { liste: "f-woche", name: "Mëllech" }, t0);
  gleich(L.fertigeUmstellen(Db, K).map(([art, id, f]) => id + "=" + f.name), ["f-woche=Wochenakaf"], "Wocheakaf (Fassung zb) → Wochenakaf"); }

// Kundenkarten: Farbe und Reihenfolge (vom Nutzer, 17.12.2026)
{ const Dk = L.leererStand();
  for (const [id, laden] of [["k1", "Delhaize"], ["k2", "Cactus"], ["k3", "DM"]]) L.lokalAendern(Dk, "karte", id, { laden, nummer: "1" }, 1);
  const reihe = () => L.kartenSortiert(Dk).map(k => k.laden).join(",");
  gleich(reihe(), "Cactus,Delhaize,DM", "Karten ohne Anordnung: alphabetisch");
  const farbeVorher = L.kartenSortiert(Dk).map(k => k.id + k.farbeZeigen).sort().join();
  for (const [id, pos] of L.karteVerschieben(Dk, "k3", -1)) L.lokalAendern(Dk, "karte", id, { pos }, 2);
  gleich(reihe(), "Cactus,DM,Delhaize", "DM eins nach vorn");
  gleich(L.kartenSortiert(Dk).map(k => k.id + k.farbeZeigen).sort().join(), farbeVorher, "Verschieben ändert keine Farbe");
  gleich(L.karteVerschieben(Dk, "k2", -1).length, 0, "erste Karte nicht weiter nach vorn");
  L.lokalAendern(Dk, "karte", "k4", { laden: "Aldi", nummer: "1" }, 3);
  gleich(reihe(), "Cactus,DM,Delhaize,Aldi", "neue Karte hinten");
  L.lokalAendern(Dk, "karte", "k1", { farbe: "#16A34A" }, 4);
  gleich(L.kartenSortiert(Dk).find(k => k.id === "k1").farbeZeigen, "#16A34A", "eigene Farbe"); }

// Geschäft in Vorlagen (vom Nutzer, 27.12.2026): eigenes vor gemerktem
{ const Dv = L.leererStand(), a = { p: "x:keis", laden: "" };
  gleich(L.vorlageLaden(Dv, a), "", "nichts gemerkt");
  L.lokalAendern(Dv, "produkt", "x:keis", { name: "Kéis", laden: "Aldi" }, 5);
  gleich([L.vorlageLaden(Dv, a), L.vorlageLaden(Dv, { ...a, laden: "Cactus" })], ["Aldi", "Cactus"], "gemerktes, eigenes"); }

// Logos der Kundenkarten (vom Nutzer, 25.12.2026)
{ vm.runInContext(readFileSync(new URL("../logos.js", import.meta.url), "utf8"), ctx);
  const LG = ctx.window.LOGOS, wer = n => { const b = L.logoSuche(LG, n), l = LG.find(x => x[1] === b); return b && l ? l[0][0] : ""; };
  ok(LG.every(l => l[0].length && /^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(l[1])), "Logo-Einträge gültig");
  const namen = LG.flatMap(l => l[0]);
  gleich(namen.filter((x, i) => namen.indexOf(x) !== i), [], "Name in zwei Logos");
  gleich(namen.filter(x => wer(x) !== LG.find(l => l[0].includes(x))[0][0]), [], "jeder Name findet sein eigenes Logo");
  gleich(["CACTUS", "E.Leclerc", "Delhaize", "Auchan", "Payback", "Decathlon", "LToys Lego", "L-Toys", "Parfumerie April", "Trafic", "Aldo Bei", "Aldo Bei et Fils", "Bram", "Globus", "Lindt", "IKEA Family", "LEGO", "DM"].map(wer),
    ["cactus", "leclerc", "delhaize", "auchan", "payback", "decathlon", "ltoys", "ltoys", "april", "trafic", "aldo bei", "aldo bei", "bram", "globus", "lindt", "ikea", "lego", "dm"], "Karten des Nutzers");
  gleich(["Aldi Süd", "Aldi Nord", "Media Markt", "MediaMarkt", "H&M", "Levis", "Intermarché", "Intersport Bertrange", "C&A"].map(wer), ["aldi", "aldi nord", "media markt", "media markt", "h&m", "levis", "intermarche", "intersport", "c&a"], "Schreibweisen");
  gleich(["Aldo", "Admiral", "Bäckerei Martinique", "Mangold", "Coral", ""].map(wer), ["", "", "", "", "", ""], "nur ganze Wörter");
  const eigen = "data:image/jpeg;base64,AAAA";
  gleich([L.logoFuer(LG, { laden: "Cactus", logo: "-" }), L.logoFuer(LG, { laden: "Cactus", logo: eigen }), L.logoFuer(LG, { laden: "Cactus", logo: 'data:image/png;base64,"><script>' }), !!L.logoFuer(LG, { laden: "Cactus" })], ["", eigen, "", true], "keins / eigenes / Fremdes verworfen / automatisch"); }

// Beim Übersetzen (24.12.2026) wurden Befehle mitübersetzt (api("verbannen")): jeder Aufruf muss im Worker existieren, jeder Reiter in der Leiste
{ const w = readFileSync(new URL("../worker/worker.js", import.meta.url), "utf8"), einzeln = r => [...new Set([...html.matchAll(r)].map(m => m[1]))];
  gleich(einzeln(/\bapi\("([^"]+)"/g).filter(x => !w.includes(`case "${x}"`)), [], "api-Befehl fehlt im Worker");
  const reiter = einzeln(/data-tab="([^"]+)"/g);
  gleich(einzeln(/E\.tab ={1,3} "([^"]+)"/g).filter(x => !reiter.includes(x)), [], "Reiter gibt es nicht"); }
console.log(`${n - fehler}/${n} in Ordnung · Katalog ${K.eintraege.length} Artikel, ${K.eintraege.reduce((s, e) => s + e.unsicher.length, 0)} unsichere luxemburgische Wörter`);
if (GEGEN) { console.log(fehler ? "Gegenprobe: schlägt an ✓" : "Gegenprobe: schlägt NICHT an ✗"); process.exit(fehler ? 0 : 1); }
process.exit(fehler ? 1 : 0);
