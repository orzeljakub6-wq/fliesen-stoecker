import React, { useState } from "react";
import { Paperclip, X, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { ERROR_TEXT } from "./formOptions";

const MAX_FILES = 5;
const MAX_SIZE = 10 * 1024 * 1024;

export default function DetailsStep({ form, update, onUploading }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const onFiles = async (e) => {
    const input = e.target;
    const picked = Array.from(input.files || []);
    input.value = "";
    if (!picked.length) return;
    setError("");
    const room = MAX_FILES - form.attachments.length;
    const tooBig = picked.filter((f) => f.size > MAX_SIZE);
    const okType = picked.filter((f) => f.size <= MAX_SIZE && (f.type.startsWith("image/") || f.type === "application/pdf"));
    const files = okType.slice(0, Math.max(room, 0));
    const notes = [];
    if (tooBig.length) notes.push(`${tooBig.map((f) => f.name).join(", ")}: größer als 10 MB.`);
    if (okType.length > files.length) notes.push(`Maximal ${MAX_FILES} Dateien möglich.`);
    if (picked.length - tooBig.length > okType.length) notes.push("Erlaubt sind nur Bilder und PDF-Dateien.");
    if (!files.length) { setError(notes.join(" ")); return; }

    setUploading(true); onUploading?.(true);
    try {
      const uploaded = [];
      for (const file of files) {
        const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
        uploaded.push({ name: file.name, uri: file_uri });
      }
      update({ attachments: [...form.attachments, ...uploaded] });
      setError(notes.join(" "));
    } catch {
      setError(ERROR_TEXT);
    } finally {
      setUploading(false); onUploading?.(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <label htmlFor="lead-message" className="text-xs uppercase tracking-[0.16em] text-stone">Projektinformationen (optional)</label>
        <textarea id="lead-message" rows={5} value={form.message} onChange={(e) => update({ message: e.target.value })}
          placeholder="Größe des Raums, vorhandener Zustand, Wünsche zu Material oder Format …" className="field mt-2 resize-none" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-stone">Fotos oder Pläne (optional)</p>
        <p className="mt-1 text-xs text-stone">Bis zu {MAX_FILES} Dateien, Bilder oder PDF, je max. 10 MB.</p>
        <label className={`mt-3 inline-flex items-center gap-2 border border-anthracite/25 rounded-[4px] px-5 py-3 text-sm transition-colors focus-within:border-bordeaux ${form.attachments.length >= MAX_FILES ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-bordeaux"}`}>
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Paperclip className="h-4 w-4" strokeWidth={1.5} />}
          {uploading ? "Wird hochgeladen …" : "Dateien auswählen"}
          <input type="file" multiple accept="image/*,.pdf,application/pdf" className="sr-only" onChange={onFiles} disabled={uploading || form.attachments.length >= MAX_FILES} />
        </label>
        {error && <p role="alert" className="mt-3 text-sm text-[#B42318]">{error}</p>}
        {form.attachments.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {form.attachments.map((a) => (
              <li key={a.uri} className="inline-flex items-center gap-2 bg-sand rounded-[4px] px-3 py-1.5 text-xs">
                <span className="max-w-[200px] truncate">{a.name}</span>
                <button type="button" onClick={() => update({ attachments: form.attachments.filter((x) => x.uri !== a.uri) })} aria-label={`${a.name} entfernen`} className="p-0.5 hover:text-bordeaux"><X className="h-3.5 w-3.5" /></button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}