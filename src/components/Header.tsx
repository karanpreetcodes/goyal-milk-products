"use client";

import React, { useState } from "react";
import { Menu, Phone, ShoppingBag, X } from "lucide-react";
import { BRAND } from "@/data/products";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "#products", label: "Products" },
  { href: "#rate-list", label: "Rate List" },
  { href: "#legacy", label: "27 Years Legacy" },
  { href: "#how-to-order", label: "How to Order" },
  { href: "#faq", label: "FAQs" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const { totalItems, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Heritage & Service Strip */}
      <div className="bg-forest-deep text-milk/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-[11px] font-medium sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-ghee-light" />
            <span>
              Est. {BRAND.sinceYear} · {BRAND.experienceYears} Years of Pure Dairy Trust
            </span>
          </div>
          <div className="hidden items-center gap-4 sm:flex">
            <span className="text-milk/75">Fresh Morning &amp; Evening Batches</span>
            <span className="text-milk/30">|</span>
            <a
              href={`tel:+91${BRAND.phoneRaw}`}
              className="font-semibold text-ghee-light transition-colors hover:text-milk"
            >
              Order Line: {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border-warm/70 bg-white/90 shadow-[0_4px_20px_-4px_rgba(27,67,50,0.06)] backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt={`${BRAND.name} — Pure, Fresh, Healthy`}
            className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-13"
          />
          <div className="hidden border-l border-border-warm pl-3 leading-tight xl:block">
            <span className="block text-[10px] font-bold tracking-[0.14em] text-forest uppercase">
              Est. {BRAND.sinceYear}
            </span>
            <span className="block text-[11px] font-semibold text-ghee">
              {BRAND.experienceYears} Years Trust
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-ink-muted transition-colors hover:text-forest after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-ghee after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:+91${BRAND.phoneRaw}`}
            className="hidden items-center gap-2 rounded-full border border-border-warm bg-white px-3.5 py-2 text-xs font-semibold text-forest shadow-2xs transition-all hover:border-forest/40 hover:bg-ghee-soft/50 sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-ghee" />
            <span>{BRAND.phoneRaw}</span>
          </a>

          <button
            type="button"
            onClick={openDrawer}
            className="relative inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-forest to-forest-deep px-4 py-2 text-sm font-semibold text-milk shadow-sm shadow-forest/20 transition-all hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
            aria-label="Open order cart"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Order</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold transition-colors ${
                totalItems > 0 ? "bg-ghee-light text-forest-deep" : "bg-milk/20 text-milk"
              }`}
            >
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-warm bg-milk text-forest lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-border-warm bg-milk px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-cream"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:+91${BRAND.phoneRaw}`}
              className="mt-2 inline-flex items-center gap-2 rounded-xl bg-cream px-3 py-2.5 text-sm font-semibold text-forest"
            >
              <Phone className="h-4 w-4 text-ghee" />
              Call {BRAND.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
      </header>
    </>
  );
}
