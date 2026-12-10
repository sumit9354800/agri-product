import type { Metadata } from "next";
import { Compass, Eye, HandHeart, HeartHandshake, Recycle, Sprout, TrendingUp, UserRound } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import SmartImage from "@/components/SmartImage";
import Reveal from "@/components/Reveal";
import CTABanner from "@/components/CTABanner";
import PlaceholderTag from "@/components/PlaceholderTag";
import { images } from "@/data/images";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.legalName}: an agri export company from Tamil Nadu connecting Indian farmers with importers worldwide.`,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

const pillars = [
  { icon: Compass, title: "Mission", text: "Deliver quality Indian agri products to global markets through reliable sourcing and export practices." },
  { icon: Eye, title: "Vision", text: "Build a trusted global agri-export network known for freshness, quality and dependable supply." },
  { icon: HeartHandshake, title: "Purpose", text: "Connect Indian farmers with international buyers, so growers earn more and buyers get better produce." },
];

const leaders = [
  {
    name: "Prithivi Raj K",
    role: "Founder",
    bio: "Holds a BBA and brings five years of experience in business operations. Leads export strategy, supplier relationships and new buyer markets.",
  },
  {
    name: "Vinodh K",
    role: "Director",
    bio: "Runs day-to-day operations, supplier coordination and export execution. Works closely with buyers on orders, packing and dispatch.",
  },
];

const impact = [
  { icon: TrendingUp, title: "Better farmer income", text: "Export demand brings better prices and steady orders for growers." },
  { icon: HandHeart, title: "Rural jobs", text: "Sorting, grading, packing and logistics create local employment." },
  { icon: Recycle, title: "Less wastage", text: "Fast sourcing and cold chain move produce before it spoils." },
  { icon: Sprout, title: "Market access", text: "Small growers reach international buyers they could not reach alone." },
];

const roadmap = [
  { date: "Oct 2026", jobs: 20, title: "Foundation", text: "First export markets, core supplier network.", current: true },
  { date: "Apr 2027", jobs: 50, title: "Supplier network", text: "Wider farmer and trader partnerships across India." },
  { date: "Apr 2028", jobs: 150, title: "Broader portfolio", text: "More fruits, vegetables, spices and rice lines." },
  { date: "Apr 2029", jobs: 220, title: "Export infrastructure", text: "Own grading, packing and cold-chain capacity." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Orbis Mercator"
        title="A young export house with deep farm roots."
        intro="We source fruits, vegetables, spices and rice from Indian farms and ship them, graded and packed, to buyers abroad."
        image={images.farmField}
        imageAlt="Green crop rows at sunset"
      />

      {/* Story */}
      <section className="py-20 sm:py-28">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our story" title="Built from Ponneri, for the world." />
            <div className="prose-om mt-6 text-lg">
              <p>
                {site.legalName} is based in Ponneri, Tiruvallur, close to Chennai&apos;s ports. We started with a simple idea: buyers abroad want Indian produce they can rely on, and Indian farmers want fair access to those buyers.
              </p>
              <p>So we stay close to both. We work with growers in the regions best known for each crop, check every lot ourselves, and keep buyers informed from order to arrival.</p>
              <p className="text-sm">
                Year founded: <strong className="text-charcoal">[Client to confirm]</strong> <PlaceholderTag className="ml-1 align-middle" />
              </p>
            </div>
          </div>
          <Reveal className="grid grid-cols-2 gap-4">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-md shadow-soft">
              <SmartImage src={images.marketStall} alt="Assorted fresh fruits at a market" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-md shadow-soft">
              <SmartImage src={images.spicesSpread} alt="Whole and ground Indian spices" fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-md shadow-soft">
              <SmartImage src={images.basmati} alt="Raw basmati rice grains" fill sizes="25vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / vision / purpose */}
      <section className="bg-mist py-20">
        <div className="container">
          <ul className="grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="rounded-md bg-ivory p-8 shadow-soft">
                <p.icon className="h-7 w-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                <h2 className="mt-5 font-serif text-2xl text-navy">{p.title}</h2>
                <div className="my-4 h-px w-10 bg-accent/60" aria-hidden="true" />
                <p className="leading-relaxed text-charcoal-soft">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 sm:py-28">
        <div className="container">
          <SectionHeading eyebrow="Leadership" title="The team behind Orbis Mercator." intro="A hands-on team that stays involved in every order." />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {leaders.map((l, i) => (
              <Reveal as="li" key={l.name} delay={i * 0.08} className="flex flex-col gap-6 rounded-md bg-white p-8 shadow-soft ring-1 ring-navy/5 sm:flex-row">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-md bg-mist text-navy/40" role="img" aria-label={`Photo of ${l.name} to be added`}>
                  <UserRound className="h-12 w-12" strokeWidth={1.2} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-navy">{l.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-eyebrow text-accent-dark">{l.role}</p>
                  <p className="mt-4 leading-relaxed text-charcoal-soft">{l.bio}</p>
                  <PlaceholderTag label="Photo to add" className="mt-4" />
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Farmer network & impact */}
      <section className="relative isolate overflow-hidden bg-navy py-20 sm:py-28">
        <div className="container grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-md shadow-lift">
            <SmartImage src={images.farmerHarvest} alt="Woman harvesting rice in a paddy field" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
          <div>
            <SectionHeading tone="dark" eyebrow="Farmer network & social impact" title="Trade that works for the people who grow it." intro="We work with farmers and producer groups in the Indian regions best known for each crop." />
            <ul className="mt-10 grid gap-8 sm:grid-cols-2">
              {impact.map((x) => (
                <li key={x.title}>
                  <x.icon className="h-6 w-6 text-accent-light" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-3 font-serif text-lg text-ivory">{x.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ivory/70">{x.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 sm:py-28">
        <div className="container">
          <SectionHeading eyebrow="Growth roadmap" title="Where we're headed." intro="Planned milestones and direct jobs created along the way." />
          <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
            <span className="absolute inset-x-0 top-[0.6rem] hidden h-px bg-gradient-to-r from-accent via-accent/60 to-navy/20 md:block" aria-hidden="true" />
            {roadmap.map((r, i) => (
              <Reveal as="li" key={r.date} delay={i * 0.08} className="relative">
                <span className={`relative z-10 block h-5 w-5 rounded-full border-4 ${r.current ? "border-accent bg-navy" : "border-ivory bg-accent ring-1 ring-accent/40"}`} aria-hidden="true" />
                <p className="mt-5 text-sm font-semibold text-accent-dark">
                  {r.date} {r.current && <span className="ml-1 rounded-sm bg-navy px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-ivory">Now</span>}
                </p>
                <h3 className="mt-1 font-serif text-xl text-navy">{r.title}</h3>
                <p className="mt-2 text-sm text-charcoal-soft">{r.text}</p>
                <div className="mt-4">
                  <div className="h-1.5 w-full rounded-full bg-mist" aria-hidden="true">
                    <div className="h-full rounded-full bg-navy" style={{ width: `${(r.jobs / 220) * 100}%` }} />
                  </div>
                  <p className="mt-2 text-sm font-medium text-navy">{r.jobs} jobs</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTABanner title="Let's grow global agri trade together." text="Tell us what you buy and where it goes. We'll show you what we can supply." />
    </>
  );
}
