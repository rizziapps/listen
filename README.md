# listen

Einkaufs- und Listen-App für die Familie: gemeinsame Einkaufsliste nach Abteilungen, eigene Listen
(Westende, Putzfrau …) erscheinen beim Einkaufen zusammen, Packlisten, Vorlagen, Merklisten,
Kundenkarten, Mitteilungen im Haushalt. Eine HTML-Datei, Server als Cloudflare-Worker.

- App: `index.html` (läuft ohne Server nur auf einem Handy)
- Server einrichten: [worker/ANLEITUNG.md](worker/ANLEITUNG.md)
- Entscheidungen: [docs/IDEEN.md](docs/IDEEN.md) · Aufbau: [docs/BAUPLAN.md](docs/BAUPLAN.md)
- Luxemburgisch prüfen: [docs/KATALOG-LB.md](docs/KATALOG-LB.md)

Fremder Code: `vendor/zxing.min.js` — [@zxing/library](https://github.com/zxing-js/library) 0.21.3, Apache-2.0.
