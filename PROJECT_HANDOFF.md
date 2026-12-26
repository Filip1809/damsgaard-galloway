# PROJECT_HANDOFF: Damsgaard Galloway

> **Status lige nu:** Klargøring til aflevering og lancering for gårdens ejer (Mirjam / familien) på branchen `polish/pre-launch`. Grundsiden, det fulde admin-panel (4 faner), stamtavler, dyrskueresultater, Firestore-sikkerhedsregler og startbilleder er på plads. Vi er i gang med den afsluttende præ-lanceringspolering (subside-konsistens, mor-venligt admin-panel og live browser-gennemgang), inden domænet købes på Simply.com og kobles på Cloudflare.
>
> **Næste fase:** Gennemføre subside- og tekstkonsistens, opgradere `admin.html`/`admin.js` til hverdagsbrug på mobil, inspicere live i browseren (1440px + 390px) og derefter koble eget `.dk`-domæne (Simply.com → Cloudflare + Firebase Authorized domains).

---

## 0. Status-tjekliste og forløb

Forklaring på markører: `[x]` = afsluttet, `[>]` = her er vi nu, `[ ]` = kommende.

- `[x] Fase 1: Offentlig Warm Nordic-hjemmeside` (8 sider + `404.html`, responsiv topmenu, mobil-drawer, SEO, JSON-LD, `robots.txt`, `sitemap.xml`).
- `[x] Fase 2: Firestore, admin-panel & Cloudinary` (`admin.html`, `admin.js`, `firebase-config.js`, `firestore.rules` med streng skema- og typevalidering).
- `[x] Fase 3: Stamtavler, besætningsfotos & dyrskueresultater` (24 lokale stamtavler, 23 komplette stambogsdyr, 44 seeded dyrskueresultater med dynamiske årsfiltre + samlet PDF).
- `[x] Fase 4: Første performance- & delingspass` (optimerede billeder, `1200×630` OG-banner `images/og-preview.jpg?v=2`, non-blocking fonts og LCP-preload på `index.html`, dansk `README.md`).
- `[>] Fase 5: Præ-lanceringspolering (`polish/pre-launch`)`:
  - `[x]` Oprettet `RULES.md`, `ARCHITECTURE.md` og `PROJECT_HANDOFF.md`.
  - `[x]` Ensrettet alle 7 undersider + `404.html` + `admin.html` med `index.html` (non-blocking Google Fonts, eksplicitte logo-dimensioner, ren brødtekst uden em-dashes).
  - `[x]` Mor-venlig finpudsning af `admin.html` / `admin.js`: "Glemt adgangskode?" (dansk e-mail via Firebase Auth), skjulte seed-import-bannere når databasen allerede har data, opdateret login-tekst med *dyrskuer*, og indbygget fold-ud "Hjælp til opdatering".
  - `[x]` Live visuel og funktionel gennemgang i browseren på desktop (1440px) og mobil (390px) + smoothness-pass (bløde sideskift med fast header på tværs af browsere, `sessionStorage`-stabilt `Til salg`-badge, bløde modaler/filtre og glidende enkelt-åben FAQ-harmonika på `til-salg.html`, portrætbeskæring på `nyheder.html`, kompakt mobil `↑`-knap og kortere `Emne`-placeholder).
- `[ ] Fase 6: Motorrumstjek & aflevering til mor`:
  - `[ ]` Bekræfte/oprette din mors egen admin-konto i Firebase Authentication og teste både login og "Glemt adgangskode?".
  - `[ ]` Verificere at live Firestore-data (`animals`, `news`, `events`, `showResults`) matcher gårdens aktuelle besætning og salgsdyr.
  - `[ ]` Bekræfte at Web3Forms-nøglen i `kontakt.html` sender henvendelser til `damsgaard-galloway@outlook.dk` (test-afsendelse).
  - `[ ]` Kontrollere at `firestore.rules` er offentliggjort i Firebase Console.
- `[ ] Fase 7: Eget domæne & lancering (Simply.com → Cloudflare)`:
  - `[ ]` Købe det valgte `.dk`-domæne på Simply.com og pege navneservere over til Cloudflare (samme opsætning som `filipdamsgaard.dk`).
  - `[ ]` Oprette Cloudflare Workers/Pages-deploy koblet til `main`-branchen og sætte `www`-redirect op.
  - `[ ]` Opdatere alle `filip1809.github.io/damsgaard-galloway/`-URL'er i de 8 HTML-sider, `robots.txt`, `sitemap.xml` og `README.md` til det nye domæne.
  - `[ ]` Tilføje det nye domæne i **Firebase Console → Authentication → Settings → Authorized domains**.
  - `[ ]` Indsende det nye `sitemap.xml` i Google Search Console og teste delingskort på Facebook/LinkedIn.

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
| **Simply.com + Cloudflare** | `.dk`-domæne, DNS, SSL og auto-deploy | *(udfyldes når domænet er købt)* | Simply.com / Punktum dk + Cloudflare |

---

## 3. Kendte opmærksomhedspunkter før domæneskift

1. **Absolutte URL'er:** Der ligger i dag 46 henvisninger til `https://filip1809.github.io/damsgaard-galloway/` på tværs af de 8 HTML-sider, `robots.txt`, `sitemap.xml` og `README.md`. De skiftes samlet i ét rent commit, så snart det endelige `.dk`-domæne er købt.
2. **Firebase Authorized Domains:** Husk altid at tilføje det nye domæne i Firebase Auth-indstillingerne, når det er live, så nulstilling af adgangskode og login på det nye domæne fungerer fejlfrit.
3. **Ukomplette dyr i `seed-data.js`:** Tre dyr fra den gamle side (*Munkhøjs Fibonacci*, *Damsgaard Bryan*, *Damsgaard Balder*) er bevidst udeladt fra startdata, fordi de manglede stamtavle. Din mor kan oprette dem direkte i `admin.html`, når de skal på siden.
