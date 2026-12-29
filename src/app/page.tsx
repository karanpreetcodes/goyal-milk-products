import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProductCatalog } from "@/components/ProductCatalog";
import { LegacySection } from "@/components/LegacySection";
import { HowToOrder } from "@/components/HowToOrder";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingCartBar } from "@/components/FloatingCartBar";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProductCatalog />
        <LegacySection />
        <HowToOrder />
        <FaqSection />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingCartBar />
    </div>
  );
}
