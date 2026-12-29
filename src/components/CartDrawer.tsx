"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import {
  BRAND,
  buildWhatsAppOrderMessage,
  CustomerDetails,
  formatINR,
  getWhatsAppUrl,
} from "@/data/products";
import { useCart } from "@/context/CartContext";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: "",
    address: "",
    deliverySlot: "Morning Delivery",
    notes: "",
  });
  const [copied, setCopied] = useState(false);

  const whatsappMessage = useMemo(
    () => buildWhatsAppOrderMessage(items, customer),
    [items, customer]
  );

  const whatsappUrl = useMemo(
    () => getWhatsAppUrl(whatsappMessage),
    [whatsappMessage]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your WhatsApp Order Cart"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={closeDrawer}
        className="fixed inset-0 bg-forest-deep/50 backdrop-blur-[2px] transition-opacity"
        aria-label="Close order cart backdrop"
      />

      {/* Panel */}
      <div className="animate-slide-in-right relative z-10 flex h-full w-full max-w-lg flex-col bg-milk shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-warm bg-cream px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-ghee-light">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-forest-deep">
                Your Dairy Order
              </h2>
              <p className="text-xs text-ink-muted">
                {totalItems} {totalItems === 1 ? "item" : "items"} · Sends to WhatsApp{" "}
                {BRAND.phoneRaw}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-warm bg-milk text-ink transition-colors hover:bg-cream-deep"
            aria-label="Close cart drawer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-14 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream-deep text-forest">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="font-display mt-4 text-2xl font-semibold text-forest-deep">
                Your order list is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-ink-muted">
                Add fresh milk, curd, paneer, desi ghee, makhan peeda, or pure khoa to place
                your order easily on WhatsApp.
              </p>
              <a
                href="#products"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-milk transition-colors hover:bg-forest-deep"
              >
                Browse Products
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                    Selected Items
                  </span>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="cursor-pointer text-xs font-semibold text-red-700 hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={item.variantId}
                    className="flex gap-3.5 rounded-2xl border border-border-warm bg-cream/45 p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="h-16 w-16 shrink-0 rounded-xl border border-border-warm object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-forest-deep">
                            {item.productName}
                          </p>
                          <p className="text-xs text-ink-muted">
                            {item.variantLabel} · ₹{item.unitPrice}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.variantId)}
                          className="cursor-pointer rounded-lg p-1 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-700"
                          aria-label={`Remove ${item.productName}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                            className="inline-flex h-6.5 w-6.5 cursor-pointer items-center justify-center rounded-lg border border-border-warm bg-milk text-forest hover:bg-cream-deep"
                            aria-label="Decrease item quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-ink">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                            className="inline-flex h-6.5 w-6.5 cursor-pointer items-center justify-center rounded-lg border border-border-warm bg-milk text-forest hover:bg-cream-deep"
                            aria-label="Increase item quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-display text-base font-bold text-forest">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Details */}
              <div className="space-y-3 rounded-2xl border border-border-warm bg-cream/35 p-4">
                <p className="text-xs font-bold tracking-wider text-ink-muted uppercase">
                  Delivery Details (Optional)
                </p>

                <div>
                  <label
                    htmlFor="cust-name"
                    className="mb-1 block text-xs font-medium text-ink"
                  >
                    Your Name
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    value={customer.name}
                    onChange={(e) =>
                      setCustomer((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="e.g., Harpreet Singh / Anjali Sharma"
                    className="w-full rounded-xl border border-border-warm bg-milk px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cust-address"
                    className="mb-1 block text-xs font-medium text-ink"
                  >
                    Area / Delivery Address
                  </label>
                  <input
                    id="cust-address"
                    type="text"
                    value={customer.address}
                    onChange={(e) =>
                      setCustomer((prev) => ({ ...prev, address: e.target.value }))
                    }
                    placeholder="House no., street, landmark"
                    className="w-full rounded-xl border border-border-warm bg-milk px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none"
                  />
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-medium text-ink">
                    Preferred Slot
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        "Morning Delivery",
                        "Evening Delivery",
                        "Store Pickup",
                      ] as const
                    ).map((slot) => {
                      const active = customer.deliverySlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() =>
                            setCustomer((prev) => ({ ...prev, deliverySlot: slot }))
                          }
                          className={`cursor-pointer rounded-xl border px-2 py-1.5 text-[11px] font-semibold transition-all ${
                            active
                              ? "border-forest bg-forest text-milk"
                              : "border-border-warm bg-milk text-ink-muted hover:border-forest/40"
                          }`}
                        >
                          {slot.replace(" Delivery", "")}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cust-notes"
                    className="mb-1 block text-xs font-medium text-ink"
                  >
                    Special Note
                  </label>
                  <textarea
                    id="cust-notes"
                    rows={2}
                    value={customer.notes}
                    onChange={(e) =>
                      setCustomer((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="Any preference (e.g., extra fresh paneer cubes, gift box)..."
                    className="w-full resize-none rounded-xl border border-border-warm bg-milk px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-forest focus:outline-none"
                  />
                </div>
              </div>

              {/* Message Preview */}
              <div className="rounded-2xl border border-border-warm bg-[#eef7f0] p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-wider text-forest uppercase">
                    WhatsApp Message Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-milk px-2 py-1 text-[11px] font-semibold text-forest transition-colors hover:bg-cream"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-whatsapp" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-ink">
                  {whatsappMessage}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        {items.length > 0 && (
          <div className="border-t border-border-warm bg-cream px-5 py-4 sm:px-6">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-sm font-medium text-ink-muted">
                Estimated Total
              </span>
              <span className="font-display text-2xl font-bold text-forest-deep">
                {formatINR(subtotal)}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-whatsapp/25 transition-all hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Send Order on WhatsApp ({BRAND.phoneRaw})</span>
            </a>
            <p className="mt-2 text-center text-[11px] text-ink-muted">
              Opens WhatsApp with your complete order ready to send · {BRAND.punjabiMotto}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
