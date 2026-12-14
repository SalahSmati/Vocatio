# VOCATIO

Statische Website für VOCATIO (Michael Franke) mit Next.js App Router, TypeScript, Tailwind CSS v4 und deutschem Seiteninhalt.

## Entwicklung

```bash
npm install
npm run dev
```

Die Website ist unter `http://localhost:3000` erreichbar.

## Prüfungen

```bash
npm run lint
npm run build
npm run test:e2e
```

Die Playwright-Tests starten automatisch einen lokalen Entwicklungsserver auf Port 3100 und einen gemockten SMTP-Server auf Port 2525.

## Kontaktformular

Kopie `.env.example` nicht dauerhaft in die Versionsverwaltung einchecken. Für den Versand müssen folgende Variablen in einer lokalen `.env.local` gesetzt werden:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `CONTACT_TO`

Ohne gültige SMTP-Konfiguration zeigt das Formular eine Fehlermeldung an. Die Einträge in `.env.example` bleiben absichtlich leer.

## Platzhalter

Die Seite enthält absichtlich sichtbar markierte Platzhalter für Geschäftsanschrift, E-Mail-Adresse, Telefonnummer, Rechtsform, Umsatzsteuer-Identifikationsnummer, Verbraucherstreitbeilegung, Datenschutz-Dienste/Technologien und das Datum der Datenschutzerklärung. Diese müssen vor einer Veröffentlichung durch echte Angaben ersetzt werden. Siehe `TODO.md`.

## Bilder

Hero-Bilder liegen in `public/images/`. Das Bild für Michael Franke ist ein Platzhalter; es wurde kein Gesicht generiert oder ausgewählt. Die echte Aufnahme stellt der Inhaber bereit.

## Veröffentlichung

**Nicht veröffentlichen, solange Platzhalter vorhanden sind.** Vor Veröffentlichung müssen außerdem Hosting, Kontaktformular, Cookies, externe Dienste, Bewerberdatenverarbeitung und Löschfristen rechtlich geprüft werden.
