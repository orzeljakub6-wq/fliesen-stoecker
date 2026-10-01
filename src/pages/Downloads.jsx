import React from "react";
import { useQuery } from "@tanstack/react-query";
import { FileText, Download as DownloadIcon } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useJsonLd, breadcrumbLd } from "@/hooks/useJsonLd";
import PageHero from "@/components/ui/PageHero";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import Reveal from "@/components/ui/Reveal";
import CtaBand from "@/components/ui/CtaBand";
import { IMG } from "@/lib/siteData";

const CRUMBS = [{ label: "Home", to: "/" }, { label: "Downloads", to: "/downloads" }];

export default function Downloads() {
  usePageMeta("Downloads – Pflege- & Reinigungshinweise | Fliesen Stöcker Recklinghausen", "Pflege- und Reinigungshinweise für Fliesen, Naturstein und Feinsteinzeug als PDF – vom Fliesenleger-Meisterbetrieb Fliesen Stöcker aus Recklinghausen. Zum Herunterladen.");
  useJsonLd("breadcrumb", breadcrumbLd(CRUMBS));
  const { data: files = [], isLoading } = useQuery({
    queryKey: ["downloads"],
    queryFn: () => base44.entities.Download.filter({ visible: true }, "sort_order", 50),
  });
  return (
    <>
      <PageHero image={IMG.material} alt="Materialmuster" label="Downloads" title="Pflege- und Reinigungshinweise." text="Hinweise zu Wand- und Bodenbelägen aus verschiedenen Materialien – als PDF zum Herunterladen." compact breadcrumb={<PageBreadcrumb items={CRUMBS} />} />
      <section className="section">
        <div className="container-x max-w-4xl">
          {isLoading ? (
            <p className="text-stone">Downloads werden geladen …</p>
          ) : files.length > 0 ? (
            <ul className="divide-y divide-anthracite/10 border-y border-anthracite/10">
              {files.map((f) => (
                <li key={f.id}>
                  <a href={f.file_url} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-5 py-6 hover:text-bordeaux transition-colors">
                    <FileText className="h-6 w-6 shrink-0 text-bordeaux mt-0.5" strokeWidth={1.5} />
                    <span className="flex-1 min-w-0">
                      {f.category && <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-stone">{f.category}</span>}
                      <span className="block font-semibold text-lg">{f.title}</span>
                      {f.description && <span className="block text-[15px] text-stone mt-1">{f.description}</span>}
                    </span>
                    <DownloadIcon className="h-5 w-5 shrink-0 mt-1 text-stone group-hover:text-bordeaux" strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal className="rounded-[4px] border border-anthracite/10 bg-sand p-10 md:p-14 text-center">
              <FileText className="h-7 w-7 text-bordeaux mx-auto" strokeWidth={1.5} />
              <p className="mt-4 text-xl font-semibold">Downloads folgen in Kürze.</p>
              <p className="mt-2 text-[15px] text-stone max-w-md mx-auto">Broschüren und Informationsblätter stellen wir hier in Kürze bereit. Gern senden wir Ihnen Unterlagen auch direkt zu.</p>
            </Reveal>
          )}
        </div>
      </section>
      <CtaBand title="Fragen zu Materialien oder Pflege?" text="Wir beraten Sie gern persönlich – in der Ausstellung oder telefonisch." />
    </>
  );
}