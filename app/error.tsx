"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="flex min-h-[70vh] items-center pb-20 pt-36">
      <div className="container text-center">
        <h1 className="font-serif text-4xl text-navy">Something went wrong.</h1>
        <p className="mt-3 text-charcoal-soft">Please try again, or contact us directly.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button type="button" onClick={reset} className="btn-primary">Try again</button>
          <Link href="/contact" className="btn-outline">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
