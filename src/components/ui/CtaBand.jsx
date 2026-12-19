import React from "react";
import { Link } from "react-router-dom";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { telHref } from "@/lib/siteData";

// Abschlussband wie auf der Live-Website: Anfrage-Button + Telefonnummer.
export default function CtaBand({
  title = "Sprechen wir über Ihr Projekt.",
  text = "Unverbindlich anfragen – wir melden uns persönlich und besprechen die nächsten Schritte, gern auch direkt in unserer Ausstellung.",
  primaryLabel = "Projekt anfragen",
  primaryTo = "/kontakt#anfrage",
}) {
  const s = useSiteSettings();
  return (
    <section className="bg-bordeaux text-bone">
      <div className="container-x grid gap-8 py-16 md:py-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <h2 className="text-3xl md:text-4xl">{title}</h2>
          {text && <p className="text-bone/85 mt-4 max-w-2xl text-lg">{text}</p>}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
          <Link to={primaryTo} className="btn-light">{primaryLabel}</Link>
          <a href={telHref(s.phone)} className="btn-ghost-light">{s.phone}</a>
        </div>
      </div>
    </section>
  );
}