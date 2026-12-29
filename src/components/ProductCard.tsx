"use client";

import React, { useState } from "react";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import {
  buildWhatsAppOrderMessage,
  formatINR,
  getWhatsAppUrl,
  Product,
} from "@/data/products";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleAdd = () => {
    addItem(product, activeVariant, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const quickWhatsAppUrl = getWhatsAppUrl(
    buildWhatsAppOrderMessage([
      {
        productId: product.id,
        productName: product.name,
        variantId: activeVariant.id,
        variantLabel: activeVariant.label,
        unitPrice: activeVariant.price,
        unit: activeVariant.unit,
        quantity,
        image: product.image,
      },
    ])
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-warm/80 bg-white shadow-[0_4px_20px_-4px_rgba(27,67,50,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-ghee/60 hover:shadow-[0_18px_36px_-10px_rgba(27,67,50,0.14)]">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-deep">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60" />

        {product.badge && (
          <span className="absolute top-3.5 left-3.5 rounded-full border border-white/60 bg-white/95 px-3 py-1 text-[11px] font-semibold text-forest-deep shadow-sm backdrop-blur-sm">
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-gurmukhi text-xs font-medium text-ghee">
              {product.localName}
            </p>
            <h3 className="font-display mt-0.5 text-xl font-semibold leading-snug text-forest-deep sm:text-2xl">
              {product.name}
            </h3>
          </div>
          <div className="shrink-0 text-right">
            <span className="font-display block text-2xl font-bold leading-none text-forest">
              {formatINR(activeVariant.price)}
            </span>
            <span className="mt-0.5 block text-[11px] font-medium text-ink-muted">
              {activeVariant.unit}
            </span>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {product.description}
        </p>

        {product.highlights.length > 0 && (
          <ul className="mt-3 space-y-1">
            {product.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-center gap-2 text-xs font-medium text-forest-soft"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-ghee" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Variant Selector */}
        <div className="mt-4">
          <p className="mb-2 text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
            Select Option
          </p>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const isSelected = variant.id === activeVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => {
                    setSelectedVariantId(variant.id);
                    setQuantity(1);
                  }}
                  className={`cursor-pointer rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition-all ${
                    isSelected
                      ? "border-forest bg-forest text-milk shadow-xs"
                      : "border-border-warm bg-cream/60 text-ink hover:border-forest/40 hover:bg-cream"
                  }`}
                >
                  <span>{variant.shortLabel}</span>
                  <span
                    className={`ml-1.5 ${
                      isSelected ? "text-ghee-light" : "text-ink-muted"
                    }`}
                  >
                    ₹{variant.price}
                  </span>
                </button>
              );
            })}
          </div>
          {activeVariant.note && (
            <p className="mt-2 text-xs text-forest-soft">
              ✓ {activeVariant.label} — {activeVariant.note}
            </p>
          )}
        </div>

        {/* Quantity + Actions pinned to bottom */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-border-warm bg-cream/55 px-3 py-2">
            <span className="text-xs font-semibold text-ink-muted">
              Qty · Total:{" "}
              <strong className="text-forest-deep">
                {formatINR(activeVariant.price * quantity)}
              </strong>
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-border-warm bg-milk text-forest transition-colors hover:bg-cream-deep"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center text-sm font-bold text-ink">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-border-warm bg-milk text-forest transition-colors hover:bg-cream-deep"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold shadow-xs transition-all active:scale-[0.98] ${
                justAdded
                  ? "bg-ghee text-white shadow-ghee/25"
                  : "bg-gradient-to-b from-forest to-forest-deep text-milk shadow-forest/15 hover:shadow-md"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add to Order</span>
                </>
              )}
            </button>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`Order ${product.name} directly on WhatsApp`}
              aria-label={`Order ${product.name} directly on WhatsApp`}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
