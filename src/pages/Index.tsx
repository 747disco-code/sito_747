import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EventsSection from "@/components/EventsSection";
import PackagesSection from "@/components/PackagesSection";
import LocationSection from "@/components/LocationSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import MapSection from "@/components/MapSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import PromoPopup from "@/components/PromoPopup";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <EventsSection />
        <PackagesSection />
        <LocationSection />
        <TestimonialsSection />
        <MapSection />
        <ContactSection />
      </main>
      <Footer />
      <PromoPopup delayMs={4000} />
    </div>
  );
};

export default Index;
