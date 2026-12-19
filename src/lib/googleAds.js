// Google-Ads-Conversion-Messung wie auf der Live-Website – lädt erst nach Einwilligung in „Werbung“.
const TAG_ID = "AW-18619738177";
const CONVERSION_LABEL = "aJdeCJ2q9cYdEMHQyq5F";
const state = (v) => ({ ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: "denied" });
let loaded = false;

function ensureGtag() {
  if (window.__fsGtagInit) return;
  window.__fsGtagInit = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", state("denied"));
  window.gtag("set", "ads_data_redaction", true);
}

export function applyAdsConsent(granted) {
  ensureGtag();
  window.gtag("consent", "update", state(granted ? "granted" : "denied"));
  if (!granted || loaded) return;
  loaded = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${TAG_ID}`;
  document.head.appendChild(s);
  window.gtag("js", new Date());
  window.gtag("config", TAG_ID);
}

export function trackContactConversion() {
  if (!loaded || !window.gtag) return;
  const id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  window.gtag("event", "conversion", { send_to: `${TAG_ID}/${CONVERSION_LABEL}`, value: 1, currency: "EUR", transaction_id: id });
}