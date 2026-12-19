import { useEffect, useState } from "react";

// Einwilligung wie auf der Live-Website: Cookie „cc_cookie“, 182 Tage, SameSite=Lax.
const NAME = "cc_cookie";
const REVISION = 2;
const DAYS = 182;
const EVENT = "fs-consent-change";
const OPEN = "fs-consent-open";

export const CATEGORIES = { necessary: "necessary", externalMedia: "external_media", advertising: "advertising" };

export function readConsent() {
  try {
    const m = document.cookie.match(/(?:^|;\s*)cc_cookie=([^;]*)/);
    if (!m) return null;
    const v = JSON.parse(decodeURIComponent(m[1]));
    return v.revision === REVISION ? v : null;
  } catch { return null; }
}

export const hasCategory = (c) => !!readConsent()?.categories?.includes(c);

function clearAdCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => /^_gcl_|^_gac_/.test(n)).forEach((n) => {
    domains.forEach((d) => { document.cookie = `${n}=; max-age=0; path=/${d ? `; domain=${d}` : ""}`; });
  });
}

export function saveConsent(categories) {
  const prev = readConsent();
  const now = new Date().toISOString();
  const value = { categories: [...new Set([CATEGORIES.necessary, ...categories])], revision: REVISION, consentTimestamp: prev?.consentTimestamp || now, lastConsentTimestamp: now };
  document.cookie = `${NAME}=${encodeURIComponent(JSON.stringify(value))}; max-age=${DAYS * 86400}; path=/; SameSite=Lax; Secure`;
  const revokedAds = prev?.categories?.includes(CATEGORIES.advertising) && !value.categories.includes(CATEGORIES.advertising);
  if (revokedAds) { clearAdCookies(); window.location.reload(); return; }
  window.dispatchEvent(new Event(EVENT));
}

export const acceptCategory = (c) => saveConsent([...(readConsent()?.categories || []), c]);
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN));

export function useConsentState() {
  const [state, set] = useState(readConsent);
  useEffect(() => {
    const on = () => set(readConsent());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return state;
}

export function useOpenCookieSettings(fn) {
  useEffect(() => {
    window.addEventListener(OPEN, fn);
    return () => window.removeEventListener(OPEN, fn);
  }, [fn]);
}

// Für Karte und Rundgang: Kategorie „Externe Medien“
export const useConsent = () => !!useConsentState()?.categories?.includes(CATEGORIES.externalMedia);
export const setConsent = () => acceptCategory(CATEGORIES.externalMedia);