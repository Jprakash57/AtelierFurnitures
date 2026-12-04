import { Navbar } from "@/components/Navbar";
import { HeroEditorial } from "@/components/HeroEditorial";
import { CategoryBento } from "@/components/CategoryBento";
import { CatalogSection } from "@/components/CatalogSection";
import { CraftsmanshipParallax } from "@/components/CraftsmanshipParallax";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroEditorial />
        <CategoryBento />
        <CatalogSection />
        <CraftsmanshipParallax />
      </main>
      <Footer />
      <MobileStickyBar />
    </>
  );
}
