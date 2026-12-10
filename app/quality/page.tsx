import type { Metadata } from "next";
import { Download, FileCheck2, PackageCheck, QrCode, Scale, Snowflake, Sprout, Truck } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import SmartImage from "@/components/SmartImage";
import Reveal from "@/components/Reveal";
import Timeline from "@/components/Timeline";
import CTABanner from "@/components/CTABanner";
import { exportSteps } from "@/data/content";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Quality & Export Process",
  description: "How Orbis Mercator sources, grades, packs, cools, documents and ships Indian agri products for global buyers.",
  alternates: { canonical: "/quality" },
  openGraph: { url: "/quality" },
};

const sections = [
  {
    id: "sourcing",
    icon: Sprout,
    title: "Sourcing",
    image: images.farmField,
    alt: "Rows of green crops in an Indian field",
    points: [
      "Bought directly from farmers, farmer producer organisations and trusted aggregators.",
      "Each product sourced from the Indian regions known for it: Nashik onions, Idukki cardamom, Punjab basmati.",
      "Harvest timed to the order so produce is packed fresh, not pulled from long storage.",
    ],
  },
  {
    id: "grading",
    icon: Scale,
    title: "Grading",
    image: images.vegMarket,
    alt: "Sorted fresh vegetables",
    points: [
      "Sorted by size, weight, colour and defects against the grade on your order.",
      "Rice and spices machine cleaned and sorted; fresh produce hand graded.",
      "Random sample checks before packing. Photos and videos of your lot on request.",
    ],
  },
  {
    id: "packing",
    icon: PackageCheck,
    title: "Packing",
    image: images.cartons,
    alt: "Export cartons stacked on racks",
    placeholder: "[Client to replace with packing house photo]",
    points: [
      "Packing chosen for the product and route: ventilated cartons, mesh, jute, PP or vacuum bags.",
      "Labels with product, grade, net weight, origin and lot number. Private label on request.",
      "Palletised and strapped for safe container loading.",
    ],
  },
  {
    id: "freshness",
    icon: Snowflake,
    title: "Freshness management",
    image: images.pomegranate2,
    alt: "Pomegranates stacked for sale",
    points: [
      "Pre-cooling of fresh fruits and vegetables before loading.",
      "Reefer containers set to the right temperature and ventilation for each product.",
      "Shortest practical time from harvest to vessel.",
    ],
  },
  {
    id: "logistics",
    icon: Truck,
    title: "Logistics",
    image: images.containers,
    alt: "Shipping containers stacked at a port",
    points: [
      "Loading from South Indian ports close to our base, plus West Coast ports where the product is grown.",
      "Sea freight in dry or reefer containers. Air freight for urgent or highly perishable goods.",
      "FOB, CFR or CIF terms. Shipment updates shared until arrival.",
    ],
  },
  {
    id: "documentation",
    icon: FileCheck2,
    title: "Documentation",
    image: images.warehouse,
    alt: "Warehouse aisle",
    placeholder: "[Client to replace with warehouse photo]",
    points: [
      "Commercial invoice, packing list, bill of lading or airway bill.",
      "Phytosanitary certificate and certificate of origin.",
      "Third-party inspection and lab reports arranged when the buyer asks.",
    ],
  },
  {
    id: "traceability",
    icon: QrCode,
    title: "Traceability",
    image: images.farmerPlough,
    alt: "Farmer ploughing a field with oxen",
    points: [
      "Each lot linked to its source region, supplier and packing date.",
      "Lot numbers printed on every carton or bag.",
      "If a question comes up at destination, we can trace it back to the source.",
    ],
  },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality & Export Process"
        title="Quality is checked at every step, not just at the end."
        intro="Here is exactly what happens between the farm and your port."
        image={images.port}
        imageAlt="Cargo ships at a container port"
      />

      <section className="py-16 sm:py-20">
        <div className="container">
          <Timeline steps={exportSteps} />
        </div>
      </section>

      <div className="container"><div className="accent-rule" /></div>

      <section className="py-16 sm:py-24">
        <div className="container space-y-20 sm:space-y-28">
          {sections.map((s, i) => (
            <article key={s.id} id={s.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={cn("relative", i % 2 === 1 && "lg:order-2")}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-md shadow-soft">
                  <SmartImage src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </div>
                {s.placeholder && site.showPlaceholderTags && (
                  <p className="absolute bottom-3 left-3 rounded-sm bg-ivory/90 px-2 py-1 text-xs font-medium text-accent-dark">{s.placeholder}</p>
                )}
              </Reveal>
              <Reveal delay={0.1}>
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-accent-light">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold tracking-eyebrow text-accent-dark">{String(i + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}</span>
                </div>
                <h2 className="mt-5 font-serif text-3xl text-navy sm:text-4xl">{s.title}</h2>
                <ul className="mt-6 space-y-4">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-charcoal-soft">
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <SectionHeading eyebrow="Download" title="Company profile & product catalogue" intro="Full product list, specifications and company details in one PDF." />
          <a href={site.catalogueUrl} className="btn-primary shrink-0" download>
            <Download className="h-4 w-4" aria-hidden="true" /> Download PDF
          </a>
        </div>
      </section>

      <CTABanner title="Want to see your lot before it ships?" text="Ask for pre-shipment photos, videos or third-party inspection when you request a quote." />
    </>
  );
}
