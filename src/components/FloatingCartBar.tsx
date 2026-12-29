"use client";

import React from "react";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { BRAND, formatINR, getQuickInquiryUrl } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingCartBar() {
  const { totalItems, subtotal, openDrawer, toastMessage, isDrawerOpen } = useCart();

  return (
    <>
      {/* Added-to-cart Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-in-up fixed top-20 right-4 z-50 flex items-center gap-2 rounded-2xl border border-ghee/40 bg-forest-deep px-4 py-3 text-sm font-medium text-milk shadow-xl sm:right-6"
        >
          <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-ghee-light" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Bottom Cart Bar when items exist */}
      {!isDrawerOpen && totalItems > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
          <button
            type="button"
            onClick={openDrawer}
            className="flex w-full max-w-md cursor-pointer items-center justify-between gap-4 rounded-full border border-ghee-light/40 bg-forest px-5 py-3 text-milk shadow-2xl shadow-forest-deep/35 transition-all hover:scale-[1.01] hover:bg-forest-deep"
          >
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-milk/15">
                <ShoppingBag className="h-4.5 w-4.5 text-ghee-light" />
                <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-ghee-light px-1 text-[10px] font-bold text-forest-deep">
                  {totalItems}
                </span>
              </div>
              <div className="text-left leading-tight">
                <p className="text-xs font-medium text-milk/80">
                  {totalItems} {totalItems === 1 ? "item" : "items"} in order
                </p>
                <p className="font-display text-lg font-bold text-ghee-light">
                  {formatINR(subtotal)}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2 text-xs font-semibold text-white">
              <WhatsAppIcon className="h-4 w-4" />
              <span>Order Now</span>
            </div>
          </button>
        </div>
      )}

      {/* Floating Quick WhatsApp button when cart is empty */}
      {!isDrawerOpen && totalItems === 0 && (
        <a
          href={getQuickInquiryUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat or order on WhatsApp ${BRAND.phoneRaw}`}
          className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-whatsapp/30 transition-all hover:-translate-y-0.5 hover:bg-whatsapp-dark"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span className="hidden sm:inline">WhatsApp Order</span>
        </a>
      )}
    </>
  );
}
