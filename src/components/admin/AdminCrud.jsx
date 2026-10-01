import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Loader2, EyeOff } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/components/ui/use-toast";
import FormField from "./FormField";
import { CRUD_CONFIG } from "./adminConfig";

export default function AdminCrud({ kind }) {
  const cfg = CRUD_CONFIG[kind];
  const qc = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["admin", cfg.entity],
    queryFn: () => base44.entities[cfg.entity].list(cfg.sort, 200),
  });

  const refresh = () => qc.invalidateQueries();
  const missing = editing ? cfg.required.filter((k) => editing[k] === undefined || editing[k] === null || editing[k] === "") : [];

  const save = async () => {
    setSaving(true);
    const { id, created_date, updated_date, created_by_id, created_by, ...data } = editing;
    if (data.rating) data.rating = Number(data.rating);
    try {
      if (id) await base44.entities[cfg.entity].update(id, data);
      else await base44.entities[cfg.entity].create(data);
      toast({ title: "Gespeichert" });
      setEditing(null);
      refresh();
    } catch (e) {
      toast({ title: "Speichern fehlgeschlagen", description: e.message, variant: "destructive" });
    } finally { setSaving(false); }
  };

  const remove = async (r) => {
    if (!window.confirm("Diesen Eintrag wirklich löschen?")) return;
    await base44.entities[cfg.entity].delete(r.id);
    toast({ title: "Gelöscht" });
    refresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl md:text-3xl">{cfg.title}</h1>
        <button type="button" onClick={() => setEditing({ ...cfg.defaults })} className="btn-primary !py-2.5 !px-4"><Plus className="h-4 w-4" />Neu</button>
      </div>
      {cfg.emptyHint && <p className="mb-4 text-sm text-stone">{cfg.emptyHint}</p>}
      {isLoading ? <Loader2 className="h-5 w-5 animate-spin text-stone" /> : rows.length === 0 ? (
        <p className="rounded-[4px] border border-anthracite/10 bg-white p-8 text-center text-stone">Noch keine Einträge.</p>
      ) : (
        <ul className="divide-y divide-anthracite/10 rounded-[4px] border border-anthracite/10 bg-white">
          {rows.map((r) => {
            const [main, sub] = cfg.summary(r);
            return (
              <li key={r.id} className="flex items-center gap-4 p-4">
                {cfg.image && (r[cfg.image] ? <img src={r[cfg.image]} alt="" className="h-14 w-14 rounded-[4px] object-cover bg-sand shrink-0" /> : <div className="h-14 w-14 rounded-[4px] bg-sand shrink-0" />)}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate flex items-center gap-2">{main}{r.visible === false && <EyeOff className="h-3.5 w-3.5 text-stone" aria-label="Ausgeblendet" />}</p>
                  {sub && <p className="text-sm text-stone truncate">{sub}</p>}
                </div>
                <button type="button" onClick={() => setEditing({ ...r, rating: r.rating ? String(r.rating) : r.rating })} className="p-2 hover:text-bordeaux" aria-label="Bearbeiten"><Pencil className="h-4 w-4" /></button>
                <button type="button" onClick={() => remove(r)} className="p-2 hover:text-[#B42318]" aria-label="Löschen"><Trash2 className="h-4 w-4" /></button>
              </li>
            );
          })}
        </ul>
      )}

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto bg-bone">
          <DialogHeader><DialogTitle>{editing?.id ? "Eintrag bearbeiten" : "Neuer Eintrag"}</DialogTitle></DialogHeader>
          {editing && (
            <div className="space-y-4">
              {cfg.fields.map((f) => <FormField key={f.key} field={f} value={editing[f.key]} onChange={(v) => setEditing((e) => ({ ...e, [f.key]: v }))} />)}
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setEditing(null)} className="btn-outline !py-2.5">Abbrechen</button>
                <button type="button" onClick={save} disabled={saving || missing.length > 0} className="btn-primary !py-2.5 disabled:opacity-40">
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}Speichern
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}