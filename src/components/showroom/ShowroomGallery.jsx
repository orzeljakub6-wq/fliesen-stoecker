import React from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import ImageGrid from "@/components/ui/ImageGrid";

// Zusätzliche, im Admin gepflegte Bilder der Kategorie "Ausstellung"
export default function ShowroomGallery() {
  const { data = [] } = useQuery({
    queryKey: ["project-images-ausstellung"],
    queryFn: () => base44.entities.ProjectImage.filter({ visible: true, category: "Ausstellung" }, "sort_order", 30),
  });
  if (!data.length) return null;
  return (
    <div className="mt-4 md:mt-6">
      <ImageGrid items={data.map((p) => ({ src: p.image_url, alt: p.alt || p.title || "Ausstellung", title: p.title }))} />
    </div>
  );
}