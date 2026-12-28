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

// ==========================================================
// Ukomplette dyr fra damsgaard-galloway.dk (IKKE inkluderet i
// SEED_ANIMALS, da de mangler stamtavle — kan tilføjes senere
// af gårdens ejer direkte i admin.html):
//   - Munkhøjs Fibonacci (Tyr, mangler stamtavle)
//   - Damsgaard Bryan (Tyr, Til salg efter 1/4-27, mangler stamtavle)
//   - Damsgaard Balder (Tyr, Til salg, uden stambog)
//
// Bemærk: De 23 historiske SOLGT!-dyr fra #Til-salg (bl.a.
// Damsgaard Alvin og Damsgaards Asterix) er bevidst udeladt.
// ==========================================================

export const SEED_ANIMALS = [
  {
    name: "Filsø Ø Mary",
    type: "Ko",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/filsoe-oe-mary.jpg",
    pedigree: "documents/stamtavler/filsoe-oe-mary.png",
    summary: "Stambogsført Galloway-ko i avlsbesætningen hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Filsø Ø Mary er en del af vores stambogsførte avlsbesætning hos Damsgaard Galloway. Åbn stamtavlen herunder for fuld afstamning og oplysninger."
  },
  {
    name: "Filsø Ø NejaHR",
    type: "Ko",
    category: "kvie-ko",
    color: "Hvid m. røde markeringer",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/filsoe-oe-nejahr.jpg",
    pedigree: "documents/stamtavler/filsoe-oe-nejahr.png",
    summary: "Stambogsført Galloway-ko i avlsbesætningen hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Filsø Ø NejaHR indgår i vores stambogsførte avlsbesætning i Ørnhøj. Åbn stamtavlen herunder for fuld afstamning og registreringsoplysninger."
  },
  {
    name: "Snæbum Queenie",
    type: "Ko",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/snaebum-queenie.jpg",
    pedigree: "documents/stamtavler/snaebum-queenie.png",
    summary: "Stambogsført Galloway-ko i avlsbesætningen hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Snæbum Queenie er en del af vores stambogsførte avlsbesætning hos Damsgaard Galloway. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Moesgaards Dina",
    type: "Ko",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/moesgaards-dina.jpg",
    pedigree: "documents/stamtavler/dina.pdf",
    summary: "Stambogsført Galloway-ko i avlsbesætningen hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Moesgaards Dina er en del af vores stambogsførte avlsbesætning i Ørnhøj. Åbn stamtavlen (PDF) herunder for fuld afstamning og detaljer."
  },
  {
    name: "Grædstrup Nedergårds Isabella",
    type: "Ko",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/graedstrup-nedergaards-isabella.jpg",
    pedigree: "documents/stamtavler/graedstrup-nedergaards-isabella.png",
    summary: "Stambogsført Galloway-ko i avlsbesætningen hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Grædstrup Nedergårds Isabella indgår i vores stambogsførte avlsbesætning. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Tinka",
    type: "Ko",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-tinka.jpg",
    pedigree: "documents/stamtavler/damsgaard-tinka.png",
    summary: "Stambogsført Galloway-ko af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Tinka er opdrættet på gården og indgår i vores stambogsførte avlsbesætning. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Trolderik",
    type: "Tyr",
    category: "tyr",
    color: "Hvid m. røde markeringer",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-trolderik.jpg",
    pedigree: "documents/stamtavler/damsgaard-trolderik-hr.png",
    summary: "Stambogsført Galloway-tyr af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Trolderik HR er opdrættet på gården og registreret med fuld stamtavle. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Hedetoft Ulrikke RB",
    type: "Ko",
    category: "kvie-ko",
    color: "Rød rigget (Belted)",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/hedetoft-ulrikke-rb.jpg",
    pedigree: "documents/stamtavler/hedetoft-ulrikke-rb.png",
    summary: "Stambogsført rød rigget Galloway-ko i avlsbesætningen hos Damsgaard Galloway.",
    details:
      "Hedetoft Ulrikke RB indgår i vores stambogsførte avlsbesætning med rød rigget Galloway. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Veronica",
    type: "Ko",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-veronica.jpg",
    pedigree: "documents/stamtavler/damsgaard-veronica.png",
    summary: "Stambogsført Galloway-ko af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Veronica er opdrættet hos Damsgaard Galloway og registreret med fuld stamtavle. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Vilma",
    type: "Ko",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-vilma.jpg",
    pedigree: "documents/stamtavler/damsgaard-vilma.png",
    summary: "Stambogsført Galloway-ko af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Vilma er opdrættet på gården og indgår i vores stambogsførte avlsbesætning. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Viola",
    type: "Ko",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-viola.jpg",
    pedigree: "documents/stamtavler/damsgaard-viola.png",
    summary: "Stambogsført Galloway-ko af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Viola er opdrættet på gården og indgår i vores stambogsførte avlsbesætning. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Vera",
    type: "Kvie",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-vera.jpg",
    pedigree: "documents/stamtavler/damsgaard-vera.png",
    summary: "Stambogsført Galloway-kvie af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Vera er en stambogsført kvie fra vores egen besætning i Ørnhøj. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Grædstrup Nedergårds Buster",
    type: "Tyr",
    category: "tyr",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/graedstrup-nedergaards-buster.jpg",
    pedigree: "documents/stamtavler/graedstrup-nedergaards-buster.jpeg",
    summary: "Stambogsført Galloway-tyr i avlsbesætningen hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Grædstrup Nedergårds Buster indgår som stambogsført tyr i vores avlsarbejde i Ørnhøj. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Valentina",
    type: "Ko",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-valentina.jpg",
    pedigree: "documents/stamtavler/damsgaard-valentina.png",
    summary: "Stambogsført Galloway-ko af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Valentina er opdrættet på gården og indgår i vores stambogsførte avlsbesætning. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Amaryllis",
    type: "Kvie",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-amaryllis.jpg",
    pedigree: "documents/stamtavler/damsgaard-amaryllis.jpeg",
    summary: "Stambogsført Galloway-kvie af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Amaryllis er en stambogsført kvie opdrættet hos Damsgaard Galloway i Ørnhøj. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Alfred",
    type: "Tyr",
    category: "tyr",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-alfred.jpg",
    pedigree: "documents/stamtavler/stamtavle-alfred.pdf",
    summary: "Stambogsført Galloway-tyr af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Alfred er en stambogsført tyr opdrættet hos Damsgaard Galloway. Åbn stamtavlen (PDF) herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Amazing",
    type: "Kvie",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-amazing.jpg",
    pedigree: "documents/stamtavler/damsgaard-amazing.jpeg",
    summary: "Stambogsført Galloway-kvie af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Amazing er en stambogsført kvie fra vores egen besætning i Ørnhøj. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Abby",
    type: "Kvie (CKR 00208)",
    category: "kvie-ko",
    color: "Rød rigget (Belted)",
    born: "2025",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/abby.jpg",
    pedigree: "documents/stamtavler/damsgaard-abby.jpeg",
    summary: "Stambogsført rød rigget Galloway-kvie fra rolige og hårdføre blodlinjer.",
    details:
      "Damsgaard Abby (øremærke 00208, født 2025). Stambogsført rød rigget Galloway med godt sind og stærke moderegenskaber i afstamningen. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Baloo",
    type: "Tyr",
    category: "tyr",
    color: "",
    born: "",
    status: "Til salg",
    forSale: true,
    price: "Pris efter aftale",
    image: "images/dyr/damsgaard-baloo.jpg",
    pedigree: "documents/stamtavler/stamtavle-baloo.pdf",
    summary: "Stambogsført Galloway-tyr til salg fra Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Baloo er en stambogsført tyr fra vores besætning i Ørnhøj, som aktuelt er til salg. Åbn stamtavlen (PDF) herunder, eller kontakt os for en uforpligtende snak og besøg på gården."
  },
  {
    name: "Damsgaard Bellis HRØ",
    type: "Kvie",
    category: "kvie-ko",
    color: "Hvid m. røde ører",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-bellis.jpg",
    pedigree: "documents/stamtavler/stamtavle-bellis.pdf",
    summary: "Stambogsført hvid Galloway-kvie med røde markeringer fra Damsgaard Galloway.",
    details:
      "Damsgaard Bellis HRØ er en stambogsført kvie opdrættet på gården i Ørnhøj. Åbn stamtavlen (PDF) herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Bellevue",
    type: "Kvie",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-bellevue.jpg",
    pedigree: "documents/stamtavler/stamtavle-bellevue.png",
    summary: "Stambogsført Galloway-kvie af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Bellevue er en stambogsført kvie fra vores egen besætning i Ørnhøj. Åbn stamtavlen herunder for fuld afstamning."
  },
  {
    name: "Damsgaard Bruce",
    type: "Tyr",
    category: "tyr",
    color: "",
    born: "",
    status: "Til salg efter 1/4-27",
    forSale: true,
    price: "Pris efter aftale",
    image: "images/dyr/damsgaard-bruce.jpg",
    pedigree: "documents/stamtavler/stamtavle-bruce.pdf",
    summary: "Stambogsført Galloway-tyr fra Damsgaard Galloway — til salg efter fravænning (1/4-27).",
    details:
      "Damsgaard Bruce er en stambogsført tyr fra vores besætning i Ørnhøj, som er til salg efter fravænning (efter 1/4-27). Åbn stamtavlen (PDF) herunder, eller kontakt os ved interesse."
  },
  {
    name: "Damsgaard Birgitte",
    type: "Kvie",
    category: "kvie-ko",
    color: "",
    born: "",
    status: "Avlsdyr",
    forSale: false,
    price: "Ikke til salg",
    image: "images/dyr/damsgaard-birgitte.jpg",
    pedigree: "documents/stamtavler/stamtavle-birgitte.pdf",
    summary: "Stambogsført Galloway-kvie af eget opdræt hos Damsgaard Galloway i Ørnhøj.",
    details:
      "Damsgaard Birgitte er en stambogsført kvie opdrættet hos Damsgaard Galloway i Ørnhøj. Åbn stamtavlen (PDF) herunder for fuld afstamning."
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
    endDate: "",
    time: "10:00-15:00",
    location: "Spåbækvej 1, 6973 Ørnhøj",
    category: "Åbent hus",
    title: "Åbent hus på gården",
    description: "Mød Galloway-flokken på tæt hold, hør om vores avl og få en snak om naturpleje i Vestjylland.",
    link: "",
    linkLabel: "",
    allowInquiry: true
  },
  {
    date: "2026-07-02",
    endDate: "2026-07-04",
    time: "09:00-17:00",
    location: "MCH Messecenter Herning",
    category: "Dyrskue",
    title: "Landsskuet i Herning",
    description: "Vi udstiller udvalgte dyr fra besætningen. Kig endelig forbi staldene og hils på os og dyrene.",
    link: "https://landsskuet.dk",
    linkLabel: "Se program",
    allowInquiry: false
  },
  {
    date: "2026-09-19",
    endDate: "",
    time: "13:00-15:30",
    location: "Spåbækvej 1, 6973 Ørnhøj",
    category: "Naturvandring",
    title: "Efterårsvandring i naturplejeområdet",
    description: "Tag med på en rolig gåtur på engene og oplev, hvordan helårsafgræsning skaber liv i naturen.",
    link: "",
    linkLabel: "",
    allowInquiry: true
  }
];

export const SEED_SHOW_RESULTS = [
  {
    year: 2026,
    showName: "Agro Nord",
    category: "group",
    title: "Bedste Galloway Par",
    animalName: "Asterix, Amaryllis",
    note: "24 point · 1. plads & Æresbånd"
  },
  {
    year: 2026,
    showName: "Agro Nord",
    category: "individual",
    title: "24 point (100% racestandard)",
    animalName: "Filsø Ø Neja",
    note: "Topkarakter · 2. Bedste Galloway"
  },
  {
    year: 2026,
    showName: "Agro Nord",
    category: "individual",
    title: "23 point",
    animalName: "G N Buster",
    note: "Topkarakter · Bedste Galloway Handyr · Mønstring"
  },
  {
    year: 2026,
    showName: "Agro Nord",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Asterix",
    note: "Topkarakter · Mønstring (Mirjam) · Bedste Galloway Par"
  },
  {
    year: 2026,
    showName: "Agro Nord",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Amaryllis",
    note: "Topkarakter · Mønstring · Bedste Galloway Par"
  },
  {
    year: 2025,
    showName: "Landsskuet i Herning",
    category: "group",
    title: "Bedste Galloway Besætning",
    animalName: "Trolderik, Neja, Dina, Veronica, Viola, Valentina, Alvin",
    note: "24 point · Landsskue Vinder & Ærespræmie"
  },
  {
    year: 2025,
    showName: "Landsskuet i Herning",
    category: "group",
    title: "Bedste Galloway Familiesamling",
    animalName: "Neja, Dina, Trolderik, Valentina",
    note: "24 point · Landsskue Vinder"
  },
  {
    year: 2025,
    showName: "Landsskuet i Herning",
    category: "group",
    title: "Bedste Galloway Afkomsgruppe",
    animalName: "Trolderik, Vilma, Valentina (efter Lille Lilholt Carl)",
    note: "24 point · Landsskue Vinder"
  },
  {
    year: 2025,
    showName: "Gl. Estrup Dyrskue",
    category: "group",
    title: "Bedste Galloway Besætning",
    animalName: "Veronica, Viola, Valentina",
    note: "24 point · 1. plads & Ærespræmie"
  },
  {
    year: 2025,
    showName: "Aulum Dyrskue",
    category: "group",
    title: "Bedste Galloway Besætning",
    animalName: "Trolderik, Isabella, Dina, Veronica, Viola, Valentina, Max, Alvin, Amaryllis",
    note: "24 point · 1. plads & Ærespræmie"
  },
  {
    year: 2025,
    showName: "Landsskuet i Herning",
    category: "individual",
    title: "24 point",
    animalName: "Filsø Ø Neja",
    note: "Topkarakter · Ærespræmie · Bedste Hundyr · Bedste Galloway (Skuets Vinder)"
  },
  {
    year: 2025,
    showName: "Gl. Estrup Dyrskue",
    category: "individual",
    title: "24 point",
    animalName: "Damsgaard Trolderik",
    note: "Topkarakter · Ærespræmie · Bedste Galloway Handyr · Bedste Galloway"
  },
  {
    year: 2025,
    showName: "Gl. Estrup Dyrskue",
    category: "individual",
    title: "23 point",
    animalName: "Filsø Ø Neja",
    note: "Topkarakter · Ærespræmie · Bedste Galloway Hundyr"
  },
  {
    year: 2025,
    showName: "Kimbrerskuet i Aars",
    category: "individual",
    title: "23 point",
    animalName: "Filsø Ø Mary",
    note: "Topkarakter · Ærespræmie"
  },
  {
    year: 2025,
    showName: "Kimbrerskuet i Aars",
    category: "individual",
    title: "23 point",
    animalName: "Moesgaard Dina",
    note: "Topkarakter · Ærespræmie · Bedste Besætningsgruppe"
  },
  {
    year: 2025,
    showName: "Gl. Estrup Dyrskue",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Vilma",
    note: "Topkarakter · Ærespræmie · Bedste Galloway Ungdyr · Mønstring"
  },
  {
    year: 2025,
    showName: "Horsens Dyrskue",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Vilma",
    note: "Reserve Champion · Ærespræmie · Bedste Galloway Ungdyr"
  },
  {
    year: 2025,
    showName: "Landsskuet i Herning",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Vilma",
    note: "Topkarakter · Bedste Galloway Ungdyr"
  },
  {
    year: 2025,
    showName: "Landsskuet i Herning",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Viola",
    note: "Kalve Champion Hundyr (All Breed) · Bedste Galloway Besætningsgruppe"
  },
  {
    year: 2025,
    showName: "Gl. Estrup Dyrskue",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Viola",
    note: "Topkarakter · Ærespræmie · Bedste Galloway Besætningsgruppe"
  },
  {
    year: 2025,
    showName: "Kimbrerskuet i Aars",
    category: "individual",
    title: "23 point",
    animalName: "G N Buster",
    note: "Topkarakter · Ærespræmie · Bedste Galloway Handyr"
  },
  {
    year: 2025,
    showName: "Aulum Dyrskue",
    category: "individual",
    title: "23 point",
    animalName: "G N Max",
    note: "Topkarakter · Ærespræmie · Bedste Handyr · Bedste Galloway Besætningsgruppe"
  },
  {
    year: 2024,
    showName: "Horsens Dyrskue",
    category: "group",
    title: "Bedste Interbreed Besætningsgruppe (Alle Racer)",
    animalName: "Neja, Trolderik, Isabella",
    note: "24 point · Interbreed Vinder på tværs af alle kødkvægsracer · Ærespræmie"
  },
  {
    year: 2024,
    showName: "Landsskuet i Herning",
    category: "group",
    title: "Bedste Galloway Besætning",
    animalName: "Trolderik, Neja, Dina, Veronica",
    note: "24 point · Landsskue Vinder"
  },
  {
    year: 2024,
    showName: "Landsskuet i Herning",
    category: "group",
    title: "Bedste Galloway Familiesamling",
    animalName: "Trolderik, Neja, Dina, Veronica",
    note: "24 point · Landsskue Vinder"
  },
  {
    year: 2024,
    showName: "Gl. Estrup Dyrskue",
    category: "group",
    title: "Bedste Galloway Besætning",
    animalName: "Isabella, Mary, Neja",
    note: "24 point · 1. plads & Ærespræmie"
  },
  {
    year: 2024,
    showName: "Gl. Estrup Dyrskue",
    category: "group",
    title: "Bedste Galloway Familiesamling",
    animalName: "Neja, Dina, Trolderik",
    note: "24 point · 1. plads"
  },
  {
    year: 2024,
    showName: "Gl. Estrup Dyrskue",
    category: "individual",
    title: "24 point",
    animalName: "Filsø Ø Neja",
    note: "Topkarakter · Ærespræmie · Bedste Galloway Familiesamling"
  },
  {
    year: 2024,
    showName: "Horsens Dyrskue",
    category: "individual",
    title: "23 point",
    animalName: "Filsø Ø Neja",
    note: "Topkarakter · Ærespræmie · Bedste Interbreed Besætning"
  },
  {
    year: 2024,
    showName: "Landsskuet i Herning",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Trolderik",
    note: "Junior Champion Handyr (All Breed) · Ærespræmie · Bedste Galloway Handyr · Bedste Galloway"
  },
  {
    year: 2024,
    showName: "Horsens Dyrskue",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Trolderik",
    note: "Topkarakter · Mønstringsvinder (Hannah) · Bedste Interbreed Besætningsgruppe"
  },
  {
    year: 2024,
    showName: "Gl. Estrup Dyrskue",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Trolderik",
    note: "Topkarakter · Mønstring (Hannah) · Bedste Galloway Familiesamling"
  },
  {
    year: 2024,
    showName: "Landsskuet i Herning",
    category: "individual",
    title: "23 point",
    animalName: "Filsø Ø Mary",
    note: "Topkarakter · Ærespræmie"
  },
  {
    year: 2024,
    showName: "Gl. Estrup Dyrskue",
    category: "individual",
    title: "23 point",
    animalName: "Moesgaard Dina",
    note: "Topkarakter · Ærespræmie · Bedste Galloway Familiesamling"
  },
  {
    year: 2024,
    showName: "Agromek",
    category: "individual",
    title: "23 point",
    animalName: "G N Isabella",
    note: "Topkarakter · Ærespræmie · Bedste Galloway Hundyr · Bedste Galloway"
  },
  {
    year: 2024,
    showName: "Horsens Dyrskue",
    category: "individual",
    title: "Bedste Interbreed Besætningsgruppe (Neja - Trolderik - Isabella)",
    animalName: "G N Isabella",
    note: "22 point · Topkarakter"
  },
  {
    year: 2023,
    showName: "Landsskuet i Herning",
    category: "group",
    title: "Bedste Galloway Besætning",
    animalName: "Neja, Rødøre, Dina",
    note: "24 point · Landsskue Vinder"
  },
  {
    year: 2023,
    showName: "Kimbrerskuet i Aars",
    category: "group",
    title: "Bedste Galloway Besætning",
    animalName: "Dina, Isabella, Tinka",
    note: "24 point · Kimbrerskuet Vinder"
  },
  {
    year: 2023,
    showName: "Lemvig Dyrskue",
    category: "individual",
    title: "23 point",
    animalName: "Filsø Ø Neja",
    note: "Topkarakter · 2x Ærespræmie · Bedste Hundyr · Bedste Galloway · Bedste Kødkvæg"
  },
  {
    year: 2023,
    showName: "Landsskuet i Herning",
    category: "individual",
    title: "23 point",
    animalName: "Filsø Ø Neja",
    note: "Topkarakter · Ærespræmie · Bedste Galloway Besætningsgruppe"
  },
  {
    year: 2023,
    showName: "Kimbrerskuet i Aars",
    category: "individual",
    title: "23 point",
    animalName: "Damsgaard Trolderik",
    note: "Topkarakter · Mønstring (Hannah)"
  },
  {
    year: 2023,
    showName: "Kimbrerskuet i Aars",
    category: "individual",
    title: "23 point",
    animalName: "Filsø Ø Mary",
    note: "Topkarakter · Bedste Galloway Hundyr · Ærespræmie"
  },
  {
    year: 2023,
    showName: "Landsskuet i Herning",
    category: "individual",
    title: "23 point",
    animalName: "Moesgaard Dina",
    note: "Topkarakter · Ærespræmie · Bedste Galloway Besætningsgruppe"
  },
  {
    year: 2022,
    showName: "Agromek",
    category: "individual",
    title: "23 point",
    animalName: "Rødøre",
    note: "Topkarakter · Ærespræmie · Bedste Hundyr"
  }
];

export const SEED_SPONSORS = [
  {
    name: "Din Hjemmeslagter ALAND",
    tagline: "Mobil hjemmeslagter · Ca. 150 km radius fra Horsens",
    description:
      "Mere end 10 års erfaring som slagter med fokus på kvalitet, dyrevelfærd, ordentlighed og hygiejne. Udfører hjemmeslagtning af kreatur, får og lam, svin, ged samt nødslagtning.",
    image: "images/sponsor-aland.webp",
    phone: "+45 71 32 21 37",
    website: ""
  }
];
