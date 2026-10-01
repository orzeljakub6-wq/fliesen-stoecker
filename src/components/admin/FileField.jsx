import React, { useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";

// Öffentlicher Upload für Website-Inhalte (Logo, Galerie, Team, Downloads)
export default function FileField({ value, onChange, accept = "image/*", preview = true }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true); setError("");
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      onChange(file_url);
    } catch {
      setError("Upload fehlgeschlagen. Bitte erneut versuchen.");
    } finally { setBusy(false); }
  };
  return (
    <div className="space-y-2">
      {preview && value && accept.startsWith("image") && <img src={value} alt="" className="h-24 w-auto rounded-[4px] border border-anthracite/10 bg-white object-contain" />}
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex items-center gap-2 border border-anthracite/25 rounded-[4px] px-4 py-2 text-sm cursor-pointer hover:border-bordeaux focus-within:border-bordeaux">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
          {busy ? "Wird hochgeladen …" : "Datei hochladen"}
          <input type="file" accept={accept} className="sr-only" onChange={onFile} disabled={busy} />
        </label>
        {value && <a href={value} target="_blank" rel="noopener noreferrer" className="text-xs text-stone underline truncate max-w-[220px]">Aktuelle Datei</a>}
      </div>
      {error && <p className="text-xs text-[#B42318]">{error}</p>}
    </div>
  );
}