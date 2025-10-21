# Financial Tracker

Eine einfache, lokale Webanwendung zum Verfolgen und Visualisieren von monatlichen Einnahmen und Ausgaben. Erstellt mit SvelteKit und TypeScript. Alle Daten werden lokal im LocalStorage des Browsers gespeichert, um Privatsphäre zu gewährleisten.

## Features
- ✅ Hinzufügen und Löschen von monatlichen Einnahmen und Ausgaben
- 📊 Übersicht: Gesamteinnahmen, Ausgaben und Saldo pro Monat
- 📈 Visualisierungen: Balken- und Kreisdiagramme für Kategorien mit Chart.js
- 🗓️ Filterung nach Monat/Jahr
- 📥 Export von Daten als CSV, PDF oder JSON-Backup
- 💾 Import von JSON-Backups zur Datenwiederherstellung
- 🏷️ Kategorie-Vorschläge für schnellere Eingabe
- 📱 Responsives Design für Mobilgeräte und Desktop
- 🌓 Hell/Dunkel-Modus mit LocalStorage-Persistenz
- ♿ Barrierefreiheit: ARIA-Attribute, Tastaturnavigation
- 🔒 Sichere CSV-Exports mit korrektem Escaping
- ✨ Modernes UI mit Glassmorphism und Animationen

## Tech Stack
- SvelteKit für Routing und Struktur
- TypeScript für Typsicherheit
- Svelte Stores für State Management
- Tailwind CSS für Styling
- Chart.js für Diagramme
- Zod für Input-Validierung
- LocalStorage für Datenpersistenz
- Vitest für Unit Tests

## Screenshots
![Dashboard](https://via.placeholder.com/800x400?text=Dashboard)  
![Chart](https://via.placeholder.com/800x400?text=Chart)

## Demo
Live Demo: [Deployed on Vercel](https://your-demo-link.vercel.app) oder GitHub Pages.

## Installation
1. Repository klonen:
   ```bash
   git clone https://github.com/your-username/financial-tracker.git
   cd financial-tracker
   ```

2. Abhängigkeiten installieren:
   ```bash
   npm install
   ```

3. `.env` aus `.env.example` erstellen (optional für zukünftige APIs).

4. Entwicklungsserver starten:
   ```bash
   npm run dev
   ```

5. Öffne http://localhost:5173 in deinem Browser.

## Verwendung
- Navigiere zum Dashboard.
- Füge Einträge über das Formular hinzu.
- Betrachte Zusammenfassungen und Diagramme.
- Filtere nach Monat über die Tabs.
- Exportiere Daten über den Button.

## Neue Features in dieser Version

### 🔐 Verbesserte Sicherheit
- CSV-Export mit korrektem Escaping für Sonderzeichen
- Validierung mit detaillierten Fehlermeldungen

### 💾 Backup & Import
- Erstelle JSON-Backups deiner Daten
- Importiere Backups zur Wiederherstellung
- Automatische Validierung beim Import

### 🏷️ Kategorie-Vorschläge
- Vordefinierte Kategorien für Einnahmen und Ausgaben
- Autocomplete-Funktion im Eingabeformular
- Einfach erweiterbar in `src/lib/categories.ts`

### ⚡ Performance-Optimierungen
- Optimierte Chart-Updates (nur bei echten Änderungen)
- Dark Mode wird im LocalStorage gespeichert
- Effiziente Datenverarbeitung

### 📊 Erweiterte Statistiken
Neue Funktionen in `src/lib/statistics.ts`:
- Durchschnittliche Ausgaben/Einnahmen
- Top-Kategorien nach Betrag
- Sparquote berechnen
- Ausgaben-Trends im Vergleich zum Vormonat

## Beiträge
Wir freuen uns über Beiträge! Bitte folge diesen Schritten:
1. Forke das Repository.
2. Erstelle einen Feature-Branch (`git checkout -b feature/DeinFeature`).
3. Committe deine Änderungen (`git commit -m 'Add DeinFeature'`).
4. Pushe zum Branch (`git push origin feature/DeinFeature`).
5. Öffne einen Pull Request.

Folge dem Code-Stil: Verwende Prettier für Formatierung, ESLint für Linting.

## Entwicklungssetup in VSCode
- Installiere die Svelte-Extension für VSCode.
- Verwende `npm init svelte@latest` zum Initialisieren (falls neu gestartet), aktiviere TypeScript.
- Befehle:
  - `npm run dev`: Entwicklungsserver starten.
  - `npm run build`: Für Produktion bauen.
  - `npm run test`: Vitest-Tests ausführen.

Committe keine sensiblen Daten (z.B. `.env`, persönliche Finanzen).

## Sicherheit
- Alle Daten sind lokal; kein Cloud-Speicher.
- Input-Validierung mit Zod.
- Fehlerbehandlung mit Toasts/Benachrichtigungen.

## Lizenz
MIT
