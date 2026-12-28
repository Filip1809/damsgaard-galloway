// ==========================================================
// Firebase (v11 Web SDK via CDN) & Cloudinary konfiguration
// + fælles hjælpefunktioner for Damsgaard Galloway.
// ==========================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBcaIrk9aZChT71Y4D53pD8Et3Xg8mJi08",
  authDomain: "damsgaard-galloway-874c3.firebaseapp.com",
  projectId: "damsgaard-galloway-874c3",
  storageBucket: "damsgaard-galloway-874c3.firebasestorage.app",
  messagingSenderId: "997744033916",
  appId: "1:997744033916:web:df4fec96198a720b9789f9"
};

export const cloudinaryConfig = {
  cloudName: "kextcczj",
  uploadPreset: "damsgaard_admin"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// ---------- XSS-sikker HTML-escaping ----------
export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ---------- Cloudinary-optimering & sikker billed-URL ----------
export function optimizeCloudinaryUrl(url) {
  const trimmed = String(url ?? "").trim();
  if (!trimmed) return "";

  const normalized = trimmed.replace(/^http:\/\/res\.cloudinary\.com\//i, "https://res.cloudinary.com/");
  if (
    /^https:\/\/res\.cloudinary\.com\//i.test(normalized) &&
    normalized.includes("/image/upload/") &&
    !normalized.includes("/image/upload/f_auto,q_auto/")
  ) {
    return normalized.replace("/image/upload/", "/image/upload/f_auto,q_auto/");
  }
  return normalized;
}

export function safeImageUrl(url) {
  const trimmed = String(url ?? "").trim();
  if (!trimmed) return "";

  // Afvis usikre protokoller
  if (/^(javascript|vbscript|data):/i.test(trimmed)) return "";

  // Tillad https/http eller lokale billedstier (fx images/alvin.jpg)
  const isHttp = /^https?:\/\//i.test(trimmed);
  const isLocalImage = /^[a-zA-Z0-9_./-]+$/.test(trimmed) && !trimmed.includes("..");
  if (!isHttp && !isLocalImage) return "";

  return optimizeCloudinaryUrl(trimmed);
}

export function safePedigreeUrl(url) {
  const trimmed = String(url ?? "").trim();
  if (!trimmed || trimmed.length > 1000) return "";

  // Afvis usikre protokoller
  if (/^(javascript|vbscript|data):/i.test(trimmed)) return "";

  // Tillad https-URL eller lokale stamtavler under documents/stamtavler/
  const isHttps = /^https:\/\/.+/.test(trimmed);
  const isLocalPedigree =
    /^documents\/stamtavler\/[a-zA-Z0-9._-]+$/.test(trimmed) && !trimmed.includes("..");
  if (!isHttps && !isLocalPedigree) return "";

  // Optimer kun Cloudinary-billeder (ikke PDF eller raw)
  if (isHttps && !/\.pdf(\?|$)/i.test(trimmed) && !trimmed.includes("/raw/upload/")) {
    return optimizeCloudinaryUrl(trimmed);
  }
  return trimmed;
}

export function safeWebsiteUrl(url) {
  const trimmed = String(url ?? "").trim();
  if (!trimmed || trimmed.length > 1000) return "";
  if (/^(javascript|vbscript|data):/i.test(trimmed)) return "";
  return /^https:\/\/.+/.test(trimmed) ? trimmed : "";
}

export function safeTelHref(phone) {
  const cleaned = String(phone ?? "").replace(/[^\d+]/g, "");
  return cleaned.replace(/\D/g, "").length >= 6 ? `tel:${cleaned}` : "";
}

// ---------- Dansk datoformatering fra ISO (YYYY-MM-DD) ----------
const DANISH_MONTHS = [
  "januar",
  "februar",
  "marts",
  "april",
  "maj",
  "juni",
  "juli",
  "august",
  "september",
  "oktober",
  "november",
  "december"
];

const DANISH_MONTHS_SHORT = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAJ",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OKT",
  "NOV",
  "DEC"
];

export function formatDanishDate(isoDate) {
  const str = String(isoDate ?? "").trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if (!match) return str;

  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIdx < 0 || monthIdx > 11 || day < 1 || day > 31) return str;

  return `${day}. ${DANISH_MONTHS[monthIdx]} ${year}`;
}

export function parseEventDateParts(isoDate) {
  const str = String(isoDate ?? "").trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if (!match) {
    return { day: "—", dayNum: null, month: "", monthLong: "", monthIdx: -1, year: "" };
  }

  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const dayNum = Number(match[3]);
  const day = match[3];
  const month = monthIdx >= 0 && monthIdx <= 11 ? DANISH_MONTHS_SHORT[monthIdx] : "";
  const monthLong = monthIdx >= 0 && monthIdx <= 11 ? DANISH_MONTHS[monthIdx] : "";

  return { day, dayNum, month, monthLong, monthIdx, year };
}

export function formatEventDateBadge(startIso, endIso = "") {
  const start = parseEventDateParts(startIso);
  const cleanEnd = String(endIso ?? "").trim();
  if (!cleanEnd || cleanEnd <= String(startIso ?? "").trim()) {
    return {
      primary: start.day,
      secondary: start.month,
      isRange: false
    };
  }

  const end = parseEventDateParts(cleanEnd);
  if (!end.dayNum || !start.dayNum) {
    return {
      primary: start.day,
      secondary: start.month,
      isRange: false
    };
  }

  if (start.year === end.year && start.monthIdx === end.monthIdx) {
    return {
      primary: `${start.dayNum}-${end.dayNum}`,
      secondary: start.month,
      isRange: true
    };
  }

  return {
    primary: `${start.dayNum}-${end.dayNum}`,
    secondary: `${start.month}/${end.month}`,
    isRange: true
  };
}

export function formatDanishDateRange(startIso, endIso = "") {
  const cleanStart = String(startIso ?? "").trim();
  const cleanEnd = String(endIso ?? "").trim();
  if (!cleanEnd || cleanEnd <= cleanStart) {
    return formatDanishDate(cleanStart);
  }

  const start = parseEventDateParts(cleanStart);
  const end = parseEventDateParts(cleanEnd);
  if (!start.dayNum || !end.dayNum) {
    return formatDanishDate(cleanStart);
  }

  if (start.year === end.year && start.monthIdx === end.monthIdx) {
    return `${start.dayNum}.-${end.dayNum}. ${start.monthLong} ${start.year}`;
  }
  if (start.year === end.year) {
    return `${start.dayNum}. ${start.monthLong} til ${end.dayNum}. ${end.monthLong} ${start.year}`;
  }
  return `${formatDanishDate(cleanStart)} til ${formatDanishDate(cleanEnd)}`;
}

// ---------- Direkte upload til Cloudinary ----------
export async function uploadToCloudinary(file) {
  if (!file) {
    throw new Error("Vælg en billedfil før upload.");
  }
  if (!file.type || !file.type.startsWith("image/")) {
    throw new Error("Filen skal være et billede (JPG, PNG eller WebP).");
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error("Billedet er for stort (maks. 15 MB).");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", cloudinaryConfig.uploadPreset);

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`;
  const response = await fetch(endpoint, {
    method: "POST",
    body: formData
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.secure_url) {
    const reason = data?.error?.message || "Kunne ikke uploade billedet til Cloudinary.";
    throw new Error(reason);
  }

  return optimizeCloudinaryUrl(data.secure_url);
}

// ---------- Upload stamtavle (billede eller PDF) til Cloudinary ----------
export async function uploadPedigreeToCloudinary(file) {
  if (!file) {
    throw new Error("Vælg en stamtavlefil (billede eller PDF) før upload.");
  }
  const isImage = Boolean(file.type && file.type.startsWith("image/"));
  const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name || "");
  if (!isImage && !isPdf) {
    throw new Error("Stamtavlen skal være en PDF-fil eller et billede (JPG, PNG, WebP).");
  }
  if (file.size > 15 * 1024 * 1024) {
    throw new Error("Filen er for stor (maks. 15 MB).");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", cloudinaryConfig.uploadPreset);

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/auto/upload`;
  const response = await fetch(endpoint, {
    method: "POST",
    body: formData
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.secure_url) {
    const reason = data?.error?.message || "Kunne ikke uploade stamtavlen til Cloudinary.";
    throw new Error(reason);
  }

  return safePedigreeUrl(data.secure_url);
}
