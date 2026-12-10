import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-eyebrow",
            tone === "dark" ? "text-accent-light" : "text-accent-dark",
            center && "justify-center",
          )}
        >
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
          {center && <span className="h-px w-8 bg-accent" aria-hidden="true" />}
        </p>
      )}
      <Tag
        className={cn(
          "font-serif text-3xl leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]",
          tone === "dark" ? "text-ivory" : "text-navy",
        )}
      >
        {title}
      </Tag>
      {intro && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", tone === "dark" ? "text-ivory/75" : "text-charcoal-soft")}>
          {intro}
        </p>
      )}
    </div>
  );
}
