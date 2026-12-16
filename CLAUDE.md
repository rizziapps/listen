# listen — Einkaufs- und Listen-App für die Familie

Repo der Organisation **rizziapps** (vom Nutzer am 16.12.2026 angelegt, gedacht für seine künftigen Apps:
**jede App ein eigenes Repo** in dieser Organisation). Öffentlich wegen GitHub Pages — der Code ist lesbar,
die Listen liegen auf dem Server, nie im Repo. Keine Daten, Schlüssel oder Tokens committen.

**Stand: Planung abgeschlossen, noch nichts gebaut.**
- `docs/IDEEN.md` — alle Entscheidungen mit Begründung, in der Reihenfolge, in der sie fielen
  (spätere Abschnitte überholen frühere; was gestrichen ist, steht dort).
- `docs/BAUPLAN.md` — Aufbau, Daten, Abgleich, Bildschirme, Reihenfolge, Tests. **Vor dem Bauen lesen.**
- Entwürfe (Bilder, nicht klickbar): https://claude.ai/artifact/JsWpUvC2AGkHEBwLit9pdw — Entwurf A ist die Richtung.

## Arbeitsweise (vom Nutzer, 16.12.2026)

Gearbeitet wird auf einem Branch (`claude/…`), **keine Pull Requests**. Erst wenn der Nutzer „online stellen“
o. ä. sagt, kommt der Stand per Fast-Forward auf `main` (= was GitHub Pages ausliefert). Nichts geht ungefragt online.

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
