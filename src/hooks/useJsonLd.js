import { useEffect } from "react";
import { SITE_URL } from "@/lib/siteData";

// Fügt seitenbezogenes JSON-LD in den <head> ein und entfernt es beim Verlassen
export function useJsonLd(id, data) {
  const json = data ? JSON.stringify(data) : "";
  useEffect(() => {
    if (!json) return;
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.dataset.ld = id;
    el.textContent = json;
    document.head.appendChild(el);
    return () => el.remove();
  }, [id, json]);
}

export const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.label, item: SITE_URL + (it.to === "/" ? "/" : it.to) })),
});

export const AREA_SERVED = ["Recklinghausen", "Herne", "Gelsenkirchen", "Kreis Recklinghausen", "Ruhrgebiet"];