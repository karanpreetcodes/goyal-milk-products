import { MessageCircle, Phone, ShoppingBag, Truck } from "lucide-react";
import { BRAND, getQuickInquiryUrl } from "@/data/products";
import { WhatsAppIcon } from "./WhatsAppIcon";

const STEPS = [
  {
    number: "01",
    icon: ShoppingBag,
    title: "Choose Your Fresh Items",
    description:
      "Pick Cow or Buffalo milk, Curd, Paneer, Desi Ghee, Makhan Peeda, or pure Khoa along with exact pack sizes and quantities.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "Send Order on WhatsApp",
    description:
      "Open your order cart, optionally add your name & delivery preference, and tap Send Order on WhatsApp to message us directly.",
  },
  {
    number: "03",
    icon: Truck,
    title: "Quick Confirmation & Freshness",
    description:
      "We confirm your order right on WhatsApp (8968575309) and keep your pure fresh dairy ready for timely pickup or delivery.",
  },
];

export function HowToOrder() {
  return (
    <section
      id="how-to-order"
      className="border-b border-border-warm bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-[0.18em] text-ghee uppercase">
            Simple &amp; Direct
          </span>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-forest-deep sm:text-4xl">
            How to place your order on WhatsApp
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            No logins, no apps to download, no extra fees—just send your itemized dairy list
            directly to <strong className="text-forest">{BRAND.phoneDisplay}</strong>.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group relative rounded-3xl border border-border-warm/80 bg-white p-7 shadow-[0_4px_20px_-4px_rgba(27,67,50,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-ghee/50 hover:shadow-[0_16px_32px_-8px_rgba(27,67,50,0.12)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-forest to-forest-deep text-ghee-light shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <span className="font-display rounded-full bg-cream/80 px-3 py-1 text-lg font-bold text-ghee">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-forest-deep">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Direct CTA Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-ghee/35 bg-gradient-to-br from-ghee-soft/80 via-cream/70 to-white p-7 shadow-sm sm:p-9 lg:flex-row lg:items-center">
          <div>
            <p className="font-gurmukhi text-xl font-bold text-forest sm:text-2xl">
              {BRAND.punjabiMotto} — ਤੁਹਾਡੀ ਸੇਵਾ ਵਿੱਚ ਹਮੇਸ਼ਾ ਹਾਜ਼ਰ
            </p>
            <p className="mt-1 text-sm text-ink-muted sm:text-base">
              Need bulk paneer, khoa, makhan peeda for a wedding or family function? Message or
              call us directly for fresh custom orders.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={getQuickInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              <span>WhatsApp {BRAND.phoneRaw}</span>
            </a>
            <a
              href={`tel:+91${BRAND.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-milk px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-milk"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
