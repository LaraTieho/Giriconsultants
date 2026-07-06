import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumb } from "@/components/breadcrumb";
import { StaggerContainer, StaggerItem } from "@/components/stagger";
import { PROJECTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies from Giri Consultants: GIS catchment mapping for the Ministry of Health, NSDI advisory for GIZ, Polihali Dam environmental sensitivity mapping, and topographic survey projects across Lesotho.",
};

export default function ProjectsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="bg-white pt-12 pb-4">
        <div className="mx-auto max-w-4xl px-6">
          <Breadcrumb page="Projects" />
          <h1 className="mt-4 font-display text-4xl font-bold text-brand-charcoal sm:text-5xl">
            Our Projects
          </h1>
        </div>
      </section>

      <section className="bg-white py-16">
        <StaggerContainer className="mx-auto flex max-w-4xl flex-col gap-10 px-6">
          {PROJECTS.map((project) => (
            <StaggerItem
              key={project.id}
              className="grid gap-6 overflow-hidden rounded-lg border border-brand-off-white sm:grid-cols-5"
            >
              <div className="relative h-48 sm:col-span-2 sm:h-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 640px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 sm:col-span-3">
                <p className="font-display text-xs font-bold uppercase tracking-wide text-brand-charcoal">
                  {project.year}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-brand-charcoal">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-brand-charcoal/90">
                  {project.client} &middot; {project.principal}
                </p>
                <p className="mt-4 text-brand-charcoal/90">{project.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </main>
  );
}
