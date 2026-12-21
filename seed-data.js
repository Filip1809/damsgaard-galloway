// ==========================================================
// Startdata til 1-kliks import i admin.html (bruges kun hvis
// en collection er tom i Firestore).
// ==========================================================

export const LOCAL_PEDIGREES = [
  { label: "Asterix (JPEG)", path: "documents/stamtavler/asterix-stamtavle.jpeg" },
  { label: "Bellevue (PNG)", path: "documents/stamtavler/stamtavle-bellevue.png" },
  { label: "Damsgaard Abby (JPEG)", path: "documents/stamtavler/damsgaard-abby.jpeg" },
  { label: "Damsgaard Alfred (PDF)", path: "documents/stamtavler/stamtavle-alfred.pdf" },
  { label: "Damsgaard Amaryllis (JPEG)", path: "documents/stamtavler/damsgaard-amaryllis.jpeg" },
  { label: "Damsgaard Amazing (JPEG)", path: "documents/stamtavler/damsgaard-amazing.jpeg" },
  { label: "Damsgaard Baloo (PDF)", path: "documents/stamtavler/stamtavle-baloo.pdf" },
  { label: "Damsgaard Bellis (PDF)", path: "documents/stamtavler/stamtavle-bellis.pdf" },
  { label: "Damsgaard Birgitte (PDF)", path: "documents/stamtavler/stamtavle-birgitte.pdf" },
  { label: "Damsgaard Bruce (PDF)", path: "documents/stamtavler/stamtavle-bruce.pdf" },
  { label: "Damsgaard Tinka (PNG)", path: "documents/stamtavler/damsgaard-tinka.png" },
  { label: "Damsgaard Trolderik HR (PNG)", path: "documents/stamtavler/damsgaard-trolderik-hr.png" },
  { label: "Damsgaard Valentina (PNG)", path: "documents/stamtavler/damsgaard-valentina.png" },
  { label: "Damsgaard Vera (PNG)", path: "documents/stamtavler/damsgaard-vera.png" },
  { label: "Damsgaard Veronica (PNG)", path: "documents/stamtavler/damsgaard-veronica.png" },
  { label: "Damsgaard Vilma (PNG)", path: "documents/stamtavler/damsgaard-vilma.png" },
  { label: "Damsgaard Viola (PNG)", path: "documents/stamtavler/damsgaard-viola.png" },
  { label: "Dina / Moesgaards Dina (PDF)", path: "documents/stamtavler/dina.pdf" },
  { label: "Filsø Ø Mary (PNG)", path: "documents/stamtavler/filsoe-oe-mary.png" },
  { label: "Filsø Ø Neja HR (PNG)", path: "documents/stamtavler/filsoe-oe-nejahr.png" },
  { label: "Grædstrup Nedergårds Buster (JPEG)", path: "documents/stamtavler/graedstrup-nedergaards-buster.jpeg" },
  { label: "Grædstrup Nedergårds Isabella (PNG)", path: "documents/stamtavler/graedstrup-nedergaards-isabella.png" },
  { label: "Hedetoft Ulrikke RB (PNG)", path: "documents/stamtavler/hedetoft-ulrikke-rb.png" },
  { label: "Snæbum Queenie (PNG)", path: "documents/stamtavler/snaebum-queenie.png" }
];

export const SEED_ANIMALS = [
  {
    name: "Damsgaard Alvin",
    type: "Kalv (CKR 00202)",
    category: "tyr",
    color: "Hvid m. rødbrunt hoved",
    born: "11. maj 2025",
    status: "Til salg",
    forSale: true,
    price: "Pris efter aftale",
    image: "images/alvin.jpg",
    pedigree: "",
    summary: "Tillidsfuld og racetypisk hvid Galloway-tyrekalv med varme rødbrune markeringer.",
    details:
      "Damsgaard Alvin (øremærke 00202, født 11. maj 2025). Opvokset på græs med rolig daglig håndtering. Kontakt os gerne for oplysninger om stamtavle, afstamning og mulighed for besøg på gården."
  },
  {
    name: "Damsgaard Abby",
    type: "Kalv (CKR 00208)",
    category: "kvie-ko",
    color: "Rød rigget (Belted)",
    born: "2025",
    status: "Til salg",
    forSale: true,
    price: "Pris efter aftale",
    image: "images/abby.jpg",
    pedigree: "documents/stamtavler/damsgaard-abby.jpeg",
    summary: "Fin rød rigget Galloway-kviekalv fra rolige og hårdføre blodlinjer.",
    details:
      "Damsgaard Abby (øremærke 00208, født 2025). Rød rigget Galloway med godt sind og stærke moderegenskaber i afstamningen. Kontakt os for stamtavle og fremvisning."
  },
  {
    name: "Rød Rigget Galloway",
    type: "Besætning",
    category: "kvie-ko",
    color: "Rød rigget (Belted)",
    born: "Avlsbesætning",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/red-belted.jpg",
    pedigree: "",
    summary: "Rød rigget Galloway-avlsdyr på græs hos Damsgaard Galloway i Ørnhøj.",
    details:
      "En del af vores faste avlsbesætning i Ørnhøj, der går ude i naturen året rundt og indgår i vores arbejde med sunde blodlinjer og skånsom afgræsning."
  }
];

export const SEED_NEWS = [
  {
    date: "2026-04-12",
    category: "Gården",
    title: "Foråret er kommet til engene ved Ørnhøj",
    excerpt:
      "De første forårskalve har sat benene i det friske græs, og flokken nyder længere dage med sol og blid vestenvind.",
    image: "images/nature-grazing.jpg",
    content: [
      "Foråret har endelig meldt sin ankomst over engene ved Ørnhøj, og de første forårskalve har allerede sat benene i det friske græs. Kælvningerne er forløbet roligt og naturligt ude i det fri, præcis som Galloway-racen er kendt for.",
      "I disse uger bruger vi ekstra tid ude i flokken, så kalvene fra første færd vænner sig til vores stemmer og rolige nærvær. Det lægger grunden til de tillidsfulde og let-håndterlige dyr, vi sætter en ære i at opdrætte hos Damsgaard Galloway.",
      "Samtidig er græsset godt på vej på vores §3-beskyttede naturarealer, hvor dyrene gennem foråret og sommeren igen skal være med til at skabe lys og plads til vilde engblomster og insekter. Kig endelig forbi efter aftale, hvis du vil opleve forårskalvene tæt på."
    ].join("\n\n")
  },
  {
    date: "2026-03-02",
    category: "Dyrskue",
    title: "Forberedelser til årets dyrskuesæson",
    excerpt:
      "Vi har udvalgt årets unge kvier og tyre, som nu trænes roligt i grime frem mod sommerens dyrskuer og bedømmelser.",
    image: "images/mirjam-dyrskue.jpg",
    content: [
      "Forberedelserne til årets dyrskuer er allerede godt i gang på Spåbækvej 1. Vi har udvalgt en lovende gruppe unge kvier og tyre med stærke stamtavler – både hvide Galloway med røde markeringer og rød rigget Galloway.",
      "Træningen foregår i et roligt tempo med kortvarige øvelser i grime, børstning og tillidsopbygning. Når dyrene er trygge ved os og ved at blive ført, bliver selve dyrskuedagen en god oplevelse for både dyr og publikum.",
      "Vi glæder os til at hilse på både erfarne avlere, nysgerrige børnefamilier og kolleger fra kødkvægsmiljøet ved årets skuer. Følg med i kalenderen her på siden for konkrete datoer."
    ].join("\n\n")
  },
  {
    date: "2026-01-18",
    category: "Naturpleje",
    title: "Vinterafgræsning og status på §3-arealerne",
    excerpt:
      "Galloway-flokkens tætte vinterfrakke gør det muligt at holde enge og hedearealer i god balance året rundt.",
    image: "images/naturpleje.jpg",
    content: [
      "Selvom vinteren byder på både blæst, regn og frost i Vestjylland, trives vores Galloway-flok ude i det fri takket være racens tætte underuld og lange dækhår.",
      "Gennem vores deltagelse i NaturTjek-projektet følger vi nøje, hvordan vinter- og helårsafgræsningen påvirker plante- og insektlivet på vores §3-beskyttede enge og hedearealer. Resultaterne bekræfter, at et skånsomt, velafstemt græsningstryk holder opvækst og krat i skak uden at belaste jordbunden.",
      "Har du selv naturarealer eller overvejer naturpleje med Galloway, er du altid velkommen til at tage en uforpligtende snak med os om erfaringer og muligheder."
    ].join("\n\n")
  }
];

export const SEED_EVENTS = [
  {
    date: "2026-05-24",
    title: "Åbent hus på gården",
    description: "Ørnhøj · Mød dyrene og hør om naturpleje"
  },
  {
    date: "2026-06-06",
    title: "Regionalt dyrskue",
    description: "Vi medbringer udvalgte kvier og ungdyr"
  },
  {
    date: "2026-09-19",
    title: "Efterårsvandring i naturplejeområdet",
    description: "Spåbækvej 1 · For både voksne og børn"
  }
];
