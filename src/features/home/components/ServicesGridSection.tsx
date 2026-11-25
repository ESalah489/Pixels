import type { JSX } from "react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ServiceCardItem } from "@/features/home/components/ServiceCardItem";
import { SERVICES_LIST } from "@/features/home/data/studioData";

export function ServicesGridSection(): JSX.Element {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-b border-[#1C1C1C] bg-[#F4F4F2]"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
        {/* Left Sticky Heading Column with 1px Right Structural Grid Border */}
        <div className="border-b border-[#1C1C1C] p-5 py-12 sm:p-10 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-10 xl:p-12">
          <div className="lg:sticky lg:top-24">
            <div id="services-heading">
              <SectionHeader
                index="02"
                eyebrow="CAPABILITIES MATRIX"
                title="ARCHITECTURAL DIGITAL SERVICES."
                description="Four specialized engineering disciplines built on strict modular boundaries, custom wireframe visualization, and verifiable Core Web Vitals."
              />
            </div>

            <div className="mt-7 space-y-2 border-t border-[#1C1C1C] pt-5 font-mono text-xs text-[#1C1C1C]/80 sm:mt-8 sm:pt-6">
              <p className="font-bold tracking-[0.16em] text-[#1C1C1C] uppercase">
                STANDARD DELIVERABLE SPECS
              </p>
              <p>• STRICT TYPESCRIPT (ZERO ANY)</p>
              <p>• BESPOKE ZERO-LIBRARY UI PRIMITIVES</p>
              <p>• AUTOMATED CSP &amp; RATE LIMITING</p>
              <p>• 100/100 LIGHTHOUSE BENCHMARK</p>
            </div>
          </div>
        </div>

        {/* Right 2x2 Chamfered Cards with Blueprint Overlays, Custom Wireframe SVGs & Bottom Caption Tags */}
        <div className="grid grid-cols-1 gap-5 p-5 py-12 sm:grid-cols-2 sm:gap-6 sm:p-10 lg:col-span-8 lg:p-10 xl:p-12">
          {SERVICES_LIST.map((service, idx) => (
            <ServiceCardItem
              key={service.id}
              service={service}
              indexOrder={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
