# Server einrichten (Cloudflare) — einmalig, ca. 10 Minuten

Ohne Server läuft die App schon, aber **nur auf einem Handy** (kein Teilen, keine Mitteilungen).
Für den Haushalt braucht es den Worker. Kostenlos im Gratis-Tarif (100 000 Anfragen am Tag; eine
Familie mit 5 Handys braucht bei offener App etwa 5 000).

Du hast schon ein Cloudflare-Konto (vom Fußball-Worker), dort geht es so:

## 1. Datenbank anlegen

Cloudflare → links **Storage & Databases → D1 SQL Database** → **Create** → Name `listen-daten` → **Create**.
Tabellen musst du keine anlegen, das macht der Worker beim ersten Aufruf selbst.

## 2. Worker anlegen

Links **Compute (Workers) → Workers & Pages** → **Create** → **Worker** (bei „Start with Hello World“)
→ Name `listen` → **Deploy**.

Dann **Edit code** → alles im Editor löschen → den ganzen Inhalt von `worker/worker.js` aus dem Repo
einfügen (auf GitHub die Datei öffnen, oben rechts „Copy raw file“) → **Deploy**.

## 3. Datenbank verbinden

Im Worker `listen` → **Settings** → **Bindings** → **Add** → **D1 database**
→ Variable name: **`DB`** (genau so, groß) → Datenbank `listen-daten` → **Deploy/Save**.

## 4. Zeitplan für Erinnerungen

Im Worker → **Settings** → **Trigger Events** (bzw. „Triggers“) → **Add** → **Cron Triggers**
→ „Hourly“ bzw. Ausdruck `0 * * * *` → **Add**.
Damit gehen die Erinnerungen zum Datum einer Liste (morgens ab 9 Uhr) und „morgen gebraucht“ raus.

## 5. Prüfen

Die Adresse des Workers öffnen, vermutlich **https://listen.rjtp6r9s9h.workers.dev/** (steht oben im Worker).
Es muss so etwas erscheinen:

```
{"app":"listen","fassung":"…","db":true}
```

`"db":false` → Schritt 3 fehlt oder der Name ist nicht genau `DB`.

**Dann Claude die Adresse sagen** — Claude trägt sie in der App ein (`WORKER_URL`).

## Später: neue Fassung des Workers

Wenn Claude sagt „Worker neu einfügen nötig“: Schritt 2 ab „Edit code“ wiederholen. Daten bleiben,
sie liegen in der Datenbank, nicht im Code.

## Was im Worker liegt — und was nicht

- Namen, Haushalt, Listen, Artikel, Karten, Abos für Mitteilungen. Kein Passwort, keine E-Mail.
- Der Schlüssel jedes Handys liegt dort nur als Prüfsumme (wer die Datenbank sieht, kann sich damit nicht anmelden).
- Der Schlüssel für Mitteilungen (VAPID) erzeugt der Worker selbst beim ersten Mal und speichert ihn in der Datenbank.
- Nichts davon kommt ins Repo (das ist öffentlich).
