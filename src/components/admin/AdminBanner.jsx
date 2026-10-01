import React from "react";
import { Loader2 } from "lucide-react";
import { BannerBar } from "@/components/layout/NewsBanner";
import FormField from "./FormField";
import { useSettingsEditor } from "./useSettingsEditor";

const FIELDS = [
  { key: "banner_active", label: "Banner anzeigen", type: "boolean" },
  { key: "banner_headline", label: "Headline (optional)" },
  { key: "banner_text", label: "Text", type: "textarea", rows: 2 },
  { key: "banner_link", label: "Link (optional)", hint: "z. B. /ausstellung oder https://…" },
  { key: "banner_link_text", label: "Linktext", hint: "Standard: „Mehr erfahren“" },
];

export default function AdminBanner() {
  const { values, set, save, saving, ready } = useSettingsEditor();
  if (!ready) return <Loader2 className="h-5 w-5 animate-spin text-stone" />;
  return (
    <div>
      <h1 className="text-2xl md:text-3xl mb-6">Newsbanner</h1>
      <div className="rounded-[4px] border border-anthracite/10 bg-white p-5 md:p-6 space-y-4">
        {FIELDS.map((f) => <FormField key={f.key} field={f} value={values[f.key]} onChange={(v) => set(f.key, v)} />)}
      </div>
      <p className="mt-6 mb-2 text-sm font-medium">Vorschau {values.banner_active ? "" : "(aktuell ausgeschaltet)"}</p>
      <div className={`rounded-[4px] overflow-hidden ${values.banner_active ? "" : "opacity-50"}`}><BannerBar s={values} /></div>
      <div className="mt-6 flex justify-end">
        <button type="button" onClick={() => save(FIELDS.map((f) => f.key))} disabled={saving} className="btn-primary">{saving && <Loader2 className="h-4 w-4 animate-spin" />}Banner speichern</button>
      </div>
    </div>
  );
}