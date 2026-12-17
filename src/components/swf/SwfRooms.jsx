import React from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { SWF_ROOMS } from "@/lib/swfContent";
import SwfRoomTile from "./SwfRoomTile";

export default function SwfRooms() {
  return (
    <section className="section bg-anthracite-warm text-bone">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            light
            label="Einsatzbereiche"
            title="Für jeden Raum die passende Fliese"
            text="Ob Wohnzimmer, Bad, Küche oder Terrasse: Lassen Sie sich von den Räumen inspirieren."
          />
        </Reveal>
        <div className="mt-10 md:mt-12 grid grid-cols-2 items-end gap-x-4 gap-y-8 md:gap-x-5 lg:grid-cols-4">
          {SWF_ROOMS.map((room, i) => (
            <Reveal key={room.name} delay={i * 0.08}>
              <SwfRoomTile room={room} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}