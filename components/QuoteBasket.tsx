"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList, Trash2, X } from "lucide-react";
import { getProduct } from "@/data/products";
import { t } from "@/lib/i18n";
import SmartImage from "./SmartImage";

/* ------------------------------------------------------------------ */
/* Context: the list of products a buyer wants quoted, kept in         */
/* localStorage so it survives page changes and reloads.               */
/* ------------------------------------------------------------------ */

export type BasketItem = { slug: string; name: string };

type BasketCtx = {
  items: BasketItem[];
  has: (slug: string) => boolean;
  add: (item: BasketItem) => void;
  remove: (slug: string) => void;
  toggle: (item: BasketItem) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  ready: boolean;
};

const STORAGE_KEY = "orbis-quote-basket-v1";
const Ctx = createContext<BasketCtx | null>(null);

export function QuoteBasketProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BasketItem[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* storage unavailable: keep in memory only */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, ready]);

  const has = useCallback((slug: string) => items.some((i) => i.slug === slug), [items]);
  const add = useCallback((item: BasketItem) => setItems((xs) => (xs.some((i) => i.slug === item.slug) ? xs : [...xs, item])), []);
  const remove = useCallback((slug: string) => setItems((xs) => xs.filter((i) => i.slug !== slug)), []);
  const toggle = useCallback(
    (item: BasketItem) => setItems((xs) => (xs.some((i) => i.slug === item.slug) ? xs.filter((i) => i.slug !== item.slug) : [...xs, item])),
    [],
  );
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => ({ items, has, add, remove, toggle, clear, open, setOpen, ready }), [items, has, add, remove, toggle, clear, open, ready]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <QuoteBasketDrawer />
    </Ctx.Provider>
  );
}

export function useQuoteBasket() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useQuoteBasket must be used inside QuoteBasketProvider");
  return ctx;
}

/* ------------------------------------------------------------------ */
/* Header button                                                       */
/* ------------------------------------------------------------------ */

export function QuoteBasketButton({ className = "" }: { className?: string }) {
  const { items, setOpen, ready } = useQuoteBasket();
  const count = ready ? items.length : 0;
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-md text-navy transition-colors hover:bg-mist ${className}`}
      aria-label={`Open quote list (${count} ${count === 1 ? "product" : "products"})`}
    >
      <ClipboardList className="h-5 w-5" aria-hidden="true" />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-navy">
          {count}
        </span>
      )}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Drawer                                                              */
/* ------------------------------------------------------------------ */

function QuoteBasketDrawer() {
  const { items, remove, clear, open, setOpen } = useQuoteBasket();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="basket-title">
          <motion.div
            className="absolute inset-0 bg-charcoal/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-lift"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-navy/10 px-6 py-5">
              <h2 id="basket-title" className="font-serif text-2xl text-navy">
                {t.basket.title}
              </h2>
              <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="rounded-md p-2 text-navy hover:bg-mist" aria-label="Close quote list">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <ClipboardList className="mx-auto h-10 w-10 text-navy/30" aria-hidden="true" />
                  <p className="mx-auto mt-4 max-w-xs text-charcoal-soft">{t.basket.empty}</p>
                  <Link href="/products" onClick={() => setOpen(false)} className="btn-primary mt-6">
                    Browse products
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-navy/10">
                  {items.map((item) => {
                    const p = getProduct(item.slug);
                    return (
                      <li key={item.slug} className="flex items-center gap-4 py-4">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-mist">
                          {p && <SmartImage src={p.images[0]} alt="" fill sizes="64px" className="object-cover" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-navy">{item.name}</p>
                          {p && <p className="truncate text-sm text-charcoal-soft">{p.descriptor}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(item.slug)}
                          className="rounded-md p-2 text-charcoal-soft hover:bg-mist hover:text-navy"
                          aria-label={`Remove ${item.name} from quote list`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="space-y-3 border-t border-navy/10 px-6 py-5">
                <p className="text-sm text-charcoal-soft">You will add quantities and destination on the next step.</p>
                <Link href="/contact?from=basket" onClick={() => setOpen(false)} className="btn-accent w-full justify-center">
                  {t.basket.submit} ({items.length})
                </Link>
                <button type="button" onClick={clear} className="w-full py-2 text-sm text-charcoal-soft underline-offset-4 hover:underline">
                  {t.basket.clear}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Add-to-quote button used on cards and product pages                 */
/* ------------------------------------------------------------------ */

export function AddToQuoteButton({ slug, name, variant = "outline" }: { slug: string; name: string; variant?: "outline" | "solid" }) {
  const { has, toggle, ready } = useQuoteBasket();
  const added = ready && has(slug);
  const base = variant === "solid" ? "btn-accent" : "btn-outline";
  return (
    <button type="button" onClick={() => toggle({ slug, name })} className={`${base} ${added ? "!border-navy !bg-navy !text-ivory" : ""}`} aria-pressed={added}>
      {added ? `✓ ${t.cta.inQuote}` : `+ ${t.cta.addToQuote}`}
    </button>
  );
}
