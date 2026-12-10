import { FileText, PackageCheck, Scale, Ship, Snowflake, Sprout } from "lucide-react";
import type { TimelineStep } from "@/components/Timeline";

/** Shared copy used on more than one page. */
export const exportSteps: TimelineStep[] = [
  { title: "Sourcing", text: "Bought direct from farms and growers we know.", icon: Sprout },
  { title: "Grading", text: "Sorted by size, colour and quality to your spec.", icon: Scale },
  { title: "Packing", text: "Export cartons and bags, labelled for your market.", icon: PackageCheck },
  { title: "Cold chain & logistics", text: "Pre-cooling and reefer containers for fresh goods.", icon: Snowflake },
  { title: "Documentation", text: "Phytosanitary, origin and shipping papers handled.", icon: FileText },
  { title: "Delivery", text: "Shipped by sea or air to your port, on schedule.", icon: Ship },
];
