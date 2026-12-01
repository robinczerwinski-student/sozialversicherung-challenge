# SOZIALVERSICHERUNG-CHALLENGE – Lerne. Spiele. Verstehe.

Lern-App mit Live-Quiz zur deutschen Sozialversicherung (Berufsschule, Industriekaufleute).

Live: https://sozialversicherung-challenge.onrender.com

## Aufbau

- `app.br` – die komplette App, komprimiert. **Diese Datei führt Render aus.**
- `server.js` – entpackt `app.br` beim Start und startet die App.
- `quelle/` – dieselbe App in bearbeitbarer Form:
  - `quelle/server-und-daten.mjs` – Server, Spiellogik, **alle Fragen** (Abschnitt `// public/js/data/questions.js`)
    und **alle Themen-Zusammenfassungen** (Abschnitt `// public/js/data/topics.js`)
  - `quelle/public/` – Browser-Dateien (HTML, CSS, JavaScript, Icons; teilweise kompakt/minifiziert)
- `werkzeuge/` – Skripte zum Entpacken und Packen.

## Etwas ändern

1. In `quelle/` bearbeiten (z. B. eine Frage in `quelle/server-und-daten.mjs`)
   und in `quelle/public/sw.js` die `VERSION` erhöhen, damit Geräte die neue Fassung laden.
2. `npm run packen` – baut daraus eine neue `app.br` (prüft vorher, ob der Code fehlerfrei ist).
3. `npm start` → http://localhost:3000 öffnen und testen.
4. Änderungen committen und zu GitHub pushen. Render veröffentlicht sie automatisch unter derselben Adresse.

Link und QR-Code bleiben gleich, solange der Render-Dienst und sein Name nicht gelöscht oder umbenannt werden.

`npm run entpacken -- --ueberschreiben` erzeugt `quelle/` neu aus der aktuellen `app.br` (überschreibt eigene Änderungen in `quelle/`).

Voraussetzung: Node.js ab Version 18. Keine weiteren Pakete nötig.
