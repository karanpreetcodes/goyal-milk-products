import { Award, Phone } from "lucide-react";
import { BRAND, getQuickInquiryUrl, PRODUCTS } from "@/data/products";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  return (
    <footer id="contact" className="bg-forest-deep text-milk">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex rounded-2xl bg-white px-4 py-2.5 shadow-md">
                <img
                  src="/images/logo.png"
                  alt={`${BRAND.name} — Pure, Fresh, Healthy`}
                  className="h-14 w-auto object-contain sm:h-16"
                />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-milk">
                  {BRAND.name}
                </h2>
                <p className="text-xs font-medium tracking-[0.14em] text-ghee-light uppercase">
                  Since {BRAND.sinceYear} · {BRAND.experienceYears} Years of Experience
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-milk/75">
              Pure cow &amp; buffalo milk, thick curd, soft fresh paneer, pure desi ghee,
              makhan peeda, and fresh khoa — prepared with honesty and love for every family.
            </p>

            {/* Punjabi Closing Hospitality */}
            <div className="mt-6 inline-block rounded-2xl border border-ghee-light/25 bg-forest/70 px-5 py-3.5">
              <p className="font-gurmukhi text-2xl font-bold text-ghee-light">
                {BRAND.punjabiMotto}
              </p>
              <p className="mt-0.5 text-xs text-milk/75">
                {BRAND.punjabiTranslit} · Always honoured to serve you
              </p>
            </div>
          </div>

          {/* Products Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.18em] text-ghee-light uppercase">
              Our Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-milk/80">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href="#products"
                    className="transition-colors hover:text-ghee-light"
                  >
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Order / Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold tracking-[0.18em] text-ghee-light uppercase">
              Direct Order &amp; Contact
            </h3>
            <p className="mt-4 text-sm text-milk/80">
              Place daily or bulk orders quickly by WhatsApp or phone call:
            </p>

            <p className="font-display mt-2 text-3xl font-bold tracking-wide text-milk">
              {BRAND.phoneDisplay}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={getQuickInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>Order on WhatsApp</span>
              </a>
              <a
                href={`tel:+91${BRAND.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-milk/25 px-5 py-2.5 text-sm font-semibold text-milk transition-colors hover:border-ghee-light hover:text-ghee-light"
              >
                <Phone className="h-4 w-4" />
                <span>Call {BRAND.phoneRaw}</span>
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-ghee-light/90">
              <Award className="h-4 w-4 shrink-0" />
              <span>{BRAND.experienceYears} Years of Pure Dairy Heritage</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-milk/15 pt-6 text-xs text-milk/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="font-gurmukhi text-sm text-ghee-light/85">
            {BRAND.punjabiMotto} · Pure &amp; Fresh Always
          </p>
        </div>
      </div>
    </footer>
  );
}
