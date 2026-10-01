import React, { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const KEY = "fs-banner-closed";
const isClosed = () => { try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; } };

export function BannerBar({ s, onClose }) {
  return (
    <div role="status" className="bg-bordeaux text-bone">
      <div className="container-x flex items-start sm:items-center gap-3 py-3 text-sm">
        <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 min-w-0">
          {s.banner_headline && <span className="font-medium uppercase tracking-[0.14em] text-xs">{s.banner_headline}</span>}
          <span className="text-bone/90">{s.banner_text}</span>
          {s.banner_link && (
            <a href={s.banner_link} className="inline-flex items-center gap-1 underline underline-offset-4 sm:ml-auto shrink-0">
              {s.banner_link_text || "Mehr erfahren"} <ArrowRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
        {onClose && <button type="button" onClick={onClose} className="p-1 -m-1 text-bone/80 hover:text-bone" aria-label="Hinweis schließen"><X className="h-4 w-4" /></button>}
      </div>
    </div>
  );
}

export default function NewsBanner() {
  const s = useSiteSettings();
  const [closed, setClosed] = useState(isClosed);
  if (!s.banner_active || closed) return null;
  const close = () => { try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ } setClosed(true); };
  return <BannerBar s={s} onClose={close} />;
}