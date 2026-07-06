import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "./nav-links";

export function SiteFooter() {
  return (
    <footer className="bg-brand-charcoal text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Image
            src="/logo/giri-group-icon-green.svg"
            alt="Giri Group icon mark"
            width={389}
            height={203}
            className="h-10 w-auto"
          />
          <p className="mt-4 text-sm text-white/80">
            Giri Group (Pty) Ltd TA Giri Consultants
          </p>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wide text-white">
            Quick links
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/80 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wide text-white">
            Contact
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <a href="tel:+26650349190" className="hover:text-white">
                +266 5034 9190
              </a>{" "}
              /{" "}
              <a href="tel:+26662349190" className="hover:text-white">
                +266 6234 9190
              </a>
            </li>
            <li>
              <a href="mailto:girigroup@outlook.com" className="hover:text-white">
                girigroup@outlook.com
              </a>
            </li>
            <li>Thaba Bosiu, Boiketlo, Lesotho</li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wide text-white">
            Registration
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>Reg No: 83011</li>
            <li>Trade No: A2022/1646</li>
            <li>TIN No: 200126588-9</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/80">
        &copy; {new Date().getFullYear()} Giri Group (Pty) Ltd TA Giri Consultants. All rights reserved.
      </div>
    </footer>
  );
}
