import React from "react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

export default function DetailsStep({ form, update }) {
  const { email } = useSiteSettings();
  return (
    <div className="space-y-8">
      <div>
        <label htmlFor="lead-message" className="text-xs uppercase tracking-[0.16em] text-stone">Projektinformationen (optional)</label>
        <textarea id="lead-message" rows={5} maxLength={4000} value={form.message} onChange={(e) => update({ message: e.target.value })}
          placeholder="Größe des Raums, vorhandener Zustand, Wünsche zu Material oder Format …" className="field mt-2 resize-none" />
      </div>
      <p className="text-sm text-stone">
        Fotos oder Pläne schicken Sie uns gern per E-Mail an <a href={`mailto:${email}`} className="underline underline-offset-4 hover:text-bordeaux">{email}</a>.
      </p>
    </div>
  );
}
