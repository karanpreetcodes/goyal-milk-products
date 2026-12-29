"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { BRAND } from "@/data/products";

const FAQS = [
  {
    question: "How do I place a daily or one-time dairy order?",
    answer: `Simply choose your products and pack sizes above, tap "Add to Order", and open your cart to send the complete itemized list straight to our WhatsApp (${BRAND.phoneDisplay}). You can also call or message us directly anytime.`,
  },
  {
    question: "Do you supply fresh paneer, curd, and khoa for weddings or family functions?",
    answer:
      "Yes! We regularly prepare fresh bulk batches of soft malai paneer, thick dahi, pure khoa (mawa), makhan peeda, and desi ghee for weddings, path bhog, festivals, and family gatherings. Please message us a day or two in advance for large quantities.",
  },
  {
    question: "Is your Desi Ghee and Khoa 100% pure?",
    answer:
      "Absolutely. For 27 years since 1999, purity has been our foundation. Our cow and buffalo desi ghee is slow-simmered using traditional methods, and our khoa is prepared strictly from pure fresh milk with zero milk powder or starch fillers.",
  },
  {
    question: "What are the available delivery or pickup slots?",
    answer:
      "We serve fresh morning and evening batches as well as direct store pickup. When sending your WhatsApp order, you can select Morning, Evening, or Store Pickup, and we will confirm exact timing right away.",
  },
  {
    question: "How do I pay for my WhatsApp order?",
    answer:
      "There is no online checkout fee or forced prepayment on this website. Once we confirm your order on WhatsApp, you can pay conveniently via Cash or UPI at the time of delivery or store pickup.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-border-warm bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.18em] text-ghee uppercase">
            Common Questions
          </span>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-forest-deep sm:text-4xl">
            Everything you need to know
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            Clear answers about our daily freshness, bulk orders, and WhatsApp ordering.
          </p>
        </div>

        <div className="mt-10 divide-y divide-border-warm/80 overflow-hidden rounded-3xl border border-border-warm/80 bg-white shadow-[0_4px_24px_-6px_rgba(27,67,50,0.07)]">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`px-6 py-5 transition-colors sm:px-8 ${
                  isOpen ? "bg-cream/30" : "hover:bg-cream/20"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-lg font-semibold text-forest-deep sm:text-xl">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-warm bg-milk text-forest transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-forest text-milk" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
