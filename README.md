# VOCATIO

Website für VOCATIO (Michael Franke) mit Next.js App Router, TypeScript und Tailwind CSS v4 – vollständig auf Deutsch und Englisch, gemäß `docs/Bewerberprojekt_VOCATIO_Vollstaendiger_Internetauftritt.pdf`.

**Live:** https://vocatio.smatisalah.pro · **Übergabe / Go-live:** [docs/HANDOVER.md](docs/HANDOVER.md)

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
- Seitentexte liegen je Seite in `content/<seite>/de.ts` und `content/<seite>/en.ts` (`index.ts` fasst beide zusammen). Das englische Objekt ist mit dem Typ des deutschen typisiert – fehlt ein Schlüssel, schlägt der Build fehl; `npm test` prüft zusätzlich gleiche Listenlängen und Platzhalter in beiden Sprachen.
- Seitenübergreifende Texte (Navigation, UI, Claims, Footer) liegen in `content/navigation.ts`, `content/ui.ts`, `content/site.ts`.
- Neuen Text hinzufügen: Schlüssel in `de.ts` **und** `en.ts` der jeweiligen Seite ergänzen.
- Interne Links in Komponenten über `LocaleLink` (`components/LocaleLink.tsx`) bzw. `localizeHref` setzen.

## Prüfungen

```bash
npm run lint
npm test            # Unit-Tests (Vitest)
npm run build
npm run typecheck   # nach dem Build
npm run test:e2e    # Playwright
```

Die Playwright-Tests starten einen eigenen Entwicklungsserver auf Port 3100 (Build-Ordner `.next-test`, damit er neben `npm run dev` laufen kann) und einen gemockten SMTP-Server auf Port 2525.

Die Unit-Tests (`tests/unit/`) decken Sprachweiterleitung, Links, Platzhalter, Formularvalidierung, Rate-Limit und die DE/EN-Gleichheit aller Inhalte ab. GitHub Actions (`.github/workflows/ci.yml`) führt bei jedem Push und Pull Request Lint, Unit-Tests, Build, Typprüfung und die Playwright-Tests aus.

## Kontaktformular

Für den Versand müssen folgende Variablen in einer lokalen `.env.local` gesetzt werden (Vorlage: `.env.example`, nicht mit echten Daten einchecken):

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `CONTACT_TO`
- `SMTP_FROM` (optional, falls `SMTP_USER` keine E-Mail-Adresse ist)

Ohne gültige SMTP-Konfiguration zeigt das Formular eine Fehlermeldung an. Die E-Mail an den Inhaber ist unabhängig von der Besuchersprache auf Deutsch. Pro IP-Adresse werden höchstens 5 gültige Nachrichten in 10 Minuten versendet. Die IP stammt aus `x-real-ip` bzw. dem letzten `x-forwarded-for`-Eintrag (vom eigenen Proxy gesetzt). Der Zähler liegt im Arbeitsspeicher; für Hosting mit mehreren Instanzen das Interface `RateLimiter` in `lib/rate-limit.ts` mit einem gemeinsamen Speicher (z. B. Redis) implementieren.

## Domain und Sicherheit

- `SITE_URL` (Build-Zeit, ohne abschließenden Schrägstrich) setzt die Basis-URL für Canonical, hreflang, Sitemap und robots.txt. Ohne Angabe wird die Vorschau-Domain aus `content/site.ts` verwendet.
- `next.config.ts` setzt Sicherheits-Header (HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy) und blendet `X-Powered-By` aus.

## Inhaberdaten und Platzhalter

Alle fehlenden Angaben (Anschrift, E-Mail, Telefon, Rechtsform, USt-IdNr., Verbraucherstreitbeilegung, Datenschutz-Dienste, Stand) werden ausschließlich in `content/business.ts` eingetragen. Leere Felder zeigen den gestrichelt markierten Platzhalter aus dem Briefing; ausgefüllte Felder erscheinen auf Kontakt, Impressum und Datenschutz in beiden Sprachen (E-Mail und Telefon als Link). Im Inhalt stehen dafür Platzhalter-Token wie `"Telefon: {telefon}"` (Schlüssel aus `placeholders` in `content/site.ts`); unbekannte Token brechen den Build ab. Logik: `lib/placeholders.ts`, Darstellung: `components/PlaceholderText.tsx`.

## Bilder

Hero-Bilder liegen in `public/images/`. Das Porträt auf Startseite und „Michael Franke“ ist ein Platzhalter; die echte Aufnahme ersetzt `hero-home.jpg` und `hero-michael-franke.jpg` unter gleichem Dateinamen (kein Code nötig, Querformat ca. 3:2).

## Deployment

```bash
npm ci
SITE_URL=https://www.ihre-domain.de npm run build
npm run start
```

Läuft auf jedem Node.js-Hosting (Node 20+) oder auf Vercel. Umgebungsvariablen siehe `.env.example`. Die Seiten sind statisch vorgerendert; nur das Kontaktformular und die Sprachweiterleitung (`proxy.ts`) laufen serverseitig.

## Projektstruktur

- `app/[lang]/` – Seiten (15 Routen × DE/EN), `app/sitemap.ts`, `app/robots.ts`
- `components/` – UI-Bausteine
- `content/` – Seitentexte je Sprache (`<seite>/de.ts`, `en.ts`), gemeinsame Texte, `business.ts` für Inhaberdaten
- `lib/` – i18n und Sprachauswahl, Kontaktformular (`contact.ts` clientseitig, `contact-schema.ts` nur Server), Rate-Limit, Platzhalter
- `tests/` – Playwright-Tests (Routen, Navigation, Kontaktformular mit Mock-SMTP), `tests/unit/` – Vitest
- `docs/` – Briefing (PDF) und Übergabeanleitung (`HANDOVER.md`)
