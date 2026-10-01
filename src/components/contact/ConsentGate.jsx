import React, { useState } from "react";
import { Link } from "react-router-dom";
import { setConsent, useConsent } from "@/lib/consent";

// Zwei-Klick-Lösung: externe Inhalte erst nach Zustimmung laden
export default function ConsentGate({ icon: Icon, text, buttonLabel, dark = false, className = "", children }) {
  const stored = useConsent();
  const [once, setOnce] = useState(false);
  const [always, setAlways] = useState(false);
  if (stored || once) return children;

  const load = () => { if (always) setConsent(true); setOnce(true); };
  return (
    <div className={`flex flex-col items-center justify-center text-center gap-4 p-6 md:p-10 rounded-[4px] ${dark ? "bg-bone/5 border border-bone/15 text-bone" : "bg-sand border border-anthracite/10"} ${className}`}>
      <Icon className={`h-8 w-8 ${dark ? "text-bone/80" : "text-bordeaux"}`} strokeWidth={1.5} />
      <p className={`max-w-sm text-[15px] ${dark ? "text-bone/80" : "text-stone"}`}>
        {text} Mehr in der <Link to="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung</Link>.
      </p>
      <button type="button" onClick={load} className={dark ? "btn-light" : "btn-primary"}>{buttonLabel}</button>
      <label className={`flex items-center gap-2 text-sm cursor-pointer ${dark ? "text-bone/75" : "text-stone"}`}>
        <input type="checkbox" checked={always} onChange={(e) => setAlways(e.target.checked)} className="h-4 w-4 accent-[#6B1D23]" />
        Immer laden
      </label>
    </div>
  );
}