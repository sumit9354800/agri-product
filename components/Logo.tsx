import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import logoLight from "@/public/images/brand/logo-light.png";
import logoDark from "@/public/images/brand/logo-dark.png";
import logoFullLight from "@/public/images/brand/logo-full-light.png";
import logoFullDark from "@/public/images/brand/logo-full-dark.png";

/**
 * Brand logo (transparent PNGs made from the client's logo file).
 *  - tone "light": white wordmark for dark backgrounds
 *  - tone "dark":  navy wordmark for light backgrounds
 *  - withTagline:  adds "INTERNATIONAL IMPORT AND EXPORT" (use at larger sizes only)
 * If the client supplies an SVG version later, swap the imports for it.
 */
export default function Logo({
  tone = "dark",
  compact = false,
  withTagline = false,
  className,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
  withTagline?: boolean;
  className?: string;
}) {
  const src = withTagline ? (tone === "light" ? logoFullLight : logoFullDark) : tone === "light" ? logoLight : logoDark;
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center rounded-md", className)} aria-label="Orbis Mercator, home">
      <Image
        src={src}
        alt="Orbis Mercator"
        priority
        sizes="240px"
        className={cn("w-auto transition-all duration-300", withTagline ? "h-14" : compact ? "h-8 sm:h-10" : "h-10 sm:h-12")}
      />
    </Link>
  );
}

/** Small round mark used on the 404 page. */
export function LogoMark({ className }: { className?: string }) {
  return <Image src="/images/brand/icon.png" alt="" width={64} height={64} className={cn("rounded-xl", className)} />;
}
