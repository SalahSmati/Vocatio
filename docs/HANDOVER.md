# VOCATIO – Übergabe und Go-live

Stand: 15.12.2026 · Website: 15 Seiten auf Deutsch und Englisch (`/de/…`, `/en/…`) nach dem Briefing `docs/Bewerberprojekt_VOCATIO_Vollstaendiger_Internetauftritt.pdf`.

Die Website ist fertig entwickelt. Für die Veröffentlichung fehlen nur Angaben, die ausschließlich der Inhaber liefern kann. Sie werden an **zwei Stellen** eingetragen – Programmierkenntnisse sind dafür nicht nötig.

## 1. Inhaberdaten: `content/business.ts`

Jedes Feld zwischen die Anführungszeichen eintragen. Leere Felder bleiben auf der Website als gestrichelt markierter Platzhalter sichtbar.

| Feld | Inhalt | Erscheint auf |
| --- | --- | --- |
| `street` | Straße und Hausnummer | Kontakt, Impressum, Datenschutz |
| `postcodeCity` | Postleitzahl und Ort | Kontakt, Impressum |
| `email` | Öffentliche E-Mail-Adresse | Kontakt, Impressum, Datenschutz (als Link) |
| `phone` | Telefonnummer | Kontakt, Impressum (als Link) |
| `legalForm` | Rechtsform, z. B. Einzelunternehmen | Impressum |
| `vatId` | USt-IdNr., falls vorhanden | Impressum |
| `consumerDispute.de` / `.en` | Angaben zur Verbraucherstreitbeilegung | Impressum |
| `privacyServices.de` / `.en` | Eingesetzte Dienste und Technologien | Datenschutz |
| `privacyDate.de` / `.en` | Stand der Datenschutzerklärung, z. B. „Januar 2027“ / “January 2027” | Datenschutz |

## 2. Server-Einstellungen: `.env` beim Hosting

Vorlage: `.env.example`.

| Variable | Zweck |
| --- | --- |
| `SITE_URL` | Endgültige Domain, z. B. `https://www.vocatio.de` (ohne `/` am Ende). Wird beim Build gesetzt. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Zugang zum E-Mail-Postausgang des Anbieters. |
| `CONTACT_TO` | Adresse, an die Kontaktanfragen gehen. |
| `SMTP_FROM` | Optional: Absenderadresse, falls der SMTP-Benutzername keine E-Mail-Adresse ist. |

Ohne SMTP-Angaben zeigt das Kontaktformular eine höfliche Fehlermeldung; es gehen keine Daten verloren oder an Dritte.

## 3. Porträt

Ein echtes Foto von Michael Franke (Querformat, ca. 3:2, mind. 2000 px breit) unter den Namen `public/images/hero-michael-franke.jpg` und `public/images/hero-home.jpg` ablegen. Das aktuelle Bild ist ein Platzhalter und darf nicht als echtes Porträt veröffentlicht werden.

## 4. Technische Fakten für die rechtliche Prüfung

Diese Angaben ergeben sich aus dem Code und helfen bei Impressum und Datenschutzerklärung:

- **Cookies:** Die Website setzt keine Cookies und verwendet keinen Local Storage.
- **Tracking/Analyse:** keine; es werden keine Analyse- oder Werbedienste eingebunden.
- **Schriften:** Montserrat und Inter werden beim Build heruntergeladen und vom eigenen Server ausgeliefert – Besucher stellen keine Verbindung zu Google her.
- **Externe Inhalte:** keine (keine Karten, Videos, Social-Media-Plugins, CDNs).
- **Sprachwahl:** Die Weiterleitung auf `/de` oder `/en` wertet nur den vom Browser gesendeten `Accept-Language`-Header aus; nichts wird gespeichert.
- **Kontaktformular:** Name, Unternehmen (optional), E-Mail, Telefon (optional), Interesse und Nachricht werden per SMTP an `CONTACT_TO` gesendet und nicht in einer Datenbank gespeichert. Die IP-Adresse wird nur kurzzeitig im Arbeitsspeicher gehalten (Missbrauchsschutz, max. 10 Minuten). Einwilligung per Pflicht-Checkbox.
- **Server-Logs:** abhängig vom gewählten Hosting-Anbieter (Auftragsverarbeitungsvertrag prüfen).
- **Sicherheit:** HTTPS-Pflicht (HSTS) und weitere Sicherheits-Header sind gesetzt.

Hinweis: Abschnitt 6 der Datenschutzerklärung („Cookies und Tracking-Technologien“) ist laut Briefing allgemein formuliert; nach rechtlicher Prüfung kann er an die obigen Fakten angepasst werden.

## 5. Go-live-Checkliste

1. [ ] `content/business.ts` vollständig ausgefüllt – auf Kontakt, Impressum und Datenschutz ist kein gestrichelter Platzhalter mehr sichtbar (DE und EN).
2. [ ] Impressum und Datenschutzerklärung rechtlich geprüft (deutsche Fassung maßgeblich; englische Fassung mitprüfen lassen).
3. [ ] Echtes Porträt eingesetzt.
4. [ ] Hosting gewählt, `.env` gesetzt, `SITE_URL` auf die Domain gesetzt.
5. [ ] `npm ci && npm run build && npm run start` (oder Vercel-Import des Repositorys).
6. [ ] Je eine Testanfrage über das Kontaktformular auf `/de/kontakt` und `/en/kontakt` gesendet und erhalten.
7. [ ] Optional: `npm run test:e2e` lokal ausführen (startet Testserver und Mock-SMTP selbst).
8. [ ] `https://<domain>/sitemap.xml` in der Google Search Console einreichen.
