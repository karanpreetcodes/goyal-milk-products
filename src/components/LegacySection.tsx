import { Award, Clock, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";
import { BRAND } from "@/data/products";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "100% Pure & Honest",
    text: "Zero adulteration, zero synthetic fillers, zero compromises. Every drop of milk and spoon of ghee meets our family's own standard.",
  },
  {
    icon: Clock,
    title: "Fresh Daily Preparation",
    text: "Thick curd, soft malai paneer, fresh khoa, and makhan peeda prepared in clean daily batches so you enjoy unmatched freshness.",
  },
  {
    icon: Leaf,
    title: "Traditional Methods",
    text: "From slow-simmered danedar desi ghee to naturally set dahi, we preserve the timeless flavours of authentic Punjabi dairy.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Family Service",
    text: "For 27 years, generations of families have relied on Goyal Milk Products for everyday nutrition and festive celebrations.",
  },
];

export function LegacySection() {
  return (
    <section
      id="legacy"
      className="relative overflow-hidden bg-forest py-18 text-milk sm:py-24"
    >
      {/* Decorative accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full border border-ghee-light/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-ghee/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Heritage Story */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-ghee-light/30 bg-forest-deep/60 px-4 py-1.5 text-xs font-semibold text-ghee-light">
              <Award className="h-3.5 w-3.5" />
              <span>{BRAND.experienceYears} Years of Experience</span>
            </div>

            <h2 className="font-display mt-5 text-3xl font-semibold leading-tight tracking-tight text-milk sm:text-4xl lg:text-[2.75rem]">
              Built on purity, trust, and{" "}
              <span className="text-ghee-light italic">27 years of dedication.</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-milk/80">
              Since {BRAND.sinceYear}, <strong className="text-milk">{BRAND.name}</strong> has
              been more than a dairy shop—it has been a promise of pure, wholesome food served
              straight from the heart. Whether it&apos;s your morning glass of milk, dinner
              paneer, festival khoa, or golden desi ghee, we serve every order with gratitude.
            </p>

            {/* Prominent Punjabi Blessing Card */}
            <div className="mt-8 rounded-3xl border border-ghee-light/30 bg-forest-deep/75 p-6 backdrop-blur-sm">
              <p className="text-[11px] font-bold tracking-[0.2em] text-ghee-light/85 uppercase">
                Our Heartfelt Promise
              </p>
              <p className="font-gurmukhi mt-2 text-3xl font-bold tracking-wide text-ghee-light sm:text-4xl">
                {BRAND.punjabiMotto}
              </p>
              <p className="mt-1.5 text-sm font-medium text-milk/85">
                {BRAND.punjabiTranslit} — &ldquo;{BRAND.punjabiMeaning}&rdquo;
              </p>
            </div>
          </div>

          {/* Right Purity Pillars Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-milk/12 bg-milk/[0.06] p-6 backdrop-blur-sm transition-colors hover:border-ghee-light/35 hover:bg-milk/[0.1]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ghee/20 text-ghee-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display mt-4 text-xl font-semibold text-milk">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-milk/75">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Heritage Stats Strip */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-milk/15 pt-10 md:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-bold text-ghee-light sm:text-4xl">
              {BRAND.experienceYears}+
            </p>
            <p className="mt-1 text-xs font-medium tracking-wider text-milk/75 uppercase">
              Years of Experience
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-ghee-light sm:text-4xl">
              100%
            </p>
            <p className="mt-1 text-xs font-medium tracking-wider text-milk/75 uppercase">
              Pure &amp; Fresh Dairy
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-ghee-light sm:text-4xl">
              6
            </p>
            <p className="mt-1 text-xs font-medium tracking-wider text-milk/75 uppercase">
              Fresh Core Products
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-ghee-light sm:text-4xl">
              1-Tap
            </p>
            <p className="mt-1 text-xs font-medium tracking-wider text-milk/75 uppercase">
              WhatsApp Ordering
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
