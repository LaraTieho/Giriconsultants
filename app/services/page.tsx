import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { HoverLiftCard } from "@/components/hover-lift-card";
import { SERVICES_WITH_ICONS } from "@/lib/services-icons";
import { SERVICES_INTRO } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Topographic, cadastral, and engineering survey, GIS, aerial drone mapping, spatial data management, volumetric survey, 3D laser scanning, utility mapping, and base mapping — Giri Consultants, Lesotho.",
};

export default function ServicesPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="bg-white pt-12 pb-4">
        <div className="mx-auto max-w-6xl px-6">
          <Breadcrumb page="Services" />
          <h1 className="mt-4 font-display text-4xl font-bold text-brand-charcoal sm:text-5xl">
            Our Services
          </h1>
          <p className="mt-4 max-w-2xl text-brand-charcoal/90">{SERVICES_INTRO}</p>
        </div>
      </section>

      <RevealOnScroll>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {SERVICES_WITH_ICONS.map(({ title, Icon }) => (
                <HoverLiftCard key={title}>
                  <Icon className="h-8 w-8 text-brand-green" aria-hidden="true" />
                  <p className="mt-4 font-display text-base font-bold text-brand-charcoal">
                    {title}
                  </p>
                </HoverLiftCard>
              ))}
            </div>
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="bg-brand-charcoal py-16 text-white">
          <div aria-hidden="true" className="mx-auto mb-8 h-1 w-16 rounded-full bg-brand-gradient" />
          <div className="mx-auto max-w-3xl px-6 text-center">
            <p className="font-display text-xl font-bold sm:text-2xl">
              Need a service not listed here?
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-md bg-white px-8 py-3 font-display text-sm font-bold text-brand-charcoal transition-colors hover:bg-brand-off-white"
            >
              Get in touch
            </Link>
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
