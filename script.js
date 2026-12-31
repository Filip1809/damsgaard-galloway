// ==========================================================
// Damsgaard Galloway — Frontend-logik med Firestore (v11 CDN)
// ==========================================================

import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import {
  db,
  escapeHtml,
  safeImageUrl,
  safePedigreeUrl,
  safeWebsiteUrl,
  safeTelHref,
  formatDanishDate,
  formatDanishDateRange,
  formatEventDateBadge
} from "./firebase-config.js";

import { SEED_SPONSORS } from "./seed-data.js";

const SALE_COUNT_STORAGE_KEY = "dg_sale_count";
let animals = [];
let news = [];
let events = [];
let showResults = [];
let sponsors = [];
let currentAnimalFilter = "alle";
let currentShowYear = null;
let revealObserver = null;
let refreshNavIndicatorFn = null;

function applySaleBadges(saleCount) {
  const count = Number.isFinite(Number(saleCount)) ? Number(saleCount) : 0;
  const headerSaleCount = document.getElementById("headerSaleCount");
  const mobileSaleCount = document.getElementById("mobileSaleCount");

  [headerSaleCount, mobileSaleCount].forEach((badge) => {
    if (!badge) return;
    if (count > 0) {
      badge.textContent = String(count);
      badge.hidden = false;
    } else {
      badge.textContent = "";
      badge.hidden = true;
    }
  });
}

function hydrateSaleBadgesFromCache() {
  try {
    const cached = sessionStorage.getItem(SALE_COUNT_STORAGE_KEY);
    if (cached !== null) {
      applySaleBadges(Number(cached));
    }
  } catch {
    // sessionStorage kan være blokeret i privat tilstand
  }
}

function animateSoftSwap(el) {
  if (!el) return;
  el.classList.remove("is-swapping");
  el.offsetHeight;
  el.classList.add("is-swapping");
}

// ---------- Hjælpefunktion til kontakt-URL ----------
function buildContactUrl(emne = "", besked = "") {
  const params = new URLSearchParams();
  if (emne) params.set("emne", emne);
  if (besked) params.set("besked", besked);
  const qs = params.toString();
  return qs ? `kontakt.html?${qs}` : "kontakt.html";
}

function getTimestampMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === "function") return ts.toMillis();
  if (typeof ts.seconds === "number") return ts.seconds * 1000;
  return 0;
}

// ---------- Markér aktivt menupunkt automatisk ----------
function markActiveNavigation() {
  const path = window.location.pathname;
  const rawFile = path.split("/").pop();
  const normalized = !rawFile || rawFile === "/" ? "index.html" : rawFile.toLowerCase();
  const currentPage = normalized.endsWith(".html") ? normalized : `${normalized}.html`;

  document.querySelectorAll(".desktop-nav a, .drawer-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return;
    }
    const targetPage = href.split("#")[0].split("?")[0].toLowerCase() || "index.html";
    if (targetPage === currentPage) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
}

markActiveNavigation();
hydrateSaleBadgesFromCache();

// Blødt sideskift på tværs af alle browsere (uden konsolfejl og med respekt for reduced-motion)
function initSmoothPageTransitions() {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("is-leaving");
  });

  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const link = e.target.closest("a[href]");
    if (!link) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;

    const rawHref = link.getAttribute("href");
    if (!rawHref || rawHref.startsWith("#") || /^(mailto:|tel:|javascript:)/i.test(rawHref)) {
      return;
    }

    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (url.origin !== window.location.origin) return;
    if (/\.pdf$/i.test(url.pathname)) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) {
      return;
    }

    e.preventDefault();
    document.body.classList.add("is-leaving");
    setTimeout(() => {
      window.location.href = url.href;
    }, 130);
  });
}

initSmoothPageTransitions();

// ---------- Glidende "floating pill"-indikator i topmenuen ----------
function initNavIndicator() {
  const desktopNav = document.querySelector(".desktop-nav");
  if (!desktopNav) return;

  const navLinks = Array.from(desktopNav.querySelectorAll("a:not(.btn)"));
  if (!navLinks.length) return;

  const indicator = document.createElement("span");
  indicator.className = "nav-indicator";
  indicator.setAttribute("aria-hidden", "true");
  desktopNav.prepend(indicator);
  desktopNav.classList.add("has-indicator");

  const activeLink = navLinks.find((link) => link.classList.contains("is-active"));

  function moveIndicator(target, instant = false) {
    if (!target) {
      indicator.classList.remove("is-ready");
      return;
    }
    const navRect = desktopNav.getBoundingClientRect();
    const linkRect = target.getBoundingClientRect();
    if (!linkRect.width) return;

    if (instant) {
      indicator.style.transition = "none";
    }
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform = `translate3d(${linkRect.left - navRect.left}px, -50%, 0)`;
    indicator.classList.add("is-ready");

    if (instant) {
      indicator.offsetHeight; // tving reflow før transition genaktiveres
      indicator.style.transition = "";
    }
  }

  refreshNavIndicatorFn = () => {
    if (activeLink && !indicator.classList.contains("is-hovering")) {
      moveIndicator(activeLink, true);
    }
  };

  if (activeLink) {
    requestAnimationFrame(() => moveIndicator(activeLink, true));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => moveIndicator(activeLink, true));
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      indicator.classList.add("is-hovering");
      moveIndicator(link);
    });
    link.addEventListener("focus", () => {
      indicator.classList.add("is-hovering");
      moveIndicator(link);
    });
  });

  desktopNav.addEventListener("mouseleave", () => {
    indicator.classList.remove("is-hovering");
    if (activeLink) {
      moveIndicator(activeLink);
    } else {
      indicator.classList.remove("is-ready");
    }
  });

  window.addEventListener("resize", () => {
    if (activeLink) moveIndicator(activeLink, true);
  });
}

initNavIndicator();

// ---------- Loading- & tom-tilstand ----------
function createLoadingMarkup(label = "Henter indhold...") {
  return `
    <div class="loading-state" role="status" aria-live="polite">
      <span class="loading-spinner" aria-hidden="true"></span>
      <span>${escapeHtml(label)}</span>
    </div>
  `;
}

function createEmptySaleMarkup() {
  const waitlistUrl = buildContactUrl(
    "Venteliste på Galloway-dyr",
    "Hej Damsgaard Galloway,\n\nJeg vil meget gerne skrives op på ventelisten, når der kommer nye dyr til salg."
  );
  return `
    <div class="empty-state">
      <p class="eyebrow">Ingen dyr til salg lige nu</p>
      <h3>Alle vores salgsdyr har fundet nye hjem</h3>
      <p>
        Lige nu har vi ingen dyr sat til salg, men vi får løbende nye kalve og ungdyr.
        Skriv dig gerne på vores venteliste, så giver vi besked, så snart et passende dyr bliver ledigt.
      </p>
      <a href="${escapeHtml(waitlistUrl)}" class="btn btn-primary">Kom på venteliste</a>
    </div>
  `;
}

// ---------- Opdater "Til salg"-tæller i menuen ----------
function updateSaleBadges(persist = true) {
  const saleCount = animals.filter((a) => Boolean(a.forSale)).length;
  applySaleBadges(saleCount);

  if (persist) {
    try {
      sessionStorage.setItem(SALE_COUNT_STORAGE_KEY, String(saleCount));
    } catch {
      // ignorer lagringsfejl
    }
  }

  if (refreshNavIndicatorFn) {
    requestAnimationFrame(refreshNavIndicatorFn);
  }
}

// ---------- Byg dyrekort ----------
function createAnimalCard(animal) {
  const imgUrl = safeImageUrl(animal.image);
  const pedigreeUrl = safePedigreeUrl(animal.pedigree);
  const name = escapeHtml(animal.name);
  const type = escapeHtml(animal.type);
  const color = escapeHtml(animal.color);
  const summary = escapeHtml(animal.summary);
  const statusText = escapeHtml(animal.status || (animal.forSale ? "Til salg" : "Avlsdyr"));
  const priceText = escapeHtml(animal.price || (animal.forSale ? "Pris efter aftale" : "Ikke til salg"));
  const metaParts = [type, color].filter(Boolean).join(" · ");

  const thumbMedia = imgUrl
    ? `<img src="${escapeHtml(imgUrl)}" alt="${name}${color ? ` — ${color}` : ""}" loading="lazy" />`
    : `<div class="animal-thumb-placeholder" aria-hidden="true">
         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
           <rect x="3" y="5" width="18" height="14" rx="2" />
           <circle cx="8.5" cy="10.5" r="1.5" />
           <path d="m21 15-5-5L5 21" />
         </svg>
       </div>`;

  return `
    <article class="animal-card">
      <div class="animal-thumb">
        ${thumbMedia}
        <span class="status-chip ${animal.forSale ? "is-sale" : ""}">
          ${statusText}
        </span>
        ${pedigreeUrl ? `<span class="pedigree-chip">Stamtavle</span>` : ""}
      </div>
      <div class="animal-body">
        <h3>${name}</h3>
        ${metaParts ? `<p class="animal-meta">${metaParts}</p>` : ""}
        ${summary ? `<p>${summary}</p>` : ""}
        <div class="animal-foot">
          <span class="animal-price">${priceText}</span>
          <button class="btn-link" type="button" data-open-animal="${escapeHtml(animal.id)}">
            Se detaljer <span class="btn-arrow" aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

// ---------- Render: Forside (salgsdyr), dyr.html og til-salg.html ----------
const homeSaleGrid = document.getElementById("homeSaleGrid");
const animalGrid = document.getElementById("animalGrid");
const saleGrid = document.getElementById("saleGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderHomeSaleGrid() {
  if (!homeSaleGrid) return;
  const featuredForSale = animals.filter((a) => Boolean(a.forSale)).slice(0, 3);
  if (featuredForSale.length > 0) {
    homeSaleGrid.classList.add("animal-grid");
    homeSaleGrid.innerHTML = featuredForSale.map(createAnimalCard).join("");
  } else {
    homeSaleGrid.classList.remove("animal-grid");
    homeSaleGrid.innerHTML = createEmptySaleMarkup();
  }
  initScrollReveal(homeSaleGrid);
}

function renderAnimals(filter = currentAnimalFilter) {
  currentAnimalFilter = filter;
  if (!animalGrid) return;

  if (animals.length === 0) {
    animalGrid.classList.remove("animal-grid");
    animalGrid.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">Besætning</p>
        <h3>Ingen dyr oprettet endnu</h3>
        <p>Vores besætningsoversigt bliver opdateret løbende. Kontakt os gerne, hvis du vil høre om vores dyr.</p>
        <a href="kontakt.html" class="btn btn-primary">Kontakt gården</a>
      </div>
    `;
    initScrollReveal(animalGrid);
    return;
  }

  const filtered = animals.filter((animal) => {
    if (filter === "alle") return true;
    return animal.category === filter;
  });

  if (filtered.length === 0) {
    const filterLabel =
      filter === "tyr"
        ? "tyre"
        : filter === "kvie-ko"
          ? "kvier og køer"
          : "dyr i denne kategori";
    const waitlistUrl = buildContactUrl(
      `Venteliste / forespørgsel (${filterLabel})`,
      `Hej Damsgaard Galloway,\n\nJeg kiggede efter ${filterLabel} på jeres hjemmeside og vil meget gerne høre fra jer, hvis I har noget på vej.`
    );

    animalGrid.classList.remove("animal-grid");
    animalGrid.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">Opdateres løbende</p>
        <h3>Ingen ${escapeHtml(filterLabel)} i denne kategori lige nu</h3>
        <p>
          Der vises ingen ${escapeHtml(filterLabel)} lige nu, men vi får løbende nye kalve og ungdyr.
          Skriv dig gerne på vores venteliste, eller kontakt os for en uforpligtende snak.
        </p>
        <div class="inline-actions">
          <a href="${escapeHtml(waitlistUrl)}" class="btn btn-primary">
            Kom på venteliste <span class="btn-arrow" aria-hidden="true">&rarr;</span>
          </a>
          <a href="kontakt.html" class="btn-link">
            Kontakt gården <span class="btn-arrow" aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    `;
    initScrollReveal(animalGrid);
    return;
  }

  animalGrid.classList.add("animal-grid");
  animalGrid.innerHTML = filtered.map(createAnimalCard).join("");
  initScrollReveal(animalGrid);
}

function renderSaleGrid() {
  if (!saleGrid) return;
  const saleAnimals = animals.filter((a) => Boolean(a.forSale));
  if (saleAnimals.length > 0) {
    saleGrid.classList.add("animal-grid");
    saleGrid.innerHTML = saleAnimals.map(createAnimalCard).join("");
  } else {
    saleGrid.classList.remove("animal-grid");
    saleGrid.innerHTML = createEmptySaleMarkup();
  }
  initScrollReveal(saleGrid);
}

if (animalGrid) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      if (filter === currentAnimalFilter) return;
      filterButtons.forEach((b) => {
        const active = b.dataset.filter === filter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderAnimals(filter);
      animateSoftSwap(animalGrid);
    });
  });
}

// ---------- Render: Nyheder (index.html og nyheder.html) ----------
const homeNewsGrid = document.getElementById("homeNewsGrid");
const newsList = document.getElementById("newsList");

function renderHomeNewsGrid() {
  if (!homeNewsGrid) return;
  if (news.length === 0) {
    homeNewsGrid.classList.remove("news-grid-home");
    homeNewsGrid.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">Nyheder</p>
        <h3>Ingen nyheder endnu</h3>
        <p>Her deler vi nyt fra engene, dyrskuer og livet på Damsgaard Galloway. Kig snart forbi igen.</p>
      </div>
    `;
    initScrollReveal(homeNewsGrid);
    return;
  }

  homeNewsGrid.classList.add("news-grid-home");
  homeNewsGrid.innerHTML = news
    .slice(0, 2)
    .map((post) => {
      const dateLabel = escapeHtml(formatDanishDate(post.date));
      const categoryHtml = post.category
        ? `<span class="news-cat-tag">${escapeHtml(post.category)}</span>`
        : "";
      return `
        <article class="news-card-box" data-open-news="${escapeHtml(post.id)}">
          <div class="news-meta-row">
            <time datetime="${escapeHtml(post.date)}">${dateLabel}</time>
            ${categoryHtml}
          </div>
          <h3>${escapeHtml(post.title)}</h3>
          <p>${escapeHtml(post.excerpt)}</p>
          <div class="news-card-foot">
            <button class="btn-link" type="button" data-open-news="${escapeHtml(post.id)}">
              Læs hele nyheden <span class="btn-arrow" aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  initScrollReveal(homeNewsGrid);
}

function renderNewsList() {
  if (!newsList) return;
  if (news.length === 0) {
    newsList.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">Seneste nyt</p>
        <h3>Ingen nyheder endnu</h3>
        <p>Vi deler løbende fortællinger fra gården, dyrskuer og naturplejen. Kig gerne forbi igen snart.</p>
      </div>
    `;
    initScrollReveal(newsList);
    return;
  }

  const [featured, ...rest] = news;
  const featuredImg = safeImageUrl(featured.image);
  const featuredDate = escapeHtml(formatDanishDate(featured.date));
  const featuredHtml = `
    <article class="news-featured reveal${featuredImg ? "" : " news-featured-no-media"}" data-open-news="${escapeHtml(featured.id)}">
      ${
        featuredImg
          ? `<div class="news-featured-media"><img src="${escapeHtml(featuredImg)}" alt="${escapeHtml(featured.title)}" /></div>`
          : ""
      }
      <div class="news-featured-body">
        <div class="news-meta-row">
          <time datetime="${escapeHtml(featured.date)}">${featuredDate}</time>
          ${featured.category ? `<span class="news-cat-tag">${escapeHtml(featured.category)}</span>` : ""}
        </div>
        <h3>${escapeHtml(featured.title)}</h3>
        <p>${escapeHtml(featured.excerpt)}</p>
        <div>
          <button class="btn btn-primary btn-sm" type="button" data-open-news="${escapeHtml(featured.id)}">
            Læs hele nyheden <span class="btn-arrow" aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>
    </article>
  `;

  const gridHtml =
    rest.length > 0
      ? `<div class="news-magazine-grid">
          ${rest
            .map((post) => {
              const postImg = safeImageUrl(post.image);
              const postDate = escapeHtml(formatDanishDate(post.date));
              return `
                <article class="news-mag-card" data-open-news="${escapeHtml(post.id)}">
                  ${
                    postImg
                      ? `<div class="news-mag-thumb"><img src="${escapeHtml(postImg)}" alt="${escapeHtml(post.title)}" loading="lazy" /></div>`
                      : ""
                  }
                  <div class="news-mag-body">
                    <div class="news-meta-row">
                      <time datetime="${escapeHtml(post.date)}">${postDate}</time>
                      ${post.category ? `<span class="news-cat-tag">${escapeHtml(post.category)}</span>` : ""}
                    </div>
                    <h3>${escapeHtml(post.title)}</h3>
                    <p>${escapeHtml(post.excerpt)}</p>
                    <div class="news-card-foot">
                      <button class="btn-link" type="button" data-open-news="${escapeHtml(post.id)}">
                        Læs hele nyheden <span class="btn-arrow" aria-hidden="true">&rarr;</span>
                      </button>
                    </div>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>`
      : "";

  newsList.innerHTML = featuredHtml + gridHtml;
  initScrollReveal(newsList);
}

// ---------- Render: Kalender (index.html og nyheder.html) ----------
const eventList = document.getElementById("eventList");
const homeEventsGrid = document.getElementById("homeEventsGrid");

function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getEventCategoryClass(category) {
  switch (String(category || "").trim()) {
    case "Dyrskue":
      return "is-dyrskue";
    case "Åbent hus":
      return "is-aabent-hus";
    case "Naturvandring":
      return "is-naturvandring";
    case "Kåring":
      return "is-kaaring";
    default:
      return "";
  }
}

function createEventMetaHtml(ev) {
  const items = [];
  if (ev.time) {
    items.push(`
      <span class="event-meta-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        ${escapeHtml(ev.time)}
      </span>
    `);
  }
  if (ev.location) {
    items.push(`
      <span class="event-meta-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        ${escapeHtml(ev.location)}
      </span>
    `);
  }
  return items.length ? `<div class="event-meta-row">${items.join("")}</div>` : "";
}

function createEventActionsHtml(ev, dateRangeLabel) {
  const linkUrl = safeWebsiteUrl(ev.link);
  const actions = [];

  if (linkUrl) {
    const label = String(ev.linkLabel || "").trim() || "Læs mere";
    actions.push(`
      <a href="${escapeHtml(linkUrl)}" class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer">
        ${escapeHtml(label)} <span class="btn-arrow" aria-hidden="true">&#8599;</span>
      </a>
    `);
  }

  if (ev.allowInquiry) {
    const inquiryUrl = buildContactUrl(
      `Spørgsmål / tilmelding: ${ev.title}`,
      `Hej Damsgaard Galloway,\n\nJeg vil gerne høre mere eller tilmelde mig "${ev.title}" (${dateRangeLabel}).`
    );
    actions.push(`
      <a href="${escapeHtml(inquiryUrl)}" class="btn-link">
        Spørg / tilmeld <span class="btn-arrow" aria-hidden="true">&rarr;</span>
      </a>
    `);
  }

  return actions.length ? `<div class="event-actions">${actions.join("")}</div>` : "";
}

function renderHomeEvents() {
  if (!homeEventsGrid) return;

  if (events.length === 0) {
    homeEventsGrid.classList.remove("home-events-grid");
    homeEventsGrid.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">Kalender</p>
        <h3>Ingen kommende datoer i kalenderen lige nu</h3>
        <p>Vi opdaterer løbende med dyrskuer, åbent hus og naturvandringer gennem sæsonen.</p>
        <a href="kontakt.html" class="btn btn-primary">Kontakt gården</a>
      </div>
    `;
    initScrollReveal(homeEventsGrid);
    return;
  }

  const today = getTodayIsoDate();
  const upcoming = events.filter((ev) => String(ev.endDate || ev.date || "") >= today);
  const featured = (upcoming.length > 0 ? upcoming : events.slice(-3)).slice(0, 3);

  homeEventsGrid.className = "home-events-grid";
  if (featured.length === 1) {
    homeEventsGrid.classList.add("is-single");
  } else if (featured.length === 2) {
    homeEventsGrid.classList.add("is-two");
  }
  homeEventsGrid.innerHTML = featured
    .map((ev) => {
      const badge = formatEventDateBadge(ev.date, ev.endDate);
      const dateRangeLabel = formatDanishDateRange(ev.date, ev.endDate);
      const catClass = getEventCategoryClass(ev.category);
      const metaHtml = createEventMetaHtml(ev);
      const actionsHtml = createEventActionsHtml(ev, dateRangeLabel);

      return `
        <article class="home-event-card">
          <div class="home-event-head">
            <div class="event-date${badge.isRange ? " is-range" : ""}" aria-label="${escapeHtml(dateRangeLabel)}">
              <strong>${escapeHtml(badge.primary)}</strong>
              <span>${escapeHtml(badge.secondary)}</span>
            </div>
            <div class="home-event-head-meta">
              ${ev.category ? `<span class="event-category-pill ${catClass}">${escapeHtml(ev.category)}</span>` : ""}
              <span class="event-full-date">${escapeHtml(dateRangeLabel)}</span>
            </div>
          </div>
          <h3>${escapeHtml(ev.title)}</h3>
          ${metaHtml}
          ${ev.description ? `<p class="event-desc muted">${escapeHtml(ev.description)}</p>` : ""}
          ${actionsHtml}
        </article>
      `;
    })
    .join("");

  initScrollReveal(homeEventsGrid);
}

function renderEvents() {
  renderHomeEvents();

  if (!eventList) return;
  if (events.length === 0) {
    eventList.innerHTML = `
      <li class="event-empty">
        <div>
          <h3>Ingen kommende datoer i kalenderen lige nu</h3>
          <p class="muted">Vi opdaterer løbende med åbent hus, dyrskuer og naturvandringer gennem sæsonen.</p>
        </div>
      </li>
    `;
    return;
  }

  const today = getTodayIsoDate();
  const upcoming = events.filter((ev) => String(ev.endDate || ev.date || "") >= today);
  const past = events.filter((ev) => String(ev.endDate || ev.date || "") < today).reverse();
  const ordered = [...upcoming, ...past];

  eventList.innerHTML = ordered
    .map((ev) => {
      const isPast = String(ev.endDate || ev.date || "") < today;
      const badge = formatEventDateBadge(ev.date, ev.endDate);
      const dateRangeLabel = formatDanishDateRange(ev.date, ev.endDate);
      const catClass = getEventCategoryClass(ev.category);
      const metaHtml = createEventMetaHtml(ev);
      const actionsHtml = isPast ? "" : createEventActionsHtml(ev, dateRangeLabel);

      return `
        <li class="event-card-item${isPast ? " is-past" : ""}">
          <div class="event-date${badge.isRange ? " is-range" : ""}" aria-label="${escapeHtml(dateRangeLabel)}">
            <strong>${escapeHtml(badge.primary)}</strong>
            <span>${escapeHtml(badge.secondary)}</span>
          </div>
          <div class="event-card-body">
            <div class="event-card-top">
              ${ev.category ? `<span class="event-category-pill ${catClass}">${escapeHtml(ev.category)}</span>` : ""}
              <span class="event-full-date">${escapeHtml(dateRangeLabel)}</span>
              ${isPast ? `<span class="event-past-tag">Afholdt</span>` : ""}
            </div>
            <h3>${escapeHtml(ev.title)}</h3>
            ${metaHtml}
            ${ev.description ? `<p class="event-desc muted">${escapeHtml(ev.description)}</p>` : ""}
            ${actionsHtml}
          </div>
        </li>
      `;
    })
    .join("");

  initScrollReveal(eventList);
}

// ---------- Render: Dyrskueresultater (nyheder.html#dyrskuer) ----------
const showResultsFilterBar = document.getElementById("showResultsFilterBar");
const showResultsList = document.getElementById("showResultsList");

function createShowResultCard(item) {
  return `
    <article class="show-result-card">
      <div class="show-result-head">
        <span class="show-result-show">${escapeHtml(item.showName)}</span>
        <span class="show-result-year">${escapeHtml(item.year)}</span>
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      ${item.animalName ? `<p class="show-result-animal">${escapeHtml(item.animalName)}</p>` : ""}
      ${item.note ? `<p class="show-result-note">${escapeHtml(item.note)}</p>` : ""}
    </article>
  `;
}

function renderShowResults(selectedYear = currentShowYear) {
  if (!showResultsList) return;

  if (showResults.length === 0) {
    if (showResultsFilterBar) showResultsFilterBar.hidden = true;
    showResultsList.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">Dyrskuer</p>
        <h3>Ingen dyrskueresultater lagt ind endnu</h3>
        <p>Vi deler løbende vores resultater fra sommerens dyrskuer og bedømmelser her på siden.</p>
      </div>
    `;
    initScrollReveal(showResultsList);
    return;
  }

  const years = [...new Set(showResults.map((r) => Number(r.year)).filter(Boolean))].sort((a, b) => b - a);
  if (selectedYear !== "alle" && !years.includes(Number(selectedYear))) {
    selectedYear = years[0];
  }
  currentShowYear = selectedYear;

  if (showResultsFilterBar) {
    const pillItems = [
      ...years.map((yr) => ({ value: String(yr), label: String(yr) })),
      { value: "alle", label: `Alle år (${showResults.length})` }
    ];
    showResultsFilterBar.innerHTML = pillItems
      .map((pill) => {
        const active = String(currentShowYear) === pill.value;
        return `
          <button
            class="filter-btn${active ? " is-active" : ""}"
            type="button"
            role="tab"
            aria-selected="${String(active)}"
            data-show-year="${escapeHtml(pill.value)}"
          >
            ${escapeHtml(pill.label)}
          </button>
        `;
      })
      .join("");
    showResultsFilterBar.hidden = false;
  }

  const filtered =
    currentShowYear === "alle"
      ? showResults
      : showResults.filter((item) => Number(item.year) === Number(currentShowYear));

  const groupItems = filtered.filter((item) => item.category === "group");
  const individualItems = filtered.filter((item) => item.category !== "group");

  const blocks = [];
  if (groupItems.length > 0) {
    blocks.push(`
      <div class="show-results-group">
        <h3 class="show-results-group-title">Besætning &amp; hold</h3>
        <div class="show-results-grid">
          ${groupItems.map(createShowResultCard).join("")}
        </div>
      </div>
    `);
  }
  if (individualItems.length > 0) {
    blocks.push(`
      <div class="show-results-group">
        <h3 class="show-results-group-title">Enkeltdyr</h3>
        <div class="show-results-grid">
          ${individualItems.map(createShowResultCard).join("")}
        </div>
      </div>
    `);
  }

  showResultsList.innerHTML = blocks.join("");
  initScrollReveal(showResultsList);
}

if (showResultsFilterBar) {
  showResultsFilterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-show-year]");
    if (!btn) return;
    const val = btn.dataset.showYear;
    const nextYear = val === "alle" ? "alle" : Number(val);
    if (nextYear === currentShowYear) return;
    renderShowResults(nextYear);
    animateSoftSwap(showResultsList);
  });
}

// ---------- Hent data fra Firestore ----------
async function fetchAnimals() {
  const snap = await getDocs(collection(db, "animals"));
  const list = snap.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  }));

  list.sort((a, b) => {
    const timeDiff = getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt);
    if (timeDiff !== 0) return timeDiff;
    return String(a.name || "").localeCompare(String(b.name || ""), "da");
  });

  animals = list;
  updateSaleBadges();
  renderHomeSaleGrid();
  renderAnimals(currentAnimalFilter);
  renderSaleGrid();
}

async function fetchNews() {
  const snap = await getDocs(collection(db, "news"));
  const list = snap.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  }));

  list.sort((a, b) => {
    const dateDiff = String(b.date || "").localeCompare(String(a.date || ""));
    if (dateDiff !== 0) return dateDiff;
    return getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt);
  });

  news = list;
  renderHomeNewsGrid();
  renderNewsList();
}

async function fetchEvents() {
  const snap = await getDocs(collection(db, "events"));
  const list = snap.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  }));

  list.sort((a, b) => {
    const dateDiff = String(a.date || "").localeCompare(String(b.date || ""));
    if (dateDiff !== 0) return dateDiff;
    return String(a.title || "").localeCompare(String(b.title || ""), "da");
  });

  events = list;
  renderEvents();
}

async function fetchShowResults() {
  const snap = await getDocs(collection(db, "showResults"));
  const list = snap.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  }));

  list.sort((a, b) => {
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

  showResults = list;
  renderShowResults(currentShowYear);
}

// ---------- Render: Samarbejdspartnere & sponsorer ----------
const homeSponsorsSection = document.getElementById("homeSponsorsSection");
const homeSponsorsGrid = document.getElementById("homeSponsorsGrid");
const pageSponsorsSection = document.getElementById("sponsorer");
const pageSponsorsList = document.getElementById("sponsorsList");

function createSponsorCardHtml(sponsor, isSpotlight = false) {
  const name = escapeHtml(sponsor.name || "");
  const tagline = escapeHtml(sponsor.tagline || "");
  const desc = escapeHtml(sponsor.description || "");
  const imgUrl = safeImageUrl(sponsor.image);
  const phoneText = escapeHtml(sponsor.phone || "");
  const telHref = safeTelHref(sponsor.phone);
  const websiteUrl = safeWebsiteUrl(sponsor.website);

  const mediaHtml = imgUrl
    ? `<div class="sponsor-media-frame">
         <img src="${escapeHtml(imgUrl)}" alt="${name}" loading="lazy" decoding="async" />
       </div>`
    : `<div class="sponsor-media-frame">
         <div class="sponsor-media-placeholder">${name}</div>
       </div>`;

  const actionParts = [];
  if (telHref && phoneText) {
    actionParts.push(
      `<a href="${escapeHtml(telHref)}" class="btn btn-outline btn-sm">Ring ${phoneText}</a>`
    );
  }
  if (websiteUrl) {
    actionParts.push(
      `<a href="${escapeHtml(websiteUrl)}" class="btn-link" target="_blank" rel="noopener noreferrer">
         Besøg hjemmeside <span class="btn-arrow" aria-hidden="true">&#8599;</span>
       </a>`
    );
  }

  return `
    <article class="${isSpotlight ? "sponsor-spotlight" : "sponsor-card"}">
      ${mediaHtml}
      <div class="sponsor-body">
        <span class="sponsor-tag">Sponsor</span>
        <h3>${name}</h3>
        ${tagline ? `<p class="sponsor-tagline">${tagline}</p>` : ""}
        ${desc ? `<p class="sponsor-desc">${desc}</p>` : ""}
        ${actionParts.length ? `<div class="sponsor-actions">${actionParts.join("")}</div>` : ""}
      </div>
    </article>
  `;
}

function renderSponsorsTarget(sectionEl, containerEl) {
  if (!sectionEl || !containerEl) return;

  if (!sponsors.length) {
    sectionEl.hidden = true;
    containerEl.innerHTML = "";
    return;
  }

  sectionEl.hidden = false;

  if (sponsors.length === 1) {
    containerEl.className = "";
    containerEl.innerHTML = createSponsorCardHtml(sponsors[0], true);
  } else {
    containerEl.className = `sponsor-grid${sponsors.length >= 3 ? " is-three-col" : ""}`;
    containerEl.innerHTML = sponsors.map((item) => createSponsorCardHtml(item, false)).join("");
  }

  initScrollReveal(containerEl);
}

function renderSponsors() {
  renderSponsorsTarget(homeSponsorsSection, homeSponsorsGrid);
  renderSponsorsTarget(pageSponsorsSection, pageSponsorsList);
}

async function fetchSponsors() {
  try {
    const snap = await getDocs(collection(db, "sponsors"));
    const list = snap.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data()
    }));

    list.sort((a, b) => {
      const timeDiff = getTimestampMillis(a.createdAt) - getTimestampMillis(b.createdAt);
      if (timeDiff !== 0) return timeDiff;
      return String(a.name || "").localeCompare(String(b.name || ""), "da");
    });

    sponsors = list.length > 0 ? list : SEED_SPONSORS;
  } catch (err) {
    // Fallback til standard-sponsor hvis Firestore-reglerne for sponsors ikke er offentliggjort endnu
    console.warn("Henter fallback-sponsorer:", err?.code || err?.message || err);
    sponsors = SEED_SPONSORS;
  }

  renderSponsors();
}

function showLoadError(container, label) {
  if (!container) return;
  container.classList.remove("animal-grid", "news-grid-home");
  container.innerHTML = `
    <div class="empty-state">
      <p class="eyebrow">Midlertidig fejl</p>
      <h3>Kunne ikke hente ${escapeHtml(label)} lige nu</h3>
      <p>Prøv gerne at genindlæse siden om et øjeblik, eller kontakt os direkte.</p>
    </div>
  `;
  initScrollReveal(container);
}

async function loadDynamicContent() {
  // Vis diskret loading-tilstand mens Firestore svarer
  if (homeSaleGrid) {
    homeSaleGrid.classList.remove("animal-grid");
    homeSaleGrid.innerHTML = createLoadingMarkup("Henter dyr til salg...");
  }
  if (animalGrid) {
    animalGrid.classList.remove("animal-grid");
    animalGrid.innerHTML = createLoadingMarkup("Henter besætningen...");
  }
  if (saleGrid) {
    saleGrid.classList.remove("animal-grid");
    saleGrid.innerHTML = createLoadingMarkup("Henter dyr til salg...");
  }
  if (homeNewsGrid) {
    homeNewsGrid.classList.remove("news-grid-home");
    homeNewsGrid.innerHTML = createLoadingMarkup("Henter seneste nyheder...");
  }
  if (newsList) {
    newsList.innerHTML = createLoadingMarkup("Henter nyheder...");
  }
  if (homeEventsGrid) {
    homeEventsGrid.classList.remove("home-events-grid");
    homeEventsGrid.innerHTML = createLoadingMarkup("Henter kommende begivenheder...");
  }
  if (eventList) {
    eventList.innerHTML = `<li class="event-empty">${createLoadingMarkup("Henter kalender...")}</li>`;
  }
  if (showResultsList) {
    showResultsList.innerHTML = createLoadingMarkup("Henter dyrskueresultater...");
  }

  const tasks = [];

  // Dyr hentes på alle sider (opdaterer også "Til salg"-badgen i topmenuen)
  tasks.push(
    fetchAnimals().catch((err) => {
      console.error("Fejl ved hentning af animals fra Firestore:", err);
      showLoadError(homeSaleGrid, "dyr til salg");
      showLoadError(animalGrid, "besætningen");
      showLoadError(saleGrid, "dyr til salg");
    })
  );

  if (homeNewsGrid || newsList) {
    tasks.push(
      fetchNews().catch((err) => {
        console.error("Fejl ved hentning af news fra Firestore:", err);
        showLoadError(homeNewsGrid, "nyheder");
        showLoadError(newsList, "nyheder");
      })
    );
  }

  if (eventList || homeEventsGrid) {
    tasks.push(
      fetchEvents().catch((err) => {
        console.error("Fejl ved hentning af events fra Firestore:", err);
        showLoadError(homeEventsGrid, "kommende begivenheder");
        if (eventList) {
          eventList.innerHTML = `
            <li class="event-empty">
              <div>
                <h3>Kunne ikke hente kalenderen lige nu</h3>
                <p class="muted">Prøv gerne at genindlæse siden om et øjeblik.</p>
              </div>
            </li>
          `;
        }
      })
    );
  }

  if (showResultsList) {
    tasks.push(
      fetchShowResults().catch((err) => {
        console.error("Fejl ved hentning af showResults fra Firestore:", err);
        showLoadError(showResultsList, "dyrskueresultater");
      })
    );
  }

  if (homeSponsorsGrid || pageSponsorsList) {
    tasks.push(fetchSponsors());
  }

  await Promise.all(tasks);
}

// ---------- Fokusfælde til modaler og mobilmenu ----------
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function trapFocusInContainer(container, event) {
  if (!container || container.hidden || event.key !== "Tab") return;
  const focusable = Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.hidden && el.offsetParent !== null
  );
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

// ---------- Pop-up for nyheder ----------
const newsModal = document.getElementById("newsModal");
let lastNewsModalTrigger = null;

function openNewsModal(id) {
  if (!newsModal) return;
  const post = news.find((item) => item.id === id);
  if (!post) return;
  lastNewsModalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  const imgEl = document.getElementById("newsModalImg");
  const dateEl = document.getElementById("newsModalDate");
  const titleEl = document.getElementById("newsModalTitle");
  const contentEl = document.getElementById("newsModalContent");

  const imgUrl = safeImageUrl(post.image);
  if (imgEl) {
    if (imgUrl) {
      imgEl.src = imgUrl;
      imgEl.alt = post.title || "";
      imgEl.hidden = false;
    } else {
      imgEl.removeAttribute("src");
      imgEl.alt = "";
      imgEl.hidden = true;
    }
  }
  if (dateEl) dateEl.textContent = formatDanishDate(post.date);
  if (titleEl) titleEl.textContent = post.title || "";
  if (contentEl) {
    const paragraphs = Array.isArray(post.content)
      ? post.content.map((p) => String(p ?? "").trim()).filter(Boolean)
      : String(post.content ?? "")
          .split(/\r?\n+/)
          .map((p) => p.trim())
          .filter(Boolean);

    contentEl.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
  }

  newsModal.hidden = false;
  requestAnimationFrame(() => newsModal.classList.add("is-open"));
  document.body.style.overflow = "hidden";

  const closeBtn = document.getElementById("newsModalClose");
  if (closeBtn) {
    requestAnimationFrame(() => closeBtn.focus());
  }
}

function closeNewsModal() {
  if (!newsModal || newsModal.hidden) return;
  newsModal.classList.remove("is-open");
  document.body.style.overflow = "";
  const triggerToRestore = lastNewsModalTrigger;
  lastNewsModalTrigger = null;
  setTimeout(() => {
    if (!newsModal.classList.contains("is-open")) {
      newsModal.hidden = true;
      if (triggerToRestore && typeof triggerToRestore.focus === "function") {
        triggerToRestore.focus();
      }
    }
  }, 260);
}

if (newsModal) {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-news]");
    if (trigger) openNewsModal(trigger.dataset.openNews);
  });

  const newsModalClose = document.getElementById("newsModalClose");
  const newsModalCancelBtn = document.getElementById("newsModalCancelBtn");

  if (newsModalClose) newsModalClose.addEventListener("click", closeNewsModal);
  if (newsModalCancelBtn) newsModalCancelBtn.addEventListener("click", closeNewsModal);

  newsModal.addEventListener("click", (e) => {
    if (e.target === newsModal) closeNewsModal();
  });
}

// ---------- Pop-up for dyredetaljer ----------
const animalModal = document.getElementById("animalModal");
let selectedAnimal = null;
let lastAnimalModalTrigger = null;

function openAnimalModal(id) {
  if (!animalModal) return;
  const animal = animals.find((item) => item.id === id);
  if (!animal) return;
  selectedAnimal = animal;
  lastAnimalModalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalType = document.getElementById("modalType");
  const modalStatus = document.getElementById("modalStatus");
  const modalPedigreeTag = document.getElementById("modalPedigreeTag");
  const modalPedigreeBtn = document.getElementById("modalPedigreeBtn");
  const modalMeta = document.getElementById("modalMeta");
  const modalDesc = document.getElementById("modalDesc");

  const imgUrl = safeImageUrl(animal.image);
  if (modalImg) {
    if (imgUrl) {
      modalImg.src = imgUrl;
      modalImg.alt = `${animal.name || ""}${animal.color ? ` — ${animal.color}` : ""}`;
      modalImg.hidden = false;
    } else {
      modalImg.removeAttribute("src");
      modalImg.alt = "";
      modalImg.hidden = true;
    }
  }
  if (modalTitle) modalTitle.textContent = animal.name || "";
  if (modalType) {
    const typeLabel = animal.type || (animal.category === "tyr" ? "Tyr" : "Kvie / ko");
    modalType.textContent = typeLabel;
  }
  if (modalStatus) {
    const statusLabel = animal.status || (animal.forSale ? "Til salg" : "Avlsdyr");
    modalStatus.textContent = statusLabel;
    modalStatus.classList.toggle("tag-sale", Boolean(animal.forSale));
  }
  if (modalMeta) {
    const metaParts = [];
    if (animal.color) metaParts.push(`Farve: ${animal.color}`);
    if (animal.born) metaParts.push(`Født: ${animal.born}`);
    const priceLabel = animal.price || (animal.forSale ? "Pris efter aftale" : "Ikke til salg");
    if (priceLabel) metaParts.push(priceLabel);
    modalMeta.textContent = metaParts.join(" · ");
  }
  if (modalDesc) {
    modalDesc.textContent = animal.details || animal.summary || "";
  }

  const pedigreeUrl = safePedigreeUrl(animal.pedigree);
  if (modalPedigreeTag) {
    modalPedigreeTag.hidden = !pedigreeUrl;
  }
  if (modalPedigreeBtn) {
    if (pedigreeUrl) {
      const isPdf = /\.pdf(\?|$)/i.test(pedigreeUrl) || pedigreeUrl.includes("/raw/upload/");
      modalPedigreeBtn.href = pedigreeUrl;
      modalPedigreeBtn.innerHTML = `${isPdf ? "Se stamtavle (PDF)" : "Se stamtavle"} <span class="btn-arrow" aria-hidden="true">&#8599;</span>`;
      modalPedigreeBtn.hidden = false;
    } else {
      modalPedigreeBtn.removeAttribute("href");
      modalPedigreeBtn.hidden = true;
    }
  }

  animalModal.hidden = false;
  requestAnimationFrame(() => animalModal.classList.add("is-open"));
  document.body.style.overflow = "hidden";

  const inquireBtn = document.getElementById("modalInquireBtn");
  if (inquireBtn) {
    requestAnimationFrame(() => inquireBtn.focus());
  }
}

function closeAnimalModal() {
  if (!animalModal || animalModal.hidden) return;
  animalModal.classList.remove("is-open");
  document.body.style.overflow = "";
  const triggerToRestore = lastAnimalModalTrigger;
  lastAnimalModalTrigger = null;
  setTimeout(() => {
    if (!animalModal.classList.contains("is-open")) {
      animalModal.hidden = true;
      if (triggerToRestore && typeof triggerToRestore.focus === "function") {
        triggerToRestore.focus();
      }
    }
  }, 260);
}

if (animalModal) {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-animal]");
    if (trigger) openAnimalModal(trigger.dataset.openAnimal);
  });

  const modalClose = document.getElementById("modalClose");
  const modalCancelBtn = document.getElementById("modalCancelBtn");
  const modalInquireBtn = document.getElementById("modalInquireBtn");

  if (modalClose) modalClose.addEventListener("click", closeAnimalModal);
  if (modalCancelBtn) modalCancelBtn.addEventListener("click", closeAnimalModal);

  animalModal.addEventListener("click", (e) => {
    if (e.target === animalModal) closeAnimalModal();
  });

  if (modalInquireBtn) {
    modalInquireBtn.addEventListener("click", () => {
      if (!selectedAnimal) return;
      const meta = [selectedAnimal.type, selectedAnimal.color].filter(Boolean).join(", ");
      const url = buildContactUrl(
        `Forespørgsel om ${selectedAnimal.name}`,
        `Hej Damsgaard Galloway,\n\nJeg vil gerne høre mere om ${selectedAnimal.name}${meta ? ` (${meta})` : ""}.`
      );
      window.location.href = url;
    });
  }
}

// ---------- Kontaktformular & URL-parametre (kontakt.html + Web3Forms) ----------
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  const subjectInput = document.getElementById("senderSubject");
  const messageInput = document.getElementById("senderMessage");
  const nameInput = document.getElementById("senderName");
  const emailInput = document.getElementById("senderEmail");
  const phoneInput = document.getElementById("senderPhone");
  const submitBtn = document.getElementById("contactSubmitBtn") || contactForm.querySelector('[type="submit"]');
  const formFeedback = document.getElementById("formFeedback");
  const prefillNote = document.getElementById("formPrefillNote");
  const defaultBtnHtml = submitBtn ? submitBtn.innerHTML : "";

  const params = new URLSearchParams(window.location.search);
  const emneParam = params.get("emne");
  const beskedParam = params.get("besked");

  if (emneParam && subjectInput) {
    subjectInput.value = emneParam;
  }
  if (beskedParam && messageInput) {
    messageInput.value = beskedParam;
  }
  if ((emneParam || beskedParam) && prefillNote) {
    prefillNote.hidden = false;
    prefillNote.textContent = emneParam
      ? `Formularen er forudfyldt med emnet "${emneParam}". Udfyld blot dine kontaktoplysninger og tilpas beskeden.`
      : "Formularen er forudfyldt ud fra dit valg. Udfyld blot dine kontaktoplysninger.";
  }

  function showFormFeedback(message, isError = false) {
    if (!formFeedback) return;
    formFeedback.hidden = false;
    formFeedback.classList.toggle("is-error", isError);
    formFeedback.textContent = message;
  }

  [nameInput, emailInput, messageInput].forEach((field) => {
    if (!field) return;
    field.addEventListener("input", () => {
      field.removeAttribute("aria-invalid");
    });
  });

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const botcheck = contactForm.querySelector('input[name="botcheck"]');
    if (botcheck && botcheck.checked) return;

    [nameInput, emailInput, messageInput].forEach((field) => {
      if (field) field.removeAttribute("aria-invalid");
    });

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const phone = phoneInput ? phoneInput.value.trim() : "";
    const subject = subjectInput ? subjectInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    if (!name || !email || !message) {
      if (!name && nameInput) nameInput.setAttribute("aria-invalid", "true");
      if (!email && emailInput) emailInput.setAttribute("aria-invalid", "true");
      if (!message && messageInput) messageInput.setAttribute("aria-invalid", "true");
      showFormFeedback("Udfyld venligst navn, e-mail og besked før du sender.", true);
      if (!name && nameInput) nameInput.focus();
      else if (!email && emailInput) emailInput.focus();
      else if (!message && messageInput) messageInput.focus();
      return;
    }

    if ((emailInput && !emailInput.checkValidity()) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (emailInput) emailInput.setAttribute("aria-invalid", "true");
      showFormFeedback("Indtast venligst en gyldig e-mailadresse.", true);
      if (emailInput) emailInput.focus();
      return;
    }

    const accessKey = contactForm.querySelector('input[name="access_key"]')?.value.trim() || "";
    const fromName =
      contactForm.querySelector('input[name="from_name"]')?.value.trim() ||
      "Damsgaard Galloway Hjemmeside";

    if (formFeedback) formFeedback.hidden = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sender henvendelse...";
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: fromName,
          subject: subject || "Ny henvendelse fra Damsgaard Galloway",
          replyto: email,
          name,
          email,
          phone: phone || "Ikke oplyst",
          message,
          botcheck: false
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Kunne ikke sende henvendelsen.");
      }

      showFormFeedback(
        `Tak for din henvendelse, ${name}! Din besked er sendt, og vi vender tilbage hurtigst muligt.`,
        false
      );
      contactForm.reset();
      if (prefillNote) prefillNote.hidden = true;
      if (window.location.search && window.history && window.history.replaceState) {
        window.history.replaceState({}, "", window.location.pathname);
      }
    } catch (err) {
      console.error("Fejl ved afsendelse via Web3Forms:", err);
      showFormFeedback(
        "Beklager, beskeden kunne ikke sendes lige nu. Prøv igen om et øjeblik, eller skriv direkte til damsgaard-galloway@outlook.dk.",
        true
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = defaultBtnHtml;
      }
    }
  });
}

// ---------- Mobilmenu ----------
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const drawerClose = document.getElementById("drawerClose");
let lastDrawerTrigger = null;

function openDrawer() {
  if (!mobileDrawer || !drawerBackdrop || !menuToggle) return;
  lastDrawerTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : menuToggle;
  mobileDrawer.hidden = false;
  drawerBackdrop.hidden = false;
  requestAnimationFrame(() => {
    mobileDrawer.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
    if (drawerClose) drawerClose.focus();
  });
  menuToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeDrawer() {
  if (!mobileDrawer || mobileDrawer.hidden) return;
  mobileDrawer.classList.remove("is-open");
  if (drawerBackdrop) drawerBackdrop.classList.remove("is-open");
  if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  const triggerToRestore = lastDrawerTrigger;
  lastDrawerTrigger = null;
  setTimeout(() => {
    if (!mobileDrawer.classList.contains("is-open")) {
      mobileDrawer.hidden = true;
      if (drawerBackdrop) drawerBackdrop.hidden = true;
      if (triggerToRestore && typeof triggerToRestore.focus === "function") {
        triggerToRestore.focus();
      }
    }
  }, 340);
}

if (menuToggle && mobileDrawer && drawerBackdrop) {
  menuToggle.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDrawer();
    closeAnimalModal();
    closeNewsModal();
    return;
  }
  if (e.key === "Tab") {
    if (animalModal && !animalModal.hidden) {
      trapFocusInContainer(animalModal, e);
    } else if (newsModal && !newsModal.hidden) {
      trapFocusInContainer(newsModal, e);
    } else if (mobileDrawer && !mobileDrawer.hidden) {
      trapFocusInContainer(mobileDrawer, e);
    }
  }
});

// ---------- Header-skygge, læse-progress & "Til toppen"-knap ----------
const siteHeader = document.getElementById("siteHeader");
const toTop = document.getElementById("toTop");
let scrollProgressBar = null;

if (siteHeader) {
  scrollProgressBar = document.createElement("div");
  scrollProgressBar.className = "scroll-progress";
  scrollProgressBar.setAttribute("aria-hidden", "true");
  siteHeader.appendChild(scrollProgressBar);
}

if (toTop) {
  toTop.hidden = false;
  const isFieldEl = (el) => el && el.matches && el.matches("input, textarea, select");
  document.addEventListener("focusin", (e) => {
    if (isFieldEl(e.target)) toTop.classList.add("is-suppressed");
  });
  document.addEventListener("focusout", () => {
    setTimeout(() => {
      if (!isFieldEl(document.activeElement)) {
        toTop.classList.remove("is-suppressed");
      }
    }, 60);
  });
}

function updateScrollUI() {
  const y = window.scrollY;
  if (siteHeader) siteHeader.classList.toggle("is-scrolled", y > 20);
  if (toTop) toTop.classList.toggle("is-visible", y >= 480);
  if (scrollProgressBar) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
    scrollProgressBar.style.transform = `scaleX(${progress})`;
  }
}

if (siteHeader || toTop) {
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();
}

if (toTop) {
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ---------- Scroll-animationer (IntersectionObserver m. stagger) ----------
function initScrollReveal(scope = document) {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const staggerGrids =
    scope.matches &&
    scope.matches(
      ".animal-grid, .feature-grid, .teaser-grid, .press-grid, .news-grid-home, .news-magazine-grid"
    )
      ? [scope]
      : Array.from(
          scope.querySelectorAll(
            ".animal-grid, .feature-grid, .teaser-grid, .press-grid, .news-grid-home, .news-magazine-grid"
          )
        );

  staggerGrids.forEach((grid) => {
    Array.from(grid.children).forEach((child, index) => {
      child.classList.add("reveal");
      child.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 90}ms`);
    });
  });

  const singleSelectors = [
    ".split-copy",
    ".editorial-frame",
    ".section-head",
    ".callout-bar",
    ".highlight-panel",
    ".calendar-panel",
    ".contact-info",
    ".contact-form",
    ".empty-state",
    ".faq-list"
  ].join(", ");

  scope.querySelectorAll(singleSelectors).forEach((el) => {
    // Undgå at skjule indhold i første sektion lige under page-hero over folden
    const parentSection = el.closest(".section");
    if (
      parentSection &&
      parentSection.previousElementSibling &&
      parentSection.previousElementSibling.classList.contains("page-hero")
    ) {
      el.classList.remove("reveal");
      return;
    }
    el.classList.add("reveal");
  });

  const targets = scope.querySelectorAll(".reveal:not(.is-visible)");
  if (!targets.length) return;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px 120px 0px"
      }
    );
  }

  const viewportH = window.innerHeight || document.documentElement.clientHeight;
  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewportH * 0.96) {
      el.classList.add("is-visible");
    } else {
      revealObserver.observe(el);
    }
  });
}

initScrollReveal(document);
initSmoothFaqAccordion();
loadDynamicContent();

// ---------- Glidende FAQ-harmonika (til-salg.html) ----------
function initSmoothFaqAccordion() {
  const faqItems = Array.from(document.querySelectorAll(".faq-list .faq-item"));
  if (!faqItems.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const easing = "cubic-bezier(0.22, 1, 0.36, 1)";
  const animations = new WeakMap();

  function cancelAnim(item) {
    const active = animations.get(item);
    if (active) {
      active.heightAnim?.cancel();
      active.contentAnim?.cancel();
      animations.delete(item);
    }
  }

  function closeItem(item) {
    if (!item.open || item.classList.contains("is-closing")) return;
    const summary = item.querySelector("summary");
    const answer = item.querySelector(".faq-answer");
    if (!summary || !answer || prefersReduced || typeof item.animate !== "function") {
      item.open = false;
      item.classList.remove("is-closing");
      item.style.height = "";
      return;
    }

    cancelAnim(item);
    const startHeight = `${item.offsetHeight}px`;
    const endHeight = `${summary.offsetHeight + (item.offsetHeight - item.clientHeight)}px`;
    item.classList.add("is-closing");
    item.style.height = startHeight;

    const heightAnim = item.animate(
      { height: [startHeight, endHeight] },
      { duration: 260, easing }
    );
    const contentAnim = answer.animate(
      { opacity: [1, 0], transform: ["translateY(0)", "translateY(-4px)"] },
      { duration: 180, easing }
    );

    animations.set(item, { heightAnim, contentAnim });
    heightAnim.onfinish = () => {
      item.open = false;
      item.classList.remove("is-closing");
      item.style.height = "";
      animations.delete(item);
    };
  }

  function openItem(item) {
    const summary = item.querySelector("summary");
    const answer = item.querySelector(".faq-answer");
    const parentList = item.closest(".faq-list");

    if (parentList) {
      parentList.querySelectorAll(".faq-item[open]").forEach((sibling) => {
        if (sibling !== item) closeItem(sibling);
      });
    }

    if (!summary || !answer || prefersReduced || typeof item.animate !== "function") {
      item.classList.remove("is-closing");
      item.open = true;
      item.style.height = "";
      return;
    }

    cancelAnim(item);
    const startHeight = `${item.offsetHeight}px`;
    item.classList.remove("is-closing");
    item.style.height = "";
    item.open = true;
    const endHeight = `${item.offsetHeight}px`;
    item.style.height = startHeight;

    const heightAnim = item.animate(
      { height: [startHeight, endHeight] },
      { duration: 320, easing }
    );
    const contentAnim = answer.animate(
      { opacity: [0, 1], transform: ["translateY(-6px)", "translateY(0)"] },
      { duration: 280, easing }
    );

    animations.set(item, { heightAnim, contentAnim });
    heightAnim.onfinish = () => {
      item.style.height = "";
      animations.delete(item);
    };
  }

  faqItems.forEach((item) => {
    const summary = item.querySelector("summary");
    if (!summary) return;
    summary.addEventListener("click", (e) => {
      e.preventDefault();
      if (item.open && !item.classList.contains("is-closing")) {
        closeItem(item);
      } else {
        openItem(item);
      }
    });
  });
}
