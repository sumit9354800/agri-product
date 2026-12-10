import SmartImage from "./SmartImage";

/** Compact hero for inner pages. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy pb-16 pt-36 sm:pb-20 sm:pt-44">
      {image && (
        <>
          <SmartImage src={image} alt={imageAlt ?? ""} fill priority sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900/85 via-navy-900/50 to-navy-900/10" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-navy-900/50 to-transparent" aria-hidden="true" />
        </>
      )}
      <div className="container">
        <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-eyebrow text-accent-light">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl [text-shadow:0_2px_20px_rgba(8,22,44,0.5)] font-serif text-4xl leading-[1.08] tracking-tight text-ivory sm:text-5xl lg:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/90 [text-shadow:0_1px_10px_rgba(8,22,44,0.6)]">{intro}</p>}
      </div>
    </section>
  );
}
