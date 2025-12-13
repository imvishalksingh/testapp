import { FooterBrand } from "@/sections/Footer/components/FooterBrand";
import { DesktopFooterNav } from "@/sections/Footer/components/DesktopFooterNav";
import { MobileFooterAccordion } from "@/sections/Footer/components/MobileFooterAccordion";
import { FooterActions } from "@/sections/Footer/components/FooterActions";

export const FooterContent = () => {
  return (
    <section className="bg-white box-border caret-transparent">
      <div className="box-border caret-transparent max-w-screen-xl mx-auto px-4 py-10 md:px-8">
        <div className="box-border caret-transparent gap-x-10 grid gap-y-10">
          <FooterBrand />
          <DesktopFooterNav />
          <MobileFooterAccordion />
          <FooterActions />
        </div>
      </div>
      <div className="box-border caret-transparent border-t border-solid border-[oklch(0.279_0.041_260.031)]">
        <div className="text-[oklch(0.554_0.046_257.417)] text-xs box-border caret-transparent leading-4 max-w-screen-xl text-center mx-auto px-4 py-6 md:px-8">
          © 2025, All rights reserved.
        </div>
      </div>
    </section>
  );
};
