# listen — Einkaufs- und Listen-App für die Familie

Repo der Organisation **rizziapps** (vom Nutzer am 16.12.2026 angelegt, gedacht für seine künftigen Apps:
**jede App ein eigenes Repo** in dieser Organisation). Öffentlich wegen GitHub Pages — der Code ist lesbar,
die Listen liegen auf dem Server, nie im Repo. Keine Daten, Schlüssel oder Tokens committen.

**Stand 16.12.2026: erste Fassung gebaut (Branch `claude/vibrant-cerf-witydw`), noch nicht online, nicht am iPhone ausprobiert.**
**Worker eingerichtet vom Nutzer am 16.12.2026:** `https://listen.rjtp6r9s9h.workers.dev` (Cloudflare-Konto des Nutzers, D1 `listen-daten`,
Binding `DB`, Cron stündlich; Anleitung `worker/ANLEITUNG.md`), steht als `WORKER_URL` in `index.html`. Geprüft: `GET /` →
`db:true`; zwei Testhandys (Playwright) gegen den echten Worker, Einladung + Eintrag kommt an, Testkonten danach gelöscht.
Host in der Umgebung freigegeben. Der Browsertest setzt `WORKER_URL` immer selbst (nie den echten). Leeres `WORKER_URL` = nur lokal.
**Worker-Code geändert → der Nutzer muss ihn bei Cloudflare neu einfügen** (`GET /` zeigt die `fassung`).
- `docs/IDEEN.md` — alle Entscheidungen mit Begründung, in der Reihenfolge, in der sie fielen
  (spätere Abschnitte überholen frühere; was gestrichen ist, steht dort).
- `docs/BAUPLAN.md` — Aufbau, Daten, Abgleich, Bildschirme, Reihenfolge, Tests.
- `docs/KATALOG-LB.md` — luxemburgische Wörter zum Prüfen durch die Familie (aus `katalog.js` erzeugt, Skript siehe unten).
- Entwürfe (Bilder, nicht klickbar): https://claude.ai/artifact/JsWpUvC2AGkHEBwLit9pdw — Entwurf A ist die Richtung.

## Dateien

| Datei | Was |
|---|---|
| `index.html` | die App; Logik zwischen `/* ===== Logik` und `/* ===== Oberfläche` fasst kein DOM an |
| `katalog.js` | 617 Artikel, je Zeile `Deutsch;Französisch;Luxemburgisch;Emoji`, `|` = Synonyme. **Emoji neben dem Wort** (vom Nutzer, 16.12.2026: neben, nie statt des Worts): 343 Artikel mit eigenem, sonst das der Abteilung (`ABT_ICO`, eigene Wörter 🛒 bis verschoben), `symbol()`; nur Einkauf/Vorlage/Einkaufen/Vorschläge, nicht Pack- und Merklisten; nur Emojis bis Version 14 (Test). **Luxemburgisch aus dem LOD** (vom Nutzer gewünscht, 16.12.2026), mit Mehrzahl; `?` = nicht im LOD, von Claude |
| `worker/worker.js` | Cloudflare-Worker (D1-Binding `DB`, Cron stündlich), legt Tabellen selbst an |
| `sw.js`, `manifest.webmanifest`, `bilder/` | offline (erst Netz, dann Speicher), Mitteilungen, Symbole. App-Icon „B“ (vom Nutzer gewählt): Quelle `bilder/icon.svg`, PNG 180 voll (iPhone), 192/512 auf 80 % mit Rand (Android-Maske) |
| `vendor/zxing.min.js` | Strichcode-Leser @zxing/library 0.21.3 (Apache-2.0, `vendor/zxing-LICENSE.txt`), nur geladen, wenn das Gerät kein `BarcodeDetector` hat (iPhone) |
| `test/` | `worker.mjs` (nachgebautes D1 auf `node:sqlite`, `d1.mjs`), `logik.mjs`, `oberflaeche.mjs` (Playwright) |

## Wie es gebaut ist (das Wichtigste)

- **Server**: alles über `POST /api/<was>`, Körper JSON als `text/plain` (keine CORS-Vorabfrage), Token im Körper.
  Anmelden nur mit Name → langer Token (in D1 nur SHA-256). Einladung 8 Zeichen/48 h, Handy verbinden 6 Ziffern/5 min/einmal.
  Daten generisch in `ents(hh, art, id, vis, daten JSON, seq)`, Arten `liste|artikel|produkt|karte|haushalt`.
  `vis` = '' (Haushalt) oder Nutzer-id (privat); Artikel erben `vis` ihrer Liste, Server rechnet es, Umschalten zieht die Artikel mit.
  Wer etwas nicht sehen darf, bekommt `{weg:true}` (ohne Inhalt). Eine `seq` je Anfrage.
- **Abgleich**: jede Änderung = einzelne Felder mit Handy-Zeit; je Feld gewinnt die spätere (`zusammenfuehren` im Worker,
  `mischen` in der App — **zwei Kopien, der Logik-Test vergleicht sie**). Zukunftszeiten deckelt der Server auf jetzt + 1 min.
  Handy: Warteschlange `D.queue`, alle 15 s und nach jeder Änderung; Unbestätigtes wird nach jeder Antwort erneut angewendet.
  Löschen = `geloescht: true`. Hauptliste hat die feste id `haupt` (zwei Handys legen sie gleichzeitig an → eine).
- **Haushalt wechseln**: allein → alles zieht mit, die alte Hauptliste geht in der neuen auf; sonst nur Privates.
- **Einkaufsansicht** (`einkaufsAnsicht`): alle Einkaufslisten mit `einkauf !== false`; Schalter `E.aus` nur auf diesem Handy;
  Dringend (auch „bis morgen“ und aus ausgeschalteten Listen) oben; Artikel mit Laden im Block „Bei X“ (dort auch das Dringende,
  als Zahl rot); `irgendwann` → „Bei Gelegenheit“. „Fertig“ (`fertigPlan`) zählt Produkte (`n` → „Oft gekauft“) und
  löscht Abgehaktes der Hauptliste; das **anderer Listen** (Westende, Putzfrau) bekommt nur `geraeumt` — weg beim Einkaufen, aber
  **durchgestrichen unter „Gekauft“ in seiner Liste**, bis dort jemand „n abgehakte löschen“ tippt (vom Nutzer, 16.12.2026; bewusst
  nicht „mitnehmen“ genannt). Haken weg → `geraeumt` weg. Meldung „n weggeräumt · durchgestrichen in Westende“, Rückgängig.
  **Wegräumen nach 12 h von selbst** (`autoRaeumen`, `AUTO_RAEUMEN_MS`, vom Nutzer): eigenes Abgehaktes nach 12 h, fremdes nach 24 h
  (sonst zählten zwei Handys dasselbe doppelt).
- **Schnellleiste** (vom Nutzer, 16.12.2026, Fassung g): nach dem Eintragen unter dem Feld Menge/Einheit, Laden, Eile für
  den zuletzt eingetragenen Artikel (`ZULETZT`, `schnellHtml`), „mehr …“ = ganzes Blatt; Aktionen `menge/einheit/laden/eile`
  nehmen `data-id` oder das Blatt (`artikelId`). Tippen in der Leiste lässt die Tastatur offen (mousedown). Der Nutzer hatte
  sich eher „＋ → Fenster von unten mit allen Optionen“ vorgestellt — falls ihm die Leiste nicht reicht, das ist die Alternative.
  Einkaufen: „Hallo Name 👋“, Abteilungen als farbige Köpfe (`ABT_FARBE`, `abtKopf`), Listen-Seite als Karten mit Farbstreifen.
- **Wischen** (vom Nutzer, 16.12.2026, Fassung h): Zeile nach links = von der Liste nehmen (roter Grund „Löschen“, ab 35 % bzw.
  120 px), Meldung mit Rückgängig; senkrecht bleibt Scrollen; der Klick danach wird geschluckt (`WISCH_KLICK`). Rechts wischen gibt es nicht.
- **Fertige Listen** (vom Nutzer, 16.12.2026, Fassung i): `FERTIGE` (Wocheneinkauf = Vorlage, Ferien = Packliste,
  Grillabend = Vorlage). **Stehen von Anfang an in der Listen-Ansicht** (vom Nutzer, Fassung k): `fertigeAnlegen` nach dem ersten
  Abgleich, einmal je Handy/Konto (`D.fertige`), feste ids `f-<id>` / `f-<id>-<n>` (zwei Handys → dieselbe Liste), nur was das
  Handy nicht kennt und ohne Liste gleichen Namens — Gelöschtes/Geändertes bleibt so. Zusätzlich im Blatt „Neue Liste“ wählbar (Name + Zahl).
- **Merk- und Packlisten sind frei** (vom Nutzer, 16.12.2026, Fassung j): keine Katalog-Vorschläge beim Tippen. Merkliste: ein
  Eintrag je Eingabe (Komma bleibt, keine Menge), `merkEintrag` zieht Telefon (≥ 6 Ziffern) und Link heraus → „Anrufen“/„Link“;
  Adresse nur über „mehr …“. Packliste: Komma trennt weiter, Menge ja, Schnellleiste ohne Einheiten.
- **Produkt** = Katalog-id (`obst:kartoffeln`) oder `x:<wort>`; trägt Laden, Abteilung (für den Haushalt), Strichcodes, Zähler.
  Doppelte werden über das Produkt erkannt, also auch über Sprachen („Steht schon drauf: Gromperen“).
- Abteilung: eigene Zuordnung → Katalog (mit Plural-Varianten) → Wortteil am Ende („…joghurt“) → Sonstiges.
- Kundenkarten: EAN-13/EAN-8/Code 128 selbst gezeichnet (SVG), **QR nicht** (dann nur Nummer). Der Logik-Test liest die
  gezeichneten Codes mit ZXing zurück.

## Tests (vor jedem Push alle drei, jeder einzeln)

- `node test/worker.mjs` · `node test/logik.mjs` · `node test/oberflaeche.mjs` — jeweils mit `--gegenprobe` (muss anschlagen).
  `oberflaeche.mjs --bilder <ordner>` macht Bildschirmfotos.
- **LOD (lod.lu)** ist in der Umgebung freigegeben. Schnittstelle ohne Anmeldung: `GET https://lod.lu/api/de/search?lang=de&query=Kartoffel`
  (`results[].word_lb`, `meanings[].translation`; mit `lang=fr` französisch, `lang=lb` luxemburgisch) und
  `GET https://lod.lu/api/de/entry/<id>` (Mehrzahl in `entry.microStructures[].inflection.forms[].content`). Übersetzt wird
  in der **Einzahl** („Kartoffeln“ findet nichts), und die Übersetzung trägt Zusätze und Listen („Himbeere [Frucht]“, „Möhre, Karotte“) — beim Vergleich abschneiden bzw. aufteilen. Node braucht hier `NODE_USE_ENV_PROXY=1`. „Miel“ = Mehl (vom Nutzer, 16.12.2026; französisch wäre es Honig, steht darum nicht beim Honig). Neue Katalogwörter so nachschlagen,
  nicht raten. Zu weit gefasste Treffer von Hand streichen (Quark → „Kéis“, Krapfen → „Berlin“); jedes LB-Wort nur bei einem
  Produkt (der Logik-Test prüft es).
- `docs/KATALOG-LB.md` neu erzeugen nach Katalogänderungen (Skript ist kurz: Zeilen von `katalog.js` lesen, Tabelle schreiben —
  bei Bedarf neu schreiben).

## Arbeitsweise (vom Nutzer, 16.12.2026)

Gearbeitet wird auf einem Branch (`claude/…`), **keine Pull Requests**. Erst wenn der Nutzer „online stellen“
o. ä. sagt, kommt der Stand per Fast-Forward auf `main` (= was GitHub Pages ausliefert). Nichts geht ungefragt online.
**Seit 16.12.2026 online** (https://rizziapps.github.io/listen/, Pages war schon an). **Während er am iPhone testet:**
kleine Änderungen und Fehlerbehebungen gleich nach grünen Tests auf `main` (vom Nutzer: „Gleich auf main“) — immer erst
alle drei Tests, `FASSUNG` hochzählen, Branch und `main` gleich halten. Größeres (neue Funktion, Worker-Änderung) vorher fragen.

## Nutzer und Ton

Laurent (Luxemburg), Familie mit 2–5 iPhones. Deutsch, Du-Form, keine Fachsprache ohne Erklärung.
Er will Vorschläge mit Begründung und Widerspruch, keine Höflichkeitszustimmung. **Grundregel von ihm:
„Wenn es zu komplex wird, wird es meine Frau nicht nutzen.“** Der Grundweg ist: App auf, eintippen,
abhaken — nichts ist Pflicht. Prüffrage bei jeder Idee: Merkt jemand davon etwas, der es nicht nutzt?

## Feste Regeln (aus seinen anderen Apps übernommen)

- Eine HTML-Datei, kein Build, kein Framework; Logik ohne DOM zwischen Markern `Logik` … `Oberfläche`,
  mit Node-Tests ohne Abhängigkeiten, jeder Test mit Gegenprobe.
- iPhone: einem fokussierten Feld nie `.value` zuweisen, Container mit fokussiertem Feld nicht per
  innerHTML neu bauen (Tastatur klappt sonst ein); kein `viewport-fit=cover`; Home-Icon als PNG.
  Safari und Home-Bildschirm haben **getrennte Speicher**.
- `FASSUNG` in der App bei jeder Änderung hochzählen (iPhone hält alte Dateien im Zwischenspeicher).
- Mitteilungen gehen auf dem iPhone nur aus der installierten Home-Bildschirm-App.
- Browser-Tests: Playwright ist vorinstalliert, Seite 390 px breit, `type()` statt `fill()`.
