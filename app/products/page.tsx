import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ProductsBrowser from "@/components/ProductsBrowser";
import CTABanner from "@/components/CTABanner";
import { images } from "@/data/images";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products: Rice, Spices, Fresh Fruits & Vegetables",
  description: `Browse ${products.length}+ export products from India: basmati and non-basmati rice, cardamom, black pepper, pomegranate, banana, onion, coconut and more. Add to your quote list.`,
  alternates: { canonical: "/products" },
  openGraph: { url: "/products", title: "Orbis Mercator products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Export-grade produce, ready to quote."
        intro="Filter by category or search by variety and region. Add products to your quote list and send one request."
        image={images.vegMarket}
        imageAlt="Fresh vegetables in market crates"
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-md bg-mist" />}>
            <ProductsBrowser />
          </Suspense>
        </div>
      </section>
      <CTABanner title="Don't see what you need?" text="We source many more Indian agri products on request. Tell us the product, grade and volume." />
    </>
  );
}
