import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { categories } from "@/data/products";
import { certifications, navLinks, site } from "@/data/site";
import Logo from "./Logo";
import PlaceholderTag from "./PlaceholderTag";

export default function Footer() {
  const a = site.contact.address;
  return (
    <footer className="bg-navy-900 text-ivory/75">
      <div className="container grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo tone="light" withTagline />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            {site.legalName}. Fresh produce, spices and rice from Indian farms,
            graded and packed for global buyers.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <address className="not-italic">
                {a.street}, {a.locality} – {a.postalCode}, {a.region},{" "}
                {a.country}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <a href={site.contact.phoneHref} className="hover:text-ivory">
                {site.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <a
                href={`mailto:${site.contact.email}`}
                className="break-all hover:text-ivory"
              >
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="footer-heading">Company</h2>
          <ul className="space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="footer-heading">Products</h2>
          <ul className="space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/products?category=${c.id}`}
                  className="hover:text-ivory"
                >
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.catalogueUrl} className="hover:text-ivory">
                Download catalogue (PDF)
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="footer-heading">Registrations</h2>
          <ul className="flex flex-wrap gap-2">
            {certifications.map((c) => (
              <li
                key={c.id}
                className="rounded-sm border border-ivory/15 px-2.5 py-1 text-xs font-semibold tracking-wide text-ivory/85"
              >
                {c.short}
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <PlaceholderTag label="Client to confirm" />
          </div>
          <Link href="/contact" className="btn-accent mt-8">
            Request a Quote
          </Link>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container flex flex-col gap-2 py-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://www.alfasolution.net"
              target="_blank"
              rel="noopener"
              className="font-medium text-ivory/80 underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent-light"
            >
              Alfa Solution ❤️
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
