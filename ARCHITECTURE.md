# Arkitektur: Damsgaard Galloway

## Vision
En hurtig, varm og mobilvenlig dansk hjemmeside med eget redigeringspanel for den familieejede Galloway-avlsgård **Damsgaard Galloway** i Ørnhøj (Frank Lægsgaard Olesen, Mirjam Bertelsen og Hannah). Siden erstatter en ældre statisk hjemmeside og er bygget uden månedlige CMS- eller hostingudgifter, så familien nemt kan opdatere besætning, salgsdyr, stamtavler, nyheder, kalender og dyrskueresultater direkte fra telefonen.

## Visuel retning (Warm Nordic)
- **Farvepalette (`styles.css`):**
  - Papirbund (`--bg`): `#faf7f2`
  - Sekundær flade (`--surface`): `#f4efe4`
  - Kortflader (`--white`): `#ffffff`
  - Kanter (`--border`): `#e5decb`
  - Skovgrøn (`--forest` / `--forest-hover`): `#233d2b` / `#1a2f21`
  - Dyb footer (`--footer-bg`): `#142318`
  - Accenter: Terracotta `#874b21`, Rust `#b34a26`, Hvede `#d8be8d`
  - Tekst: `#1f2923` (primær) og `#526055` (sekundær)
- **Typografi:** `Playfair Display` til overskrifter og `Plus Jakarta Sans` til brødtekst og brugerflade.
- **Navigation:** Fast topmenu med aktiv understregning/floating pill-indikator på desktop, live salgs-tæller (`#headerSaleCount` / `#mobileSaleCount`) og tilgængelig mobil-drawer (`#mobileDrawer`).

## Teknisk stack
- **Frontend:** Ren HTML5, CSS3 (`styles.css`) og Vanilla JavaScript (ES-moduler via `<script type="module">`, intet build-step).
- **Database & login:** Firebase Firestore + Firebase Authentication (v11.10.0 Web SDK via `gstatic.com` CDN, projekt `damsgaard-galloway-874c3`).
- **Billeder & stamtavler:** Cloudinary (`cloudName: "kextcczj"`, unsigned preset `"damsgaard_admin"`) med automatisk `f_auto,q_auto` billedoptimering, suppleret af lokale startbilleder i `images/` og stamtavler i `documents/stamtavler/`.
- **Kontaktformular:** Web3Forms API i `kontakt.html` med klientvalidering, spam-honeypot og forudfyldte emner via URL-parametre (`?emne=...&besked=...`).
- **Hosting & deploy:** Git + GitHub (`Filip1809/damsgaard-galloway`). Live på `https://damsgaard-galloway.dk` via **Cloudflare Workers** (statiske assets konfigureret i `wrangler.jsonc`, Custom Domains på `damsgaard-galloway.dk` og `www.damsgaard-galloway.dk`, auto-deploy fra `main`). DNS og SSL håndteres hos Cloudflare; `.dk`-domænet administreres via one.com / Punktum dk.

## Side- og filstruktur
### Offentlige sider (8 sider + fejlside)
- `index.html` - Forside med hero, introduktion, udvalgte dyr/salgsdyr, naturpleje, nyheder, adaptiv sponsorsektion og kontakt-CTA
- `om-os.html` - Familien bag gården, avl med stamtavle, børnebøger og sponsorer (`#sponsorer`)
- `dyr.html` - Hele besætningen hentet fra Firestore med kategorifiltre (`Alle`, `Kvier & køer`, `Tyre`) og detalje-/stamtavle-modal
- `til-salg.html` - Aktuelle salgsdyr (`forSale == true`), live-tæller, venteliste-CTA og FAQ
- `naturpleje.html` - §3-afgræsning, NaturTjek og samarbejde om naturpleje
- `raadgivning.html` - Avlsrådgivning, kåring, dyrskueforberedelse og gårdbesøg
- `nyheder.html` - Nyheder (Firestore `news`), presse, kalender (`events`) og dyrskueresultater (`showResults` med dynamiske årsfiltre + samlet PDF)
- `kontakt.html` - Kontaktoplysninger, Google Maps-link, CHR/BES-numre og Web3Forms-formular
- `404.html` - Brugerdefineret fejlside i Warm Nordic-design

### Admin-panel og applikationslogik
- `admin.html` - Beskyttet redigeringspanel (`noindex, nofollow`) med login-skærm, nulstilling af adgangskode, indbygget hjælpeguide og 5 faner (*Vores dyr / Til salg*, *Nyheder*, *Kalender*, *Dyrskuer*, *Sponsorer*)
- `admin.js` - Firebase Auth (login, log ud, nulstil adgangskode), CRUD mod de 5 Firestore-collections, Cloudinary-upload af billeder/stamtavler og import af startdata ved tom database
- `script.js` - Offentlig frontend-logik: menu, mobil-drawer, scroll-reveals, Firestore-læsning, filtre, dyre-/stamtavle-modal, nyhedsmodal, årsfiltre for dyrskuer, adaptiv sponsorsektion og kontaktformular-håndtering
- `firebase-config.js` - Fælles Firebase/Cloudinary-opsætning samt sikkerhedshjælpere (`escapeHtml`, `optimizeCloudinaryUrl`, `safeImageUrl`, `safePedigreeUrl`, `formatDanishDate`, `parseEventDateParts`, `uploadToCloudinary`, `uploadPedigreeToCloudinary`)
- `seed-data.js` - Klargjorte startdata (`LOCAL_PEDIGREES` 24 filer, `SEED_ANIMALS` 23 dyr, `SEED_NEWS`, `SEED_EVENTS`, `SEED_SHOW_RESULTS` 44 priser, `SEED_SPONSORS`)
- `firestore.rules` - Skema- og typevaliderede sikkerhedsregler for Firestore
- `styles.css` - Samlet designsystem til både den offentlige side og admin-panelet
- `wrangler.jsonc` & `.assetsignore` - Cloudflare Workers-konfiguration for statiske assets samt udeladelse af bl.a. `*.md` og `firestore.rules` fra deploy
- `_headers` & `_redirects` - HTTP-sikkerheds-/cache-headers og 301-redirects for gamle one.com-URL'er
- `robots.txt` & `sitemap.xml` - Søgemaskinekonfiguration

### Statiske ressourcer
- `images/` - Gårdens WebP-optimerede fotos, logo, OG-forhåndsvisning (`og-preview.jpg`, `1200×630`) og `images/dyr/` (besætningsfotos)
- `documents/` - `dyrskue-resultater.pdf` samt `documents/stamtavler/` (24 lokale PDF/PNG/JPEG-stamtavler)

## Datamodel og sikkerhed (`firestore.rules`)
- **Adgangsmodel:** Offentlig læsning (`allow read: if true`) på de 5 offentlige collections uden personfølsomme data. Skrivning (`create`, `update`, `delete`) kræver indlogget administrator (`request.auth != null`) med e-mail/adgangskode oprettet manuelt i Firebase Console. Alle øvrige stier afvises (`allow read, write: if false`).
- **Collections:**
  1. `animals`: `name`, `type`, `category` (`kvie-ko` | `tyr`), `color`, `born`, `status`, `forSale` (bool), `price`, `image`, `pedigree` (valgfri), `summary`, `details`, `createdAt`, `updatedAt`
  2. `news`: `date` (`YYYY-MM-DD`), `category`, `title`, `excerpt`, `content`, `image` (valgfri), `createdAt`, `updatedAt`
  3. `events`: `date` (`YYYY-MM-DD`), `title`, `description`, `createdAt`, `updatedAt`
  4. `showResults`: `year` (int `2000..2100`), `showName`, `category` (`group` | `individual`), `title`, `animalName`, `note`, `createdAt`, `updatedAt`
  5. `sponsors`: `name`, `tagline`, `description`, `image`, `phone`, `website`, `createdAt`, `updatedAt`
- **Tidsstempler:** `createdAt` og `updatedAt` håndhæves som `serverTimestamp()` (`request.time`), og `createdAt` er uforanderligt ved opdatering.

## Domæne og eksterne afhængigheder (reference)
Skiftet fra GitHub Pages til `https://damsgaard-galloway.dk` via Cloudflare Workers er gennemført. Ved et eventuelt fremtidigt domæneskift skal disse tre ting opdateres:
1. Alle absolutte SEO-URL'er i de 8 offentlige HTML-sider (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD), `robots.txt`, `sitemap.xml` og `README.md`.
2. Det nye domæne (både apex og `www`) i **Firebase Console → Authentication → Settings → Authorised domains**, så login og "Glemt adgangskode?" virker uden blokering.
3. Cloudflare Custom Domains / redirect mellem `www` og apex-domænet, så der kun findes én kanonisk URL.
