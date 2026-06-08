import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CatalogoSection from "@/components/CatalogoSection";
import CotizadorSection from "@/components/CotizadorSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CatalogoSection />
        <CotizadorSection />
      </main>
      <Footer />
    </>
  );
}
