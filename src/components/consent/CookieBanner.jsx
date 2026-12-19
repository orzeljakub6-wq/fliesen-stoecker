import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { saveConsent, useConsentState, useOpenCookieSettings, CATEGORIES } from "@/lib/consent";
import { applyAdsConsent } from "@/lib/googleAds";
import CookiePreferences from "./CookiePreferences";
import { BANNER_TEXT, ALL, btnPrimary, btnSecondary } from "./consentTexts";

// Einwilligungsbanner wie auf der Live-Website (Box unten links, gleichwertige Buttons).
export default function CookieBanner() {
  const consent = useConsentState();
  const [prefsOpen, setPrefsOpen] = useState(false);
  const openPrefs = useCallback(() => setPrefsOpen(true), []);
  useOpenCookieSettings(openPrefs);

  useEffect(() => {
    applyAdsConsent(!!consent?.categories?.includes(CATEGORIES.advertising));
  }, [consent]);

  if (prefsOpen) return <CookiePreferences onClose={() => setPrefsOpen(false)} />;
  if (consent) return null;

  return (
    <div role="dialog" aria-labelledby="cc-title" aria-describedby="cc-desc" className="fixed bottom-2 left-2 right-2 z-[9999] flex max-w-[24rem] flex-col overflow-hidden rounded-[8px] bg-bone font-body text-anthracite shadow-[0_0.625em_1.875em_rgba(0,0,0,0.25)] sm:bottom-4 sm:left-4 sm:right-auto">
      <div className="px-5 pt-5">
        <h2 id="cc-title" className="font-body text-[1.05em] font-semibold">Ihre Privatsphäre</h2>
        <p id="cc-desc" className="mt-4 text-[0.9em] leading-relaxed text-[#5d5d57]">{BANNER_TEXT}</p>
      </div>
      <div className="flex flex-col gap-2 px-5 pt-5 pb-5">
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => saveConsent(ALL)} className={btnPrimary}>Alle akzeptieren</button>
          <button type="button" onClick={() => saveConsent([])} className={btnPrimary}>Nur notwendige</button>
        </div>
        <button type="button" onClick={openPrefs} className={btnSecondary}>Einstellungen</button>
      </div>
      <div className="flex gap-5 border-t border-[#e3dfd5] bg-sand px-5 py-3 text-[0.8em] font-semibold text-[#5d5d57]">
        <Link to="/datenschutz" className="hover:text-anthracite">Datenschutz</Link>
        <Link to="/impressum" className="hover:text-anthracite">Impressum</Link>
      </div>
    </div>
  );
}