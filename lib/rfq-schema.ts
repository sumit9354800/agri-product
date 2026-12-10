import { z } from "zod";

export const incoterms = ["FOB", "CIF", "CFR"] as const;
export const units = ["MT", "kg", "Containers (20 ft)", "Containers (40 ft)", "Cartons"] as const;

export const step1Schema = z.object({
  company: z.string().trim().min(2, "Please enter your company name"),
  contactPerson: z.string().trim().min(2, "Please enter a contact name"),
  country: z.string().trim().min(2, "Please enter your country"),
  email: z.email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a phone or WhatsApp number")
    .regex(/^[+\d\s()-]+$/, "Use digits, spaces and + only"),
});

export const productLineSchema = z.object({
  name: z.string().trim().min(2, "Product name required"),
  quantity: z.string().trim().min(1, "Quantity required").max(40),
  unit: z.enum(units),
});

export const step2Schema = z.object({
  products: z.array(productLineSchema).min(1, "Add at least one product"),
});

export const step3Schema = z.object({
  destinationPort: z.string().trim().min(2, "Please enter the destination port or city"),
  destinationCountry: z.string().trim().min(2, "Please enter the destination country"),
  incoterm: z.enum(incoterms, { message: "Choose an Incoterm" }),
  packaging: z.string().trim().max(200).optional().default(""),
  deliveryDate: z.string().trim().optional().default(""),
  message: z.string().trim().max(2000, "Please keep the message under 2000 characters").optional().default(""),
});

export const rfqSchema = step1Schema.extend(step2Schema.shape).extend(step3Schema.shape).extend({
  // Honeypot: real users never see or fill this field.
  website: z.string().max(0).optional().default(""),
});

export type RFQInput = z.input<typeof rfqSchema>;
export type RFQData = z.output<typeof rfqSchema>;
export type ProductLine = z.infer<typeof productLineSchema>;
