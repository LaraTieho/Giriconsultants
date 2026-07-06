import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/breadcrumb";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { ContactForm } from "@/components/contact-form";
import { COMPANY } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Giri Consultants: +266 5034 9190 / +266 6234 9190, girigroup@outlook.com, Thaba Bosiu, Boiketlo, Lesotho.",
};

// Approximate location only — exact coordinates for the Giri Group office
// are not on file. Centred on Thaba Bosiu, Boiketlo, Lesotho.
const MAP_LAT = -29.267;
const MAP_LON = 27.533;
const MAP_BBOX = "27.513,-29.287,27.553,-29.247";

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="bg-white pt-12 pb-4">
        <div className="mx-auto max-w-6xl px-6">
          <Breadcrumb page="Contact" />
          <h1 className="mt-4 font-display text-4xl font-bold text-brand-charcoal sm:text-5xl">
            Contact
          </h1>
        </div>
      </section>

      <RevealOnScroll>
        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
            <div>
              <h2 className="font-display text-lg font-bold text-brand-charcoal">Get in touch</h2>
              <ul className="mt-6 space-y-4 text-brand-charcoal/90">
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>
                    <a href={`tel:${COMPANY.phones[0].replace(/\s/g, "")}`} className="hover:text-brand-green">
                      {COMPANY.phones[0]}
                    </a>{" "}
                    /{" "}
                    <a href={`tel:${COMPANY.phones[1].replace(/\s/g, "")}`} className="hover:text-brand-green">
                      {COMPANY.phones[1]}
                    </a>
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                  <a href={`mailto:${COMPANY.email}`} className="hover:text-brand-green">
                    {COMPANY.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
                  <span>{COMPANY.address}</span>
                </li>
              </ul>

              <div className="mt-8 rounded-lg bg-brand-off-white p-6">
                <h3 className="font-display text-sm font-bold text-brand-charcoal">
                  For official correspondence
                </h3>
                <p className="mt-2 text-sm text-brand-charcoal/90">
                  {COMPANY.legalName} TA {COMPANY.tradingAs}
                </p>
                <p className="text-sm text-brand-charcoal/90">
                  Reg No: {COMPANY.regNo} | Trade No: {COMPANY.tradeNo} | TIN No: {COMPANY.tinNo}
                </p>
              </div>

              <div className="mt-8">
                <p className="mb-2 text-xs text-brand-charcoal/90">
                  Map location is approximate — exact office coordinates are not on file.
                </p>
                <iframe
                  title="Approximate location — Thaba Bosiu, Boiketlo, Lesotho"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${MAP_BBOX}&layer=mapnik&marker=${MAP_LAT},${MAP_LON}`}
                  className="h-64 w-full rounded-lg border border-brand-off-white"
                  loading="lazy"
                />
              </div>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-brand-charcoal">Send a message</h2>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
