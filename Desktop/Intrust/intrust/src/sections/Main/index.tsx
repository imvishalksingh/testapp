import { HeroCarousel } from "@/sections/HeroCarousel";
import { ServicesSection } from "@/sections/ServicesSection";
import { PartnersCarousel } from "@/sections/PartnersCarousel";
import { FeaturesSection } from "@/sections/FeatureSection";
import { SecuritySection } from "@/sections/SecuritySection";

export const Main = () => {
  return (
    <main className="box-border caret-transparent basis-[0%] grow">
      <HeroCarousel />
      <ServicesSection />
      <PartnersCarousel />
      <FeaturesSection />
      <SecuritySection />
        </main>
  );
};
