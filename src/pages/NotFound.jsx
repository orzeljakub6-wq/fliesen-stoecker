import React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Seite nicht gefunden | Fliesen Stöcker", "Die angeforderte Seite wurde nicht gefunden.");
  return (
    <section className="section">
      <div className="container-x max-w-2xl py-10 md:py-20">
        <span className="label-caps">Fehler 404</span>
        <h1 className="mt-4 text-4xl md:text-5xl">Diese Seite gibt es leider nicht.</h1>
        <p className="mt-5 text-lg text-stone">Vielleicht hat sich die Adresse geändert. Auf der Startseite finden Sie alle Bereiche im Überblick.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link to="/" className="btn-primary">Zur Startseite</Link>
          <Link to="/kontakt" className="btn-outline">Kontakt</Link>
        </div>
      </div>
    </section>
  );
}