import { Header } from "@/components/restaurant/header";
import { Footer } from "@/components/restaurant/footer";
import { HeroSection } from "@/components/restaurant/hero-section";
import { SignatureDishesSection } from "@/components/restaurant/signature-dishes-section";
import { MenuSection } from "@/components/restaurant/menu-section";
import { TestimonialsSection } from "@/components/restaurant/testimonials-section";
import { GallerySection } from "@/components/restaurant/gallery-section";
import { AboutSection } from "@/components/restaurant/about-section";
import { ContactSection } from "@/components/restaurant/contact-section";
import { MobileStickyCTA } from "@/components/restaurant/mobile-sticky-cta";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      {/* Navigation */}
      <Header />

      {/* Hero Section - Full Screen */}
      <HeroSection />

      {/* About Section */}
      <AboutSection />

      {/* Signature Dishes */}
      <SignatureDishesSection />

      {/* Full Menu */}
      <MenuSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Gallery */}
      <GallerySection />

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky CTA */}
      <MobileStickyCTA />
    </main>
  );
}
