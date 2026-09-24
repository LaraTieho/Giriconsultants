import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { Breadcrumb } from "@/components/breadcrumb";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { WHY_CHOOSE_US_WITH_ICONS } from "@/lib/why-choose-us-icons";
import { ABOUT_PARAGRAPH, CORE_VALUES, MISSION, PROMISE, PULL_QUOTE, VISION } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Giri Consultants is a proudly Basotho-owned firm specialising in Surveying and GIS services across Lesotho — our vision, mission, core values, and commitment to quality and safety.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Page header */}
      <section className="bg-white pt-12 pb-4">
        <div className="mx-auto max-w-6xl px-6">
          <Breadcrumb page="About" />
          <h1 className="mt-4 font-display text-4xl font-bold text-brand-charcoal sm:text-5xl">
            About
          </h1>
        </div>
      </section>

      {/* About Us + Why Choose Us */}
      <RevealOnScroll>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 md:grid-cols-2 md:items-start">
              <p className="text-lg text-brand-charcoal/90">{ABOUT_PARAGRAPH}</p>
              <div>
                <h2 className="font-display text-lg font-bold text-brand-charcoal">
                  Why Choose Us?
                </h2>
                <ul className="mt-4 space-y-4">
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
          </div>
        </section>
      </RevealOnScroll>

      {/* Vision / Mission / Core Values */}
      <RevealOnScroll>
        <section>
          <div className="grid sm:grid-cols-1 md:grid-cols-3">
            <div className="bg-brand-green-light px-8 py-14 text-brand-charcoal">
              <h2 className="font-display text-xl font-bold">Vision</h2>
              {/* Body text wrapped in a near-opaque card: brand-green-light
                  behind plain charcoal text measures 3.3:1, which fails
                  WCAG AA for normal-size text — see Prompt 12 notes. */}
              <p className="mt-4 rounded-md bg-white/90 p-4">{VISION}</p>
            </div>
            <div className="bg-brand-charcoal px-8 py-14 text-white">
              <h2 className="font-display text-xl font-bold">Mission</h2>
              <p className="mt-4 text-white/90">{MISSION}</p>
            </div>
            <div className="bg-brand-off-white px-8 py-14 text-brand-charcoal">
              <h2 className="font-display text-xl font-bold">Core Values</h2>
              <ul className="mt-4 space-y-1">
                {CORE_VALUES.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </RevealOnScroll>

      {/* Pull quote */}
      <RevealOnScroll>
        <section className="bg-white py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <Quote className="mx-auto h-8 w-8 text-brand-green-light" aria-hidden="true" />
            <p className="mt-4 font-display text-2xl font-bold text-brand-charcoal sm:text-3xl">
              {PULL_QUOTE}
            </p>
          </div>
        </section>
      </RevealOnScroll>

      {/* Our Promise */}
      <RevealOnScroll>
        <section className="bg-brand-off-white py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center font-display text-2xl font-bold text-brand-charcoal sm:text-3xl">
              Our Promise
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div className="rounded-lg border border-brand-off-white bg-white p-8 shadow-sm">
                <h3 className="font-display text-lg font-bold text-brand-charcoal">
                  {PROMISE.quality.title}
                </h3>
                {PROMISE.quality.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-brand-charcoal/90">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="rounded-lg border border-brand-off-white bg-white p-8 shadow-sm">
                <h3 className="font-display text-lg font-bold text-brand-charcoal">
                  {PROMISE.ohs.title}
                </h3>
                {PROMISE.ohs.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-brand-charcoal/90">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
