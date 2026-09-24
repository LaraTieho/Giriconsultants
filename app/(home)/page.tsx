import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { HoverLiftCard } from "@/components/hover-lift-card";
import { SERVICES_WITH_ICONS } from "@/lib/services-icons";
import { WHY_CHOOSE_US_WITH_ICONS } from "@/lib/why-choose-us-icons";
import { ABOUT_PARAGRAPH, COMPANY, FEATURED_PROJECT_IDS, PROJECTS, PULL_QUOTE } from "@/lib/content";

export const metadata: Metadata = {
  description:
    "Basotho-owned surveying and GIS consultancy in Lesotho — topographic, cadastral, and engineering survey, GIS, drone mapping, and 3D laser scanning for government, donor, and private-sector clients.",
};

const featuredProjects = PROJECTS.filter((p) => FEATURED_PROJECT_IDS.includes(p.id));

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-gradient opacity-20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-brand-gradient opacity-10 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
          <Image
            src="/logo/giri-group-icon-green.svg"
            alt=""
            width={389}
            height={203}
            className="mx-auto h-16 w-auto sm:h-20"
            priority
          />
          <h1 className="mt-8 font-display text-4xl font-bold text-brand-charcoal sm:text-6xl">
            Giri Group
          </h1>
          <p className="mt-4 font-display text-xl font-bold text-brand-green sm:text-2xl">
            &mdash; {COMPANY.tagline} &mdash;
          </p>
          <p className="mt-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-brand-charcoal/90">
            {COMPANY.strapline}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-md bg-brand-charcoal px-8 py-3 font-display text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Get in touch
            </Link>
            <Link
              href="/services"
              className="rounded-md border-2 border-brand-green px-8 py-3 font-display text-sm font-bold text-brand-charcoal transition-colors hover:bg-brand-charcoal hover:text-white"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* About teaser */}
      <RevealOnScroll>
        <section className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold text-brand-charcoal sm:text-3xl">
                  About Giri Consultants
                </h2>
                <p className="mt-4 text-brand-charcoal/90">{ABOUT_PARAGRAPH}</p>
                <Link
                  href="/about"
                  className="mt-6 inline-block font-display text-sm font-bold text-brand-charcoal underline decoration-brand-green-light decoration-2 underline-offset-4 hover:text-brand-green"
                >
                  Learn more about us &rarr;
                </Link>
              </div>
              <ul className="space-y-4">
                {WHY_CHOOSE_US_WITH_ICONS.map(({ point, Icon }) => (
                  <li key={point} className="flex items-start gap-3">
                    <Icon
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-green"
                      aria-hidden="true"
                    />
                    <span className="text-brand-charcoal/90">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* Services teaser */}
      <RevealOnScroll>
        <section className="bg-brand-off-white py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center font-display text-2xl font-bold text-brand-charcoal sm:text-3xl">
              Our Services
            </h2>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {SERVICES_WITH_ICONS.map(({ title, Icon }) => (
                <HoverLiftCard key={title} href="/services">
                  <Icon className="h-6 w-6 text-brand-green" aria-hidden="true" />
                  <p className="mt-3 font-display text-sm font-bold text-brand-charcoal">
                    {title}
                  </p>
                </HoverLiftCard>
              ))}
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* Featured projects teaser */}
      <RevealOnScroll>
        <section className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center font-display text-2xl font-bold text-brand-charcoal sm:text-3xl">
              Featured Projects
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {featuredProjects.map((project) => (
                <Link key={project.id} href="/projects" className="group block">
                  <div className="relative h-40 overflow-hidden rounded-t-lg">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="rounded-b-lg border border-t-0 border-brand-off-white p-5">
                    <p className="font-display text-sm font-bold text-brand-charcoal group-hover:text-brand-green">
                      {project.title}
                    </p>
                    <p className="mt-1 text-sm text-brand-charcoal/90">
                      {project.client} &middot; {project.year}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                href="/projects"
                className="font-display text-sm font-bold text-brand-charcoal underline decoration-brand-green-light decoration-2 underline-offset-4 hover:text-brand-green"
              >
                View all projects &rarr;
              </Link>
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* Closing CTA */}
      <RevealOnScroll>
        <section className="bg-brand-charcoal py-20 text-white">
          <div aria-hidden="true" className="mx-auto mb-10 h-1 w-16 rounded-full bg-brand-gradient" />
          <div className="mx-auto max-w-3xl px-6 text-center">
            <Quote className="mx-auto h-8 w-8 text-brand-green-light" aria-hidden="true" />
            <p className="mt-4 font-display text-2xl font-bold sm:text-3xl">{PULL_QUOTE}</p>
            <Link
              href="/contact"
              className="mt-8 inline-block rounded-md bg-white px-8 py-3 font-display text-sm font-bold text-brand-charcoal transition-colors hover:bg-brand-off-white"
            >
              Get in touch
            </Link>
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
