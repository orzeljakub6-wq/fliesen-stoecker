import React, { useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { readConsent, saveConsent, CATEGORIES } from "@/lib/consent";
import CategoryBlock from "./CategoryBlock";
import { PREF_INTRO, PREF_SECTIONS, ALL, btnPrimary, btnSecondary } from "./consentTexts";

// Einstellungsfenster „Cookie-Einstellungen“ wie auf der Live-Website.
export default function CookiePreferences({ onClose }) {
  const [selected, setSelected] = useState(() => readConsent()?.categories || [CATEGORIES.necessary]);
  const toggle = (id, on) => setSelected((s) => (on ? [...s, id] : s.filter((c) => c !== id)));
  const done = (cats) => { saveConsent(cats); onClose(); };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#2d2d2a8c] p-2" role="dialog" aria-modal="true" aria-labelledby="cc-pref-title">
      <div className="flex max-h-[calc(100vh-1rem)] w-full max-w-[43rem] flex-col overflow-hidden rounded-[8px] bg-bone font-body text-anthracite shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#e3dfd5] px-6 py-4">
          <h2 id="cc-pref-title" className="font-body text-[1.05em] font-semibold">Cookie-Einstellungen</h2>
          <button type="button" onClick={onClose} aria-label="Schließen" className="rounded-[6px] border border-[#d9d4c9] bg-sand p-2 transition-colors hover:bg-anthracite hover:text-bone"><X className="h-4 w-4" /></button>
        </div>
        <div className="space-y-4 overflow-y-auto px-6 py-5 text-sm">
          <p className="text-[#5d5d57]">{PREF_INTRO}</p>
          {PREF_SECTIONS.map((sec) => (
            <CategoryBlock key={sec.id} section={sec} checked={sec.readOnly || selected.includes(sec.id)} onChange={(on) => toggle(sec.id, on)} />
          ))}
          <div>
            <h3 className="font-body text-[15px] font-semibold">Weitere Informationen</h3>
            <p className="mt-2 text-[#5d5d57]">Details finden Sie in unserer <Link to="/datenschutz" onClick={onClose} className="font-semibold text-bordeaux">Datenschutzerklärung</Link>.</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-[#e3dfd5] px-6 py-4 sm:flex-row sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row">
            <button type="button" onClick={() => done(ALL)} className={btnPrimary}>Alle akzeptieren</button>
            <button type="button" onClick={() => done([])} className={btnPrimary}>Nur notwendige</button>
          </div>
          <button type="button" onClick={() => done(selected)} className={btnSecondary}>Auswahl speichern</button>
        </div>
      </div>
    </div>
  );
}