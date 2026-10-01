import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Users } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function TeamSection() {
  const { data: team = [] } = useQuery({
    queryKey: ["team"],
    queryFn: () => base44.entities.TeamMember.filter({ visible: true }, "sort_order", 40),
  });
  if (team.length === 0) return null;
  return (
    <section className="section">
      <div className="container-x">
        <Reveal><SectionHeader label="Team" title="Die Menschen hinter Fliesen Stöcker." className="mb-12" /></Reveal>
        <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.id} delay={(i % 4) * 0.06}>
              <div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-sand">
                {m.photo_url ? <Image src={m.photo_url} alt={m.name} loading="lazy" className="h-full w-full object-cover" /> : <div className="h-full w-full flex items-center justify-center text-stone"><Users className="h-8 w-8" strokeWidth={1.5} /></div>}
              </div>
              <p className="mt-4 font-semibold">{m.name}</p>
              {m.role && <p className="text-sm text-stone">{m.role}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}