"use client";

import React, { useMemo, useState } from "react";
import { Plus, ShoppingBag } from "lucide-react";
import {
  BRAND,
  CATEGORIES,
  formatINR,
  ProductCategory,
  PRODUCTS,
} from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ProductCard } from "./ProductCard";

export function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProductCategory>("all");
  const { addItem, openDrawer } = useCart();

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="products" className="py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.18em] text-ghee uppercase">
              Fresh Daily Menu
            </span>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-forest-deep sm:text-4xl lg:text-5xl">
              Pure dairy essentials, crafted with care
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Select your preferred type or weight, add items to your order, and send it
              straight to our WhatsApp ({BRAND.phoneRaw}) in one tap.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-border-warm/80 bg-cream/45 p-1.5 sm:rounded-full"
            role="tablist"
            aria-label="Filter dairy products by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? "bg-forest text-milk shadow-sm"
                      : "text-ink-muted hover:bg-white/80 hover:text-forest"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* At-a-Glance Rate List */}
        <div
          id="rate-list"
          className="mt-18 overflow-hidden rounded-[2rem] border border-border-warm/80 bg-white shadow-[0_8px_30px_-8px_rgba(27,67,50,0.08)]"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-border-warm bg-gradient-to-r from-cream/70 via-cream/40 to-ghee-soft/35 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <span className="text-xs font-bold tracking-[0.18em] text-ghee uppercase">
                Quick Price List
              </span>
              <h3 className="font-display mt-1 text-2xl font-semibold text-forest-deep sm:text-3xl">
                Complete Dairy Rate List
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Transparent daily rates — tap <strong className="text-forest">Add</strong> on
                any row to build your WhatsApp order quickly.
              </p>
            </div>
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-milk transition-colors hover:bg-forest-deep"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>View Order Cart</span>
            </button>
          </div>

          {/* Mobile Rate List Cards */}
          <div className="divide-y divide-border-warm/70 sm:hidden">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="p-4">
                <div className="flex items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-11 w-11 rounded-xl border border-border-warm object-cover"
                  />
                  <div>
                    <p className="font-semibold text-forest-deep">{product.name}</p>
                    <p className="font-gurmukhi text-[11px] text-ghee">
                      {product.localName}
                    </p>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  {product.variants.map((variant) => (
                    <div
                      key={variant.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-cream/65 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-ink">{variant.label}</p>
                        {variant.note && (
                          <p className="text-[11px] text-ink-muted">{variant.note}</p>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-2.5">
                        <div className="text-right">
                          <span className="font-display text-base font-bold text-forest">
                            {formatINR(variant.price)}
                          </span>
                          <span className="block text-[10px] text-ink-muted">
                            / {variant.unit.replace(/^per\s+/i, "")}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => addItem(product, variant, 1)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-forest/25 bg-milk px-3 py-1.5 text-xs font-semibold text-forest transition-all hover:bg-forest hover:text-milk"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Rate List Table */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-border-warm/80 bg-milk text-[11px] font-bold tracking-[0.12em] text-ink-muted uppercase">
                  <th className="px-6 py-3.5 sm:px-8">Product</th>
                  <th className="px-6 py-3.5">Variety / Pack Size</th>
                  <th className="px-6 py-3.5">Rate</th>
                  <th className="px-6 py-3.5 text-right sm:px-8">Quick Add</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-warm/60 text-sm">
                {PRODUCTS.flatMap((product) =>
                  product.variants.map((variant, vIndex) => (
                    <tr
                      key={variant.id}
                      className="transition-colors hover:bg-cream/55"
                    >
                      <td className="px-6 py-3.5 font-semibold text-forest-deep sm:px-8">
                        {vIndex === 0 ? (
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="h-10 w-10 rounded-xl object-cover border border-border-warm"
                            />
                            <div>
                              <span className="block">{product.name}</span>
                              <span className="font-gurmukhi block text-[11px] font-normal text-ghee">
                                {product.localName}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="pl-[3.25rem] text-xs font-medium text-ink-muted">
                            ↳ {product.name}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-ink">
                        <span className="font-medium">{variant.label}</span>
                        {variant.note && (
                          <span className="ml-2 text-xs text-ink-muted">
                            ({variant.note})
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-3.5">
                        <span className="font-display text-lg font-bold text-forest">
                          {formatINR(variant.price)}
                        </span>
                        <span className="ml-1 text-xs text-ink-muted">
                          / {variant.unit.replace(/^per\s+/i, "")}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right sm:px-8">
                        <button
                          type="button"
                          onClick={() => addItem(product, variant, 1)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-forest/25 bg-cream px-3.5 py-1.5 text-xs font-semibold text-forest transition-all hover:bg-forest hover:text-milk"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
