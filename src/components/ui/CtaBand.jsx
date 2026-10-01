import React from "react";
import { Link } from "react-router-dom";
import Reveal from "@/components/ui/Reveal";

export default function CtaBand({
  title = "Sprechen wir über Ihr Projekt.",
  text = "Unverbindlich anfragen – wir melden uns persönlich und besprechen die nächsten Schritte, gern auch direkt in unserer Ausstellung.",
  primary = { label: "Projekt anfragen", to: "/kontakt#anfrage" },
  secondary = { label: "Ausstellung entdecken", to: "/ausstellung" },
}) {
  return (
    <section className="bg-bordeaux text-bone">
      <Reveal className="container-x py-16 md:py-20 grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <h2 className="text-3xl md:text-4xl">{title}</h2>
          <p className="mt-4 max-w-2xl text-bone/85 text-lg">{text}</p>
        </div>
        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:justify-end gap-3">
          <Link to={primary.to} className="btn-light">{primary.label}</Link>
          {secondary && <Link to={secondary.to} className="btn-ghost-light">{secondary.label}</Link>}
        </div>
      </Reveal>
    </section>
  );
}