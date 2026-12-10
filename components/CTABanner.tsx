import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

export default function CTABanner({
  title = "Tell us what you need. We'll send a quote within 24 hours.",
  text = "Share the product, quantity and destination port. A real person replies, not a bot.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-ivory py-16 sm:py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-md bg-navy px-6 py-12 text-center shadow-lift sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-accent/25" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full border border-ivory/10" aria-hidden="true" />
          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto mb-6 h-px w-16 bg-accent" aria-hidden="true" />
            <h2 className="font-serif text-3xl leading-tight text-ivory sm:text-4xl">{title}</h2>
            <p className="mt-4 text-ivory/75">{text}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn-accent">
                Request a Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink(site.contact.whatsappNumber, "Hello Orbis Mercator, I'd like a quote for:")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
              >
                WhatsApp {site.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
