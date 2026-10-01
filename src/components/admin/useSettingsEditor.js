import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { useSiteSettingsRecord } from "@/hooks/useSiteSettings";
import { toast } from "@/components/ui/use-toast";

// Lädt den SiteSettings-Datensatz in ein lokales Formular und speichert Änderungen
export function useSettingsEditor() {
  const { data } = useSiteSettingsRecord();
  const record = data?.[0];
  const qc = useQueryClient();
  const [values, setValues] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (record && !values) setValues(record); }, [record, values]);

  const set = (key, v) => setValues((s) => ({ ...s, [key]: v }));
  const save = async (keys) => {
    setSaving(true);
    const patch = Object.fromEntries(keys.map((k) => [k, values[k] ?? ""]));
    try {
      await base44.entities.SiteSettings.update(record.id, patch);
      await qc.invalidateQueries({ queryKey: ["site-settings"] });
      toast({ title: "Änderungen gespeichert", description: "Die Website zeigt die neuen Angaben ab sofort an." });
    } catch (e) {
      toast({ title: "Speichern fehlgeschlagen", description: e.message, variant: "destructive" });
    } finally { setSaving(false); }
  };
  return { values, set, save, saving, ready: !!values };
}