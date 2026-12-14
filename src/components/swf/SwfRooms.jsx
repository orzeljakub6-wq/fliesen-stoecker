import React from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { SWF_ROOMS } from "@/lib/swfContent";
import SwfRoomTile from "./SwfRoomTile";

// Spaltenbreiten auf Desktop entsprechen den Seitenverhältnissen der Bilder,
// dadurch stehen alle vier Fotos in voller Höhe nebeneinander, ohne Beschnitt.
export default function SwfRooms() {
  return (
    <section className="section bg-sand">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            label="Einsatzbereiche"
            title="Für jeden Raum die passende Fliese"
            text="Ob Wohnzimmer, Bad, Küche oder Terrasse: Lassen Sie sich von den Räumen inspirieren."
          />
        </Reveal>
        <div className="mt-12 md:mt-16 grid grid-cols-2 items-start gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-[minmax(0,0.7143fr)_minmax(0,0.707fr)_minmax(0,1.4fr)_minmax(0,1.4145fr)]">
          {SWF_ROOMS.map((room, i) => (
            <Reveal key={room.name} delay={i * 0.08} className={room.wide ? "col-span-2 sm:col-span-1" : ""}>
              <SwfRoomTile room={room} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}