"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";

/** Scroll-snap carousel: native swipe on phones, arrow buttons on desktop. */
export default function FeaturedCarousel({ products }: { products: Product[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };
  return (
    <div className="relative">
      <div className="mb-6 flex justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} className="carousel-btn" aria-label="Previous products">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => scroll(1)} className="carousel-btn" aria-label="Next products">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <ul
        ref={ref}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 sm:mx-0 sm:px-0"
        aria-label="Featured products"
      >
        {products.map((p) => (
          <li key={p.slug} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-[calc(25%-15px)]">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
