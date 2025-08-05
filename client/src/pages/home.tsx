import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ServicesSection from "@/components/services-section";
import ReviewsSection from "@/components/reviews-section";
import WorkGallery from "@/components/work-gallery";
import LocationSection from "@/components/location-section";
import Footer from "@/components/footer";
import FloatingBookButton from "@/components/floating-book-button";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ReviewsSection />
      <WorkGallery />
      <LocationSection />
      <Footer />
      <FloatingBookButton />
    </div>
  );
}
