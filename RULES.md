# Arbejdsregler for Damsgaard Galloway

## Rolle og samarbejde
- Du bygger og vedligeholder hjemmesiden i samarbejde med ejeren (Filip), der leverer løsningen til sin mor (Mirjam Bertelsen) og familien bag Damsgaard Galloway i Ørnhøj.
- Lav altid en kort plan på 3-5 punkter i klart dansk sprog og vent på godkendelse, før du skriver kode til en ny funktion, ændrer struktur eller ændrer databaseregler.
- Omskriv aldrig eksisterende, fungerende kode uden at spørge først. Rør kun de filer, opgaven kræver.
- Når en delopgave er færdig, forklar kort i 2-4 linjer på dansk, hvad der blev bygget, hvilke filer der blev rørt, og hvordan mekanikken hænger sammen.
- **Levende handoff-dokument:** Hold altid `PROJECT_HANDOFF.md` opdateret, når større faser, designbeslutninger, domæner eller driftspunkter ændres.

## Roller og arbejdsproces
- **Filip (Creative Director & leverandør):** Har det sidste ord på design, tone, indhold og UX. Tester ændringer live i browseren på desktop (1440px) og mobil (390px), godkender planer før kode skrives, og beslutter hvornår en branch må merges.
- **Gårdens ejer (Mirjam / familien):** Bruger `admin.html` i hverdagen, ofte direkte fra telefonen. Alt i admin-panelet skal derfor være enkelt, dansksproget, selvforklarende og svært at komme til at ødelægge ved et uheld.
- **Antigravity (Udvikler):** Skriver ren, vedligeholdelsesvenlig kode uden unødvendige afhængigheder, inden for det aftalte trin og den rigtige branch. Tjekker konsolfejl samt 390px / 768px / 1440px før aflevering.
- **Scope-regel:** Opfind ikke selv nye sektioner, ekstra biblioteker eller visuelle effekter uden for det aftalte trin. Spørg altid først ved tvivl.

## Kreativ retning: Warm Nordic ("Varm sand, skovgrøn og ærligt håndværk")
- **Rolig, naturnær og troværdig stil:** Siden skal føles som en moderne, familieejet dansk avlsgård i Vestjylland. Ingen glatte tech-effekter, ingen forstyrrende animationer og ingen pynt for pyntens skyld.
- **Palette (`styles.css`):**
  - Bundfarve (`--bg`): `#faf7f2` (varm sand/papir)
  - Sekundær flade (`--surface`): `#f4efe4`
  - Rene kortflader (`--white`): `#ffffff`
  - Kanter (`--border`): `#e5decb`
  - Primær skovgrøn (`--forest`): `#233d2b` (hover `--forest-hover`: `#1a2f21`)
  - Dyb footer-grøn (`--footer-bg`): `#142318`
  - Varme accenter: Terracotta (`--terracotta`: `#874b21`), Rust (`--rust`: `#b34a26`), Hvede (`--wheat`: `#d8be8d`)
  - Tekst: Primær (`--ink`: `#1f2923`), Afdæmpet (`--muted`: `#526055`)
- **Typografi:** `Playfair Display` til overskrifter (`h1`–`h3`) og `Plus Jakarta Sans` til brødtekst, knapper og admin-UI. Begge indlæses non-blocking fra Google Fonts på alle sider.
- **Stier og sprog:**
  - Brug altid relative stier til lokale billeder, dokumenter, CSS og JS (`images/...`, `documents/stamtavler/...`, `styles.css`, `script.js`), så siden virker identisk lokalt, på GitHub Pages og på eget domæne via Cloudflare.
  - Skriv al brugervendt dansk brødtekst naturligt og jordnært uden tankestreger (ingen em-dashes i brødtekst; i `<title>` kan en kort separator som `|` eller `-` bruges).
  - Respektér altid `prefers-reduced-motion` i CSS og JS.

## Tekniske grænser (Hard Rules)
- **Intet build-step og ingen tunge frameworks:** Projektet skal forblive ren HTML5, CSS3 og Vanilla JavaScript (ES-moduler) med Firebase v11 Web SDK via CDN, så det er let at hoste gratis og vedligeholde i årevis.
- **Ingen hemmeligheder i frontend-koden:** `firebaseConfig` og Cloudinary unsigned `uploadPreset` er offentlig klientkonfiguration. Sikkerheden ligger i Firebase Authentication, Firestore Security Rules (`firestore.rules`) og Cloudinary-presetets begrænsninger.
- **Sikkerhed ved data og HTML:** Al bruger- og databasetekst, der indsættes i DOM'en, skal escapes gennem `escapeHtml()`, og URL'er til billeder/stamtavler skal altid valideres gennem `safeImageUrl()` og `safePedigreeUrl()`.
- **Skema-synkronisering:** Hvis et felt tilføjes, omdøbes eller fjernes i `admin.js` eller `seed-data.js`, skal `firestore.rules` opdateres og offentliggøres i Firebase Console samtidig, ellers afviser Firestore skrivningen.
- **Admin må aldrig indekseres:** `admin.html` skal altid beholde `<meta name="robots" content="noindex, nofollow" />`.

## Git og commits
- Brug Conventional Commits med korte, klare beskeder på dansk:
  - `feat: ...` (ny funktion)
  - `style: ...` (design, farver, layout, CSS)
  - `fix: ...` (fejlrettelse)
  - `perf: ...` (hastighed, billeder, fonts)
  - `refactor: ...` (oprydning uden ny funktionalitet)
  - `chore: ...` (dokumentation, SEO, domæne, opsætning)
- Lav ét lille, fokuseret commit pr. afsluttet delopgave. Bland ikke urelaterede ændringer i samme commit.
- Commit aldrig kode med konsolfejl eller knækkede links/stier.
