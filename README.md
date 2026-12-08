# One Infrastructure Scale — Website

Statischer Abzug von `infrastructure-scale.com`, losgelöst von Lovable.
Alles, was hier liegt, wird 1:1 ausgeliefert.

| | |
|---|---|
| Seiten | 18 (16 aus der Sitemap + `/schedule` + `/thank-you-call`) |
| Technik | TanStack Start, serverseitig vorgerendert — jede Route ist fertiges HTML |
| Domain | `infrastructure-scale.com` (unverändert) |

## Empfohlenes Hosting: Cloudflare Pages (kostenlos)

Cloudflare Pages liefert `/services` direkt mit **200** aus — genau wie die
bisherige Seite. GitHub Pages leitet stattdessen auf `/services/` um und
widerspricht damit allen 16 `canonical`-Angaben und der Sitemap.

Einrichtung: Workers & Pages → Create → Pages → Connect to Git → dieses Repo →
Build command **leer**, Output directory **/** → Deploy → Custom domain
`infrastructure-scale.com` + `www`.

## Was gegenüber Lovable geändert wurde

- Lovable-Telemetrie (`/__l5e/events…js`, inkl. Projekt-Token) entfernt — 19 Stellen
- OG-Bild von Lovables R2-Speicher auf die eigene Domain geholt
- Firmenname an 362 Stellen auf **One Infrastructure Scale** geändert
- `assets/form-fallback.js` ersetzt die weggefallenen Server-Funktionen

## Formulare

Kontakt- und Bestellformular liefen über TanStack-Server-Funktionen
(`/_serverFn/…`) nach Monday. Die gibt es ohne Server nicht mehr.
`assets/form-fallback.js` fängt das Absenden ab und öffnet eine vorbefüllte
E-Mail an `info@infrastructure-scale.com` — es geht also keine Anfrage verloren.

Soll wieder direkt nach Monday geschrieben werden, braucht es eine
Server-Umgebung (Cloudflare Pages Functions, kostenlos) oder den Quellcode
aus Lovables Git-Sync.

## Neu bauen

Die Werkzeuge liegen im übergeordneten Ordner, nicht im Repo:
`grab.py` zieht die Live-Seite nach `www/`, `build.py` erzeugt daraus `deploy/`.
`serve.py` startet eine lokale Vorschau, die sich wie Cloudflare Pages verhält.
