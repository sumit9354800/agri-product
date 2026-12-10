import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pb-20 pt-36">
      <div className="container text-center">
        <LogoMark className="mx-auto h-16 w-16 text-navy" />
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="mt-3 font-serif text-4xl text-navy sm:text-5xl">This shipment went to the wrong port.</h1>
        <p className="mx-auto mt-4 max-w-md text-charcoal-soft">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn-primary justify-center">Back to home</Link>
          <Link href="/products" className="btn-outline justify-center">Browse products</Link>
          <Link href="/contact" className="btn-accent justify-center">Request a Quote</Link>
        </div>
      </div>
    </section>
  );
}
