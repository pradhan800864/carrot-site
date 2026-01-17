import Navbar from "@/components/Navbar";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import DetailsSection from "@/components/DetailsSection";
import FreshnessSection from "@/components/FreshnessSection";
import BuyNowSection from "@/components/BuyNowSection";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="bg-white min-h-screen">
            <Navbar />

            {/* Scrollytelling Section */}
            <div className="relative">
                <ProductTextOverlays />
                <ProductBottleScroll />
            </div>

            <DetailsSection />
            <FreshnessSection />
            <BuyNowSection />

            <Footer />
        </main>
    );
}
