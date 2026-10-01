import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Loader2 } from "lucide-react";
import { useSettingsEditor } from "./useSettingsEditor";

const DOCS = [["impressum_markdown", "Impressum"], ["datenschutz_markdown", "Datenschutz"]];

export default function AdminLegal() {
  const { values, set, save, saving, ready } = useSettingsEditor();
  const [doc, setDoc] = useState(DOCS[0][0]);
  if (!ready) return <Loader2 className="h-5 w-5 animate-spin text-stone" />;
  return (
    <div>
      <h1 className="text-2xl md:text-3xl mb-6">Rechtliches</h1>
      <div className="flex gap-2 mb-4">
        {DOCS.map(([k, l]) => <button key={k} type="button" onClick={() => setDoc(k)} className={`rounded-[4px] px-4 py-2 text-sm font-medium ${doc === k ? "bg-anthracite text-bone" : "bg-white border border-anthracite/15"}`}>{l}</button>)}
      </div>
      <p className="mb-3 text-xs text-stone">Markdown: „## Überschrift“, „**fett**“, Zeilenumbruch mit zwei Leerzeichen am Zeilenende. Angaben in eckigen Klammern bitte ergänzen.</p>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={values[doc] || ""} onChange={(e) => set(doc, e.target.value)} aria-label="Markdown-Text" className="min-h-[520px] w-full rounded-[4px] border border-anthracite/20 bg-white p-4 font-mono text-sm outline-none focus:border-bordeaux" />
        <div className="min-h-[520px] rounded-[4px] border border-anthracite/10 bg-bone p-6 prose-basic overflow-auto"><ReactMarkdown>{values[doc] || ""}</ReactMarkdown></div>
      </div>
      <div className="mt-6 flex justify-end">
        <button type="button" onClick={() => save(DOCS.map(([k]) => k))} disabled={saving} className="btn-primary">{saving && <Loader2 className="h-4 w-4 animate-spin" />}Rechtstexte speichern</button>
      </div>
    </div>
  );
}