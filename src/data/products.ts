export type ProductCategory = "milk" | "curd-paneer" | "ghee" | "sweets-khoa";

export interface ProductVariant {
  id: string;
  label: string;
  shortLabel: string;
  price: number;
  unit: string;
  note?: string;
}

export interface Product {
  id: string;
  name: string;
  localName: string;
  category: ProductCategory;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  description: string;
  badge?: string;
  highlights: string[];
  variants: ProductVariant[];
}

export const BRAND = {
  name: "Goyal Milk Products",
  shortName: "Goyal Dairy",
  phoneRaw: "8968575309",
  phoneDisplay: "+91 89685 75309",
  whatsappNumber: "918968575309",
  experienceYears: 27,
  sinceYear: 1999,
  punjabiMotto: "ਸੇਵਾ ਦਾ ਮੌਕਾ ਦਿਓ",
  punjabiTranslit: "Seva Da Moka Deo",
  punjabiMeaning: "Give us the honour to serve your family",
  tagline: "Pure, fresh dairy crafted daily with 27 years of family trust.",
};

export const CATEGORIES: { id: "all" | ProductCategory; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "milk", label: "Fresh Milk" },
  { id: "curd-paneer", label: "Curd & Paneer" },
  { id: "ghee", label: "Desi Ghee" },
  { id: "sweets-khoa", label: "Makhan Peeda & Khoa" },
];

export const PRODUCTS: Product[] = [
  {
    id: "milk",
    name: "Fresh Pure Milk",
    localName: "ਤਾਜ਼ਾ ਦੁੱਧ · Cow & Buffalo",
    category: "milk",
    categoryLabel: "Fresh Milk",
    image: "/images/milk.jpg",
    imageAlt: "Fresh pure cow and buffalo milk in clear glass bottles",
    description:
      "Pure farm-fresh Cow and rich, creamy Buffalo milk daily.",
    badge: "Daily Fresh",
    highlights: ["Zero water or preservatives", "Morning & evening availability"],
    variants: [
      {
        id: "milk-cow",
        label: "Cow Milk",
        shortLabel: "Cow",
        price: 65,
        unit: "per kg",
        note: "Light & wholesome",
      },
      {
        id: "milk-buffalo-80",
        label: "Buffalo Milk (Standard)",
        shortLabel: "Buffalo",
        price: 80,
        unit: "per kg",
        note: "Naturally rich & creamy",
      },
      {
        id: "milk-buffalo-100",
        label: "Buffalo Milk (Special Full Cream)",
        shortLabel: "Buffalo Special",
        price: 100,
        unit: "per kg",
        note: "Extra thick malai layer",
      },
    ],
  },
  {
    id: "curd",
    name: "Fresh Curd (Dahi)",
    localName: "ਮਿੱਠਾ ਤੇ ਗਾੜ੍ਹਾ ਦਹੀਂ",
    category: "curd-paneer",
    categoryLabel: "Curd & Paneer",
    image: "/images/curd.jpg",
    imageAlt: "Thick creamy homemade Indian curd with malai in a terracotta clay bowl",
    description:
      "Thick, creamy, naturally set curd with a rich malai layer.",
    badge: "Customer Favourite",
    highlights: ["Naturally cultured daily", "Rich, non-sour taste"],
    variants: [
      {
        id: "curd-1kg",
        label: "1 kg",
        shortLabel: "1 kg",
        price: 120,
        unit: "1 kg",
        note: "Family pack",
      },
      {
        id: "curd-500g",
        label: "Half kg (500g)",
        shortLabel: "Half kg",
        price: 60,
        unit: "500g",
        note: "Everyday pack",
      },
    ],
  },
  {
    id: "paneer",
    name: "Soft Fresh Paneer",
    localName: "ਤਾਜ਼ਾ ਨਰਮ ਪਨੀਰ",
    category: "curd-paneer",
    categoryLabel: "Curd & Paneer",
    image: "/images/paneer.jpg",
    imageAlt: "Fresh snowy white soft Indian paneer slab and cubes on a ceramic plate",
    description:
      "Soft, spongy malai paneer made fresh daily from pure milk.",
    badge: "Made Fresh",
    highlights: ["Soft & spongy texture", "No starch or artificial binders"],
    variants: [
      {
        id: "paneer-1kg",
        label: "1 kg",
        shortLabel: "1 kg",
        price: 440,
        unit: "1 kg",
        note: "Best for gatherings",
      },
      {
        id: "paneer-500g",
        label: "Half kg (500g)",
        shortLabel: "Half kg",
        price: 220,
        unit: "500g",
        note: "Family dinner pack",
      },
      {
        id: "paneer-250g",
        label: "250g",
        shortLabel: "250g",
        price: 110,
        unit: "250g",
        note: "Quick meal pack",
      },
    ],
  },
  {
    id: "desi-ghee",
    name: "Pure Desi Ghee",
    localName: "ਸ਼ੁੱਧ ਦੇਸੀ ਘਿਓ · Cow & Buffalo",
    category: "ghee",
    categoryLabel: "Desi Ghee",
    image: "/images/desi-ghee.jpg",
    imageAlt: "Golden granular pure Indian desi ghee in a glass jar with a brass bowl and spoon",
    description:
      "Slow-simmered, aromatic danedar Cow and Buffalo desi ghee.",
    badge: "Heritage Purity",
    highlights: ["Rich danedar grain & aroma", "Traditional slow-cooked method"],
    variants: [
      {
        id: "ghee-cow",
        label: "Cow Desi Ghee",
        shortLabel: "Cow Ghee",
        price: 1400,
        unit: "per kg",
        note: "Golden & aromatic",
      },
      {
        id: "ghee-buffalo",
        label: "Buffalo Desi Ghee",
        shortLabel: "Buffalo Ghee",
        price: 900,
        unit: "per kg",
        note: "Rich & classic",
      },
    ],
  },
  {
    id: "makhan-peeda",
    name: "Makhan Peeda",
    localName: "ਤਾਜ਼ਾ ਮੱਖਣ ਪੇੜਾ",
    category: "sweets-khoa",
    categoryLabel: "Makhan Peeda & Khoa",
    image: "/images/makhan-peeda.jpg",
    imageAlt: "Fresh soft golden Indian makhan peeda sweets garnished with almond and pistachio slivers",
    description:
      "Traditional soft Punjabi makhan peeda crafted from fresh milk.",
    badge: "Traditional Sweet",
    highlights: ["Soft melt-in-mouth bite", "Ideal for puja, gifts & guests"],
    variants: [
      {
        id: "peeda-1kg",
        label: "1 kg Box",
        shortLabel: "1 kg",
        price: 600,
        unit: "per kg",
        note: "Party & festival box",
      },
      {
        id: "peeda-piece",
        label: "Single Piece",
        shortLabel: "1 Piece",
        price: 15,
        unit: "per piece",
        note: "Fresh individual treat",
      },
    ],
  },
  {
    id: "khoa",
    name: "Khoa (Pure Fresh)",
    localName: "ਸ਼ੁੱਧ ਤਾਜ਼ਾ ਖੋਆ (ਮਾਵਾ)",
    category: "sweets-khoa",
    categoryLabel: "Makhan Peeda & Khoa",
    image: "/images/khoa.jpg",
    imageAlt: "Fresh pure crumbly ivory-cream Indian khoa mawa in a ceramic bowl",
    description:
      "Pure, slow-reduced fresh khoa (mawa) for mithai and desserts.",
    badge: "100% Pure Mawa",
    highlights: ["No milk powder or fillers", "Freshly prepared batches"],
    variants: [
      {
        id: "khoa-1kg",
        label: "1 kg",
        shortLabel: "1 kg",
        price: 480,
        unit: "per kg",
        note: "Rich pure mawa",
      },
    ],
  },
];

export interface CartItem {
  productId: string;
  productName: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  unit: string;
  quantity: number;
  image: string;
}

export interface CustomerDetails {
  name: string;
  address: string;
  deliverySlot: "Morning Delivery" | "Evening Delivery" | "Store Pickup";
  notes: string;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  customer?: Partial<CustomerDetails>
): string {
  const lines: string[] = [];
  lines.push(`Namaste *${BRAND.name}*! 🙏`);
  lines.push(`I would like to place an order:`);
  lines.push("");

  let total = 0;
  items.forEach((item, idx) => {
    const lineTotal = item.unitPrice * item.quantity;
    total += lineTotal;
    lines.push(
      `${idx + 1}. *${item.productName}* (${item.variantLabel}) — Qty: ${item.quantity} × ₹${item.unitPrice} = *₹${lineTotal}*`
    );
  });

  lines.push("");
  lines.push(`*Estimated Total: ₹${total}*`);

  if (customer?.name?.trim()) {
    lines.push("");
    lines.push(`Name: ${customer.name.trim()}`);
  }
  if (customer?.address?.trim()) {
    lines.push(`Address / Area: ${customer.address.trim()}`);
  }
  if (customer?.deliverySlot) {
    lines.push(`Preferred Time: ${customer.deliverySlot}`);
  }
  if (customer?.notes?.trim()) {
    lines.push(`Note: ${customer.notes.trim()}`);
  }

  lines.push("");
  lines.push("Please confirm availability. Thank you!");
  lines.push(`${BRAND.punjabiMotto}`);

  return lines.join("\n");
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getQuickInquiryUrl(): string {
  const message = `Namaste *${BRAND.name}*! 🙏\nI would like to order fresh dairy products. Please share today's availability.\n${BRAND.punjabiMotto}`;
  return getWhatsAppUrl(message);
}
