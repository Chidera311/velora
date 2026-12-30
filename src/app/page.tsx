import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/ui/LoadingScreen";
import HeroSection from "@/components/home/HeroSection";
import HomeScrollOrchestrator from "@/components/home/HomeScrollOrchestrator";
import CategorySection from "@/components/home/CategorySection";
import FeaturedSection from "@/components/home/FeaturedSection";
import NewArrivalsSection from "@/components/home/NewArrivalsSection";
import BrandExperienceSection from "@/components/home/BrandExperienceSection";
import NewsletterSection from "@/components/home/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <HomeScrollOrchestrator />
      <main>
        <div data-hero-content>
          <HeroSection />
        </div>
        <CategorySection />
        <FeaturedSection />
        <NewArrivalsSection />
        <BrandExperienceSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}