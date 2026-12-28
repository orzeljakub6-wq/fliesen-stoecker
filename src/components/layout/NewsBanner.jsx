import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useConsentState } from "@/lib/consent";

// Aktueller Hinweis (Popup). Der Text wird auf dem Server unter /verwaltung/ gepflegt;
// /verwaltung/banner.php liefert { banner: { headline, text, link, linkText, version } | null }.
const ENDPOINT = "/verwaltung/banner.php";
const KEY = "fs-banner-closed";

const closedVersion = () => { try { return sessionStorage.getItem(KEY); } catch { return null; } };

export default function NewsBanner() {
  const consentDecided = Boolean(useConsentState());
  const [banner, setBanner] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    const abort = new AbortController();
    fetch(ENDPOINT, { cache: "no-store", signal: abort.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => { const b = data?.banner; if (b && b.version !== closedVersion()) setBanner(b); })
      .catch(() => {}); // kein Hinweis erreichbar → nichts anzeigen
    return () => abort.abort();
  }, []);

  // Erst nach der Cookie-Entscheidung öffnen, damit sich beide Fenster nicht überlagern.
  const visible = Boolean(banner) && consentDecided;
  useEffect(() => {
    if (visible && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [visible]);

  if (!visible) return null;
  const close = () => {
    try { sessionStorage.setItem(KEY, banner.version); } catch { /* ignore */ }
    setBanner(null);
  };
  const external = /^https?:/i.test(banner.link || "");

  return (
    <dialog ref={dialog} onCancel={close} aria-labelledby="hinweis-titel"
      className="relative m-auto max-h-[85vh] w-[min(92vw,34rem)] overflow-y-auto rounded-[4px] bg-bone p-7 text-anthracite backdrop:bg-anthracite/70 sm:p-10">
      <button type="button" onClick={close} className="absolute right-4 top-4 p-1 text-stone hover:text-bordeaux" aria-label="Hinweis schließen"><X className="h-5 w-5" /></button>
      <p className="label-caps">Aktueller Hinweis</p>
      <h2 id="hinweis-titel" className="mt-4 pr-8 text-2xl break-words sm:text-3xl">{banner.headline || "Hinweis"}</h2>
      <p className="mt-4 whitespace-pre-line break-words text-stone">{banner.text}</p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        {banner.link && (
          <a href={banner.link} onClick={close} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn-primary">{banner.linkText || "Mehr erfahren"}</a>
        )}
        <button type="button" onClick={close} className="btn-primary cursor-pointer">{banner.link ? "Schließen" : "Verstanden"}</button>
      </div>
    </dialog>
  );
}
