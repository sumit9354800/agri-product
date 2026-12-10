import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Hotel,
  Leaf,
  PackageCheck,
  ShoppingCart,
  Factory,
  Truck,
} from "lucide-react";
import SmartImage from "@/components/SmartImage";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TrustBar from "@/components/TrustBar";
import Timeline from "@/components/Timeline";
import { exportSteps } from "@/data/content";
import HomeProducts from "@/components/HomeProducts";
import CTABanner from "@/components/CTABanner";
import PlaceholderTag from "@/components/PlaceholderTag";
import { categories, products } from "@/data/products";
import { images } from "@/data/images";



const reasons = [
  { icon: Leaf, title: "Direct Farm Sourcing", text: "We buy from growers and farmer groups, not long trader chains. You get fresher stock and clear origin." },
  { icon: ClipboardCheck, title: "Quality & Grading", text: "Every lot is sorted and checked against the grade you ordered before it is packed." },
  { icon: PackageCheck, title: "Export-Ready Packing", text: "Packing matched to the product and the journey: ventilated cartons, mesh, jute or vacuum bags." },
  { icon: Truck, title: "Reliable Logistics", text: "Planned dispatch, reefer handling for fresh produce and complete shipping documents." },
];

const buyers = [
  { icon: Building2, title: "Importers & Distributors", text: "Full container loads" },
  { icon: ShoppingCart, title: "Supermarkets & Retail", text: "Retail-ready packs" },
  { icon: Hotel, title: "Hotels & Food Service", text: "Steady weekly supply" },
  { icon: Factory, title: "Food Processors", text: "Bulk raw material" },
];

export default function HomePage() {
  return (
    <>
      {/* 2. HERO */}
      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-navy pb-16 pt-40 sm:pb-24">
        <SmartImage src={images.hero} alt="Fresh fruit and vegetables stacked at an Indian market" fill priority sizes="100vw" className="-z-20 object-cover" />
        {/* Overlays: kept light so the photo stays clear; darker only behind the text (left), the stats (bottom) and the header (top). */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/80 via-navy-900/40 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-navy-900/80 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-navy-900/60 to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-navy-900/25 sm:hidden" aria-hidden="true" />
        <div className="container">
          <div className="max-w-3xl">
            <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-eyebrow text-accent-light">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              Agri export from India
            </p>
            <h1 className="font-serif text-[2.75rem] leading-[1.02] tracking-tight text-ivory [text-shadow:0_2px_24px_rgba(8,22,44,0.55)] sm:text-6xl lg:text-7xl">
              Indian Harvests, <em className="font-normal italic text-accent-light">Delivered</em> to the World.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/90 [text-shadow:0_1px_12px_rgba(8,22,44,0.6)] sm:text-xl">
              Fresh produce, spices and rice, sourced directly from farms, graded with care, packed for global trade.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-accent justify-center">
                Request a Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/products" className="btn-outline-light justify-center">
                Explore Products
              </Link>
            </div>
          </div>
          <dl className="mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-ivory/15 pt-6 text-ivory">
            <div>
              <dt className="text-xs uppercase tracking-wider text-ivory/60">Products</dt>
              <dd className="mt-1 font-serif text-2xl sm:text-3xl">{products.length}+</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-ivory/60">Categories</dt>
              <dd className="mt-1 font-serif text-2xl sm:text-3xl">{categories.length}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-ivory/60">Quote reply</dt>
              <dd className="mt-1 font-serif text-2xl sm:text-3xl">24 hrs</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. TRUST BAR */}
      <TrustBar />

      {/* 4. CATEGORIES */}
      <section className="py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="What we export" title="Five categories. One reliable supplier." />
            <Link href="/products" className="group inline-flex items-center gap-2 font-semibold text-navy">
              All {products.length} products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {categories.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 0.06} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                <Link href={`/products?category=${c.id}`} className="group relative block aspect-[4/3] overflow-hidden rounded-md bg-navy shadow-soft lg:aspect-auto lg:h-full lg:min-h-[18rem]">
                  <SmartImage src={c.image} alt="" fill sizes="(min-width:1024px) 50vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/30 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent-light">
                      {products.filter((p) => p.category === c.id).length} products
                    </p>
                    <h3 className="mt-1 font-serif text-2xl text-ivory sm:text-3xl">{c.name}</h3>
                    <p className="mt-1 text-sm text-ivory/75">{c.blurb}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. PRODUCTS */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container">
          <SectionHeading eyebrow="Our products" title="Browse what we export" intro="Add several products to your quote list and send one request." />
          <div className="mt-10">
            <HomeProducts />
          </div>
        </div>
      </section>

      {/* 6. WHY */}
      <section className="py-20 sm:py-28">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md shadow-lift">
              <SmartImage src={images.farmerHarvest} alt="Farmer harvesting rice by hand" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 right-4 max-w-[15rem] rounded-md bg-navy p-5 text-ivory shadow-lift sm:-right-6">
              <p className="font-serif text-lg leading-snug">“We know where every lot comes from.”</p>
              <p className="mt-2 text-xs uppercase tracking-wider text-accent-light">Our sourcing promise</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Why Orbis Mercator" title="Built for buyers who can't afford surprises." />
            <ul className="mt-10 grid gap-8 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <Reveal as="li" key={r.title} delay={i * 0.08}>
                  <r.icon className="h-7 w-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                  <div className="my-4 h-px w-10 bg-accent/60" aria-hidden="true" />
                  <h3 className="font-serif text-xl text-navy">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{r.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. PROCESS */}
      <section className="bg-navy py-20 sm:py-28">
        <div className="container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading tone="dark" eyebrow="Export process" title="From the field to your port, in six steps." />
            <Link href="/quality" className="group inline-flex items-center gap-2 font-semibold text-accent-light">
              See our quality process <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-14">
            <Timeline steps={exportSteps} tone="dark" />
          </div>
        </div>
      </section>

      {/* 8. WHO WE SUPPLY */}
      <section className="py-20 sm:py-24">
        <div className="container">
          <SectionHeading eyebrow="Who we supply" title="Supply for every kind of food business" align="center" />
          <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {buyers.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.06} className="rounded-md bg-white p-6 text-center shadow-soft ring-1 ring-navy/5">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mist text-navy">
                  <b.icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-serif text-lg text-navy">{b.title}</h3>
                <p className="mt-1 text-sm text-charcoal-soft">{b.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. FARMER IMPACT */}
      <section className="relative isolate overflow-hidden bg-navy-900 py-20 sm:py-24">
        <SmartImage src={images.farmerField} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30" />
        <div className="container grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow !text-accent-light">Farmer impact</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-ivory sm:text-4xl">Better prices for growers. Better produce for you.</h2>
            <p className="mt-4 max-w-lg text-ivory/75">Buying direct gives farmers steadier demand and fairer prices. That trust shows up in the quality they hold back for us.</p>
          </div>
          <dl className="grid grid-cols-3 gap-4 border-t border-accent/40 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="flex flex-col">
              <dt className="order-2 mt-2 text-sm text-ivory/70">Partner farmers</dt>
              <dd className="order-1 font-serif text-3xl text-accent-light sm:text-4xl">[X]+</dd>
              <PlaceholderTag className="order-3 mt-2 self-start" />
            </div>
            <div className="flex flex-col">
              <dt className="order-2 mt-2 text-sm text-ivory/70">Sourcing districts</dt>
              <dd className="order-1 font-serif text-3xl text-accent-light sm:text-4xl">[X]</dd>
              <PlaceholderTag className="order-3 mt-2 self-start" />
            </div>
            <div className="flex flex-col">
              <dt className="order-2 mt-2 text-sm text-ivory/70">Rural jobs planned by 2029</dt>
              <dd className="order-1 font-serif text-3xl text-accent-light sm:text-4xl">220</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 10. CTA */}
      <CTABanner />
    </>
  );
}
