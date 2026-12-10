import type { Metadata } from "next";
import { Download, Eye, FileCheck2, FileText, ShieldCheck, Stamp, Microscope } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CTABanner from "@/components/CTABanner";
import PlaceholderTag from "@/components/PlaceholderTag";
import { images } from "@/data/images";
import { certifications } from "@/data/site";

export const metadata: Metadata = {
  title: "Certifications & Compliance",
  description: "Export registrations, licences and compliance support at Orbis Mercator: APEDA, FSSAI, IEC, GST, phytosanitary and inspection documents.",
  alternates: { canonical: "/certifications" },
  openGraph: { url: "/certifications" },
};

const compliance = [
  { icon: Stamp, title: "Phytosanitary certification", text: "Issued by India's plant quarantine authority for every fresh produce shipment, confirming it is free of pests and disease." },
  { icon: Microscope, title: "Quality inspection", text: "Pre-shipment checks on grade, size and condition. Independent inspection (e.g. SGS, Bureau Veritas) and lab tests arranged on request, at buyer's cost." },
  { icon: FileText, title: "Documentation support", text: "Certificate of origin, commercial invoice, packing list, bill of lading and any destination-specific papers your customs broker needs." },
  { icon: ShieldCheck, title: "Destination rules", text: "We check import requirements for your country before shipping, such as MRL limits, labelling and import permits." },
];

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Certifications"
        title="Registered, documented, ready to ship."
        intro="Copies of our registrations are available to verified buyers on request."
        image={images.warehouse}
        imageAlt="Warehouse with stacked goods"
      />

      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Registrations & licences" title="Our export credentials" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 0.05} className="flex flex-col rounded-md bg-white p-7 shadow-soft ring-1 ring-navy/5">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/60 font-serif text-sm font-semibold text-navy">
                    {c.short.length > 5 ? <FileCheck2 className="h-6 w-6" aria-hidden="true" /> : c.short}
                  </span>
                  {c.status === "to-confirm" && <PlaceholderTag />}
                </div>
                <h2 className="mt-5 font-serif text-xl text-navy">{c.name}</h2>
                <p className="mt-1 text-xs text-charcoal-soft">{c.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">{c.description}</p>
                <p className="mt-4 text-sm">
                  <span className="text-charcoal-soft">Number: </span>
                  <span className="font-mono text-navy">{c.number ?? "[Client to confirm]"}</span>
                </p>
                <div className="mt-auto flex gap-2 pt-6">
                  {c.file ? (
                    <>
                      <a href={c.file} target="_blank" rel="noopener noreferrer" className="btn-outline !px-3.5 !py-2 text-sm">
                        <Eye className="h-4 w-4" aria-hidden="true" /> View
                      </a>
                      <a href={c.file} download className="btn-primary !px-3.5 !py-2 text-sm">
                        <Download className="h-4 w-4" aria-hidden="true" /> Download
                      </a>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-navy/20 px-3.5 py-2 text-sm text-charcoal-soft">
                      <FileText className="h-4 w-4" aria-hidden="true" /> Certificate copy to be uploaded
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Compliance" title="Every shipment, properly documented." />
          <ul className="mt-12 grid gap-8 md:grid-cols-2">
            {compliance.map((c) => (
              <li key={c.title} className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-accent-light">
                  <c.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-navy">{c.title}</h3>
                  <p className="mt-2 leading-relaxed text-charcoal-soft">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner title="Need specific certificates for your market?" text="Tell us your destination and requirements. We'll confirm what we can provide with the quote." />
    </>
  );
}
