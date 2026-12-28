// ==========================================================
// Damsgaard Galloway — Admin-panel (Firebase Auth + Firestore + Cloudinary)
// ==========================================================

import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import {
  app,
  db,
  escapeHtml,
  safeImageUrl,
  safePedigreeUrl,
  safeWebsiteUrl,
  formatDanishDate,
  formatDanishDateRange,
  formatEventDateBadge,
  uploadToCloudinary,
  uploadPedigreeToCloudinary
} from "./firebase-config.js";

import {
  LOCAL_PEDIGREES,
  SEED_ANIMALS,
  SEED_NEWS,
  SEED_EVENTS,
  SEED_SHOW_RESULTS,
  SEED_SPONSORS
} from "./seed-data.js";

const auth = getAuth(app);
auth.languageCode = "da";

// ---------- State ----------
let animals = [];
let news = [];
let events = [];
let showResults = [];
let sponsors = [];
let activeTab = "animals";
let noticeTimer = null;
let animalUploading = false;
let pedigreeUploading = false;
let newsUploading = false;
let sponsorUploading = false;

// ---------- DOM: Auth & shell ----------
const adminBoot = document.getElementById("adminBoot");
const adminAuthView = document.getElementById("adminAuthView");
const adminAppView = document.getElementById("adminAppView");
const adminUserEmail = document.getElementById("adminUserEmail");
const adminNotice = document.getElementById("adminNotice");
const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginError = document.getElementById("loginError");
const loginInfo = document.getElementById("loginInfo");
const loginSubmitBtn = document.getElementById("loginSubmitBtn");
const forgotPasswordBtn = document.getElementById("forgotPasswordBtn");
const logoutBtn = document.getElementById("logoutBtn");

// ---------- DOM: Tabs ----------
const tabButtons = document.querySelectorAll(".admin-tab");
const tabPanels = {
  animals: document.getElementById("panel-animals"),
  news: document.getElementById("panel-news"),
  events: document.getElementById("panel-events"),
  shows: document.getElementById("panel-shows"),
  sponsors: document.getElementById("panel-sponsors")
};
const countAnimals = document.getElementById("countAnimals");
const countNews = document.getElementById("countNews");
const countEvents = document.getElementById("countEvents");
const countShows = document.getElementById("countShows");
const countSponsors = document.getElementById("countSponsors");

// ---------- DOM: Animals ----------
const animalSummaryStats = document.getElementById("animalSummaryStats");
const seedAnimalsBox = document.getElementById("seedAnimalsBox");
const seedAnimalsTitle = document.getElementById("seedAnimalsTitle");
const seedAnimalsDesc = document.getElementById("seedAnimalsDesc");
const seedAnimalsBtn = document.getElementById("seedAnimalsBtn");
const adminAnimalsList = document.getElementById("adminAnimalsList");
const newAnimalBtn = document.getElementById("newAnimalBtn");
const animalForm = document.getElementById("animalForm");
const animalFormTitle = document.getElementById("animalFormTitle");
const animalCancelEditBtn = document.getElementById("animalCancelEditBtn");
const animalIdInput = document.getElementById("animalId");
const animalNameInput = document.getElementById("animalName");
const animalCategoryInput = document.getElementById("animalCategory");
const animalTypeInput = document.getElementById("animalType");
const animalColorInput = document.getElementById("animalColor");
const animalBornInput = document.getElementById("animalBorn");
const animalForSaleInput = document.getElementById("animalForSale");
const animalStatusInput = document.getElementById("animalStatus");
const animalPriceInput = document.getElementById("animalPrice");
const animalImageFile = document.getElementById("animalImageFile");
const animalImageUrl = document.getElementById("animalImageUrl");
const animalPreviewWrap = document.getElementById("animalPreviewWrap");
const animalPreviewImg = document.getElementById("animalPreviewImg");
const animalRemoveImgBtn = document.getElementById("animalRemoveImgBtn");
const animalUploadStatus = document.getElementById("animalUploadStatus");
const animalPedigreeSelect = document.getElementById("animalPedigreeSelect");
const animalPedigreeFile = document.getElementById("animalPedigreeFile");
const animalPedigreeUrl = document.getElementById("animalPedigreeUrl");
const animalPedigreePreviewWrap = document.getElementById("animalPedigreePreviewWrap");
const animalPedigreePreviewImg = document.getElementById("animalPedigreePreviewImg");
const animalPedigreePdfBadge = document.getElementById("animalPedigreePdfBadge");
const animalPedigreeLabel = document.getElementById("animalPedigreeLabel");
const animalPedigreeOpenLink = document.getElementById("animalPedigreeOpenLink");
const animalRemovePedigreeBtn = document.getElementById("animalRemovePedigreeBtn");
const animalPedigreeStatus = document.getElementById("animalPedigreeStatus");
const animalSummaryInput = document.getElementById("animalSummary");
const animalDetailsInput = document.getElementById("animalDetails");
const animalSubmitBtn = document.getElementById("animalSubmitBtn");

// ---------- DOM: News ----------
const newsSummaryStats = document.getElementById("newsSummaryStats");
const seedNewsBox = document.getElementById("seedNewsBox");
const seedNewsBtn = document.getElementById("seedNewsBtn");
const adminNewsList = document.getElementById("adminNewsList");
const newNewsBtn = document.getElementById("newNewsBtn");
const newsForm = document.getElementById("newsForm");
const newsFormTitle = document.getElementById("newsFormTitle");
const newsCancelEditBtn = document.getElementById("newsCancelEditBtn");
const newsIdInput = document.getElementById("newsId");
const newsDateInput = document.getElementById("newsDate");
const newsCategoryInput = document.getElementById("newsCategory");
const newsTitleInput = document.getElementById("newsTitle");
const newsExcerptInput = document.getElementById("newsExcerpt");
const newsContentInput = document.getElementById("newsContent");
const newsImageFile = document.getElementById("newsImageFile");
const newsImageUrl = document.getElementById("newsImageUrl");
const newsPreviewWrap = document.getElementById("newsPreviewWrap");
const newsPreviewImg = document.getElementById("newsPreviewImg");
const newsRemoveImgBtn = document.getElementById("newsRemoveImgBtn");
const newsUploadStatus = document.getElementById("newsUploadStatus");
const newsSubmitBtn = document.getElementById("newsSubmitBtn");

// ---------- DOM: Events ----------
const eventsSummaryStats = document.getElementById("eventsSummaryStats");
const seedEventsBox = document.getElementById("seedEventsBox");
const seedEventsBtn = document.getElementById("seedEventsBtn");
const adminEventsList = document.getElementById("adminEventsList");
const newEventBtn = document.getElementById("newEventBtn");
const eventForm = document.getElementById("eventForm");
const eventFormTitle = document.getElementById("eventFormTitle");
const eventCancelEditBtn = document.getElementById("eventCancelEditBtn");
const eventIdInput = document.getElementById("eventId");
const eventDateInput = document.getElementById("eventDate");
const eventEndDateInput = document.getElementById("eventEndDate");
const eventCategoryInput = document.getElementById("eventCategory");
const eventTimeInput = document.getElementById("eventTime");
const eventTitleInput = document.getElementById("eventTitle");
const eventLocationInput = document.getElementById("eventLocation");
const eventDescriptionInput = document.getElementById("eventDescription");
const eventLinkInput = document.getElementById("eventLink");
const eventLinkLabelInput = document.getElementById("eventLinkLabel");
const eventAllowInquiryInput = document.getElementById("eventAllowInquiry");
const eventSubmitBtn = document.getElementById("eventSubmitBtn");

// ---------- DOM: Show Results (Dyrskuer) ----------
const showsSummaryStats = document.getElementById("showsSummaryStats");
const seedShowsBox = document.getElementById("seedShowsBox");
const seedShowsTitle = document.getElementById("seedShowsTitle");
const seedShowsDesc = document.getElementById("seedShowsDesc");
const seedShowsBtn = document.getElementById("seedShowsBtn");
const adminShowsList = document.getElementById("adminShowsList");
const newShowResultBtn = document.getElementById("newShowResultBtn");
const showResultForm = document.getElementById("showResultForm");
const showResultFormTitle = document.getElementById("showResultFormTitle");
const showResultCancelEditBtn = document.getElementById("showResultCancelEditBtn");
const showResultIdInput = document.getElementById("showResultId");
const showResultYearInput = document.getElementById("showResultYear");
const showResultCategoryInput = document.getElementById("showResultCategory");
const showResultShowNameInput = document.getElementById("showResultShowName");
const showResultTitleInput = document.getElementById("showResultTitle");
const showResultAnimalNameInput = document.getElementById("showResultAnimalName");
const showResultNoteInput = document.getElementById("showResultNote");
const showResultSubmitBtn = document.getElementById("showResultSubmitBtn");

// ---------- DOM: Sponsors ----------
const sponsorsSummaryStats = document.getElementById("sponsorsSummaryStats");
const seedSponsorsBox = document.getElementById("seedSponsorsBox");
const seedSponsorsBtn = document.getElementById("seedSponsorsBtn");
const adminSponsorsList = document.getElementById("adminSponsorsList");
const newSponsorBtn = document.getElementById("newSponsorBtn");
const sponsorForm = document.getElementById("sponsorForm");
const sponsorFormTitle = document.getElementById("sponsorFormTitle");
const sponsorCancelEditBtn = document.getElementById("sponsorCancelEditBtn");
const sponsorIdInput = document.getElementById("sponsorId");
const sponsorNameInput = document.getElementById("sponsorName");
const sponsorTaglineInput = document.getElementById("sponsorTagline");
const sponsorDescriptionInput = document.getElementById("sponsorDescription");
const sponsorPhoneInput = document.getElementById("sponsorPhone");
const sponsorWebsiteInput = document.getElementById("sponsorWebsite");
const sponsorImageFile = document.getElementById("sponsorImageFile");
const sponsorImageUrl = document.getElementById("sponsorImageUrl");
const sponsorPreviewWrap = document.getElementById("sponsorPreviewWrap");
const sponsorPreviewImg = document.getElementById("sponsorPreviewImg");
const sponsorRemoveImgBtn = document.getElementById("sponsorRemoveImgBtn");
const sponsorUploadStatus = document.getElementById("sponsorUploadStatus");
const sponsorSubmitBtn = document.getElementById("sponsorSubmitBtn");

// ---------- Hjælpefunktioner ----------
function todayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTimestampMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === "function") return ts.toMillis();
  if (typeof ts.seconds === "number") return ts.seconds * 1000;
  return 0;
}

function showNotice(message, type = "success") {
  if (!adminNotice) return;
  clearTimeout(noticeTimer);
  adminNotice.textContent = message;
  adminNotice.className = `admin-notice ${type === "error" ? "is-error" : "is-success"}`;
  adminNotice.hidden = false;

  noticeTimer = setTimeout(() => {
    adminNotice.hidden = true;
  }, 5500);
}

function translateAuthError(code) {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Forkert e-mail eller adgangskode. Prøv igen.";
    case "auth/invalid-email":
      return "Indtast venligst en gyldig e-mailadresse.";
    case "auth/too-many-requests":
      return "For mange mislykkede forsøg. Vent et par minutter og prøv igen.";
    case "auth/network-request-failed":
      return "Ingen forbindelse til serveren. Tjek din internetforbindelse.";
    case "auth/user-disabled":
      return "Denne brugerkonto er deaktiveret.";
    default:
      return "Kunne ikke logge ind. Tjek dine oplysninger og prøv igen.";
  }
}

function translateFirestoreError(err) {
  const code = err?.code || "";
  if (code === "permission-denied") {
    return "Adgang nægtet af Firestore-reglerne. Tjek at sikkerhedsreglerne er offentliggjort i Firebase Console.";
  }
  if (code === "unavailable") {
    return "Kunne ikke få forbindelse til Firestore. Tjek internetforbindelsen og prøv igen.";
  }
  return err?.message || "Der opstod en uventet fejl ved gemning.";
}

// ---------- Faner ----------
function switchTab(tabName) {
  activeTab = tabName;
  tabButtons.forEach((btn) => {
    const isSelected = btn.dataset.tab === tabName;
    btn.classList.toggle("is-active", isSelected);
    btn.setAttribute("aria-selected", String(isSelected));
  });
  Object.entries(tabPanels).forEach(([key, panel]) => {
    if (panel) panel.hidden = key !== tabName;
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// ---------- Auth-flow ----------
onAuthStateChanged(auth, async (user) => {
  if (adminBoot) adminBoot.hidden = true;

  if (user) {
    if (adminAuthView) adminAuthView.hidden = true;
    if (adminAppView) adminAppView.hidden = false;
    if (adminUserEmail) adminUserEmail.textContent = user.email || "";
    resetAnimalForm();
    resetNewsForm();
    resetEventForm();
    resetShowResultForm();
    resetSponsorForm();
    await loadAllCollections();
  } else {
    if (adminAppView) adminAppView.hidden = true;
    if (adminAuthView) adminAuthView.hidden = false;
    if (loginError) loginError.hidden = true;
    if (loginInfo) loginInfo.hidden = true;
  }
});

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = loginEmail.value.trim();
    const password = loginPassword.value;

    if (loginInfo) loginInfo.hidden = true;

    if (!email || !password) {
      loginError.textContent = "Indtast både e-mail og adgangskode.";
      loginError.hidden = false;
      return;
    }

    loginError.hidden = true;
    loginSubmitBtn.disabled = true;
    loginSubmitBtn.textContent = "Logger ind...";

    try {
      await signInWithEmailAndPassword(auth, email, password);
      loginForm.reset();
    } catch (err) {
      loginError.textContent = translateAuthError(err?.code);
      loginError.hidden = false;
    } finally {
      loginSubmitBtn.disabled = false;
      loginSubmitBtn.innerHTML = 'Log ind <span class="btn-arrow" aria-hidden="true">&rarr;</span>';
    }
  });
}

if (forgotPasswordBtn) {
  forgotPasswordBtn.addEventListener("click", async () => {
    const email = loginEmail.value.trim();
    if (loginError) loginError.hidden = true;
    if (loginInfo) loginInfo.hidden = true;

    if (!email) {
      loginError.textContent =
        "Skriv din e-mailadresse i feltet ovenfor, og tryk på 'Glemt adgangskode?' igen.";
      loginError.hidden = false;
      loginEmail.focus();
      return;
    }

    forgotPasswordBtn.disabled = true;
    const originalText = forgotPasswordBtn.textContent;
    forgotPasswordBtn.textContent = "Sender link...";

    try {
      await sendPasswordResetEmail(auth, email);
      if (loginInfo) {
        loginInfo.textContent = `Hvis ${email} er oprettet som administrator, er der nu sendt et nulstillingslink til din indbakke. Tjek evt. uønsket post.`;
        loginInfo.hidden = false;
      }
    } catch (err) {
      if (err?.code === "auth/invalid-email") {
        loginError.textContent = "Indtast venligst en gyldig e-mailadresse.";
      } else if (err?.code === "auth/too-many-requests") {
        loginError.textContent = "For mange forsøg lige nu. Vent et par minutter og prøv igen.";
      } else if (err?.code === "auth/network-request-failed") {
        loginError.textContent = "Ingen forbindelse til serveren. Tjek din internetforbindelse.";
      } else {
        loginError.textContent = "Kunne ikke sende nulstillingslink lige nu. Prøv igen om et øjeblik.";
      }
      loginError.hidden = false;
    } finally {
      forgotPasswordBtn.disabled = false;
      forgotPasswordBtn.textContent = originalText;
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
    } catch (err) {
      showNotice("Kunne ikke logge ud lige nu.", "error");
    }
  });
}

// ---------- Indlæs alle 5 collections ----------
async function loadAllCollections() {
  await Promise.all([
    loadAnimals(),
    loadNews(),
    loadEvents(),
    loadShowResults(),
    loadSponsors()
  ]);
}

// ==========================================================
// FANE 1: VORES DYR / TIL SALG
// ==========================================================
function updateAnimalPreview(url) {
  const safe = safeImageUrl(url);
  animalImageUrl.value = safe;
  if (safe) {
    animalPreviewImg.src = safe;
    animalPreviewWrap.hidden = false;
  } else {
    animalPreviewImg.removeAttribute("src");
    animalPreviewWrap.hidden = true;
  }
}

function populatePedigreeOptions() {
  if (!animalPedigreeSelect) return;
  animalPedigreeSelect.innerHTML =
    `<option value="">Vælg eksisterende stamtavle (${LOCAL_PEDIGREES.length} stk.)</option>` +
    LOCAL_PEDIGREES.map(
      (item) => `<option value="${escapeHtml(item.path)}">${escapeHtml(item.label)}</option>`
    ).join("");
}

populatePedigreeOptions();

function updateAnimalPedigreePreview(url) {
  const safe = safePedigreeUrl(url);
  animalPedigreeUrl.value = safe;

  const localMatch = LOCAL_PEDIGREES.find((item) => item.path === safe);
  if (animalPedigreeSelect) {
    animalPedigreeSelect.value = localMatch ? localMatch.path : "";
  }

  if (safe) {
    const isPdf = /\.pdf(\?|$)/i.test(safe) || safe.includes("/raw/upload/");
    if (isPdf) {
      animalPedigreePreviewImg.removeAttribute("src");
      animalPedigreePreviewImg.hidden = true;
      animalPedigreePdfBadge.hidden = false;
    } else {
      animalPedigreePreviewImg.src = safe;
      animalPedigreePreviewImg.hidden = false;
      animalPedigreePdfBadge.hidden = true;
    }
    animalPedigreeLabel.textContent = localMatch
      ? localMatch.label
      : isPdf
        ? "Uploadet stamtavle (PDF)"
        : "Uploadet stamtavle (billede)";
    animalPedigreeOpenLink.href = safe;
    animalPedigreePreviewWrap.hidden = false;
  } else {
    animalPedigreePreviewImg.removeAttribute("src");
    animalPedigreePreviewImg.hidden = true;
    animalPedigreePdfBadge.hidden = true;
    animalPedigreeLabel.textContent = "";
    animalPedigreeOpenLink.href = "#";
    animalPedigreePreviewWrap.hidden = true;
  }
}

function resetAnimalForm() {
  animalForm.reset();
  animalIdInput.value = "";
  animalCategoryInput.value = "kvie-ko";
  animalForSaleInput.checked = false;
  animalStatusInput.value = "Avlsdyr";
  animalPriceInput.value = "Ikke til salg";
  updateAnimalPreview("");
  updateAnimalPedigreePreview("");
  animalUploadStatus.textContent = "";
  animalPedigreeStatus.textContent = "";
  animalFormTitle.textContent = "Opret nyt dyr";
  animalSubmitBtn.textContent = "Gem dyr";
  animalCancelEditBtn.hidden = true;
}

animalForSaleInput.addEventListener("change", () => {
  const isSale = animalForSaleInput.checked;
  const curStatus = animalStatusInput.value.trim();
  const curPrice = animalPriceInput.value.trim();

  if (isSale) {
    if (!curStatus || curStatus === "Avlsdyr") animalStatusInput.value = "Til salg";
    if (!curPrice || curPrice === "Ikke til salg") animalPriceInput.value = "Pris efter aftale";
  } else {
    if (!curStatus || curStatus === "Til salg") animalStatusInput.value = "Avlsdyr";
    if (!curPrice || curPrice === "Pris efter aftale") animalPriceInput.value = "Ikke til salg";
  }
});

animalImageFile.addEventListener("change", async () => {
  const file = animalImageFile.files?.[0];
  if (!file) return;

  animalUploading = true;
  animalSubmitBtn.disabled = true;
  animalUploadStatus.textContent = "Uploader billede til Cloudinary...";
  animalUploadStatus.className = "admin-upload-status is-loading";

  try {
    const url = await uploadToCloudinary(file);
    updateAnimalPreview(url);
    animalUploadStatus.textContent = "Billede uploadet og optimeret.";
    animalUploadStatus.className = "admin-upload-status is-ok";
  } catch (err) {
    animalUploadStatus.textContent = err.message || "Upload fejlede.";
    animalUploadStatus.className = "admin-upload-status is-error";
  } finally {
    animalUploading = false;
    animalSubmitBtn.disabled = false;
    animalImageFile.value = "";
  }
});

animalRemoveImgBtn.addEventListener("click", () => {
  updateAnimalPreview("");
  animalUploadStatus.textContent = "";
});

if (animalPedigreeSelect) {
  animalPedigreeSelect.addEventListener("change", () => {
    updateAnimalPedigreePreview(animalPedigreeSelect.value);
    animalPedigreeStatus.textContent = animalPedigreeSelect.value
      ? "Stamtavle valgt fra gårdens arkiv."
      : "";
    animalPedigreeStatus.className = "admin-upload-status is-ok";
  });
}

if (animalPedigreeFile) {
  animalPedigreeFile.addEventListener("change", async () => {
    const file = animalPedigreeFile.files?.[0];
    if (!file) return;

    pedigreeUploading = true;
    animalSubmitBtn.disabled = true;
    animalPedigreeStatus.textContent = "Uploader stamtavle til Cloudinary...";
    animalPedigreeStatus.className = "admin-upload-status is-loading";

    try {
      const url = await uploadPedigreeToCloudinary(file);
      updateAnimalPedigreePreview(url);
      animalPedigreeStatus.textContent = "Stamtavle uploadet og klar til gemning.";
      animalPedigreeStatus.className = "admin-upload-status is-ok";
    } catch (err) {
      animalPedigreeStatus.textContent = err.message || "Upload af stamtavle fejlede.";
      animalPedigreeStatus.className = "admin-upload-status is-error";
    } finally {
      pedigreeUploading = false;
      animalSubmitBtn.disabled = animalUploading;
      animalPedigreeFile.value = "";
    }
  });
}

if (animalRemovePedigreeBtn) {
  animalRemovePedigreeBtn.addEventListener("click", () => {
    updateAnimalPedigreePreview("");
    animalPedigreeStatus.textContent = "";
  });
}

newAnimalBtn.addEventListener("click", () => {
  resetAnimalForm();
  animalNameInput.focus();
  animalForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

animalCancelEditBtn.addEventListener("click", resetAnimalForm);

async function loadAnimals() {
  adminAnimalsList.innerHTML = `<div class="loading-state"><span class="loading-spinner" aria-hidden="true"></span><span>Henter dyr...</span></div>`;
  try {
    const snap = await getDocs(collection(db, "animals"));
    animals = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const diff = getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt);
        if (diff !== 0) return diff;
        return String(a.name || "").localeCompare(String(b.name || ""), "da");
      });
    renderAdminAnimals();
  } catch (err) {
    console.error(err);
    adminAnimalsList.innerHTML = `<p class="form-feedback is-error">${escapeHtml(translateFirestoreError(err))}</p>`;
  }
}

function normalizeAnimalKey(value) {
  return String(value ?? "").trim().toLowerCase().replace(/\s+/g, " ");
}

function getMissingSeedAnimals() {
  const existingNames = new Set(
    animals.map((a) => normalizeAnimalKey(a.name)).filter(Boolean)
  );
  const existingPedigrees = new Set(
    animals.map((a) => safePedigreeUrl(a.pedigree)).filter(Boolean)
  );

  return SEED_ANIMALS.filter((item) => {
    const imgUrl = safeImageUrl(item.image);
    const pedUrl = safePedigreeUrl(item.pedigree);
    // Streng regel: kun dyr med både billede og stamtavle importeres automatisk
    if (!imgUrl || !pedUrl) return false;

    const nameKey = normalizeAnimalKey(item.name);
    if (nameKey && existingNames.has(nameKey)) return false;
    if (existingPedigrees.has(pedUrl)) return false;
    return true;
  });
}

function renderAdminAnimals() {
  const total = animals.length;
  const forSaleCount = animals.filter((a) => Boolean(a.forSale)).length;
  countAnimals.textContent = String(total);
  animalSummaryStats.textContent =
    total === 0
      ? "Ingen dyr oprettet endnu"
      : `${total} dyr i alt · ${forSaleCount} til salg`;

  const missingSeed = getMissingSeedAnimals();
  seedAnimalsBox.hidden = total > 0 || missingSeed.length === 0;
  if (total === 0 && missingSeed.length > 0) {
    if (seedAnimalsTitle) {
      seedAnimalsTitle.textContent = "Ingen dyr i databasen endnu";
    }
    if (seedAnimalsDesc) {
      seedAnimalsDesc.textContent = `Indlæs de ${missingSeed.length} klargjorte dyr fra besætningen (kun dyr med både billede og stamtavle).`;
    }
    seedAnimalsBtn.textContent = `Indlæs ${missingSeed.length} dyr`;
  }

  if (total === 0) {
    adminAnimalsList.innerHTML = "";
    return;
  }

  adminAnimalsList.innerHTML = animals
    .map((animal) => {
      const imgUrl = safeImageUrl(animal.image);
      const pedigreeUrl = safePedigreeUrl(animal.pedigree);
      const categoryLabel = animal.category === "tyr" ? "Tyr" : "Kvie / ko";
      const meta = [categoryLabel, animal.type, animal.color, animal.born].filter(Boolean).join(" · ");
      const thumb = imgUrl
        ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(animal.name)}" />`
        : `<span class="admin-thumb-empty" aria-hidden="true">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
               <rect x="3" y="5" width="18" height="14" rx="2" />
               <circle cx="8.5" cy="10.5" r="1.5" />
               <path d="m21 15-5-5L5 21" />
             </svg>
           </span>`;

      return `
        <article class="admin-row-card" data-animal-id="${escapeHtml(animal.id)}">
          <div class="admin-row-thumb">${thumb}</div>
          <div class="admin-row-body">
            <div class="admin-row-top">
              <h3>${escapeHtml(animal.name)}</h3>
              <div class="admin-row-pills">
                ${pedigreeUrl ? `<span class="admin-pill admin-pill-pedigree">Stamtavle</span>` : ""}
                <span class="admin-pill ${animal.forSale ? "is-sale" : ""}">
                  ${escapeHtml(animal.status || (animal.forSale ? "Til salg" : "Avlsdyr"))}
                </span>
              </div>
            </div>
            ${meta ? `<p class="admin-row-meta">${escapeHtml(meta)}</p>` : ""}
            ${animal.price ? `<p class="admin-row-sub">${escapeHtml(animal.price)}</p>` : ""}

            <div class="admin-row-controls">
              <label class="admin-inline-switch">
                <input
                  type="checkbox"
                  class="admin-switch-input"
                  data-toggle-sale="${escapeHtml(animal.id)}"
                  ${animal.forSale ? "checked" : ""}
                />
                <span class="admin-switch-track" aria-hidden="true"></span>
                <span>Til salg</span>
              </label>

              <div class="admin-row-btns">
                <button class="btn-link" type="button" data-edit-animal="${escapeHtml(animal.id)}">
                  Redigér
                </button>
                <button class="btn-link admin-btn-danger" type="button" data-delete-animal="${escapeHtml(animal.id)}">
                  Slet
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

adminAnimalsList.addEventListener("change", async (e) => {
  const toggle = e.target.closest("[data-toggle-sale]");
  if (!toggle) return;

  const id = toggle.dataset.toggleSale;
  const animal = animals.find((a) => a.id === id);
  if (!animal) return;

  const nextForSale = toggle.checked;
  const curStatus = String(animal.status || "").trim();
  const curPrice = String(animal.price || "").trim();

  const nextStatus = nextForSale
    ? !curStatus || curStatus === "Avlsdyr"
      ? "Til salg"
      : curStatus
    : !curStatus || curStatus === "Til salg"
      ? "Avlsdyr"
      : curStatus;

  const nextPrice = nextForSale
    ? !curPrice || curPrice === "Ikke til salg"
      ? "Pris efter aftale"
      : curPrice
    : !curPrice || curPrice === "Pris efter aftale"
      ? "Ikke til salg"
      : curPrice;

  toggle.disabled = true;
  try {
    await updateDoc(doc(db, "animals", id), {
      forSale: nextForSale,
      status: nextStatus,
      price: nextPrice,
      updatedAt: serverTimestamp()
    });
    animal.forSale = nextForSale;
    animal.status = nextStatus;
    animal.price = nextPrice;
    renderAdminAnimals();
    if (animalIdInput.value === id) {
      animalForSaleInput.checked = nextForSale;
      animalStatusInput.value = nextStatus;
      animalPriceInput.value = nextPrice;
    }
    showNotice(
      nextForSale
        ? `"${animal.name}" er nu sat til salg.`
        : `"${animal.name}" er taget af salgslisten.`
    );
  } catch (err) {
    console.error(err);
    toggle.checked = !nextForSale;
    showNotice(translateFirestoreError(err), "error");
  } finally {
    toggle.disabled = false;
  }
});

adminAnimalsList.addEventListener("click", async (e) => {
  const editBtn = e.target.closest("[data-edit-animal]");
  if (editBtn) {
    const animal = animals.find((a) => a.id === editBtn.dataset.editAnimal);
    if (!animal) return;
    animalIdInput.value = animal.id;
    animalNameInput.value = animal.name || "";
    animalCategoryInput.value = animal.category === "tyr" ? "tyr" : "kvie-ko";
    animalTypeInput.value = animal.type || "";
    animalColorInput.value = animal.color || "";
    animalBornInput.value = animal.born || "";
    animalForSaleInput.checked = Boolean(animal.forSale);
    animalStatusInput.value = animal.status || (animal.forSale ? "Til salg" : "Avlsdyr");
    animalPriceInput.value = animal.price || (animal.forSale ? "Pris efter aftale" : "Ikke til salg");
    updateAnimalPreview(animal.image || "");
    updateAnimalPedigreePreview(animal.pedigree || "");
    animalSummaryInput.value = animal.summary || "";
    animalDetailsInput.value = animal.details || "";
    animalUploadStatus.textContent = "";
    animalPedigreeStatus.textContent = "";
    animalFormTitle.textContent = `Redigér: ${animal.name}`;
    animalSubmitBtn.textContent = "Gem ændringer";
    animalCancelEditBtn.hidden = false;
    animalForm.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const deleteBtn = e.target.closest("[data-delete-animal]");
  if (deleteBtn) {
    const id = deleteBtn.dataset.deleteAnimal;
    const animal = animals.find((a) => a.id === id);
    if (!animal) return;
    if (!window.confirm(`Er du sikker på, at du vil slette "${animal.name}"?`)) return;

    deleteBtn.disabled = true;
    try {
      await deleteDoc(doc(db, "animals", id));
      if (animalIdInput.value === id) resetAnimalForm();
      await loadAnimals();
      showNotice(`"${animal.name}" blev slettet.`);
    } catch (err) {
      console.error(err);
      showNotice(translateFirestoreError(err), "error");
    } finally {
      deleteBtn.disabled = false;
    }
  }
});

animalForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (animalUploading || pedigreeUploading) {
    showNotice("Vent et øjeblik til upload er færdig.", "error");
    return;
  }

  const name = animalNameInput.value.trim();
  const category = animalCategoryInput.value === "tyr" ? "tyr" : "kvie-ko";
  if (!name) {
    showNotice("Indtast venligst et navn på dyret.", "error");
    animalNameInput.focus();
    return;
  }

  const forSale = Boolean(animalForSaleInput.checked);
  const payload = {
    name,
    type: animalTypeInput.value.trim(),
    category,
    color: animalColorInput.value.trim(),
    born: animalBornInput.value.trim(),
    status: animalStatusInput.value.trim() || (forSale ? "Til salg" : "Avlsdyr"),
    forSale,
    price: animalPriceInput.value.trim() || (forSale ? "Pris efter aftale" : "Ikke til salg"),
    image: safeImageUrl(animalImageUrl.value),
    pedigree: safePedigreeUrl(animalPedigreeUrl.value),
    summary: animalSummaryInput.value.trim(),
    details: animalDetailsInput.value.trim(),
    updatedAt: serverTimestamp()
  };

  const existingId = animalIdInput.value;
  animalSubmitBtn.disabled = true;
  animalSubmitBtn.textContent = "Gemmer...";

  try {
    if (existingId) {
      await updateDoc(doc(db, "animals", existingId), payload);
      showNotice(`"${name}" blev opdateret.`);
    } else {
      await addDoc(collection(db, "animals"), {
        ...payload,
        createdAt: serverTimestamp()
      });
      showNotice(`"${name}" blev oprettet.`);
    }
    resetAnimalForm();
    await loadAnimals();
  } catch (err) {
    console.error(err);
    showNotice(translateFirestoreError(err), "error");
  } finally {
    animalSubmitBtn.disabled = false;
    animalSubmitBtn.textContent = animalIdInput.value ? "Gem ændringer" : "Gem dyr";
  }
});

seedAnimalsBtn.addEventListener("click", async () => {
  const toImport = getMissingSeedAnimals();
  if (toImport.length === 0) {
    showNotice("Alle klargjorte stambogsdyr findes allerede i databasen.");
    renderAdminAnimals();
    return;
  }

  seedAnimalsBtn.disabled = true;
  let imported = 0;
  try {
    for (const item of toImport) {
      imported += 1;
      seedAnimalsBtn.textContent = `Indlæser ${imported} / ${toImport.length}...`;
      await addDoc(collection(db, "animals"), {
        ...item,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    }
    await loadAnimals();
    showNotice(
      `${imported} ${imported === 1 ? "nyt dyr" : "nye dyr"} med billede og stamtavle er nu indlæst i Firestore (uden dubletter).`
    );
  } catch (err) {
    console.error(err);
    await loadAnimals();
    showNotice(translateFirestoreError(err), "error");
  } finally {
    seedAnimalsBtn.disabled = false;
    const remaining = getMissingSeedAnimals().length;
    seedAnimalsBtn.textContent =
      remaining > 0 ? `Indlæs ${remaining} manglende dyr` : "Alle dyr indlæst";
  }
});

// ==========================================================
// FANE 2: NYHEDER
// ==========================================================
function updateNewsPreview(url) {
  const safe = safeImageUrl(url);
  newsImageUrl.value = safe;
  if (safe) {
    newsPreviewImg.src = safe;
    newsPreviewWrap.hidden = false;
  } else {
    newsPreviewImg.removeAttribute("src");
    newsPreviewWrap.hidden = true;
  }
}

function resetNewsForm() {
  newsForm.reset();
  newsIdInput.value = "";
  newsDateInput.value = todayIsoDate();
  updateNewsPreview("");
  newsUploadStatus.textContent = "";
  newsFormTitle.textContent = "Opret ny nyhed";
  newsSubmitBtn.textContent = "Gem nyhed";
  newsCancelEditBtn.hidden = true;
}

newsImageFile.addEventListener("change", async () => {
  const file = newsImageFile.files?.[0];
  if (!file) return;

  newsUploading = true;
  newsSubmitBtn.disabled = true;
  newsUploadStatus.textContent = "Uploader billede til Cloudinary...";
  newsUploadStatus.className = "admin-upload-status is-loading";

  try {
    const url = await uploadToCloudinary(file);
    updateNewsPreview(url);
    newsUploadStatus.textContent = "Billede uploadet og optimeret.";
    newsUploadStatus.className = "admin-upload-status is-ok";
  } catch (err) {
    newsUploadStatus.textContent = err.message || "Upload fejlede.";
    newsUploadStatus.className = "admin-upload-status is-error";
  } finally {
    newsUploading = false;
    newsSubmitBtn.disabled = false;
    newsImageFile.value = "";
  }
});

newsRemoveImgBtn.addEventListener("click", () => {
  updateNewsPreview("");
  newsUploadStatus.textContent = "";
});

newNewsBtn.addEventListener("click", () => {
  resetNewsForm();
  newsTitleInput.focus();
  newsForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

newsCancelEditBtn.addEventListener("click", resetNewsForm);

async function loadNews() {
  adminNewsList.innerHTML = `<div class="loading-state"><span class="loading-spinner" aria-hidden="true"></span><span>Henter nyheder...</span></div>`;
  try {
    const snap = await getDocs(collection(db, "news"));
    news = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const diff = String(b.date || "").localeCompare(String(a.date || ""));
        if (diff !== 0) return diff;
        return getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt);
      });
    renderAdminNews();
  } catch (err) {
    console.error(err);
    adminNewsList.innerHTML = `<p class="form-feedback is-error">${escapeHtml(translateFirestoreError(err))}</p>`;
  }
}

function renderAdminNews() {
  const total = news.length;
  countNews.textContent = String(total);
  newsSummaryStats.textContent =
    total === 0
      ? "Ingen nyheder oprettet endnu"
      : `${total} ${total === 1 ? "nyhed" : "nyheder"} · nyeste vises øverst`;

  seedNewsBox.hidden = total > 0;

  if (total === 0) {
    adminNewsList.innerHTML = "";
    return;
  }

  adminNewsList.innerHTML = news
    .map((post) => {
      const imgUrl = safeImageUrl(post.image);
      const thumb = imgUrl
        ? `<div class="admin-row-thumb"><img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(post.title)}" /></div>`
        : "";

      return `
        <article class="admin-row-card" data-news-id="${escapeHtml(post.id)}">
          ${thumb}
          <div class="admin-row-body">
            <div class="admin-row-top">
              <span class="admin-date-label">${escapeHtml(formatDanishDate(post.date))}</span>
              ${post.category ? `<span class="news-cat-tag">${escapeHtml(post.category)}</span>` : ""}
            </div>
            <h3>${escapeHtml(post.title)}</h3>
            ${post.excerpt ? `<p class="admin-row-meta">${escapeHtml(post.excerpt)}</p>` : ""}

            <div class="admin-row-controls">
              <span></span>
              <div class="admin-row-btns">
                <button class="btn-link" type="button" data-edit-news="${escapeHtml(post.id)}">
                  Redigér
                </button>
                <button class="btn-link admin-btn-danger" type="button" data-delete-news="${escapeHtml(post.id)}">
                  Slet
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

adminNewsList.addEventListener("click", async (e) => {
  const editBtn = e.target.closest("[data-edit-news]");
  if (editBtn) {
    const post = news.find((n) => n.id === editBtn.dataset.editNews);
    if (!post) return;
    newsIdInput.value = post.id;
    newsDateInput.value = post.date || todayIsoDate();
    newsCategoryInput.value = post.category || "";
    newsTitleInput.value = post.title || "";
    newsExcerptInput.value = post.excerpt || "";
    newsContentInput.value = Array.isArray(post.content)
      ? post.content.join("\n\n")
      : String(post.content || "");
    updateNewsPreview(post.image || "");
    newsUploadStatus.textContent = "";
    newsFormTitle.textContent = "Redigér nyhed";
    newsSubmitBtn.textContent = "Gem ændringer";
    newsCancelEditBtn.hidden = false;
    newsForm.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const deleteBtn = e.target.closest("[data-delete-news]");
  if (deleteBtn) {
    const id = deleteBtn.dataset.deleteNews;
    const post = news.find((n) => n.id === id);
    if (!post) return;
    if (!window.confirm(`Er du sikker på, at du vil slette nyheden "${post.title}"?`)) return;

    deleteBtn.disabled = true;
    try {
      await deleteDoc(doc(db, "news", id));
      if (newsIdInput.value === id) resetNewsForm();
      await loadNews();
      showNotice("Nyheden blev slettet.");
    } catch (err) {
      console.error(err);
      showNotice(translateFirestoreError(err), "error");
    } finally {
      deleteBtn.disabled = false;
    }
  }
});

newsForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (newsUploading) {
    showNotice("Vent et øjeblik til billedupload er færdig.", "error");
    return;
  }

  const date = newsDateInput.value.trim();
  const title = newsTitleInput.value.trim();
  const content = newsContentInput.value.trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    showNotice("Vælg en gyldig dato.", "error");
    newsDateInput.focus();
    return;
  }
  if (!title) {
    showNotice("Indtast venligst en overskrift.", "error");
    newsTitleInput.focus();
    return;
  }
  if (!content) {
    showNotice("Indtast venligst artikelteksten.", "error");
    newsContentInput.focus();
    return;
  }

  const payload = {
    date,
    category: newsCategoryInput.value.trim(),
    title,
    excerpt: newsExcerptInput.value.trim(),
    content,
    image: safeImageUrl(newsImageUrl.value),
    updatedAt: serverTimestamp()
  };

  const existingId = newsIdInput.value;
  newsSubmitBtn.disabled = true;
  newsSubmitBtn.textContent = "Gemmer...";

  try {
    if (existingId) {
      await updateDoc(doc(db, "news", existingId), payload);
      showNotice("Nyheden blev opdateret.");
    } else {
      await addDoc(collection(db, "news"), {
        ...payload,
        createdAt: serverTimestamp()
      });
      showNotice("Nyheden blev udgivet.");
    }
    resetNewsForm();
    await loadNews();
  } catch (err) {
    console.error(err);
    showNotice(translateFirestoreError(err), "error");
  } finally {
    newsSubmitBtn.disabled = false;
    newsSubmitBtn.textContent = newsIdInput.value ? "Gem ændringer" : "Gem nyhed";
  }
});

seedNewsBtn.addEventListener("click", async () => {
  seedNewsBtn.disabled = true;
  seedNewsBtn.textContent = "Indlæser...";
  try {
    for (const item of SEED_NEWS) {
      await addDoc(collection(db, "news"), {
        ...item,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    }
    await loadNews();
    showNotice("Eksempelnyheder er nu indlæst i Firestore.");
  } catch (err) {
    console.error(err);
    showNotice(translateFirestoreError(err), "error");
  } finally {
    seedNewsBtn.disabled = false;
    seedNewsBtn.textContent = "Indlæs nuværende eksempeldata";
  }
});

// ==========================================================
// FANE 3: KALENDER / EVENTS
// ==========================================================
function resetEventForm() {
  eventForm.reset();
  eventIdInput.value = "";
  eventDateInput.value = todayIsoDate();
  if (eventEndDateInput) eventEndDateInput.value = "";
  if (eventCategoryInput) eventCategoryInput.value = "";
  if (eventTimeInput) eventTimeInput.value = "";
  if (eventLocationInput) eventLocationInput.value = "";
  if (eventLinkInput) eventLinkInput.value = "";
  if (eventLinkLabelInput) eventLinkLabelInput.value = "";
  if (eventAllowInquiryInput) eventAllowInquiryInput.checked = false;
  eventFormTitle.textContent = "Opret ny begivenhed";
  eventSubmitBtn.textContent = "Gem begivenhed";
  eventCancelEditBtn.hidden = true;
}

newEventBtn.addEventListener("click", () => {
  resetEventForm();
  eventDateInput.focus();
  eventForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

eventCancelEditBtn.addEventListener("click", resetEventForm);

async function loadEvents() {
  adminEventsList.innerHTML = `<div class="loading-state"><span class="loading-spinner" aria-hidden="true"></span><span>Henter kalender...</span></div>`;
  try {
    const snap = await getDocs(collection(db, "events"));
    events = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const diff = String(a.date || "").localeCompare(String(b.date || ""));
        if (diff !== 0) return diff;
        return String(a.title || "").localeCompare(String(b.title || ""), "da");
      });
    renderAdminEvents();
  } catch (err) {
    console.error(err);
    adminEventsList.innerHTML = `<p class="form-feedback is-error">${escapeHtml(translateFirestoreError(err))}</p>`;
  }
}

function renderAdminEvents() {
  const total = events.length;
  countEvents.textContent = String(total);
  eventsSummaryStats.textContent =
    total === 0
      ? "Ingen begivenheder i kalenderen endnu"
      : `${total} ${total === 1 ? "begivenhed" : "begivenheder"} · sorteret kronologisk`;

  seedEventsBox.hidden = total > 0;

  if (total === 0) {
    adminEventsList.innerHTML = "";
    return;
  }

  adminEventsList.innerHTML = events
    .map((ev) => {
      const badge = formatEventDateBadge(ev.date, ev.endDate);
      const dateRangeLabel = formatDanishDateRange(ev.date, ev.endDate);
      const metaParts = [ev.time, ev.location].filter(Boolean).join(" · ");
      const linkUrl = safeWebsiteUrl(ev.link);
      const pills = [];
      if (ev.category) {
        pills.push(`<span class="admin-pill">${escapeHtml(ev.category)}</span>`);
      }
      if (linkUrl) {
        pills.push(`<span class="admin-pill admin-pill-pedigree">Link</span>`);
      }
      if (ev.allowInquiry) {
        pills.push(`<span class="admin-pill is-sale">Tilmelding</span>`);
      }

      return `
        <article class="admin-row-card admin-row-event" data-event-id="${escapeHtml(ev.id)}">
          <div class="event-date${badge.isRange ? " is-range" : ""}" aria-label="${escapeHtml(dateRangeLabel)}">
            <strong>${escapeHtml(badge.primary)}</strong>
            <span>${escapeHtml(badge.secondary)}</span>
          </div>
          <div class="admin-row-body">
            <div class="admin-row-top">
              <h3>${escapeHtml(ev.title)}</h3>
              <span class="admin-date-label">${escapeHtml(dateRangeLabel)}</span>
            </div>
            ${pills.length ? `<div class="admin-row-pills admin-event-pills">${pills.join("")}</div>` : ""}
            ${metaParts ? `<p class="admin-row-sub">${escapeHtml(metaParts)}</p>` : ""}
            ${ev.description ? `<p class="admin-row-meta">${escapeHtml(ev.description)}</p>` : ""}

            <div class="admin-row-controls">
              <span></span>
              <div class="admin-row-btns">
                <button class="btn-link" type="button" data-edit-event="${escapeHtml(ev.id)}">
                  Redigér
                </button>
                <button class="btn-link admin-btn-danger" type="button" data-delete-event="${escapeHtml(ev.id)}">
                  Slet
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

adminEventsList.addEventListener("click", async (e) => {
  const editBtn = e.target.closest("[data-edit-event]");
  if (editBtn) {
    const ev = events.find((item) => item.id === editBtn.dataset.editEvent);
    if (!ev) return;
    eventIdInput.value = ev.id;
    eventDateInput.value = ev.date || todayIsoDate();
    if (eventEndDateInput) eventEndDateInput.value = ev.endDate || "";
    if (eventCategoryInput) eventCategoryInput.value = ev.category || "";
    if (eventTimeInput) eventTimeInput.value = ev.time || "";
    eventTitleInput.value = ev.title || "";
    if (eventLocationInput) eventLocationInput.value = ev.location || "";
    eventDescriptionInput.value = ev.description || "";
    if (eventLinkInput) eventLinkInput.value = ev.link || "";
    if (eventLinkLabelInput) eventLinkLabelInput.value = ev.linkLabel || "";
    if (eventAllowInquiryInput) eventAllowInquiryInput.checked = Boolean(ev.allowInquiry);
    eventFormTitle.textContent = "Redigér begivenhed";
    eventSubmitBtn.textContent = "Gem ændringer";
    eventCancelEditBtn.hidden = false;
    eventForm.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const deleteBtn = e.target.closest("[data-delete-event]");
  if (deleteBtn) {
    const id = deleteBtn.dataset.deleteEvent;
    const ev = events.find((item) => item.id === id);
    if (!ev) return;
    if (!window.confirm(`Er du sikker på, at du vil slette "${ev.title}" fra kalenderen?`)) return;

    deleteBtn.disabled = true;
    try {
      await deleteDoc(doc(db, "events", id));
      if (eventIdInput.value === id) resetEventForm();
      await loadEvents();
      showNotice("Begivenheden blev slettet.");
    } catch (err) {
      console.error(err);
      showNotice(translateFirestoreError(err), "error");
    } finally {
      deleteBtn.disabled = false;
    }
  }
});

eventForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const date = eventDateInput.value.trim();
  const endDate = eventEndDateInput ? eventEndDateInput.value.trim() : "";
  const category = eventCategoryInput ? eventCategoryInput.value.trim() : "";
  const time = eventTimeInput ? eventTimeInput.value.trim() : "";
  const title = eventTitleInput.value.trim();
  const location = eventLocationInput ? eventLocationInput.value.trim() : "";
  const description = eventDescriptionInput.value.trim();
  const rawLink = eventLinkInput ? eventLinkInput.value.trim() : "";
  const linkLabel = eventLinkLabelInput ? eventLinkLabelInput.value.trim() : "";
  const allowInquiry = eventAllowInquiryInput ? Boolean(eventAllowInquiryInput.checked) : false;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    showNotice("Vælg en gyldig startdato.", "error");
    eventDateInput.focus();
    return;
  }
  if (endDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
      showNotice("Vælg en gyldig slutdato eller lad feltet stå tomt.", "error");
      eventEndDateInput.focus();
      return;
    }
    if (endDate < date) {
      showNotice("Slutdatoen kan ikke ligge før startdatoen.", "error");
      eventEndDateInput.focus();
      return;
    }
  }
  if (!title) {
    showNotice("Indtast venligst en titel på begivenheden.", "error");
    eventTitleInput.focus();
    return;
  }
  if (rawLink && !safeWebsiteUrl(rawLink)) {
    showNotice("Linket skal starte med https:// (fx https://landsskuet.dk).", "error");
    eventLinkInput.focus();
    return;
  }

  const payload = {
    date,
    endDate: endDate && endDate !== date ? endDate : "",
    category,
    time,
    title,
    location,
    description,
    link: rawLink ? safeWebsiteUrl(rawLink) : "",
    linkLabel: rawLink ? linkLabel : "",
    allowInquiry,
    updatedAt: serverTimestamp()
  };

  const existingId = eventIdInput.value;
  eventSubmitBtn.disabled = true;
  eventSubmitBtn.textContent = "Gemmer...";

  try {
    if (existingId) {
      await updateDoc(doc(db, "events", existingId), payload);
      showNotice("Begivenheden blev opdateret.");
    } else {
      await addDoc(collection(db, "events"), {
        ...payload,
        createdAt: serverTimestamp()
      });
      showNotice("Begivenheden blev tilføjet kalenderen.");
    }
    resetEventForm();
    await loadEvents();
  } catch (err) {
    console.error(err);
    showNotice(translateFirestoreError(err), "error");
  } finally {
    eventSubmitBtn.disabled = false;
    eventSubmitBtn.textContent = eventIdInput.value ? "Gem ændringer" : "Gem begivenhed";
  }
});

seedEventsBtn.addEventListener("click", async () => {
  seedEventsBtn.disabled = true;
  seedEventsBtn.textContent = "Indlæser...";
  try {
    for (const item of SEED_EVENTS) {
      await addDoc(collection(db, "events"), {
        ...item,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    }
    await loadEvents();
    showNotice("Eksempelbegivenheder er nu indlæst i Firestore.");
  } catch (err) {
    console.error(err);
    showNotice(translateFirestoreError(err), "error");
  } finally {
    seedEventsBtn.disabled = false;
    seedEventsBtn.textContent = "Indlæs nuværende eksempeldata";
  }
});

// ==========================================================
// FANE 4: DYRSKUERESULTATER
// ==========================================================
function resetShowResultForm() {
  if (!showResultForm) return;
  showResultForm.reset();
  showResultIdInput.value = "";
  showResultYearInput.value = String(new Date().getFullYear());
  showResultCategoryInput.value = "group";
  showResultFormTitle.textContent = "Tilføj dyrskueresultat";
  showResultSubmitBtn.textContent = "Gem resultat";
  showResultCancelEditBtn.hidden = true;
}

if (newShowResultBtn) {
  newShowResultBtn.addEventListener("click", () => {
    resetShowResultForm();
    showResultShowNameInput.focus();
    showResultForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

if (showResultCancelEditBtn) {
  showResultCancelEditBtn.addEventListener("click", resetShowResultForm);
}

function makeShowResultKey(item) {
  return [
    Number(item.year) || 0,
    normalizeAnimalKey(item.showName),
    item.category === "group" ? "group" : "individual",
    normalizeAnimalKey(item.title),
    normalizeAnimalKey(item.animalName)
  ].join("|");
}

function getMissingSeedShowResults() {
  const existingKeys = new Set(showResults.map(makeShowResultKey));
  return SEED_SHOW_RESULTS.filter((item) => !existingKeys.has(makeShowResultKey(item)));
}

async function loadShowResults() {
  if (!adminShowsList) return;
  adminShowsList.innerHTML = `<div class="loading-state"><span class="loading-spinner" aria-hidden="true"></span><span>Henter dyrskueresultater...</span></div>`;
  try {
    const snap = await getDocs(collection(db, "showResults"));
    showResults = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const yearDiff = (Number(b.year) || 0) - (Number(a.year) || 0);
        if (yearDiff !== 0) return yearDiff;
        const catA = a.category === "group" ? 0 : 1;
        const catB = b.category === "group" ? 0 : 1;
        if (catA !== catB) return catA - catB;
        const showDiff = String(a.showName || "").localeCompare(String(b.showName || ""), "da");
        if (showDiff !== 0) return showDiff;
        return String(a.animalName || a.title || "").localeCompare(
          String(b.animalName || b.title || ""),
          "da"
        );
      });
    renderAdminShowResults();
  } catch (err) {
    console.error(err);
    adminShowsList.innerHTML = `<p class="form-feedback is-error">${escapeHtml(translateFirestoreError(err))}</p>`;
  }
}

function renderAdminShowResults() {
  if (!adminShowsList) return;
  const total = showResults.length;
  const years = [...new Set(showResults.map((r) => Number(r.year)).filter(Boolean))].sort((a, b) => b - a);
  if (countShows) countShows.textContent = String(total);
  if (showsSummaryStats) {
    showsSummaryStats.textContent =
      total === 0
        ? "Ingen dyrskueresultater oprettet endnu"
        : `${total} ${total === 1 ? "resultat" : "resultater"} · ${years.length > 1 ? `${years[years.length - 1]}–${years[0]}` : years[0] || ""}`;
  }

  const missingSeed = getMissingSeedShowResults();
  if (seedShowsBox) {
    seedShowsBox.hidden = total > 0 || missingSeed.length === 0;
    if (total === 0 && missingSeed.length > 0) {
      if (seedShowsTitle) {
        seedShowsTitle.textContent = "Ingen dyrskueresultater i databasen endnu";
      }
      if (seedShowsDesc) {
        seedShowsDesc.textContent = `Indlæs gårdens ${missingSeed.length} eksisterende dyrskueresultater (2022–2026) med ét klik.`;
      }
      if (seedShowsBtn) {
        seedShowsBtn.textContent = `Indlæs ${missingSeed.length} resultater`;
      }
    }
  }

  if (total === 0) {
    adminShowsList.innerHTML = "";
    return;
  }

  adminShowsList.innerHTML = showResults
    .map((item) => {
      const catLabel = item.category === "group" ? "Besætning & hold" : "Enkeltdyr";
      return `
        <article class="admin-row-card" data-show-id="${escapeHtml(item.id)}">
          <div class="admin-year-badge" aria-label="År ${escapeHtml(item.year)}">
            <strong>${escapeHtml(item.year)}</strong>
          </div>
          <div class="admin-row-body">
            <div class="admin-row-top">
              <span class="admin-date-label">${escapeHtml(item.showName)}</span>
              <span class="admin-pill ${item.category === "group" ? "admin-pill-pedigree" : ""}">
                ${escapeHtml(catLabel)}
              </span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            ${item.animalName ? `<p class="admin-row-sub">${escapeHtml(item.animalName)}</p>` : ""}
            ${item.note ? `<p class="admin-row-meta">${escapeHtml(item.note)}</p>` : ""}

            <div class="admin-row-controls">
              <span></span>
              <div class="admin-row-btns">
                <button class="btn-link" type="button" data-edit-show="${escapeHtml(item.id)}">
                  Redigér
                </button>
                <button class="btn-link admin-btn-danger" type="button" data-delete-show="${escapeHtml(item.id)}">
                  Slet
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

if (adminShowsList) {
  adminShowsList.addEventListener("click", async (e) => {
    const editBtn = e.target.closest("[data-edit-show]");
    if (editBtn) {
      const item = showResults.find((r) => r.id === editBtn.dataset.editShow);
      if (!item) return;
      showResultIdInput.value = item.id;
      showResultYearInput.value = String(item.year || new Date().getFullYear());
      showResultCategoryInput.value = item.category === "group" ? "group" : "individual";
      showResultShowNameInput.value = item.showName || "";
      showResultTitleInput.value = item.title || "";
      showResultAnimalNameInput.value = item.animalName || "";
      showResultNoteInput.value = item.note || "";
      showResultFormTitle.textContent = "Redigér resultat";
      showResultSubmitBtn.textContent = "Gem ændringer";
      showResultCancelEditBtn.hidden = false;
      showResultForm.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const deleteBtn = e.target.closest("[data-delete-show]");
    if (deleteBtn) {
      const id = deleteBtn.dataset.deleteShow;
      const item = showResults.find((r) => r.id === id);
      if (!item) return;
      if (!window.confirm(`Er du sikker på, at du vil slette "${item.title}" (${item.showName} ${item.year})?`)) {
        return;
      }

      deleteBtn.disabled = true;
      try {
        await deleteDoc(doc(db, "showResults", id));
        if (showResultIdInput.value === id) resetShowResultForm();
        await loadShowResults();
        showNotice("Dyrskueresultatet blev slettet.");
      } catch (err) {
        console.error(err);
        showNotice(translateFirestoreError(err), "error");
      } finally {
        deleteBtn.disabled = false;
      }
    }
  });
}

if (showResultForm) {
  showResultForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const year = Number.parseInt(showResultYearInput.value, 10);
    const showName = showResultShowNameInput.value.trim();
    const category = showResultCategoryInput.value === "group" ? "group" : "individual";
    const title = showResultTitleInput.value.trim();

    if (!Number.isInteger(year) || year < 2000 || year > 2100) {
      showNotice("Indtast venligst et gyldigt årstal (fx 2026 eller 2027).", "error");
      showResultYearInput.focus();
      return;
    }
    if (!showName) {
      showNotice("Indtast venligst navnet på dyrskuet.", "error");
      showResultShowNameInput.focus();
      return;
    }
    if (!title) {
      showNotice("Indtast venligst præmie eller titel.", "error");
      showResultTitleInput.focus();
      return;
    }

    const payload = {
      year,
      showName,
      category,
      title,
      animalName: showResultAnimalNameInput.value.trim(),
      note: showResultNoteInput.value.trim(),
      updatedAt: serverTimestamp()
    };

    const existingId = showResultIdInput.value;
    showResultSubmitBtn.disabled = true;
    showResultSubmitBtn.textContent = "Gemmer...";

    try {
      if (existingId) {
        await updateDoc(doc(db, "showResults", existingId), payload);
        showNotice("Dyrskueresultatet blev opdateret.");
      } else {
        await addDoc(collection(db, "showResults"), {
          ...payload,
          createdAt: serverTimestamp()
        });
        showNotice(`Resultat for ${showName} ${year} blev tilføjet.`);
      }
      resetShowResultForm();
      await loadShowResults();
    } catch (err) {
      console.error(err);
      showNotice(translateFirestoreError(err), "error");
    } finally {
      showResultSubmitBtn.disabled = false;
      showResultSubmitBtn.textContent = showResultIdInput.value ? "Gem ændringer" : "Gem resultat";
    }
  });
}

if (seedShowsBtn) {
  seedShowsBtn.addEventListener("click", async () => {
    const toImport = getMissingSeedShowResults();
    if (toImport.length === 0) {
      showNotice("Alle eksisterende dyrskueresultater findes allerede i databasen.");
      renderAdminShowResults();
      return;
    }

    seedShowsBtn.disabled = true;
    let imported = 0;
    try {
      for (const item of toImport) {
        imported += 1;
        seedShowsBtn.textContent = `Indlæser ${imported} / ${toImport.length}...`;
        await addDoc(collection(db, "showResults"), {
          ...item,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
      await loadShowResults();
      showNotice(`${imported} dyrskueresultater blev indlæst i Firestore (uden dubletter).`);
    } catch (err) {
      console.error(err);
      await loadShowResults();
      showNotice(translateFirestoreError(err), "error");
    } finally {
      seedShowsBtn.disabled = false;
      const remaining = getMissingSeedShowResults().length;
      seedShowsBtn.textContent =
        remaining > 0 ? `Indlæs ${remaining} manglende resultater` : "Alle resultater indlæst";
    }
  });
}

// ==========================================================
// FANE 5: SPONSORER
// ==========================================================
function updateSponsorPreview(url) {
  const safe = safeImageUrl(url);
  if (sponsorImageUrl) sponsorImageUrl.value = safe;
  if (safe && sponsorPreviewImg && sponsorPreviewWrap) {
    sponsorPreviewImg.src = safe;
    sponsorPreviewWrap.hidden = false;
  } else if (sponsorPreviewImg && sponsorPreviewWrap) {
    sponsorPreviewImg.removeAttribute("src");
    sponsorPreviewWrap.hidden = true;
  }
}

function normalizeSponsorWebsite(raw) {
  const trimmed = String(raw ?? "").trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed.replace(/^http:\/\//i, "https://");
  }
  return `https://${trimmed}`;
}

function resetSponsorForm() {
  if (!sponsorForm) return;
  sponsorForm.reset();
  if (sponsorIdInput) sponsorIdInput.value = "";
  updateSponsorPreview("");
  if (sponsorUploadStatus) {
    sponsorUploadStatus.textContent =
      "Vælg et billede fra telefon eller computer (uploades automatisk).";
  }
  if (sponsorFormTitle) sponsorFormTitle.textContent = "Tilføj ny sponsor";
  if (sponsorSubmitBtn) sponsorSubmitBtn.textContent = "Gem sponsor";
  if (sponsorCancelEditBtn) sponsorCancelEditBtn.hidden = true;
}

if (newSponsorBtn) {
  newSponsorBtn.addEventListener("click", () => {
    resetSponsorForm();
    sponsorForm?.scrollIntoView({ behavior: "smooth", block: "start" });
    sponsorNameInput?.focus();
  });
}

if (sponsorCancelEditBtn) {
  sponsorCancelEditBtn.addEventListener("click", resetSponsorForm);
}

if (sponsorRemoveImgBtn) {
  sponsorRemoveImgBtn.addEventListener("click", () => {
    if (sponsorImageFile) sponsorImageFile.value = "";
    updateSponsorPreview("");
    if (sponsorUploadStatus) sponsorUploadStatus.textContent = "Billede fjernet.";
  });
}

if (sponsorImageFile) {
  sponsorImageFile.addEventListener("change", async () => {
    const file = sponsorImageFile.files?.[0];
    if (!file) return;

    sponsorUploading = true;
    if (sponsorSubmitBtn) sponsorSubmitBtn.disabled = true;
    if (sponsorUploadStatus) sponsorUploadStatus.textContent = "Uploader sponsorbillede...";

    try {
      const url = await uploadToCloudinary(file);
      updateSponsorPreview(url);
      if (sponsorUploadStatus) {
        sponsorUploadStatus.textContent = "Billedet er uploadet og klar til at blive gemt.";
      }
    } catch (err) {
      console.error(err);
      if (sponsorUploadStatus) {
        sponsorUploadStatus.textContent = `Upload fejlede: ${err.message}`;
      }
      showNotice(err.message, "error");
    } finally {
      sponsorUploading = false;
      if (sponsorSubmitBtn) sponsorSubmitBtn.disabled = false;
    }
  });
}

async function loadSponsors() {
  try {
    const snap = await getDocs(collection(db, "sponsors"));
    sponsors = snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data()
    }));

    sponsors.sort((a, b) => {
      const timeDiff = getTimestampMillis(a.createdAt) - getTimestampMillis(b.createdAt);
      if (timeDiff !== 0) return timeDiff;
      return String(a.name || "").localeCompare(String(b.name || ""), "da");
    });

    renderAdminSponsors();
  } catch (err) {
    console.error("Fejl ved hentning af sponsors:", err);
    if (sponsorsSummaryStats) {
      sponsorsSummaryStats.textContent =
        err?.code === "permission-denied"
          ? "Offentliggør de opdaterede Firestore-regler i Firebase Console for at styre sponsorer."
          : "Kunne ikke hente sponsorer lige nu.";
    }
    if (adminSponsorsList) adminSponsorsList.innerHTML = "";
  }
}

function renderAdminSponsors() {
  if (!adminSponsorsList) return;
  const total = sponsors.length;
  if (countSponsors) countSponsors.textContent = String(total);
  if (sponsorsSummaryStats) {
    sponsorsSummaryStats.textContent =
      total === 0
        ? "Ingen sponsorer i databasen endnu"
        : `${total} ${total === 1 ? "aktiv sponsor" : "aktive sponsorer"}`;
  }
  if (seedSponsorsBox) seedSponsorsBox.hidden = total > 0;

  if (total === 0) {
    adminSponsorsList.innerHTML = "";
    return;
  }

  adminSponsorsList.innerHTML = sponsors
    .map((item) => {
      const imgUrl = safeImageUrl(item.image);
      const thumb = imgUrl
        ? `<img src="${escapeHtml(imgUrl)}" alt="" class="admin-row-thumb" />`
        : `<div class="admin-row-thumb admin-row-thumb-empty">Intet billede</div>`;
      const metaParts = [item.phone, item.website].filter(Boolean).map(escapeHtml).join(" · ");

      return `
        <article class="admin-row-card" data-sponsor-id="${escapeHtml(item.id)}">
          ${thumb}
          <div class="admin-row-body">
            <h3>${escapeHtml(item.name)}</h3>
            ${item.tagline ? `<p class="admin-row-sub">${escapeHtml(item.tagline)}</p>` : ""}
            ${metaParts ? `<p class="admin-row-meta">${metaParts}</p>` : ""}

            <div class="admin-row-controls">
              <span></span>
              <div class="admin-row-btns">
                <button class="btn-link" type="button" data-edit-sponsor="${escapeHtml(item.id)}">
                  Redigér
                </button>
                <button class="btn-link admin-btn-danger" type="button" data-delete-sponsor="${escapeHtml(item.id)}">
                  Slet
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

if (adminSponsorsList) {
  adminSponsorsList.addEventListener("click", async (e) => {
    const editBtn = e.target.closest("[data-edit-sponsor]");
    if (editBtn) {
      const item = sponsors.find((s) => s.id === editBtn.dataset.editSponsor);
      if (!item) return;
      sponsorIdInput.value = item.id;
      sponsorNameInput.value = item.name || "";
      sponsorTaglineInput.value = item.tagline || "";
      sponsorDescriptionInput.value = item.description || "";
      sponsorPhoneInput.value = item.phone || "";
      sponsorWebsiteInput.value = item.website || "";
      if (sponsorImageFile) sponsorImageFile.value = "";
      updateSponsorPreview(item.image || "");
      sponsorFormTitle.textContent = `Redigér: ${item.name}`;
      sponsorSubmitBtn.textContent = "Gem ændringer";
      sponsorCancelEditBtn.hidden = false;
      sponsorForm.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const deleteBtn = e.target.closest("[data-delete-sponsor]");
    if (deleteBtn) {
      const id = deleteBtn.dataset.deleteSponsor;
      const item = sponsors.find((s) => s.id === id);
      if (!item) return;
      if (!window.confirm(`Er du sikker på, at du vil slette sponsoren "${item.name}"?`)) {
        return;
      }

      deleteBtn.disabled = true;
      try {
        await deleteDoc(doc(db, "sponsors", id));
        if (sponsorIdInput.value === id) resetSponsorForm();
        await loadSponsors();
        showNotice(`"${item.name}" blev slettet.`);
      } catch (err) {
        console.error(err);
        showNotice(translateFirestoreError(err), "error");
      } finally {
        deleteBtn.disabled = false;
      }
    }
  });
}

if (sponsorForm) {
  sponsorForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sponsorUploading) {
      showNotice("Vent et øjeblik, billedet uploader stadig...", "error");
      return;
    }

    const name = sponsorNameInput.value.trim();
    if (!name) {
      showNotice("Indtast venligst navnet på sponsoren.", "error");
      sponsorNameInput.focus();
      return;
    }

    const rawWebsite = sponsorWebsiteInput.value.trim();
    const website = rawWebsite ? safeWebsiteUrl(normalizeSponsorWebsite(rawWebsite)) : "";
    if (rawWebsite && !website) {
      showNotice("Indtast en gyldig hjemmeside-adresse (fx https://eksempel.dk).", "error");
      sponsorWebsiteInput.focus();
      return;
    }

    const payload = {
      name,
      tagline: sponsorTaglineInput.value.trim(),
      description: sponsorDescriptionInput.value.trim(),
      image: safeImageUrl(sponsorImageUrl.value),
      phone: sponsorPhoneInput.value.trim(),
      website,
      updatedAt: serverTimestamp()
    };

    const existingId = sponsorIdInput.value;
    sponsorSubmitBtn.disabled = true;
    sponsorSubmitBtn.textContent = "Gemmer...";

    try {
      if (existingId) {
        await updateDoc(doc(db, "sponsors", existingId), payload);
        showNotice(`"${name}" blev opdateret.`);
      } else {
        await addDoc(collection(db, "sponsors"), {
          ...payload,
          createdAt: serverTimestamp()
        });
        showNotice(`"${name}" blev tilføjet som sponsor.`);
      }
      resetSponsorForm();
      await loadSponsors();
    } catch (err) {
      console.error(err);
      showNotice(translateFirestoreError(err), "error");
    } finally {
      sponsorSubmitBtn.disabled = false;
      sponsorSubmitBtn.textContent = sponsorIdInput.value ? "Gem ændringer" : "Gem sponsor";
    }
  });
}

if (seedSponsorsBtn) {
  seedSponsorsBtn.addEventListener("click", async () => {
    seedSponsorsBtn.disabled = true;
    seedSponsorsBtn.textContent = "Indlæser...";
    try {
      for (const item of SEED_SPONSORS) {
        await addDoc(collection(db, "sponsors"), {
          ...item,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      }
      await loadSponsors();
      showNotice("Din Hjemmeslagter ALAND blev indlæst som sponsor.");
    } catch (err) {
      console.error(err);
      showNotice(translateFirestoreError(err), "error");
    } finally {
      seedSponsorsBtn.disabled = false;
      seedSponsorsBtn.textContent = "Indlæs Aland som sponsor";
    }
  });
}
