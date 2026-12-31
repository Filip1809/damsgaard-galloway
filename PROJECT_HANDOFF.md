# PROJECT_HANDOFF: Damsgaard Galloway

> **Status lige nu:** **Live i drift på `https://damsgaard-galloway.dk`!** Offentlig hjemmeside, det mor-venlige admin-panel (5 faner: *Vores dyr / Til salg*, *Nyheder*, *Kalender*, *Dyrskuer*, *Sponsorer*), udvidet kalender på forside og nyhedsside, stamtavler, dyrskueresultater, Cloudflare Workers-hosting (gårdens egen konto), Google Search Console, Firebase Authorised domains og opdaterede `firestore.rules` er alle på plads og live.
>
> **Åbne småting (ikke-blokerende):** Teste kontaktformularen én gang (Web3Forms → `damsgaard-galloway@outlook.dk`), teste delingskort på Facebook/LinkedIn, og opsige one.coms gamle webhotel/Website Builder (husk at **beholde** `.dk`-domænet via Punktum dk).

---

## 0. Status-tjekliste og forløb

Forklaring på markører: `[x]` = afsluttet, `[>]` = her er vi nu, `[ ]` = kommende.

- `[x] Fase 1: Offentlig Warm Nordic-hjemmeside` (8 sider + `404.html`, responsiv topmenu, mobil-drawer, SEO, JSON-LD, `robots.txt`, `sitemap.xml`).
- `[x] Fase 2: Firestore, admin-panel & Cloudinary` (`admin.html`, `admin.js`, `firebase-config.js`, `firestore.rules` med streng skema- og typevalidering).
- `[x] Fase 3: Stamtavler, besætningsfotos & dyrskueresultater` (24 lokale stamtavler, 23 komplette stambogsdyr, 44 seeded dyrskueresultater med dynamiske årsfiltre + samlet PDF).
- `[x] Fase 4: Første performance- & delingspass` (optimerede billeder, `1200×630` OG-banner `images/og-preview.jpg?v=2`, non-blocking fonts og LCP-preload på `index.html`, dansk `README.md`).
- `[x] Fase 5: Præ-lanceringspolering & sponsor-system` (`RULES.md`, `ARCHITECTURE.md`, WebP-optimering, `_headers`, CVR/kontakt-opdateringer, "Glemt adgangskode?" i admin, og 5. fane *Sponsorer* med adaptiv visning på forside og `om-os.html#sponsorer`).
- `[x] Fase 6: Domæneskift & lancering (one.com → Cloudflare Workers)`:
  - `[x]` Oprettet separat Cloudflare-konto til gården (`damsgaard-galloway@outlook.dk` + Filip som Super Admin) og deployet på Cloudflare Workers (`wrangler.jsonc` + `.assetsignore`).
  - `[x]` Opdateret alle SEO-URL'er i HTML, `robots.txt`, `sitemap.xml` og `README.md` til `https://damsgaard-galloway.dk/`.
  - `[x]` Skiftet DNS til Cloudflare, koblet `damsgaard-galloway.dk` + `www.damsgaard-galloway.dk` på Workerens Custom Domains og godkendt domænerne i Firebase Authentication.
  - `[x]` Verificeret `https://damsgaard-galloway.dk/` i Google Search Console og indsendt `sitemap.xml` med status *Success*.
- `[x] Fase 7: Udvidet kalender (admin + forside + nyheder)`:
  - `[x]` Udvidet kalender-skema med valgfrie felter: `endDate` (flerdages-dyrskuer), `category` (`Dyrskue`, `Åbent hus`, `Naturvandring`, `Kåring`, `Andet`), `time`, `location`, `link`, `linkLabel` og `allowInquiry` ("Spørg / tilmeld"-knap).
  - `[x]` Tilføjet adaptiv **Kommende begivenheder**-sektion (1–3 kort) på `index.html`, flyttet kalenderen helt til tops på `nyheder.html`, opdateret og offentliggjort `firestore.rules`, og deployet live.
- `[x] Fase 8: Juridisk compliance, GDPR & tilgængelighed`:
  - `[x]` Oprettet `privatlivspolitik.html` (GDPR art. 13, Web3Forms, Cloudflare, Firebase, Cloudinary, Google Fonts, ingen tracking-cookies samt forbehold/betingelser), linket i footeren på alle offentlige sider og tilføjet til `sitemap.xml`.
  - `[x]` Tilføjet GDPR-oplysning ved kontaktformularen på `kontakt.html` samt tydelig `inkl. moms`-prisangivelse for pixibogen på `index.html` og `om-os.html`.
  - `[x]` Gendannet synligt tastaturfokus på formularfelter, tilføjet `aria-invalid` ved valideringsfejl samt fokusfælde og fokus-gendannelse i modaler og mobilmenu.
- `[>] Løbende drift & sidste tjek`:
  - `[ ]` Bekræfte at Web3Forms-nøglen i `kontakt.html` leverer til `damsgaard-galloway@outlook.dk` (test-afsendelse).
  - `[ ]` Teste delingskort på Facebook/LinkedIn.
  - `[ ]` Opsige one.coms gamle webhotel/Website Builder (behold `.dk`-domænet via Punktum dk).

---

## 1. Designsystem og regler (hurtig reference)

- **Stil:** Warm Nordic (`#faf7f2` bund, `#f4efe4` flade, `#233d2b` skovgrøn, `#142318` footer, `#874b21` terracotta, `#b34a26` rust, `#1f2923` tekst, `#526055` afdæmpet tekst).
- **Typografi:** `Playfair Display` (overskrifter) + `Plus Jakarta Sans` (brødtekst og UI).
- **Relative stier:** Alle interne links, billeder og stamtavler bruger relative stier, så siden fungerer uændret på localhost og Cloudflare Workers.

---

## 2. Drift og eksterne tjenester

| Tjeneste | Formål | Nøgle / ID i projektet | Hvor det administreres |
| :--- | :--- | :--- | :--- |
| **Firebase** | Firestore-database + Admin Auth | `damsgaard-galloway-874c3` | Firebase Console (Auth, Firestore, Rules) |
| **Cloudinary** | Upload og optimering af nye billeder & stamtavler | Cloud `kextcczj` / preset `damsgaard_admin` | Cloudinary Console |
| **Web3Forms** | Kontaktformular i `kontakt.html` | `access_key` i `kontakt.html` | Web3Forms / tilknyttet e-mail |
| **GitHub** | Kodebase & versionsstyring | `Filip1809/damsgaard-galloway` | GitHub (`main`) |
| **Cloudflare Workers** | Live hosting, DNS & SSL for `damsgaard-galloway.dk` | Account ID `a3224f4f1409dc59054973d5bb1564d2` (`damsgaard-galloway`) | Cloudflare Dashboard / `wrangler deploy` |

---

## 3. Vigtige driftspunkter ved fremtidige opdateringer

1. **Deploy til den rigtige Cloudflare-konto:** Fordi Wrangler har adgang til både Filips egen konto og gårdens konto, skal deploy altid køres med gårdens Account ID (`CLOUDFLARE_ACCOUNT_ID=a3224f4f1409dc59054973d5bb1564d2 npx wrangler deploy`).
2. **Skema-synkronisering i Firestore:** Hvis felter tilføjes eller ændres i `admin.js` / `seed-data.js`, skal `firestore.rules` opdateres og offentliggøres i Firebase Console samtidig, ellers afviser Firestore skrivningen.
3. **Ukomplette dyr i `seed-data.js`:** Tre dyr fra den gamle side (*Munkhøjs Fibonacci*, *Damsgaard Bryan*, *Damsgaard Balder*) er bevidst udeladt fra startdata, fordi de manglede stamtavle. Din mor kan oprette dem direkte i `admin.html`, når de skal på siden.
