# Damsgaard Galloway

Hjemmeside og enkelt redigeringspanel bygget til vores familieejede Galloway-avlsgård i Ørnhøj, Vestjylland.

🔗 **Live side:** [damsgaard-galloway.dk](https://damsgaard-galloway.dk/)

[![Damsgaard Galloway forhåndsvisning](./images/og-preview.jpg)](https://damsgaard-galloway.dk/)

## Formål

Målet var at erstatte en ældre statisk side med en hurtig, mobilvenlig hjemmeside uden månedlige hosting- eller CMS-omkostninger — og med et simpelt admin-panel, så gården selv kan opdatere dyr, salgsstatus, stamtavler, nyheder, kalender, dyrskueresultater og sponsorer direkte fra telefonen.

## Funktioner

- **Offentlig hjemmeside (8 sider + `404.html`):** Forside (inkl. adaptiv sponsorsektion), Om os (inkl. `#sponsorer`), Vores dyr (med kategorifiltre og detalje-modal), Til salg (med live-tæller i menuen og FAQ), Naturpleje, Avlsrådgivning, Nyheder/presse/kalender/dyrskueresultater og Kontakt.
- **Stamtavler:** Dynamisk dyremodal med direkte visning af stamtavle (PDF eller billede), når et dyr har en tilknyttet stamtavle.
- **Dyrskueresultater:** Dynamisk oversigt på `nyheder.html#dyrskuer` med års-filtre, der automatisk tilføjer nye år, efterhånden som resultater oprettes.
- **Admin-panel (`admin.html`):** Beskyttet med Firebase Auth (e-mail/adgangskode og "Glemt adgangskode?"). Indeholder 5 faner (*Vores dyr / Til salg*, *Nyheder*, *Kalender*, *Dyrskuer*, *Sponsorer*), indbygget hjælpeguide, direkte upload af billeder/PDF til Cloudinary og deduplikeret import af startdata.
- **Kontaktformular:** Koblet til Web3Forms med validering, spam-honeypot og forudfyldte emner via URL-parametre (`?emne=...&besked=...`).
- **SEO & deling:** Open Graph, Twitter Cards, `canonical`, JSON-LD (`LocalBusiness`), `robots.txt`, `sitemap.xml` og 301-redirects for gamle one.com-links (`_redirects`).

## Teknologistak

- **Frontend:** Ren HTML5, CSS3 og Vanilla JavaScript (ES-moduler, ingen build-step eller tunge frameworks)
- **Database & login:** Firebase Firestore + Firebase Authentication (v11 Web SDK via CDN)
- **Sikkerhed:** Skema- og typevaliderede sikkerhedsregler i `firestore.rules` (offentlig læsning af de 5 offentlige collections, admin-krav på skrivning og default deny på alt andet) samt HTTP-sikkerheds- og cache-headers i `_headers`
- **Billeder & filer:** Cloudinary (`f_auto,q_auto` billedoptimering ved nye uploads) + WebP-optimerede lokale fotos i `images/` og stamtavler i `documents/stamtavler/`
- **Kontaktformular:** Web3Forms API
- **Hosting & DNS:** Cloudflare Workers (statiske assets med Custom Domains på `damsgaard-galloway.dk`, automatisk deploy ved push til `main`)

## Filstruktur

```text
.
├── index.html              # Forside
├── om-os.html              # Familien, avl med stamtavle, børnebøger og sponsorer
├── dyr.html                # Hele besætningen med filtre og modal
├── til-salg.html           # Aktuelle salgsdyr og FAQ
├── naturpleje.html         # §3-afgræsning og NaturTjek
├── raadgivning.html        # Avlsrådgivning og gårdbesøg
├── nyheder.html            # Nyheder, presse, kalender og dyrskueresultater
├── kontakt.html            # Kontaktoplysninger og Web3Forms-formular
├── 404.html                # Brugerdefineret fejlside
├── admin.html              # Redigeringspanel (noindex)
├── styles.css              # Designsystem og responsivt layout
├── script.js               # Frontend-logik, Firestore-læsning, filtre og modaler
├── admin.js                # Admin-logik (Auth, CRUD, Cloudinary-upload)
├── firebase-config.js      # Firebase/Cloudinary-opsætning og hjælpefunktioner
├── seed-data.js            # Startdata til dyr, stamtavler, nyheder, kalender, dyrskuer og sponsorer
├── firestore.rules         # Firestore sikkerheds- og valideringsregler
├── wrangler.jsonc          # Cloudflare Workers-konfiguration (statiske assets)
├── .assetsignore           # Filer der udelades ved Cloudflare-deploy
├── _headers                # Sikkerheds- og cache-headers
├── _redirects              # 301-redirects fra gamle one.com-URL'er
├── robots.txt & sitemap.xml
├── images/                 # Gårdens fotos og dyrebilleder
└── documents/              # Stamtavler og samlet dyrskue-PDF
```

## Lokal visning & deploy

Projektet kræver ingen build-værktøjer. Da JavaScript bruger ES-moduler (`type="module"`), bør det åbnes via en lokal webserver (fx VS Code Live Server eller `python -m http.server`).

Ved push til `main` deployer Cloudflare Workers automatisk de statiske filer til [damsgaard-galloway.dk](https://damsgaard-galloway.dk/) (`.assetsignore` udelader bl.a. `*.md`, `wrangler.jsonc` og `firestore.rules` fra den offentlige side). Ved ændringer i `firestore.rules` offentliggøres reglerne i Firebase Console.
