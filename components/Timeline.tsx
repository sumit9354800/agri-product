import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

export type TimelineStep = { title: string; text: string; icon: LucideIcon };

/** Horizontal on desktop, vertical on mobile. */
export default function Timeline({ steps, tone = "light" }: { steps: TimelineStep[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ol className="relative grid gap-8 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
      <span
        className={cn("absolute left-[1.375rem] top-2 hidden h-[calc(100%-1rem)] w-px max-md:block", dark ? "bg-ivory/15" : "bg-navy/15")}
        aria-hidden="true"
      />
      <span className={cn("absolute inset-x-6 top-[1.375rem] hidden h-px lg:block", dark ? "bg-accent/40" : "bg-accent/50")} aria-hidden="true" />
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.07} className="relative flex gap-5 lg:flex-col lg:gap-4">
          <span
            className={cn(
              "relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-4",
              dark ? "bg-navy-700 text-accent-light ring-navy" : "bg-navy text-accent-light ring-ivory",
            )}
          >
            <s.icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className={cn("text-xs font-semibold tracking-eyebrow", dark ? "text-accent-light" : "text-accent-dark")}>
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className={cn("mt-1 font-serif text-lg", dark ? "text-ivory" : "text-navy")}>{s.title}</h3>
            <p className={cn("mt-1.5 text-sm leading-relaxed", dark ? "text-ivory/70" : "text-charcoal-soft")}>{s.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
