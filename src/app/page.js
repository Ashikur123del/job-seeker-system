import CTASection from "@/components/CTASection";
import FeaturedJobs from "@/components/FeaturedJobs";
import FeaturesSection from "@/components/FeaturesSection";
import HeroStats from "@/components/HeroStat";
import PricingSection from "@/components/PricingSection";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroStats />
      <FeaturedJobs />
      <FeaturesSection />
      <PricingSection />
      <CTASection />
    </div>
  );
}
