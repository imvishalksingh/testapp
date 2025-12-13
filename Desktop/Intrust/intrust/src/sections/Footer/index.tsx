import { StatsSection } from "@/sections/Footer/components/StatsSection";
import { FooterContent } from "@/sections/Footer/components/FooterContent";

export const Footer = () => {
  return (
    <footer className="box-border caret-transparent mt-16">
      <StatsSection />
      <FooterContent />
    </footer>
  );
};
