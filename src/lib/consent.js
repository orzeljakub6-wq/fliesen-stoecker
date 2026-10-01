import { useEffect, useState } from "react";

const KEY = "fs-consent-external";
const EVENT = "fs-consent-change";

export function getConsent() {
  try { return localStorage.getItem(KEY) === "1"; } catch { return false; }
}

export function setConsent(value) {
  try { value ? localStorage.setItem(KEY, "1") : localStorage.removeItem(KEY); } catch { /* ignore */ }
  window.dispatchEvent(new Event(EVENT));
}

export function useConsent() {
  const [consent, set] = useState(getConsent);
  useEffect(() => {
    const on = () => set(getConsent());
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  return consent;
}