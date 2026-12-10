import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Info } from "lucide-react";
import ProductGallery from "@/components/ProductGallery";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import JsonLd from "@/components/JsonLd";
import { AddToQuoteButton } from "@/components/QuoteBasket";
import { getCategory, getProduct, products, relatedProducts, specLabels, type ProductSpecs } from "@/data/products";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const title = `${p.name} Exporter from India`;
  return {
    title,
    description: `${p.name} (${p.descriptor}) from ${p.specs.origin}. ${p.description}`.slice(0, 160),
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { url: `/products/${p.slug}`, title: `${title} | ${site.name}`, images: [{ url: p.images[0], width: 1200, height: 900, alt: p.name }] },
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = getCategory(p.category);
  const related = relatedProducts(p);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.images,
    category: cat.name,
    countryOfOrigin: { "@type": "Country", name: "India" },
    brand: { "@type": "Brand", name: site.name },
    manufacturer: { "@type": "Organization", name: site.legalName, url: site.url },
  };

  return (
    <>
      <section className="pb-16 pt-32 sm:pt-40">
        <div className="container">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-charcoal-soft">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/" className="hover:text-navy">Home</Link></li>
              <li className="flex items-center gap-1.5"><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /><Link href="/products" className="hover:text-navy">Products</Link></li>
              <li className="flex items-center gap-1.5"><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /><Link href={`/products?category=${cat.id}`} className="hover:text-navy">{cat.name}</Link></li>
              <li aria-current="page" className="flex items-center gap-1.5 text-navy"><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />{p.name}</li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <ProductGallery images={p.images} name={p.name} />

            <div>
              <p className="eyebrow">{cat.name}</p>
              <h1 className="mt-3 font-serif text-4xl leading-tight text-navy sm:text-5xl">{p.name}</h1>
              <p className="mt-2 text-lg text-accent-dark">{p.descriptor}</p>
              <div className="my-6 h-px w-16 bg-accent" aria-hidden="true" />
              <p className="text-lg leading-relaxed text-charcoal-soft">{p.description}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={`/contact?product=${p.slug}`} className="btn-accent justify-center">
                  Request Quote for this Product <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <AddToQuoteButton slug={p.slug} name={p.name} />
              </div>
              <a
                href={whatsappLink(site.contact.whatsappNumber, `Hello, I'd like a price for ${p.name} (${p.descriptor}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-medium text-navy underline decoration-accent underline-offset-4"
              >
                Or ask on WhatsApp →
              </a>

              <h2 className="mt-12 font-serif text-2xl text-navy">Specifications</h2>
              {!p.specsConfirmed && site.showPlaceholderTags && (
                <p className="mt-3 flex gap-2 rounded-sm border border-dashed border-accent/70 bg-accent/10 px-3 py-2 text-sm text-charcoal">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden="true" />
                  Indicative specifications, to be confirmed with client. Final grades and terms are agreed per order.
                </p>
              )}
              <table className="mt-4 w-full text-left text-sm">
                <tbody className="divide-y divide-navy/10 border-y border-navy/10">
                  {(Object.keys(specLabels) as (keyof ProductSpecs)[]).map((key) => {
                    const v = p.specs[key];
                    return (
                      <tr key={key}>
                        <th scope="row" className="w-2/5 py-3.5 pr-4 align-top font-medium text-navy">{specLabels[key]}</th>
                        <td className="py-3.5 text-charcoal-soft">{Array.isArray(v) ? v.join(" · ") : v}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-mist py-16 sm:py-20">
          <div className="container">
            <SectionHeading eyebrow="Related" title={`More ${cat.name.toLowerCase()}`} />
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}><ProductCard product={r} /></li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTABanner title={`Need a price for ${p.name}?`} text="Send quantity, grade and destination port. We reply within 24 hours." />
      <JsonLd data={productJsonLd} />
    </>
  );
}
