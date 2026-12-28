# PROJECT_HANDOFF: Damsgaard Galloway

> **Status lige nu:** **Lanceret på `https://damsgaard-galloway.dk`!** Grundsiden, det mor-venlige admin-panel (5 faner inkl. *Sponsorer*), stamtavler, dyrskueresultater, Cloudflare Workers-hosting (separat konto til gården), Firebase Authorised domains og opdaterede `firestore.rules` er alle på plads og offentliggjort.
>
> **Næste (valgfri) opfølgning:** Så snart navneserverne fra one.com er slået helt igennem, kan I klikke *Indlæs Aland som sponsor* under fanen *Sponsorer* i admin, teste kontaktformularen én gang, teste delingskort på Facebook/LinkedIn, og opsige one.coms gamle webhotel/Website Builder (men **beholde** `.dk`-domænet via Punktum dk).

---

## 0. Status-tjekliste og forløb

Forklaring på markører: `[x]` = afsluttet, `[>]` = her er vi nu, `[ ]` = kommende.

- `[x] Fase 1: Offentlig Warm Nordic-hjemmeside` (8 sider + `404.html`, responsiv topmenu, mobil-drawer, SEO, JSON-LD, `robots.txt`, `sitemap.xml`).
- `[x] Fase 2: Firestore, admin-panel & Cloudinary` (`admin.html`, `admin.js`, `firebase-config.js`, `firestore.rules` med streng skema- og typevalidering).
- `[x] Fase 3: Stamtavler, besætningsfotos & dyrskueresultater` (24 lokale stamtavler, 23 komplette stambogsdyr, 44 seeded dyrskueresultater med dynamiske årsfiltre + samlet PDF).
- `[x] Fase 4: Første performance- & delingspass` (optimerede billeder, `1200×630` OG-banner `images/og-preview.jpg?v=2`, non-blocking fonts og LCP-preload på `index.html`, dansk `README.md`).
- `[x] Fase 5: Præ-lanceringspolering (merget til main)`:
  - `[x]` Oprettet `RULES.md`, `ARCHITECTURE.md` og `PROJECT_HANDOFF.md`.
  - `[x]` Ensrettet alle 7 undersider + `404.html` + `admin.html` med `index.html` (non-blocking Google Fonts, eksplicitte logo-dimensioner, ren brødtekst uden em-dashes).
  - `[x]` Mor-venlig finpudsning af `admin.html` / `admin.js`: "Glemt adgangskode?" (dansk e-mail via Firebase Auth), skjulte seed-import-bannere når databasen allerede har data, opdateret login-tekst med *dyrskuer*, og indbygget fold-ud "Hjælp til opdatering".
  - `[x]` Live visuel og funktionel gennemgang i browseren på desktop (1440px) og mobil (390px) + smoothness-pass (bløde sideskift med fast header på tværs af browsere, `sessionStorage`-stabilt `Til salg`-badge, bløde modaler/filtre og glidende enkelt-åben FAQ-harmonika på `til-salg.html`, portrætbeskæring på `nyheder.html`, kompakt mobil `↑`-knap og kortere `Emne`-placeholder).
  - `[x]` Indholdsopdateringer & sponsor-system: Nyt foto på `om-os.html` (`images/mirjam-trailer.webp`), rettet forside-besætningstal til `BES 907089`, opdateret ejertekst til *Mirjam og Hannah Damsgaard*, tilføjet `CVR 29593477`, skiftet mobil til `+45 50 67 17 02`, indlagt redaktionelt kreditlink til `filipdamsgaard.dk` i footeren, og bygget adaptiv sponsorsektion på forside + `om-os.html#sponsorer` med 5. fane ("Sponsorer") i `admin.html` / `admin.js` og udvidede regler i `firestore.rules`.
  - `[x]` Præ-lancerings-QA & performance-pass: Konverteret `hero-galloway.jpg` og `naturpleje.jpg` til WebP (`hero-galloway.webp` preloaded med `fetchpriority="high"`), tilføjet eksplicitte `width`/`height` på alle statiske billeder og footer-logoer, tilføjet Cloudflare `_headers` (sikkerhed + caching), renset tankestreger i brødtekst, og verificeret alle 10 sider på `390px` / `768px` / `1440px` med 0 konsolfejl, 0 404-fejl og 0 overflow.
- `[>] Fase 6: Motorrumstjek & mors gennemgang`:
  - `[x]` Offentliggøre den opdaterede `firestore.rules` (inkl. `sponsors`) i Firebase Console.
  - `[ ]` Klikke *Indlæs Aland som sponsor* under fanen **Sponsorer** i `admin.html` og tjekke at live Firestore-data (`animals`, `news`, `events`, `showResults`, `sponsors`) passer.
  - `[ ]` Bekræfte at Web3Forms-nøglen i `kontakt.html` sender henvendelser til `damsgaard-galloway@outlook.dk` (test-afsendelse).
- `[x] Fase 7: Domæneskift & lancering (one.com → Cloudflare)`:
  - `[x]` Oprettet separat Cloudflare-konto til gården (`damsgaard-galloway@outlook.dk` + Filip som Super Admin) og deployet `damsgaard-galloway` på Cloudflare Workers (`wrangler.jsonc` + `.assetsignore`).
  - `[x]` Opdateret alle 44 SEO-URL'er i de 8 HTML-sider, `robots.txt`, `sitemap.xml` og `README.md` til `https://damsgaard-galloway.dk/`.
  - `[x]` Tilføjet `damsgaard-galloway.dk` i Cloudflare, slettet gamle one.com `A`/`AAAA`-records, sat `curt.ns.cloudflare.com` & `vivienne.ns.cloudflare.com` i one.com, og koblet `damsgaard-galloway.dk` + `www.damsgaard-galloway.dk` på Workerens **Custom Domains**.
  - `[x]` Tilføjet både `damsgaard-galloway.dk` og `www.damsgaard-galloway.dk` i **Firebase Console → Authentication → Settings → Authorised domains** og trykket **Publish** på `firestore.rules`.
  - `[x]` Verificeret `https://damsgaard-galloway.dk/` i Google Search Console (HTML-tag i `index.html`) og indsendt `https://damsgaard-galloway.dk/sitemap.xml` med status *Success*.
  - `[ ]` Teste delingskort på Facebook/LinkedIn.
- `[x] Fase 8: Udvidet kalender (admin + forside + nyheder)`:
  - `[x]` Udvidet kalender-skema med valgfrie felter: `endDate` (flerdages-dyrskuer), `category` (`Dyrskue`, `Åbent hus`, `Naturvandring`, `Kåring`, `Andet`), `time`, `location`, `link`, `linkLabel` og `allowInquiry` ("Spørg / tilmeld"-knap).
  - `[x]` Opdateret `admin.html`, `admin.js`, `firebase-config.js`, `seed-data.js`, `script.js`, `styles.css` og `firestore.rules`.
  - `[x]` Tilføjet sektionen **Kommende begivenheder** (op til 3 datoer) på forsiden (`index.html`) og flyttet kalenderen helt til tops på `nyheder.html`.
  - `[x]` Offentliggjort den opdaterede `firestore.rules` i Firebase Console.

---

## 1. Designsystem og regler (hurtig reference)

- **Stil:** Warm Nordic (`#faf7f2` bund, `#f4efe4` flade, `#233d2b` skovgrøn, `#142318` footer, `#874b21` terracotta, `#b34a26` rust, `#1f2923` tekst, `#526055` afdæmpet tekst).
- **Typografi:** `Playfair Display` (overskrifter) + `Plus Jakarta Sans` (brødtekst og UI).
- **Relative stier:** Alle interne links, billeder og stamtavler bruger relative stier, så siden fungerer uændret på lokal server, GitHub Pages og Cloudflare.

---

## 2. Drift og eksterne tjenester

| Tjeneste | Formål | Nøgle / ID i projektet | Hvor det administreres |
| :--- | :--- | :--- | :--- |
| **Firebase** | Firestore-database + Admin Auth | `damsgaard-galloway-874c3` | Firebase Console (Auth, Firestore, Rules) |
| **Cloudinary** | Upload og optimering af nye billeder & stamtavler | Cloud `kextcczj` / preset `damsgaard_admin` | Cloudinary Console |
| **Web3Forms** | Kontaktformular i `kontakt.html` | `access_key` i `kontakt.html` | Web3Forms / tilknyttet e-mail |
| **GitHub** | Kodebase & versionsstyring | `Filip1809/damsgaard-galloway` | GitHub (`main` + arbejdsbranches) |
| **one.com + Cloudflare** | Domæne `damsgaard-galloway.dk` (one.com → Cloudflare Workers, DNS & SSL) | `damsgaard-galloway.dk` | one.com / Punktum dk + Cloudflare |

---

## 3. Kendte opmærksomhedspunkter før domæneskift

1. **Absolutte URL'er:** Der ligger i dag 46 henvisninger til `https://filip1809.github.io/damsgaard-galloway/` på tværs af de 8 HTML-sider, `robots.txt`, `sitemap.xml` og `README.md`. De skiftes samlet i ét rent commit, så snart det endelige `.dk`-domæne er købt.
2. **Firebase Authorized Domains:** Husk altid at tilføje det nye domæne i Firebase Auth-indstillingerne, når det er live, så nulstilling af adgangskode og login på det nye domæne fungerer fejlfrit.
3. **Ukomplette dyr i `seed-data.js`:** Tre dyr fra den gamle side (*Munkhøjs Fibonacci*, *Damsgaard Bryan*, *Damsgaard Balder*) er bevidst udeladt fra startdata, fordi de manglede stamtavle. Din mor kan oprette dem direkte i `admin.html`, når de skal på siden.
