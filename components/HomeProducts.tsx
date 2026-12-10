"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories, products, type CategoryId } from "@/data/products";
import { cn } from "@/lib/utils";
import ProductCard from "./ProductCard";

type Tab = "popular" | CategoryId;
const LIMIT = 8;

/** Home page product grid: popular items by default, one tab per category. */
export default function HomeProducts() {
  const [tab, setTab] = useState<Tab>("popular");

  const list = useMemo(
    () => (tab === "popular" ? products.filter((p) => p.featured) : products.filter((p) => p.category === tab)),
    [tab],
  );
  const shown = list.slice(0, LIMIT);
  const tabs: { id: Tab; label: string }[] = [{ id: "popular", label: "Popular" }, ...categories.map((c) => ({ id: c.id, label: c.name }))];
  const viewAllHref = tab === "popular" ? "/products" : `/products?category=${tab}`;
  const viewAllLabel = tab === "popular" ? `View all ${products.length} products` : `View all ${list.length} ${categories.find((c) => c.id === tab)!.name}`;

  return (
    <div>
      <div role="tablist" aria-label="Product categories" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            aria-controls="home-products-panel"
            onClick={() => setTab(t.id)}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              tab === t.id ? "border-navy bg-navy text-ivory" : "border-navy/15 bg-white text-charcoal hover:border-navy/40",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul id="home-products-panel" role="tabpanel" className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {shown.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>

      <div className="mt-10 text-center">
        <Link href={viewAllHref} className="btn-outline">
          {viewAllLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
