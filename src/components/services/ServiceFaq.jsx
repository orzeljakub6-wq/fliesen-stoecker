import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ServiceFaq({ items }) {
  return (
    <section className="section bg-sand">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4"><SectionHeader label="FAQ" title="Häufige Fragen" /></Reveal>
        <Reveal className="lg:col-span-8" delay={0.1}>
          <Accordion type="single" collapsible className="border-t border-anthracite/15">
            {items.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="border-b border-anthracite/15">
                <AccordionTrigger className="py-5 text-left text-lg font-semibold font-heading hover:no-underline hover:text-bordeaux">{f.q}</AccordionTrigger>
                <AccordionContent className="pb-5 text-base text-stone leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}