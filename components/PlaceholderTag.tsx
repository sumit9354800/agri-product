import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/** Marks unverified content. Hidden globally via site.showPlaceholderTags. */
export default function PlaceholderTag({ label = "To confirm", className }: { label?: string; className?: string }) {
  if (!site.showPlaceholderTags) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border border-dashed border-accent/70 bg-[#FCEBDD] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-dark",
        className,
      )}
      title="Placeholder: client to confirm before launch"
    >
      {label}
    </span>
  );
}
