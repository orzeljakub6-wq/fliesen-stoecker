import React from "react";
import { Link } from "react-router-dom";
import { setConsent, useConsent } from "@/lib/consent";

// Zwei-Klick-Lösung wie auf der Live-Website: externe Inhalte erst nach Zustimmung laden.
// Die Zustimmung wird gespeichert und lässt sich über „Cookie-Einstellungen“ im Footer widerrufen.
export default function ConsentGate({ text, buttonLabel, className = "", children }) {
  const consent = useConsent();
  if (consent) return children;
  return (
    <div className={`flex w-full flex-col items-center justify-center gap-4 rounded-[4px] border border-anthracite/10 p-6 text-center md:p-10 ${className}`}>
      <p className="max-w-sm text-[15px] text-stone">
        {text} Ihre Einwilligung wird gespeichert und lässt sich über „Cookie-Einstellungen“ widerrufen. Mehr in der <Link to="/datenschutz" className="underline underline-offset-4">Datenschutzerklärung</Link>.
      </p>
      <button type="button" onClick={() => setConsent(true)} className="btn-primary cursor-pointer">{buttonLabel}</button>
    </div>
  );
}