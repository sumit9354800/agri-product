"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Plus, Trash2 } from "lucide-react";
import type { ZodType } from "zod";
import { getProduct, products } from "@/data/products";
import { site } from "@/data/site";
import { incoterms, step1Schema, step2Schema, step3Schema, units, type ProductLine } from "@/lib/rfq-schema";
import { cn, whatsappLink } from "@/lib/utils";
import { useQuoteBasket } from "./QuoteBasket";

type FormState = {
  company: string;
  contactPerson: string;
  country: string;
  email: string;
  phone: string;
  products: ProductLine[];
  destinationPort: string;
  destinationCountry: string;
  incoterm: (typeof incoterms)[number] | "";
  packaging: string;
  deliveryDate: string;
  message: string;
  website: string; // honeypot
};

const empty: FormState = {
  company: "",
  contactPerson: "",
  country: "",
  email: "",
  phone: "",
  products: [],
  destinationPort: "",
  destinationCountry: "",
  incoterm: "",
  packaging: "",
  deliveryDate: "",
  message: "",
  website: "",
};

const STEPS = [
  { title: "Your company", schema: step1Schema },
  { title: "Products & quantity", schema: step2Schema },
  { title: "Shipping & terms", schema: step3Schema },
] as const;

const newLine = (name = ""): ProductLine => ({ name, quantity: "", unit: "MT" });

const COUNTRIES = ["United Arab Emirates", "Saudi Arabia", "Qatar", "Oman", "Kuwait", "Bahrain", "United Kingdom", "Netherlands", "Germany", "Malaysia", "Singapore", "Sri Lanka", "Maldives", "Bangladesh", "Nepal", "United States", "Canada", "Australia"];

export default function RFQForm() {
  const params = useSearchParams();
  const { items: basket, ready, clear } = useQuoteBasket();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [serverError, setServerError] = useState("");
  const formTop = useRef<HTMLDivElement>(null);
  const prefilled = useRef(false);

  // Pre-fill products from the quote basket and/or ?product=slug
  useEffect(() => {
    if (!ready || prefilled.current) return;
    prefilled.current = true;
    const names = new Set<string>(basket.map((b) => b.name));
    const slug = params.get("product");
    const fromUrl = slug ? getProduct(slug) : undefined;
    if (fromUrl) names.add(fromUrl.name);
    setData((d) => ({ ...d, products: names.size ? [...names].map((n) => newLine(n)) : [newLine()] }));
  }, [ready, basket, params]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      const { [key as string]: _, ...rest } = e;
      return rest;
    });
  };

  const setLine = (i: number, patch: Partial<ProductLine>) => {
    setData((d) => ({ ...d, products: d.products.map((p, idx) => (idx === i ? { ...p, ...patch } : p)) }));
    setErrors((e) => {
      const next = { ...e };
      Object.keys(patch).forEach((k) => delete next[`products.${i}.${k}`]);
      delete next.products;
      return next;
    });
  };

  const validate = (schema: ZodType) => {
    const res = schema.safeParse(data);
    if (res.success) {
      setErrors({});
      return true;
    }
    const errs: Record<string, string> = {};
    for (const issue of res.error.issues) {
      const key = issue.path.join(".");
      if (!errs[key]) errs[key] = issue.message;
    }
    setErrors(errs);
    // Focus the first invalid field for keyboard and screen-reader users
    requestAnimationFrame(() => {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
    });
    return false;
  };

  const goTo = (n: number) => {
    setStep(n);
    formTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const next = () => validate(STEPS[step].schema) && goTo(step + 1);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < STEPS.length - 1) return next();
    if (!validate(STEPS[step].schema)) return;
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setReference(json.reference);
      setStatus("done");
      clear();
      formTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div ref={formTop} className="rounded-md bg-white p-8 text-center shadow-soft ring-1 ring-navy/5 sm:p-12" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-navy" aria-hidden="true" />
        <h2 className="mt-5 font-serif text-3xl text-navy">Thank you, {data.contactPerson.split(" ")[0]}.</h2>
        <p className="mx-auto mt-3 max-w-md text-charcoal-soft">
          Your request has reached our export desk. We will reply to <strong className="text-charcoal">{data.email}</strong> within {site.quoteResponseTime}.
        </p>
        <p className="mt-6 inline-block rounded-sm bg-mist px-4 py-2 font-mono text-sm text-navy">Reference: {reference}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink(site.contact.whatsappNumber, `Hello, I just sent quote request ${reference}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Follow up on WhatsApp
          </a>
          <Link href="/products" className="btn-outline">
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  const err = (k: string) => errors[k];

  return (
    <div ref={formTop} className="scroll-mt-28 rounded-md bg-white p-6 shadow-soft ring-1 ring-navy/5 sm:p-10">
      {/* Progress */}
      <ol className="mb-8 grid grid-cols-3 gap-2" aria-label="Form progress">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              disabled={i > step}
              onClick={() => i < step && goTo(i)}
              className="w-full text-left disabled:cursor-default"
              aria-current={i === step ? "step" : undefined}
            >
              <span className={cn("block h-1 rounded-full transition-colors", i <= step ? "bg-accent" : "bg-mist-dark")} />
              <span className={cn("mt-2 block text-xs font-semibold uppercase tracking-wider", i === step ? "text-navy" : "text-charcoal-soft")}>
                <span className="sm:hidden">Step {i + 1}</span>
                <span className="hidden sm:inline">
                  {i + 1}. {s.title}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <form onSubmit={submit} noValidate>
        {/* Honeypot */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => set("website", e.target.value)} />
          </label>
        </div>

        <AnimatePresence mode="wait">
          <motion.fieldset
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
          >
            <legend className="mb-6 font-serif text-2xl text-navy">{STEPS[step].title}</legend>

            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="company" label="Company name" error={err("company")}>
                  <input id="company" autoComplete="organization" className="input" value={data.company} onChange={(e) => set("company", e.target.value)} aria-invalid={!!err("company")} aria-describedby={err("company") ? "company-error" : undefined} />
                </Field>
                <Field id="contactPerson" label="Contact person" error={err("contactPerson")}>
                  <input id="contactPerson" autoComplete="name" className="input" value={data.contactPerson} onChange={(e) => set("contactPerson", e.target.value)} aria-invalid={!!err("contactPerson")} aria-describedby={err("contactPerson") ? "contactPerson-error" : undefined} />
                </Field>
                <Field id="country" label="Country" error={err("country")}>
                  <input id="country" list="country-list" autoComplete="country-name" className="input" value={data.country} onChange={(e) => set("country", e.target.value)} aria-invalid={!!err("country")} aria-describedby={err("country") ? "country-error" : undefined} />
                  <datalist id="country-list">
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </Field>
                <Field id="email" label="Business email" error={err("email")}>
                  <input id="email" type="email" autoComplete="email" inputMode="email" className="input" value={data.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!err("email")} aria-describedby={err("email") ? "email-error" : undefined} />
                </Field>
                <Field id="phone" label="Phone / WhatsApp" hint="Include country code, e.g. +971 50 123 4567" error={err("phone")} className="sm:col-span-2">
                  <input id="phone" type="tel" autoComplete="tel" inputMode="tel" className="input" value={data.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!err("phone")} aria-describedby={err("phone") ? "phone-error" : "phone-hint"} />
                </Field>
              </div>
            )}

            {step === 1 && (
              <div>
                {basket.length > 0 && <p className="mb-5 rounded-sm bg-mist px-4 py-3 text-sm text-navy">We added the {basket.length} product{basket.length > 1 ? "s" : ""} from your quote list. Add quantities below.</p>}
                <datalist id="product-list">
                  {products.map((p) => (
                    <option key={p.slug} value={p.name} />
                  ))}
                </datalist>
                <ul className="space-y-4">
                  {data.products.map((line, i) => (
                    <li key={i} className="grid gap-3 rounded-md border border-navy/10 bg-ivory/60 p-4 sm:grid-cols-[1fr_8rem_11rem_auto] sm:items-start">
                      <Field id={`p-${i}-name`} label="Product" error={err(`products.${i}.name`)}>
                        <input id={`p-${i}-name`} list="product-list" className="input" value={line.name} onChange={(e) => setLine(i, { name: e.target.value })} aria-invalid={!!err(`products.${i}.name`)} />
                      </Field>
                      <Field id={`p-${i}-qty`} label="Quantity" error={err(`products.${i}.quantity`)}>
                        <input id={`p-${i}-qty`} inputMode="decimal" className="input" placeholder="e.g. 25" value={line.quantity} onChange={(e) => setLine(i, { quantity: e.target.value })} aria-invalid={!!err(`products.${i}.quantity`)} />
                      </Field>
                      <Field id={`p-${i}-unit`} label="Unit">
                        <select id={`p-${i}-unit`} className="input" value={line.unit} onChange={(e) => setLine(i, { unit: e.target.value as ProductLine["unit"] })}>
                          {units.map((u) => (
                            <option key={u}>{u}</option>
                          ))}
                        </select>
                      </Field>
                      <button
                        type="button"
                        onClick={() => setData((d) => ({ ...d, products: d.products.filter((_, idx) => idx !== i) }))}
                        disabled={data.products.length === 1}
                        className="mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-md px-3 text-sm text-charcoal-soft hover:bg-mist disabled:opacity-30 max-sm:mt-0"
                        aria-label={`Remove product line ${i + 1}`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" /> <span className="sm:hidden">Remove</span>
                      </button>
                    </li>
                  ))}
                </ul>
                {err("products") && <p className="mt-3 text-sm text-red-700">{err("products")}</p>}
                <button type="button" onClick={() => setData((d) => ({ ...d, products: [...d.products, newLine()] }))} className="btn-outline mt-4">
                  <Plus className="h-4 w-4" aria-hidden="true" /> Add another product
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="destinationPort" label="Destination port / city" error={err("destinationPort")}>
                  <input id="destinationPort" className="input" placeholder="e.g. Jebel Ali" value={data.destinationPort} onChange={(e) => set("destinationPort", e.target.value)} aria-invalid={!!err("destinationPort")} />
                </Field>
                <Field id="destinationCountry" label="Destination country" error={err("destinationCountry")}>
                  <input id="destinationCountry" list="country-list" className="input" value={data.destinationCountry} onChange={(e) => set("destinationCountry", e.target.value)} aria-invalid={!!err("destinationCountry")} />
                  <datalist id="country-list">
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </Field>
                <fieldset className="sm:col-span-2">
                  <legend className="label">Preferred Incoterm</legend>
                  <div className="mt-2 grid grid-cols-3 gap-3" role="radiogroup" aria-invalid={!!err("incoterm")}>
                    {incoterms.map((term) => (
                      <label
                        key={term}
                        className={cn(
                          "flex cursor-pointer flex-col rounded-md border px-4 py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent",
                          data.incoterm === term ? "border-navy bg-navy text-ivory" : "border-navy/15 bg-white hover:border-navy/40",
                        )}
                      >
                        <input type="radio" name="incoterm" value={term} checked={data.incoterm === term} onChange={() => set("incoterm", term)} className="sr-only" />
                        <span className="font-semibold">{term}</span>
                        <span className={cn("text-xs", data.incoterm === term ? "text-ivory/70" : "text-charcoal-soft")}>
                          {term === "FOB" ? "Free on board" : term === "CIF" ? "Cost, insurance, freight" : "Cost and freight"}
                        </span>
                      </label>
                    ))}
                  </div>
                  {err("incoterm") && <p className="mt-2 text-sm text-red-700">{err("incoterm")}</p>}
                </fieldset>
                <Field id="packaging" label="Packaging preference" hint="Optional">
                  <input id="packaging" className="input" placeholder="e.g. 5 kg cartons, private label" value={data.packaging} onChange={(e) => set("packaging", e.target.value)} />
                </Field>
                <Field id="deliveryDate" label="Target delivery date" hint="Optional">
                  <input id="deliveryDate" type="date" className="input" value={data.deliveryDate} onChange={(e) => set("deliveryDate", e.target.value)} />
                </Field>
                <Field id="message" label="Message" hint="Optional: grades, certifications needed, sample requests" error={err("message")} className="sm:col-span-2">
                  <textarea id="message" rows={4} className="input" value={data.message} onChange={(e) => set("message", e.target.value)} />
                </Field>
              </div>
            )}
          </motion.fieldset>
        </AnimatePresence>

        {status === "error" && (
          <p className="mt-6 rounded-sm bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
            {serverError} You can also email{" "}
            <a className="underline" href={`mailto:${site.contact.email}`}>
              {site.contact.email}
            </a>
            .
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-navy/10 pt-6">
          {step > 0 ? (
            <button type="button" onClick={() => goTo(step - 1)} className="btn-outline">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
            </button>
          ) : (
            <span className="text-xs text-charcoal-soft">Takes about 1 minute</span>
          )}
          {step < STEPS.length - 1 ? (
            <button type="submit" className="btn-primary">
              Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button type="submit" className="btn-accent" disabled={status === "sending"}>
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
                </>
              ) : (
                <>
                  Send quote request <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-charcoal-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
