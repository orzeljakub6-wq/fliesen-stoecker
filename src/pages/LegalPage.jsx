import React from "react";
import ReactMarkdown from "react-markdown";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import PageHero from "@/components/ui/PageHero";

const META = {
  impressum: { title: "Impressum", field: "impressum_markdown", seo: "Impressum | Fliesen Stöcker", desc: "Impressum von Fliesen Stöcker, Recklinghausen." },
  datenschutz: { title: "Datenschutzerklärung", field: "datenschutz_markdown", seo: "Datenschutz | Fliesen Stöcker", desc: "Datenschutzerklärung von Fliesen Stöcker, Recklinghausen." },
};

export default function LegalPage({ kind }) {
  const m = META[kind];
  usePageMeta(m.seo, m.desc);
  const s = useSiteSettings();
  return (
    <>
      <PageHero label="Rechtliches" title={m.title} compact />
      <section className="section">
        <div className="container-x max-w-3xl prose-basic">
          <ReactMarkdown>{s[m.field]}</ReactMarkdown>
        </div>
      </section>
    </>
  );
}