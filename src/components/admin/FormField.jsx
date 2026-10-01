import React from "react";
import { Switch } from "@/components/ui/switch";
import FileField from "./FileField";

const input = "w-full rounded-[4px] border border-anthracite/20 bg-white px-3 py-2 text-[15px] focus:border-bordeaux outline-none";

// Ein Feld für Admin-Formulare. field: {key, label, type, options, accept, hint}
export default function FormField({ field, value, onChange }) {
  const { key, label, type = "text", options, accept, hint } = field;
  const id = `f-${key}`;
  let control;
  if (type === "textarea") control = <textarea id={id} rows={field.rows || 4} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={input} />;
  else if (type === "boolean") control = <Switch id={id} checked={!!value} onCheckedChange={onChange} />;
  else if (type === "select") control = (
    <select id={id} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={input}>
      <option value="">– bitte wählen –</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
  else if (type === "file") control = <FileField value={value} onChange={onChange} accept={accept} />;
  else if (type === "number") control = <input id={id} type="number" step="any" value={value ?? ""} onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))} className={input} />;
  else control = <input id={id} type={type} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={input} />;

  return (
    <div className={type === "boolean" ? "flex items-center justify-between gap-4 py-1" : ""}>
      <label htmlFor={id} className="block text-sm font-medium mb-1.5">{label}</label>
      {control}
      {hint && <p className="mt-1 text-xs text-stone">{hint}</p>}
    </div>
  );
}