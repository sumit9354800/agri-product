"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/**
 * Click-to-load Google Map. Keeps the site cookie-free (Google Maps sets
 * cookies) and saves ~500 KB on first load.
 */
export default function MapEmbed({ src, title, query }: { src: string; title: string; query: string }) {
  const [show, setShow] = useState(false);
  if (show) {
    return <iframe title={title} src={src} className="h-64 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;
  }
  return (
    <div className="flex h-64 flex-col items-center justify-center gap-3 bg-mist p-6 text-center">
      <MapPin className="h-8 w-8 text-navy" strokeWidth={1.5} aria-hidden="true" />
      <p className="text-sm text-charcoal-soft">Ponneri, Tiruvallur, Tamil Nadu. About 35 km north of Chennai.</p>
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={() => setShow(true)} className="btn-primary !px-3.5 !py-2 text-sm">
          Show map
        </button>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline !px-3.5 !py-2 text-sm"
        >
          Open in Google Maps
        </a>
      </div>
      <p className="text-[11px] text-charcoal-soft">Loading the map shares data with Google.</p>
    </div>
  );
}
