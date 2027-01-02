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
| `katalog.js` | 1068 Artikel (618 von Claude, **448 aus akaf.lu**, mit Erlaubnis des Betreibers über den Nutzer, 16.12.2026; Doppelte weggelassen, akaf-LB-Wörter ohne LOD-Eintrag mit `?`, Emoji ab Version 15 durch das der Abteilung ersetzt), je Zeile `Deutsch;Französisch;Luxemburgisch;Emoji`, `|` = Synonyme. **Emoji neben dem Wort** (vom Nutzer, 16.12.2026: neben, nie statt des Worts): 343 Artikel mit eigenem, sonst das der Abteilung (`ABT_ICO`, eigene Wörter 🛒 bis verschoben), `symbol()`; nur Einkauf/Vorlage/Einkaufen/Vorschläge, nicht Pack- und Merklisten; nur Emojis bis Version 14 (Test). **Luxemburgisch aus dem LOD** (vom Nutzer gewünscht, 16.12.2026), mit Mehrzahl; `?` = nicht im LOD, von Claude |
| `worker/worker.js` | Cloudflare-Worker (D1-Binding `DB`, Cron stündlich), legt Tabellen selbst an |
| `sw.js`, `manifest.webmanifest`, `bilder/` | offline (erst Netz, dann Speicher), Mitteilungen, Symbole. App-Icon „B“ (vom Nutzer gewählt): Quelle `bilder/icon.svg`, PNG 180 voll (iPhone), 192/512 auf 80 % mit Rand (Android-Maske) |
| `vendor/zxing-wasm-reader.js` + `vendor/zxing_reader.wasm` | Strichcode-Leser zxing-wasm 3.1.9 (MIT, `vendor/zxing-wasm-LICENSE.txt`) = zxing-cpp als WebAssembly (Apache-2.0, `vendor/zxing-LICENSE.txt`), ~1 MB, erst beim ersten Scannen geladen, auf allen Geräten (kein `BarcodeDetector` mehr) |
| `vendor/qrcode.js` | QR-Code-Zeichner qrcode-generator 2.0.4 (MIT, `vendor/qrcode-LICENSE.txt`), 57 KB, normal geladen und im Service Worker vorgehalten (Kasse oft ohne Netz). Für Kundenkarten mit Strichcode-Art „QR-Code“ (vom Nutzer, 17.12.2026: IKEA Family, Fassung d): `qrSvg`, Fehlerkorrektur M, reine Ziffern als Zahl („Numeric“, seit 26.12.2026 a, vom Nutzer: so klein wie bei IKEA und Apple Wallet, 21 statt 25 Kästchen, Inhalt war vorher schon gleich), sonst Text als UTF-8; nie automatisch geraten, nur gewählt oder beim Scannen eines QR-Codes gesetzt. Test liest das SVG mit zxing zurück. |
| `test/` | `worker.mjs` (nachgebautes D1 auf `node:sqlite`, `d1.mjs`), `logik.mjs`, `oberflaeche.mjs` (Playwright), `scanner.mjs` (Playwright mit Kamera-Attrappe), `offline.mjs` (Service Worker: hängendes Netz und kein Netz) |

## Wie es gebaut ist (das Wichtigste)

- **Server**: alles über `POST /api/<was>`, Körper JSON als `text/plain` (keine CORS-Vorabfrage), Token im Körper.
  Anmelden nur mit Name → langer Token (in D1 nur SHA-256). Einladung 8 Zeichen/48 h, Handy verbinden 6 Ziffern/5 min/einmal.
  **Rettungscode** je Person (vom Nutzer, 27.12.2026, Fassung c, Worker „2026-12-27 a“, vom Nutzer eingefügt und gegen den echten Server geprüft): Aktion `rettung`, Tabelle `rettung`
  (nur Prüfsumme), 16 Zeichen, dauerhaft, neuer macht den alten ungültig; einlösen über `verbinden`. Klartext nur auf dem Handy (`E.rettung`), Reiter Stot.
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
- **Listen aus der Rezepte-App** (vom Nutzer, 02.01.2027, Fassung a; Repo `strakekine/recipes`): Recipes meldet sich mit „Handy verbannen“-Code an und
  legt über `abgleich` je Rezept eine eigene Einkaufsliste an (Name = Rezept, `ico` 🍳, **Feld `rezept`** = Rezept-id; Artikel mit `abt` als Rückfall-Abteilung,
  ohne `p`). `rezeptPflege` (Logik) trägt `p` und gemerktes Geschäft nach und **löscht die Liste, wenn nichts mehr offen/ungeräumt ist** — nach „Fäerdeg“
  sofort (mit Réckgängeg), sonst nach 1 min; der Name wird dabei **luxemburgisch** (`rezeptNameLb`, vom Nutzer, Fassung b; nur wenn eindeutig, Original in
  `rezeptName`, daran erkennt Recipes die Zutat beim Dazuzählen wieder); eine Liste ganz ohne bekannte Artikel bleibt (könnten noch kommen). Doppelte (Milch je Rezept) sind gewollt:
  man sieht, was wofür ist. Beim Einkaufen steht der Rezeptname in eigener Zeile (`.rez`), nicht als Schild. Worker unverändert. **Feldnamen nicht ändern,
  ohne Recipes mitzuziehen** (`listenAenderungen` dort).
- **Schnellleiste** (vom Nutzer, 16.12.2026, Fassung g): nach dem Eintragen unter dem Feld Menge/Einheit, Laden, Eile für
  den zuletzt eingetragenen Artikel (`ZULETZT`, `schnellHtml`), „mehr …“ = ganzes Blatt; Aktionen `menge/einheit/laden/eile`
  nehmen `data-id` oder das Blatt (`artikelId`). Tippen in der Leiste lässt die Tastatur offen (mousedown). Der Nutzer hatte
  sich eher „＋ → Fenster von unten mit allen Optionen“ vorgestellt — falls ihm die Leiste nicht reicht, das ist die Alternative.
  Einkaufen: „Hallo Name 👋“, Abteilungen als farbige Köpfe (`ABT_FARBE`, `abtKopf`), Listen-Seite als Karten mit Farbstreifen.
- **Farben „Papier“** (vom Nutzer, 17.12.2026, Fassung b: statt sterilem Weiss; Salbei, Lëtzebuerg, Dunkel gezeigt und nicht gewählt, kein Dunkelmodus): Grund `--bg` #FAF5EC (Cremeweiss), Karten/Chips `--karte` #FFFDF8, Akzent `--a` Terrakotta #B4532A, „Hallo“ braun. Auch `theme-color` und Manifest. **Strichcode-Anzeige (`#gross`) bleibt reinweiss** — die Kasse soll ihn lesen können.
- **Kundenkarten: Farbe und Reihenfolge** (vom Nutzer, 17.12.2026, Fassung c): Farbe im Karten-Blatt (`farbe`, Chips aus `FARBEN`); ohne eigene Farbe die bisherige, nach dem Alphabet verteilte (`kartenSortiert` → `farbeZeigen`), damit nichts umspringt. „Anordnen“ im Kopf → je Karte ‹ ›, Tippen öffnet dann nichts; `karteVerschieben` schreibt `pos` (10, 20, …) nur wo es sich ändert, gilt für alle Handys. Neue Karten ohne `pos` hinten. Titel jetzt „Karten“ (mit zwei Knöpfen passte „Kundenkarten“ nicht).
- **Karte scannen merkt die Art** (vom Nutzer, 17.12.2026, Fassung e): `karteFormatAusScan` setzt die Strichcode-Art der echten Karte (QR, EAN-13, Code 128; EAN-8 über „Automatisch“), sonst „Automatisch“ mit Hinweis auf die fremde Art (ITF, UPC-A …). Überschreibt eine vorher gewählte Art. Test: `scanner.mjs` (Code 128 gewählt, EAN-13 gescannt → EAN-13).
- **Offline** (vom Nutzer, 18.12.2026, Fassung 18.12.2026 a: in Deutschland ohne Netz lud die App nicht, erst nach WLAN-Anmeldung): `sw.js` holt weiter zuerst aus dem Netz, wartet aber höchstens 3 s (`WARTEN_MS`), dann Zwischenspeicher; hing das Netz eben, kommen die übrigen Dateien 15 s lang sofort aus dem Speicher (`haengtSeit`). Die Anfrage läuft weiter und frischt den Speicher auf. Vorher wartete der Worker unbegrenzt — ein WLAN vor der Anmeldung oder schwaches Roaming scheitert nicht, es hängt. Alte Speicher räumt `activate` weg. Ohne Netz geht alles außer Abgleich und Produktsuche; Änderungen gehen beim nächsten Netz raus.
- **Abgleich-Punkt** (vom Nutzer, 18.12.2026, Fassung b, wie in der akaf.lu-App): hinter jedem Seitentitel ein Punkt (`syncPunkt`, `syncZustand` im Logikblock): grün = abgeglichen (letzter Abgleich < 2 min), gelb = Änderungen gehen raus oder Abgleich steht aus, rot = keine Verbindung/Fehler, grau = ohne Server. Antippen erklärt den Stand (mit Zahl wartender Änderungen) und gleicht sofort ab. Die Textzeile darunter (Einkaufen, Haushalt) bleibt.
- **Sicherung einspielen** (Fassung 23.12.2026 a): setzt `geloescht: false`, damit auch seither Gelöschtes zurückkommt — vorher meldete die App Erfolg, die Liste blieb aber weg.
- **Keine echten Kartennummern** des Nutzers in Tests oder Doku, nur erfundene.
- **Vier Kleinigkeiten** (vom Nutzer, 23.12.2026, Fassung b): (1) mehrere Zeilen einfügen → Kommas (`zeilenText`, `paste` am Feld, per `insertText`; Aufzählungszeichen und WhatsApp-Kopf „[Datum] Name:“ fallen weg; in Merklisten bleibt es ein Eintrag); (2) „3 Milch“, wenn Milch schon auf **derselben** Liste steht → Knopf „Menge auf 3“ statt „Trotzdem“ (steht sie auf einer anderen Liste: weiter „Trotzdem“); (3) Mitteilung antippen → `mitteilungOeffnen`: Erinnerung öffnet ihre Liste (`liste` schickte der Worker schon mit, Worker unverändert), alles andere „Einkaufen“; App offen → `postMessage`, zu → `?liste=`; nur Fenster dieser App; (4) „Ich gehe einkaufen — Bescheid geben“ oben statt ganz unten, seit Fassung c gefüllt in Terrakotta (vom Nutzer: besser sichtbar). (1) und (3) am iPhone noch nicht ausprobiert.
- **Farbwahl und Emoji je Liste** (vom Nutzer, 24.12.2026, Fassung b): 32 Farben (`FARBWAHL`, auch für Kundenkarten) statt 9, seit Fassung c mit heller Reihe (Gelb vermisst; dort dunkle Schrift, `schriftAuf`); `FARBEN` bleibt nur für automatisch vergebene Farben (nicht ändern, sonst springen Karten um). `ico` an der Liste, 30 zur Auswahl plus eigenes (`einEmoji`), ersetzt den Farbpunkt auf leicht getöntem Kreis (`listePunkt`); fertige Listen zeigen ihres von selbst (`listenIco`). Worker unverändert.
- **App teilen** (vom Nutzer, 24.12.2026, Fassung d): unten im Reiter Haushalt, `appTeilen`, nur Text mit Link, **ohne** Einladungscode (Freunde bekommen einen eigenen Haushalt, auf demselben Server des Nutzers); für die Familie bleibt „Jemanden einladen“.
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
  Doppelte werden über das Produkt erkannt, also auch über Sprachen („Steht schon drauf: Gromperen“). **Wo es zählt** (vom Nutzer, 16.12.2026, Fassung zd): in der Einkaufen-Ansicht über alle Einkaufslisten (die zeigt sie zusammen), in einer Liste selbst nur diese Liste — Seife auf „Einkauf“ sperrt Seife auf „Westende“ nicht mehr (`eintragPlan(…, quer)`).
- Abteilung: eigene Zuordnung → Katalog (mit Plural-Varianten) → Wortteil am Ende („…joghurt“) → Sonstiges.
- Kundenkarten: EAN-13/EAN-8/Code 128 selbst gezeichnet (SVG), **QR nicht** (dann nur Nummer). Der Logik-Test liest die
  gezeichneten Codes mit ZXing zurück.

## Tests (vor jedem Push alle drei, jeder einzeln)

- `node test/worker.mjs` · `node test/logik.mjs` · `node test/oberflaeche.mjs` · `node test/scanner.mjs` · `node test/offline.mjs` (dauert ~25 s) — jeweils mit `--gegenprobe` (muss anschlagen).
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

## Scanner (Fassung 16.12.2026 u, vom Nutzer nach dem Vergleich mit akaf.lu)

Anlass: Bei uns „sprang“ die Kamera am iPhone, wenn der Code ins Bild kam, und ein zweites Mal vor dem Ergebnis; akaf.lu
(Web-App eines Freundes, gleiches iPhone) sprang nicht und las mehr Codes (Heinz Curry Ketchup). Der Nutzer hat die
iPhone-Erklärung (Makro-Umschaltung) zu Recht verworfen: gleiches Gerät, also liegt es an der App. Umgebaut nach dem
Vorbild von akaf.lu (eigener Code, nichts kopiert):
- Kamera selbst öffnen, `facingMode: {ideal:"environment"}`, **1280×720**; vorher öffnete die alte Bibliothek sie ohne Auflösung.
- Leser **zxing-cpp (WebAssembly)** statt @zxing/library, alle 120 ms auf den Bildausschnitt unter dem Rahmen (`scanAusschnitt`, rechnet `object-fit:cover` zurück, mit Rand).
- Ein Code gilt erst, wenn er **zweimal hintereinander** gleich gelesen ist; Artikel nur EAN-13/8, UPC-A/E mit Prüfziffer (`scanGueltig`), Kundenkarten alles (`SCAN_FORMATE`).
- Beim Treffer kein Anhalten des Videos mehr (zweiter Sprung): Rahmen grün, nach 180 ms zu. Kamera bleibt **90 s** an (`kameraParken`), sonst fragt das iPhone vor jedem Scan; aus beim Verlassen der App.
- Grüner Strich läuft auf und ab, Rand abgedunkelt, Knopf „Nummer tippen“, nach 12 s Hinweis.
- Suche in **Open Food Facts, dann Open Beauty / Products / Pet Food Facts** (`OFF_QUELLEN`). `katalogAusProdukt` macht aus dem Produktnamen den Katalogartikel („Heinz Curry Ketchup Original“ → Curryketchup), der volle Name mit Marke wird Notiz; Name bleibt im Blatt änderbar.
- **Am iPhone noch nicht ausprobiert** — ob der Sprung weg ist, sieht nur der Nutzer. Im Testbrowser liest er ein Kamerabild mit EAN-13 (`test/scanner.mjs`).

## Laden-Blöcke auf „Einkaufen“ (Fassung 16.12.2026 x, vom Nutzer)
„Bei DM“, „Bei Cactus“ … und „Bei Gelegenheit“ sind nach Abteilung unterteilt (`nachAbteilung`), zeigen „dringend“ rot und
„bei Gelegenheit“ grau. **Laden-Blöcke farbig** (vom Nutzer, 24.12.2026, Fassung a: sichtbarer): Terrakotta-Rand, 🏪, Zahl als gefülltes Schild (`.block.laden`), nur solange dort etwas offen ist; „Bei Gelegenheit“ bleibt absichtlich blass. Auf-/Zugeklappt merkt sich jedes Handy (`E.offen[block]` = Zeitpunkt des Aufklappens), aber nur
**6 h** (`BLOCK_OFFEN_MS`), und der Block klappt zu, **sobald der letzte offene Artikel darin abgehakt wird** (`blockOffen`,
`BLOCK_ZAHL` = Zahl beim letzten Aufbau) — danach lässt er sich wieder öffnen, um einen Haken zurückzunehmen. Der Neuaufbau
mit `open` löst auch `toggle` aus; der Zeitpunkt wird dann nicht neu gesetzt. Alte gespeicherte `true` gelten als abgelaufen.

## Vorschläge beim Tippen (Fassung 16.12.2026 y, vom Nutzer)
- **Lose Schreibweise** (`lose`): beim Suchen zählt „h“ nicht und „y“ = „j“ — „jogurt“, „joghurt“, „yoghurt“ finden dasselbe.
  Am Wortanfang ab 3 Buchstaben, aber nur für Artikel ohne genauen Treffer (sonst käme zu „zahnpasta“ auch „Zanpasta“);
  mitten im Wort erst ab 6 Buchstaben (sonst „sahne“ → „tisane“). „jugurt“ (u statt o) bleibt bewusst draussen.
- **Eigene Wörter** kommen auch, solange sie nur auf einer Einkaufsliste oder Vorlage stehen (`eigenP`); ein Produkt
  entsteht sonst erst beim Wegräumen (`fertigPlan`). Pack- und Merklisten nie (Telefonnummern, Adressen).
- **Luxemburgisch vorn** (vom Nutzer, 16.12.2026, Fassung za): **eine Zeile je Artikel** (`anzeigeName`): das luxemburgische Wort
  fett und auf die Liste, Deutsch grau daneben; ohne luxemburgisches Wort Deutsch. Wer luxemburgisch tippt, bekommt das
  getroffene Wort („Gromper“), sonst das erste (`lb[0]`, „kartoff“ → Gromperen · Kartoffeln). Französisch nur zum Finden.
  Vorher je Sprache eine Zeile, mitten im Wort aber nur eine → „Drénkyoghurt“ fehlte bei „jogurt“. Der Scanner nimmt
  ebenfalls das luxemburgische Wort. Keine Spracheinstellung (Grundregel: nicht zu kompliziert); bei Bedarf je Handy nachrüsten.
  Selbst Getipptes und „Oft gekauft“ bleiben, wie sie eingetragen wurden; die fertigen Vorlagen sind deutsch angelegt.
- **Ganz getippt bleibt der Vorschlag** (vom Nutzer, 16.12.2026, Fassung ze): passt ein Vorschlag genau auf die eine getippte Eingabe, entfällt die Zeile „„…“ eintragen“ statt des Vorschlags.
- **Fertige Listen luxemburgisch** (vom Nutzer, 16.12.2026, Fassung zb): Wochenakaf, Vakanz, Grillowend. Einkaufs-Vorlagen
  stehen deutsch im Code und gehen beim Anlegen über den Katalog (`fertigeText`); die Packliste Vakanz ist von Hand übersetzt,
  jedes Wort im LOD (nur die Listennamen Wochenakaf/Grillowend nicht, zusammengesetzt). Schon angelegte deutsche Listen stellt
  `fertigeUmstellen` einmal je Handy um (`D.fertigeLb` = 2; Fassung zc benannte „Wocheakaf“ in „Wochenakaf“ um, vom Nutzer — `nameAlt`), nur Namen, die noch wie angelegt heißen (`nameDe`/`textDe`, gleiche
  Reihenfolge — Test). `OFT_START` (Startvorschläge „Oft gekauft“) ebenfalls luxemburgisch.
- **App ganz auf Luxemburgisch** (vom Nutzer, 24.12.2026, Fassung 24.12.2026 e; er hat vorher alle Seiten Deutsch | Luxemburgisch gesehen): Deutsch
  ist ersetzt, **kein Sprachschalter**. Neue Texte gleich luxemburgisch schreiben, Wörter im LOD prüfen (`https://lod.lu/api/lb/search?lang=lb&query=…`,
  findet auch gebeugte Formen), n-Regel beachten. Wortwahl: Stot (Haushalt), Geschäft (Laden), Rayon (Abteilung), Quantitéit, opschreiwen (eintragen),
  Virlag, Paklëscht, Mierklëscht, Home-Screen. **Produkte bleiben wie bisher** (vom Nutzer): Luxemburgisch vorn, Deutsch grau daneben, deutsche Suche.
  iPhone-Menünamen bleiben deutsch („Zum Home-Bildschirm“, Einstellungen → Mitteilungen). Code, Kommentare, ids, `data-act`, api-Befehle, Testnamen
  und diese Datei bleiben deutsch — **beim Übersetzen nie Bezeichner anfassen** (Test: jeder `api("…")`-Befehl im Worker, jeder Reiter in der Leiste).
  Alte Daten: Hauptliste „Einkauf“ wird einmal je Handy zu „Akaf“ (`D.hauptLb`), „Unser Zuhause“ zeigt die App als „Doheem“, alte Mengen („2 Pkg“) bleiben.
  Mitteilungstexte und neuer Haushaltsname stehen im Worker — **neu einfügen nötig**, bis dahin kommen sie deutsch.
- **Blatt ließ sich seitlich schieben** (Video vom Nutzer, 25.12.2026, Fassung 25.12.2026 a): `input[type=date]` rechnet am iPhone den Innenabstand
  zur Breite dazu, solange `appearance` nicht `none` ist (im Chrome nicht zu sehen). Dazu `#blatt{overflow-x:hidden}`, lange Listennamen brechen um.
- **Logos auf den Kundenkarten** (vom Nutzer, 25.12.2026, Fassung 25.12.2026 b): `logos.js` = `window.LOGOS`, je `[[Namen …], WebP als data:]`, vom
  Service Worker vorgehalten (Kasse oft ohne Netz). `logoSuche` findet das Logo am Kartennamen: nur **ganze Wörter**, der längste Name gewinnt („Aldi Nord“ vor
  „Aldi“, „Aldo Bei“ ≠ „Aldi“), Akzente und Satzzeichen egal. Karte: `logo` = "" automatisch, "-" keins, sonst eigenes Bild (`logoAusDatei` verkleinert auf
  ≤ 5000 Zeichen, weil der Worker höchstens 6000 je Änderung nimmt; geht so auf die anderen Handys, **Worker unverändert**). Fremdes wird
  verworfen (`LOGO_BILD`). Der Name bleibt klein unter dem Logo. **LToys hat sein eigenes Logo**, nicht das von Lego; **Bram** „by Breuninger“ (beides vom Nutzer).
  Neue Logos: Zeile in `tools/logos.txt` (Kürzel|Namen|Datei auf Wikimedia Commons), Datei nach `<Ordner>/<Kürzel>.<Endung>`, dann
  `node tools/logos.mjs <Ordner>`, Tafel ansehen, `SPEICHER` in `sw.js` hochzählen. Nicht von Commons: Trafic, LToys, April, Aldo Bei (eigene Webseite), Bram (concorde.lu), Intersport (intersport.se), Alnatura, C&A, Douglas, Fielmann, Deichmann, Lindt, Globus = **Globus Baumarkt** (vom Nutzer) (eigene Webseiten),
  Einträge mit Datei `<Kürzel>.svg` (Leclerc, Payback, Rewe, Edeka, Rossmann, Carrefour … aus Simple Icons, in Markenfarbe). Wikimedia bremst nach rund 40 Abrufen (429, 10 min) — `Retry-After` einhalten. Marken gehören ihren Inhabern; meldet sich einer, Zeile raus.
- **Geschäft in Vorlagen** (vom Nutzer, 27.12.2026, Fassung b): „Wou kafen?“ auch im Blatt und in der Schnellleiste einer Vorlage, unter dem Artikel steht „bei …“.
  `vorlageLaden` = dort gewählt, sonst fürs Produkt gemerkt; geht beim Übernehmen mit (`vorlageRein`, `inEinkauf`, dort jetzt auch die Notiz).
  Wählen merkt sich das Geschäft wie im Einkauf für das Produkt. Eile und Datum gibt es in Vorlagen bewusst nicht.
