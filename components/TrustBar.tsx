import { Leaf, Package } from "lucide-react";
import { certifications } from "@/data/site";
import PlaceholderTag from "./PlaceholderTag";

/** Registration badges + operating promises. Badges read from data/site.ts. */
export default function TrustBar() {
  const badges = certifications.filter((c) => ["apeda", "fssai", "iec", "gst", "iso"].includes(c.id));
  return (
    <section aria-label="Registrations and commitments" className="border-b border-navy/10 bg-ivory">
      <div className="container py-8">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:grid-cols-7 lg:items-center">
          {badges.map((c) => (
            <li key={c.id} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/60 font-serif text-[11px] font-semibold text-navy">
                {c.short}
              </span>
              <span className="flex flex-col gap-1 text-xs leading-tight text-charcoal-soft">
                <span>{c.name.replace(/ \(.*\)/, "")}</span>
                {c.status === "to-confirm" && <PlaceholderTag className="self-start" />}
              </span>
            </li>
          ))}
          <li className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-accent-light">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium leading-tight text-navy">Direct Farm Sourcing</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-accent-light">
              <Package className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-medium leading-tight text-navy">Export-Grade Packing</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
