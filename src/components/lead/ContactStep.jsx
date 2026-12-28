import React from "react";
import { Link } from "react-router-dom";

const FIELDS = [
  ["first_name", "Vorname", "text", "given-name", true],
  ["last_name", "Nachname", "text", "family-name", true],
  ["email", "E-Mail", "email", "email", true],
  ["phone", "Telefon", "tel", "tel", true],
  ["zip", "PLZ", "text", "postal-code", false],
  ["city", "Ort", "text", "address-level2", false],
];

export default function ContactStep({ form, update, errors, touched, onBlur }) {
  const show = (k) => touched[k] && errors[k];
  return (
    <div>
      <p className="text-xs text-stone mb-6">Pflichtfelder sind mit * markiert.</p>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
        {FIELDS.map(([key, label, type, ac, req]) => (
          <div key={key}>
            <label htmlFor={`lead-${key}`} className="text-xs uppercase tracking-[0.16em] text-stone">{label}{req ? " *" : ""}</label>
            <input id={`lead-${key}`} name={key} type={type} autoComplete={ac} required={req} maxLength={key === "email" ? 200 : key === "phone" ? 50 : 60} inputMode={key === "zip" ? "numeric" : undefined}
              value={form[key]} onChange={(e) => update({ [key]: e.target.value })} onBlur={() => onBlur(key)}
              aria-invalid={show(key) ? "true" : "false"} aria-describedby={show(key) ? `lead-${key}-err` : undefined} className="field mt-1" />
            {show(key) && <p id={`lead-${key}-err`} className="mt-1.5 text-xs text-[#B42318]">{errors[key]}</p>}
          </div>
        ))}
      </div>
      <label className="mt-8 flex items-start gap-3 text-sm text-stone cursor-pointer">
        <input type="checkbox" checked={form.privacy_accepted} onChange={(e) => { update({ privacy_accepted: e.target.checked }); onBlur("privacy_accepted"); }}
          className="mt-1 h-4 w-4 shrink-0 accent-[#6B1D23]" aria-invalid={show("privacy_accepted") ? "true" : "false"} />
        <span>Ich bin damit einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage gespeichert und verwendet werden. Die Daten werden nicht an Dritte weitergegeben. Weitere Informationen in der <Link to="/datenschutz" className="underline underline-offset-4 hover:text-bordeaux">Datenschutzerklärung</Link>. *</span>
      </label>
      {show("privacy_accepted") && <p className="mt-1.5 ml-7 text-xs text-[#B42318]">{errors.privacy_accepted}</p>}
    </div>
  );
}