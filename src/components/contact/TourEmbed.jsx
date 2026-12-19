import React, { useState } from "react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

// Virtueller Rundgang wie auf der Live-Website: lädt erst nach Klick auf „Rundgang starten“.
export default function TourEmbed() {
  const { tour_3d_url: src } = useSiteSettings();
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="bg-anthracite/60 border-bone/15 aspect-[3/4] w-full overflow-hidden rounded-[4px] border sm:aspect-video">
        {open ? (
          <iframe src={src} title="Virtueller Rundgang durch die Fliesenausstellung von Fliesen Stöcker" className="h-full w-full border-0" allow="fullscreen; gyroscope; accelerometer" allowFullScreen />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="text-bone/80 max-w-md text-[15px]">Der Rundgang wird von unserer eigenen Website geladen. Es werden keine Daten an Dritte übertragen.</p>
            <button type="button" onClick={() => setOpen(true)} className="btn-light">Rundgang starten</button>
          </div>
        )}
      </div>
      <p className="text-bone/75 mt-5 text-[15px]">Tipp: Mit den Pfeilen im Bild bewegen Sie sich von Raum zu Raum.</p>
    </div>
  );
}