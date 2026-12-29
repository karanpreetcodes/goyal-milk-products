import { ArrowDown, Award, CheckCircle2, Sparkles } from "lucide-react";
import { BRAND, getQuickInquiryUrl } from "@/data/products";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border-warm/70 bg-white"
    >
      {/* Subtle ambient glow & decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[28rem] w-[28rem] rounded-full bg-ghee-soft/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full border border-ghee/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-forest/[0.04] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          {/* Heritage Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-ghee/40 bg-ghee-soft/70 px-4 py-1.5 text-xs font-semibold text-forest-deep shadow-2xs ring-1 ring-ghee/15">
            <Award className="h-3.5 w-3.5 text-ghee" />
            <span>{BRAND.experienceYears} Years of Experience · Trusted Since {BRAND.sinceYear}</span>
          </div>

          {/* Punjabi Hospitality Line */}
          <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-gurmukhi text-2xl font-bold tracking-wide text-forest sm:text-3xl">
              {BRAND.punjabiMotto}
            </span>
            <span className="text-xs font-medium tracking-wider text-ghee uppercase">
              ({BRAND.punjabiTranslit})
            </span>
          </div>

          {/* Display Headline */}
          <h1 className="font-display mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-forest-deep sm:text-5xl lg:text-[3.5rem]">
            Pure, fresh dairy{" "}
            <span className="text-ghee italic">straight from tradition</span> to your home.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            At <strong className="font-semibold text-ink">{BRAND.name}</strong>, we prepare
            wholesome cow &amp; buffalo milk, thick malai curd, soft fresh paneer, pure desi ghee,
            makhan peeda, and fresh khoa every day—with the same honesty families have trusted for{" "}
            <strong className="font-semibold text-ink">{BRAND.experienceYears} years</strong>.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-forest to-forest-deep px-6 py-3.5 text-sm font-semibold text-milk shadow-lg shadow-forest/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-forest/25 active:translate-y-0"
            >
              <span>Browse Dairy Products</span>
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href={getQuickInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-whatsapp/25 transition-all hover:-translate-y-0.5 hover:bg-whatsapp-dark hover:shadow-xl hover:shadow-whatsapp/30 active:translate-y-0"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Trust Micro-Bar */}
          <div className="mt-9 grid grid-cols-1 gap-3 border-t border-border-warm/80 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 rounded-2xl border border-border-warm/70 bg-cream/35 px-3.5 py-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                <CheckCircle2 className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold text-ink">
                100% Pure &amp; Unadulterated
              </span>
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-border-warm/70 bg-cream/35 px-3.5 py-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                <CheckCircle2 className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold text-ink">
                Fresh Batches Daily
              </span>
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-border-warm/70 bg-cream/35 px-3.5 py-2.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ghee/15 text-ghee">
                <CheckCircle2 className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold text-ink">
                Direct Order: {BRAND.phoneRaw}
              </span>
            </div>
          </div>
        </div>

        {/* Right Hero Photography */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            {/* Soft decorative backdrop frame */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 h-full w-full rounded-[2rem] border border-ghee/40 bg-ghee-soft/50 sm:-right-4 sm:-bottom-4"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-border-warm bg-milk shadow-2xl shadow-forest/10">
              <img
                src="/images/hero-dairy.jpg"
                alt="Fresh milk in glass bottle, thick creamy curd in clay matka, golden desi ghee jar, and soft paneer cubes from Goyal Milk Products"
                className="aspect-[4/3] w-full object-cover"
              />
              {/* Floating frosted caption bar */}
              <div className="pointer-events-none absolute right-3.5 bottom-3.5 left-3.5 rounded-2xl border border-milk/15 bg-forest-deep/75 px-4 py-3 text-milk shadow-lg backdrop-blur-md sm:right-5 sm:bottom-5 sm:left-5 sm:px-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-gurmukhi text-base font-semibold leading-tight text-ghee-light sm:text-lg">
                      ਸ਼ੁੱਧਤਾ ਤੇ ਭਰੋਸਾ · {BRAND.punjabiMotto}
                    </p>
                    <p className="mt-0.5 text-xs text-milk/90">
                      Fresh Milk · Curd · Paneer · Desi Ghee · Makhan Peeda · Khoa
                    </p>
                  </div>
                  <span className="hidden rounded-full border border-ghee-light/30 bg-ghee/20 px-3 py-1 text-[11px] font-semibold text-ghee-light sm:inline-block">
                    Daily Fresh
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Heritage Seal */}
            <div className="animate-float-gentle absolute -top-4 -left-3 hidden items-center gap-3 rounded-2xl border border-ghee/35 bg-milk/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:flex">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-ghee-light">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold leading-none text-forest-deep">
                  {BRAND.experienceYears}+ Years
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-ink-muted">
                  Serving Pure Goodness
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
