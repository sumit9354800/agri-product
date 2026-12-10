"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import Logo from "./Logo";
import { QuoteBasketButton } from "./QuoteBasket";

/** Pages that open with a dark photo hero: the header starts transparent there. */
const DARK_HERO = ["/", "/products", "/quality", "/about", "/certifications", "/contact"];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const overDark = DARK_HERO.includes(pathname) && !scrolled && !menuOpen;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        overDark ? "bg-transparent" : "border-b border-navy/10 bg-ivory/95 shadow-[0_1px_0_rgba(15,39,72,0.04)] backdrop-blur-md",
      )}
    >
      {/* Thin utility bar, hidden once scrolled */}
      <div
        className={cn(
          "hidden overflow-hidden text-xs transition-all duration-300 lg:block",
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
          overDark ? "text-ivory/70" : "text-charcoal-soft",
        )}
      >
        <div className={cn("container flex items-center justify-end gap-6 border-b py-2", overDark ? "border-ivory/10" : "border-navy/10")}>
          <a href={site.contact.phoneHref} className="inline-flex items-center gap-1.5 hover:text-accent">
            <Phone className="h-3 w-3" aria-hidden="true" /> {site.contact.phoneDisplay}
          </a>
          <a href={`mailto:${site.contact.email}`} className="hover:text-accent">
            {site.contact.email}
          </a>
          <span>Quotes answered within {site.quoteResponseTime}</span>
        </div>
      </div>

      <div className={cn("container flex items-center justify-between gap-4 transition-all duration-300", scrolled ? "h-16" : "h-20")}>
        <Logo tone={overDark ? "light" : "dark"} compact={scrolled} />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-[0.9rem] font-medium transition-colors",
                    overDark ? "text-ivory/85 hover:text-ivory" : "text-charcoal hover:text-navy",
                    isActive(l.href) && (overDark ? "text-ivory" : "text-navy"),
                  )}
                >
                  {l.label}
                  {isActive(l.href) && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-accent" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <QuoteBasketButton className={overDark ? "!text-ivory hover:!bg-ivory/10" : ""} />
          <Link href="/contact" className="btn-accent hidden !px-4 !py-2.5 sm:inline-flex">
            {t.cta.requestQuote}
          </Link>
          <button
            type="button"
            className={cn("inline-flex h-10 w-10 items-center justify-center rounded-md xl:hidden", overDark ? "text-ivory hover:bg-ivory/10" : "text-navy hover:bg-mist")}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-y-auto border-t border-navy/10 bg-ivory xl:hidden"
          >
            <ul className="container space-y-1 py-6">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-3 font-serif text-2xl",
                      isActive(l.href) ? "bg-mist text-navy" : "text-charcoal hover:bg-mist/60",
                    )}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <Link href="/contact" className="btn-accent w-full justify-center">
                  {t.cta.requestQuote}
                </Link>
              </li>
              <li className="pt-4 text-sm text-charcoal-soft">
                <a href={site.contact.phoneHref} className="block py-1">
                  {site.contact.phoneDisplay}
                </a>
                <a href={`mailto:${site.contact.email}`} className="block py-1 break-all">
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
