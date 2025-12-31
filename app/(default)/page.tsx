export const metadata = {
  title: "Hotel Management Systems & Booking Integration Platform",
  description: "Complete hotel management solutions with custom system development, booking platform integrations (Airbnb, Booking.com), and real-time channel management.",
};

import Hero from "@/components/hero-home";
import BusinessCategories from "@/components/business-categories";
import FeaturesPlanet from "@/components/features-planet";
import FeaturesGrid from "@/components/features-grid";
import StatsSection from "@/components/stats-section";
import HowItWorks from "@/components/how-it-works";
import TestimonialsGrid from "@/components/testimonials-grid";
import LargeTestimonial from "@/components/large-testimonial";
import PricingPreview from "@/components/pricing-preview";
import FAQSection from "@/components/faq-section";
import Cta from "@/components/cta";
import ConstructionScrollContainer from "@/components/construction-scroll-container";
import ConstructionScrollSection from "@/components/construction-scroll-section";
import FeaturesPinnedDemo from "@/components/features-pinned-demo";
import Footer from "@/components/ui/footer";

export default function Home() {
  return (
    <ConstructionScrollContainer>
      {/* Section 1: Hero - Main value proposition with dashboard preview */}
      <ConstructionScrollSection 
        id="hero" 
        bgClass="light"
        backgroundText=""
      >
        <Hero />
      </ConstructionScrollSection>

      {/* Section 2: Live Sync Proof - Visual demonstration of platform integrations */}
      <ConstructionScrollSection 
        id="integrations" 
        bgClass="gray"
        backgroundText="SYNC"
      >
        <BusinessCategories />
      </ConstructionScrollSection>

      {/* Section 3: Stats - Trust indicators and social proof */}
      <ConstructionScrollSection 
        id="stats" 
        bgClass="light"
        backgroundText="PROVEN"
      >
        <StatsSection />
      </ConstructionScrollSection>

      {/* Section 4: Features Grid - Detailed feature breakdown */}
      <ConstructionScrollSection 
        id="features-grid" 
        bgClass="gray"
        backgroundText=""
      >
        <FeaturesGrid />
      </ConstructionScrollSection>

      {/* Section 5: How It Works - Step-by-step process */}
      {/* <ConstructionScrollSection 
        id="how-it-works" 
        bgClass="light"
        backgroundText="SIMPLE"
      >
        <HowItWorks />
      </ConstructionScrollSection> */}

      {/* Section 6: Pinned Features - Interactive multi-step showcase (PINNED) */}
      {/* <FeaturesPinnedDemo /> */}

      {/* Section 7: Features Planet - Core platform capabilities */}
      <ConstructionScrollSection 
        id="features" 
        bgClass="dark"
        backgroundText="COMPLETE"
      >
        <FeaturesPlanet />
      </ConstructionScrollSection>

      {/* Section 8: Testimonials Grid - Multiple customer stories */}
      <ConstructionScrollSection 
        id="testimonials" 
        bgClass="light"
        backgroundText="LOVED"
      >
        <TestimonialsGrid />
      </ConstructionScrollSection>

      {/* Section 9: Featured Testimonial - Highlighted success story */}
      <ConstructionScrollSection 
        id="testimonial" 
        bgClass="gray"
        backgroundText="SUCCESS"
      >
        <LargeTestimonial />
      </ConstructionScrollSection>

      {/* Section 10: Pricing - Transparent pricing options */}
      <ConstructionScrollSection 
        id="pricing" 
        bgClass="light"
        backgroundText="FLEXIBLE"
      >
        <PricingPreview />
      </ConstructionScrollSection>

      {/* Section 11: FAQ - Common questions answered */}
      <ConstructionScrollSection 
        id="faq" 
        bgClass="gray"
        backgroundText="ANSWERS"
      >
        <FAQSection />
      </ConstructionScrollSection>

      {/* Section 12: Call to Action - Final conversion point */}
      <ConstructionScrollSection 
        id="cta" 
        bgClass="blue"
        backgroundText="START NOW"
      >
        <Cta />
      </ConstructionScrollSection>

      {/* Footer - outside snap sections */}
      <div className="relative">
        <Footer border={true} />
      </div>
    </ConstructionScrollContainer>
  );
}
