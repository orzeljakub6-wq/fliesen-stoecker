import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { submitProjectRequest } from "@/lib/contactApi";
import { trackContactConversion } from "@/lib/googleAds";

const FAIL = "Ihre Nachricht konnte leider nicht gesendet werden. Bitte rufen Sie uns an oder schreiben Sie eine E-Mail.";
const label = "text-stone text-xs tracking-[0.16em] uppercase";

function validate(d) {
  if (d.name.length < 2) return "Bitte geben Sie Ihren Namen an.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return "Bitte geben Sie eine gültige E-Mail-Adresse an.";
  if (d.message.length < 10) return "Bitte beschreiben Sie Ihr Anliegen kurz.";
  return null;
}

// Kontaktformular wie auf der Live-Website. Anfragen landen als Projektanfrage und lösen die E-Mail-Benachrichtigung aus.
export default function ContactForm() {
  const [state, setState] = useState({ status: "idle" });
  const lock = useRef(false);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form).entries());
    const d = { name: (f.name || "").trim(), email: (f.email || "").trim(), phone: (f.phone || "").trim(), message: (f.message || "").trim() };
    const error = validate(d);
    if (error) return setState({ status: "error", message: error });
    if (f.website) return setState({ status: "success" });
    if (lock.current) return;
    lock.current = true;
    setState({ status: "sending" });
    try {
      await submitProjectRequest({ category: "Kontaktanfrage", first_name: d.name, last_name: "", email: d.email, phone: d.phone, message: d.message, source_page: "/kontakt" });
      form.reset();
      trackContactConversion();
      setState({ status: "success" });
    } catch {
      setState({ status: "error", message: FAIL });
    } finally {
      lock.current = false;
    }
  };

  return (
    <form onSubmit={submit} className="space-y-7 rounded-[4px] border border-anthracite/10 bg-bone p-6 md:p-10">
      <div className="grid gap-7 md:grid-cols-2">
        <div><label htmlFor="contact-name" className={label}>Name</label><input id="contact-name" name="name" type="text" autoComplete="name" required minLength={2} className="field mt-1" /></div>
        <div><label htmlFor="contact-phone" className={label}>Telefon (optional)</label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" className="field mt-1" /></div>
      </div>
      <div><label htmlFor="contact-email" className={label}>E-Mail</label><input id="contact-email" name="email" type="email" autoComplete="email" required className="field mt-1" /></div>
      <div><label htmlFor="contact-message" className={label}>Ihr Anliegen</label><textarea id="contact-message" name="message" rows={6} required minLength={10} className="field mt-1 resize-none" /></div>
      <div aria-hidden="true" className="sr-only"><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
      <p className="text-xs text-stone">Mit dem Absenden verarbeiten wir Ihre Angaben zur Bearbeitung der Anfrage. Details in der <Link to="/datenschutz" className="text-bordeaux underline underline-offset-2">Datenschutzerklärung</Link>.</p>
      <button type="submit" disabled={state.status === "sending"} className="btn-primary disabled:opacity-60">{state.status === "sending" ? "Wird gesendet …" : "Anfrage senden"}</button>
      <p role="status" aria-live="polite" className={state.status === "error" ? "text-[#B42318]" : "text-anthracite"}>
        {state.status === "success" && "Vielen Dank! Ihre Nachricht ist eingegangen. Wir melden uns so bald wie möglich."}
        {state.status === "error" && state.message}
      </p>
    </form>
  );
}