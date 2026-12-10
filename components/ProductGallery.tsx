"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import SmartImage from "./SmartImage";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="group relative aspect-[4/3] overflow-hidden rounded-md bg-mist shadow-soft">
        <SmartImage
          key={images[active]}
          src={images[active]}
          alt={`${name}, photo ${active + 1} of ${images.length}`}
          fill
          priority
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 flex gap-3" aria-label="Choose photo">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === active}
                className={cn(
                  "relative block h-20 w-24 overflow-hidden rounded-md ring-2 transition",
                  i === active ? "ring-accent" : "ring-transparent opacity-70 hover:opacity-100",
                )}
              >
                <SmartImage src={src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-xs text-charcoal-soft">Representative photos. Actual product photos to be added.</p>
    </div>
  );
}
