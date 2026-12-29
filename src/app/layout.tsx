import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Noto_Sans_Gurmukhi } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { BRAND } from "@/data/products";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const gurmukhi = Noto_Sans_Gurmukhi({
  subsets: ["gurmukhi"],
  variable: "--font-gurmukhi",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: `${BRAND.name} | Pure Fresh Dairy — 27 Years of Trust`,
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  description:
    "Order pure cow & buffalo milk, thick fresh curd, soft paneer, pure desi ghee, makhan peeda, and fresh khoa directly on WhatsApp (8968575309). Serving families with 27 years of experience. ਸੇਵਾ ਦਾ ਮੌਕਾ ਦਿਓ।",
  keywords: [
    "Goyal Milk Products",
    "fresh milk",
    "cow milk",
    "buffalo milk",
    "fresh curd",
    "paneer",
    "desi ghee",
    "makhan peeda",
    "pure khoa",
    "mawa",
    "dairy order WhatsApp",
  ],
  openGraph: {
    title: `${BRAND.name} — Pure Fresh Dairy Since ${BRAND.sinceYear}`,
    description:
      "27 years of pure dairy trust. Order fresh milk, curd, paneer, desi ghee, makhan peeda & khoa directly on WhatsApp: 8968575309.",
    images: [{ url: "/images/hero-dairy.jpg", width: 1200, height: 900 }],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: BRAND.name,
    description:
      "Pure cow & buffalo milk, fresh thick curd, soft malai paneer, pure desi ghee, makhan peeda, and fresh khoa crafted daily since 1999.",
    telephone: BRAND.phoneDisplay,
    foundingDate: String(BRAND.sinceYear),
    currenciesAccepted: "INR",
    priceRange: "₹₹",
    image: "/images/hero-dairy.jpg",
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${gurmukhi.variable}`}
    >
      <body className="min-h-screen bg-white text-ink antialiased selection:bg-forest selection:text-milk">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
