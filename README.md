# VOCATIO

Website für VOCATIO (Michael Franke) mit Next.js App Router, TypeScript und Tailwind CSS v4 – vollständig auf Deutsch und Englisch, gemäß `Bewerberprojekt_VOCATIO_Vollstaendiger_Internetauftritt.pdf`.

## Entwicklung

```bash
npm install
npm run dev
```

Die Website ist unter `http://localhost:3000` erreichbar und leitet auf `/de` oder `/en` weiter (nach Browsersprache, Standard Deutsch).

## Mehrsprachigkeit (DE/EN)

- URLs: `/de/<seite>` und `/en/<seite>` – die Seitennamen in der URL bleiben in beiden Sprachen deutsch (z. B. `/en/unternehmen`).
- Alle Routen liegen unter `app/[lang]/`. `proxy.ts` leitet Pfade ohne Sprachpräfix weiter.
- Hilfsfunktionen in `lib/i18n.ts` (`locales`, `resolveLang`, `localizeHref`, `pageMetadata` mit hreflang).
- Texte liegen in `content/*.ts` als `{ de, en }`. Das englische Objekt ist mit dem Typ des deutschen Objekts typisiert – fehlt eine Übersetzung, schlägt `npm run build` fehl.
- Neuen Text hinzufügen: Schlüssel im `de`-Objekt **und** im `en`-Objekt der jeweiligen Datei ergänzen.
- Interne Links in Komponenten über `LocaleLink` (`components/LocaleLink.tsx`) bzw. `localizeHref` setzen.

## Prüfungen

```bash
npm run lint
npm run build
npm run test:e2e
```

Die Playwright-Tests starten einen eigenen Entwicklungsserver auf Port 3100 (Build-Ordner `.next-test`, damit er neben `npm run dev` laufen kann) und einen gemockten SMTP-Server auf Port 2525.

## Kontaktformular

Für den Versand müssen folgende Variablen in einer lokalen `.env.local` gesetzt werden (Vorlage: `.env.example`, nicht mit echten Daten einchecken):

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `CONTACT_TO`

Ohne gültige SMTP-Konfiguration zeigt das Formular eine Fehlermeldung an. Die E-Mail an den Inhaber ist unabhängig von der Besuchersprache auf Deutsch.

## Platzhalter

Die Seite enthält absichtlich sichtbar markierte Platzhalter (Anschrift, E-Mail, Telefon, Rechtsform, USt-IdNr., Verbraucherstreitbeilegung, Datenschutz-Dienste, Datum). Siehe `TODO.md`.

## Bilder

Hero-Bilder liegen in `public/images/`. Das Bild für Michael Franke ist ein Platzhalter; die echte Aufnahme stellt der Inhaber bereit.

## Veröffentlichung

**Nicht veröffentlichen, solange Platzhalter vorhanden sind.** Vor Veröffentlichung müssen außerdem Hosting, Kontaktformular, Cookies, externe Dienste, Bewerberdatenverarbeitung und Löschfristen rechtlich geprüft werden.
