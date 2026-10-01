import React from "react";
import { ArrowUpRight, Box } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import ConsentGate from "./ConsentGate";

export default function TourEmbed() {
  const { tour_3d_url: src } = useSiteSettings();
  return (
    <div>
      <div className="aspect-[4/3] sm:aspect-video w-full overflow-hidden rounded-[4px] bg-anthracite flex">
        <ConsentGate dark icon={Box} className="w-full h-full" buttonLabel="Rundgang laden" text="Mit Klick auf ‚Rundgang laden‘ wird der virtuelle Rundgang von einem externen Server geladen.">
          <iframe src={src} title="Virtueller Rundgang durch die Fliesenausstellung von Fliesen Stöcker" className="h-full w-full border-0" allow="fullscreen; gyroscope; accelerometer" allowFullScreen />
        </ConsentGate>
      </div>
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="text-[15px] text-bone/75">Tipp: Mit den Pfeilen im Bild bewegen Sie sich von Raum zu Raum.</p>
        <a href={src} target="_blank" rel="noopener noreferrer" className="btn-primary">Virtuellen Rundgang starten <ArrowUpRight className="h-4 w-4" /></a>
      </div>
    </div>
  );
}