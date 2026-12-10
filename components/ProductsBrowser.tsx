"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { categories, products, type CategoryId } from "@/data/products";
import { cn } from "@/lib/utils";
import ProductCard from "./ProductCard";

type Filter = CategoryId | "all";

export default function ProductsBrowser() {
  const params = useSearchParams();
  const initial = (params.get("category") as Filter) || "all";
  const [filter, setFilter] = useState<Filter>(categories.some((c) => c.id === initial) ? initial : "all");
  const [query, setQuery] = useState("");

  // Keep the URL shareable (e.g. send /products?category=spices on WhatsApp)
  useEffect(() => {
    const url = new URL(window.location.href);
    if (filter === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", filter);
    window.history.replaceState(null, "", url.toString());
  }, [filter]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (filter === "all" || p.category === filter) &&
        (!q || [p.name, p.descriptor, p.specs.varieties, p.specs.origin].join(" ").toLowerCase().includes(q)),
    );
  }, [filter, query]);

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All products", count: products.length },
    ...categories.map((c) => ({ id: c.id, label: c.name, count: products.filter((p) => p.category === c.id).length })),
  ];

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                filter === tab.id ? "border-navy bg-navy text-ivory" : "border-navy/15 bg-white text-charcoal hover:border-navy/40",
              )}
            >
              {tab.label} <span className={cn("ml-1 text-xs", filter === tab.id ? "text-accent-light" : "text-charcoal-soft")}>{tab.count}</span>
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-soft" aria-hidden="true" />
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. 1121, Nashik, pepper"
            className="input !pl-10"
          />
        </div>
      </div>

      <p className="mt-6 text-sm text-charcoal-soft" aria-live="polite">
        Showing {results.length} of {products.length} products
      </p>

      {results.length > 0 ? (
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((p, i) => (
            <li key={p.slug}>
              <ProductCard product={p} priority={i < 4} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-md border border-dashed border-navy/20 bg-white p-10 text-center">
          <p className="font-serif text-xl text-navy">No products match “{query}”.</p>
          <p className="mt-2 text-charcoal-soft">We source many products on request. Tell us what you need.</p>
          <div className="mt-6 flex justify-center gap-3">
            <button type="button" onClick={() => { setQuery(""); setFilter("all"); }} className="btn-outline">
              <X className="h-4 w-4" aria-hidden="true" /> Clear search
            </button>
            <a href="/contact" className="btn-accent">
              Ask for a product
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
