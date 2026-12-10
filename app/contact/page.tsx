import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import RFQForm from "@/components/RFQForm";
import MapEmbed from "@/components/MapEmbed";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Send Orbis Mercator a quote request for Indian rice, spices, fruits and vegetables. Reply within 24 hours. Phone/WhatsApp +91 96770 80602.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  const a = site.contact.address;
  return (
    <>
      <PageHero
        eyebrow="Contact / Request a Quote"
        title="Tell us what you need."
        intro={`Three short steps. We reply with prices and availability within ${site.quoteResponseTime}.`}
        image={images.containers}
        imageAlt="Stacked shipping containers"
      />
      <section className="py-14 sm:py-20">
        <div className="container grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-12">
          <Suspense fallback={<div className="h-[32rem] animate-pulse rounded-md bg-white" />}>
            <RFQForm />
          </Suspense>

          <aside className="space-y-6" aria-label="Contact details">
            <div className="rounded-md bg-navy p-7 text-ivory shadow-soft">
              <h2 className="font-serif text-2xl">Talk to us directly</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                  <div>
                    <p className="text-ivory/60">Phone</p>
                    <a href={site.contact.phoneHref} className="text-base hover:text-accent-light">{site.contact.phoneDisplay}</a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                  <div>
                    <p className="text-ivory/60">WhatsApp</p>
                    <a href={whatsappLink(site.contact.whatsappNumber)} target="_blank" rel="noopener noreferrer" className="text-base hover:text-accent-light">
                      Chat now
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-ivory/60">Email</p>
                    <a href={`mailto:${site.contact.email}`} className="break-all hover:text-accent-light">{site.contact.email}</a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                  <div>
                    <p className="text-ivory/60">Office</p>
                    <address className="not-italic">
                      {a.street},<br />
                      {a.locality} – {a.postalCode},<br />
                      {a.region}, {a.country}
                    </address>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" aria-hidden="true" />
                  <div>
                    <p className="text-ivory/60">Business hours</p>
                    {site.contact.hours.map((h) => (
                      <p key={h.days}>
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>
            </div>
            <div className="overflow-hidden rounded-md shadow-soft ring-1 ring-navy/5">
              <MapEmbed
                title="Map: Orbis Mercator office, Ponneri, Tamil Nadu"
                src={site.contact.mapEmbedSrc}
                query={`${a.street}, ${a.locality}, ${a.region} ${a.postalCode}`}
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
