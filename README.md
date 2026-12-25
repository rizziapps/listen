# listen

Einkaufs- und Listen-App für die Familie: gemeinsame Einkaufsliste nach Abteilungen, eigene Listen
(Westende, Putzfrau …) erscheinen beim Einkaufen zusammen, Packlisten, Vorlagen, Merklisten,
Kundenkarten, Mitteilungen im Haushalt. Eine HTML-Datei, Server als Cloudflare-Worker.

- App: `index.html` (läuft ohne Server nur auf einem Handy)
- Server einrichten: [worker/ANLEITUNG.md](worker/ANLEITUNG.md)
- Entscheidungen: [docs/IDEEN.md](docs/IDEEN.md) · Aufbau: [docs/BAUPLAN.md](docs/BAUPLAN.md)
- Luxemburgisch prüfen: [docs/KATALOG-LB.md](docs/KATALOG-LB.md)
- Logos auf den Kundenkarten (`logos.js`): von Wikimedia Commons, Simple Icons und den Webseiten der Geschäfte. Alle Marken und Logos gehören ihren Inhabern; sie dienen nur dazu, die eigene Karte wiederzuerkennen. Auf Wunsch wird ein Logo entfernt.
- Katalog: 448 der 1066 Artikel stammen aus dem Katalog von [akaf.lu](https://akaf.lu), mit Erlaubnis des Betreibers.

Fremder Code: `vendor/zxing-wasm-reader.js` und `vendor/zxing_reader.wasm` — [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) 3.1.9 (MIT) mit [zxing-cpp](https://github.com/zxing-cpp/zxing-cpp) (Apache-2.0). QR-Codes zeichnet `vendor/qrcode.js` — [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 2.0.4 (MIT, Kazuhiko Arase).
