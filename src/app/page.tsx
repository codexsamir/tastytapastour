import { CtaBanner } from "@/components/home/cta-banner";
import { HeroSection } from "@/components/home/hero-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { StoryBento } from "@/components/home/story-bento";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { ToursShowcase } from "@/components/home/tours-showcase";
import { TrustBadges } from "@/components/home/trust-badges";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <StoryBento />
      <ToursShowcase />
      <TestimonialsSection />
      <CtaBanner />
      <NewsletterSection />
    </>
  );
}
