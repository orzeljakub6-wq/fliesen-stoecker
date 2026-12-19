import React from "react";
import ReactMarkdown from "react-markdown";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const META = {
  impressum: { title: "Impressum", field: "impressum_markdown", seo: "Impressum | Fliesen Stöcker", desc: "Impressum von Fliesen Stöcker, Recklinghausen." },
  datenschutz: { title: "Datenschutzerklärung", field: "datenschutz_markdown", seo: "Datenschutz | Fliesen Stöcker", desc: "Datenschutzerklärung von Fliesen Stöcker, Recklinghausen." },
};

// Rechtliche Seiten im schlichten Aufbau der Live-Website (ohne Bildkopf).
export default function LegalPage({ kind }) {
  const m = META[kind];
  usePageMeta(m.seo, m.desc);
  const s = useSiteSettings();
  return (
    <>
      <header className="container-x pt-14 pb-4 md:pt-20">
        <h1 className="text-3xl md:text-5xl">{m.title}</h1>
      </header>
      <div className="container-x pb-20 md:pb-28">
        <div className="prose-basic max-w-3xl">
          <ReactMarkdown>{s[m.field]}</ReactMarkdown>
        </div>
      </div>
    </>
  );
}