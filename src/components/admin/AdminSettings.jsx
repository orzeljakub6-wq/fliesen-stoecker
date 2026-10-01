import React from "react";
import { Loader2 } from "lucide-react";
import FormField from "./FormField";
import { SETTINGS_GROUPS } from "./adminConfig";
import { useSettingsEditor } from "./useSettingsEditor";

const KEYS = SETTINGS_GROUPS.flatMap((g) => g.fields.map((f) => f.key));

export default function AdminSettings() {
  const { values, set, save, saving, ready } = useSettingsEditor();
  if (!ready) return <Loader2 className="h-5 w-5 animate-spin text-stone" />;
  return (
    <div>
      <h1 className="text-2xl md:text-3xl mb-6">Website-Einstellungen</h1>
      <div className="space-y-6">
        {SETTINGS_GROUPS.map((g) => (
          <section key={g.title} className="rounded-[4px] border border-anthracite/10 bg-white p-5 md:p-6">
            <h2 className="text-lg mb-4">{g.title}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {g.fields.map((f) => (
                <div key={f.key} className={f.type === "textarea" || f.type === "file" ? "md:col-span-2" : ""}>
                  <FormField field={f} value={values[f.key]} onChange={(v) => set(f.key, v)} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="sticky bottom-0 mt-6 py-4 bg-sand/95 backdrop-blur-sm flex justify-end">
        <button type="button" onClick={() => save(KEYS)} disabled={saving} className="btn-primary">{saving && <Loader2 className="h-4 w-4 animate-spin" />}Einstellungen speichern</button>
      </div>
    </div>
  );
}