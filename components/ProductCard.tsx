import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { getCategory } from "@/data/products";
import SmartImage from "./SmartImage";
import { AddToQuoteButton } from "./QuoteBasket";

export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md bg-white shadow-soft ring-1 ring-navy/5 transition-shadow hover:shadow-lift">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-mist" tabIndex={-1} aria-hidden="true">
        <SmartImage
          src={product.images[0]}
          alt=""
          fill
          priority={priority}
          sizes="(min-width:1280px) 300px, (min-width:768px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-sm bg-ivory/90 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy backdrop-blur">
          {getCategory(product.category).name}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl text-navy">
          <Link href={`/products/${product.slug}`} className="hover:underline hover:decoration-accent hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm text-charcoal-soft">{product.descriptor}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <Link href={`/products/${product.slug}`} className="btn-primary !px-3.5 !py-2 text-sm" aria-label={`View details: ${product.name}`}>
            View Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <div className="[&>button]:!px-3.5 [&>button]:!py-2 [&>button]:text-sm">
            <AddToQuoteButton slug={product.slug} name={product.name} />
          </div>
        </div>
      </div>
    </article>
  );
}
