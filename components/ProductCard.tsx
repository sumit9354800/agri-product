import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/products";
import SmartImage from "./SmartImage";
import { AddToQuoteButton } from "./QuoteBasket";

/** Compact on phones (2 per row), roomier from the sm breakpoint up. */
export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md bg-white shadow-soft ring-1 ring-navy/5 transition-shadow hover:shadow-lift">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-mist" tabIndex={-1} aria-hidden="true">
        <SmartImage
          src={product.images[0]}
          alt=""
          fill
          priority={priority}
          sizes="(min-width:1280px) 300px, (min-width:1024px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 hidden rounded-sm bg-ivory/90 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy backdrop-blur sm:left-3 sm:top-3 sm:block">
          {getCategory(product.category).name}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="font-serif text-base leading-snug text-navy sm:text-xl">
          <Link href={`/products/${product.slug}`} className="hover:underline hover:decoration-accent hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-charcoal-soft sm:mt-1.5 sm:text-sm">{product.descriptor}</p>
        <div className="mt-auto grid gap-2 pt-3 sm:pt-5">
          <Link
            href={`/products/${product.slug}`}
            className="btn-primary justify-center !gap-1 !px-2 !py-2 text-xs sm:!px-3.5 sm:text-sm"
            aria-label={`View details: ${product.name}`}
          >
            View Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <div className="[&>button]:w-full [&>button]:justify-center [&>button]:!px-2 [&>button]:!py-2 [&>button]:text-xs sm:[&>button]:!px-3.5 sm:[&>button]:text-sm">
            <AddToQuoteButton slug={product.slug} name={product.name} />
          </div>
        </div>
      </div>
    </article>
  );
}
