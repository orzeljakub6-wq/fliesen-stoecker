import React, { useState } from "react";
import { ArrowLeft, Paperclip, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { toast } from "@/components/ui/use-toast";
import { STATUS } from "./StatusBadge";

export default function RequestDetail({ request, onBack, onSaved }) {
  const [status, setStatus] = useState(request.status || "neu");
  const [note, setNote] = useState(request.internal_note || "");
  const [saving, setSaving] = useState(false);
  const r = request;

  const openFile = async (uri) => {
    const { signed_url } = await base44.integrations.Core.CreateFileSignedUrl({ file_uri: uri, expires_in: 600 });
    window.open(signed_url, "_blank", "noopener");
  };
  const save = async () => {
    setSaving(true);
    await base44.entities.ProjectRequest.update(r.id, { status, internal_note: note });
    setSaving(false);
    toast({ title: "Anfrage aktualisiert" });
    onSaved();
  };
  const rows = [
    ["Eingang", new Date(r.created_date).toLocaleString("de-DE")], ["Kategorie", r.category], ["Vorhaben", r.project_type],
    ["Projektstand", r.stage], ["Zeitraum", r.timeframe], ["PLZ / Ort", [r.zip, r.city].filter(Boolean).join(" ")], ["Seite", r.source_page],
  ];

  return (
    <div>
      <button type="button" onClick={onBack} className="text-link mb-6"><ArrowLeft className="h-4 w-4" />Alle Anfragen</button>
      <h1 className="text-2xl md:text-3xl">{r.first_name} {r.last_name}</h1>
      <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
        <a href={`mailto:${r.email}`} className="text-bordeaux underline underline-offset-4">{r.email}</a>
        <a href={`tel:${r.phone}`} className="text-bordeaux underline underline-offset-4">{r.phone}</a>
      </p>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <dl className="rounded-[4px] border border-anthracite/10 bg-white divide-y divide-anthracite/10">
            {rows.map(([k, v]) => <div key={k} className="grid grid-cols-3 gap-4 px-5 py-3 text-[15px]"><dt className="text-stone">{k}</dt><dd className="col-span-2">{v || "–"}</dd></div>)}
          </dl>
          <div className="rounded-[4px] border border-anthracite/10 bg-white p-5">
            <h2 className="text-base mb-2">Projektbeschreibung</h2>
            <p className="whitespace-pre-line text-[15px] text-stone">{r.message || "–"}</p>
          </div>
          <div className="rounded-[4px] border border-anthracite/10 bg-white p-5">
            <h2 className="text-base mb-3">Anhänge</h2>
            {r.attachments?.length ? (
              <ul className="space-y-2">{r.attachments.map((a) => (
                <li key={a.uri}><button type="button" onClick={() => openFile(a.uri)} className="inline-flex items-center gap-2 text-[15px] text-bordeaux hover:underline"><Paperclip className="h-4 w-4" />{a.name}</button></li>
              ))}</ul>
            ) : <p className="text-[15px] text-stone">Keine Anhänge</p>}
          </div>
        </div>
        <div className="rounded-[4px] border border-anthracite/10 bg-white p-5 space-y-4 h-fit">
          <div>
            <label htmlFor="req-status" className="block text-sm font-medium mb-1.5">Status</label>
            <select id="req-status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-full rounded-[4px] border border-anthracite/20 bg-white px-3 py-2">
              {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="req-note" className="block text-sm font-medium mb-1.5">Interne Notiz</label>
            <textarea id="req-note" rows={6} value={note} onChange={(e) => setNote(e.target.value)} className="w-full rounded-[4px] border border-anthracite/20 bg-white px-3 py-2 text-[15px]" />
          </div>
          <button type="button" onClick={save} disabled={saving} className="btn-primary w-full">{saving && <Loader2 className="h-4 w-4 animate-spin" />}Speichern</button>
        </div>
      </div>
    </div>
  );
}