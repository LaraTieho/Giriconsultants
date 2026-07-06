import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { HoverScaleCard } from "@/components/hover-scale-card";
import { TEAM, TEAM_INTRO } from "@/lib/content";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the Giri Consultants team: Tieho Lara (Director, Survey & GIS Expert), Isaac Leeuw (Land Surveying Technician), and Teboho Ramarikhoane (Commercial Manager).",
};

export default function TeamPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="bg-white pt-12 pb-4">
        <div className="mx-auto max-w-4xl px-6">
          <Breadcrumb page="Team" />
          <h1 className="mt-4 font-display text-4xl font-bold text-brand-charcoal sm:text-5xl">
            Our Team
          </h1>
          <p className="mt-4 max-w-2xl text-brand-charcoal/90">{TEAM_INTRO}</p>
        </div>
      </section>

      <RevealOnScroll>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
              {TEAM.map((member) => (
                <HoverScaleCard key={member.name}>
                  <div
                    aria-hidden="true"
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-green font-display text-2xl font-bold text-white"
                  >
                    {member.name.charAt(0)}
                  </div>
                  <p className="mt-5 font-display text-lg font-bold text-brand-charcoal">
                    {member.name}
                  </p>
                  <p className="mt-1 font-display text-xs font-bold uppercase tracking-wide text-brand-charcoal">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm text-brand-charcoal/90">{member.bio}</p>
                </HoverScaleCard>
              ))}
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
