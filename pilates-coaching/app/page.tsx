import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { ScheduleSection } from "@/components/sections/ScheduleSection";
import { InstructorSpotlight } from "@/components/sections/InstructorSpotlight";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ScheduleSection />
      <InstructorSpotlight />
      <ResultsSection />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
