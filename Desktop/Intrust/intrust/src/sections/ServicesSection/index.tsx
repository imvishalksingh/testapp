import { ServiceCard } from "@/sections/ServicesSection/components/ServiceCard";

export const ServicesSection = () => {
  return (
    <div className="box-border caret-transparent">
      <section className="box-border caret-transparent max-w-screen-xl mt-6 mb-8 mx-auto px-4 md:mt-12 md:mb-16 md:px-8">
        <div className="relative box-border caret-transparent">
          <div className="absolute box-border caret-transparent z-20 left-2/4 -top-4 md:-top-5">
            <div className="relative items-center bg-indigo-600 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.1)_0px_1px_2px_-1px] box-border caret-transparent inline-flex px-3.5 py-1.5 rounded-md md:px-5 md:py-2">
              <span className="absolute bg-[oklab(0.999994_0.0000455678_0.0000200868_/_0.35)] box-border caret-transparent block h-3.5 mix-blend-overlay w-3.5 rounded-[3.35544e+07px] left-6 -top-1.5 md:h-4 md:w-4 md:-top-2"></span>
              <span className="text-white text-xs font-medium box-border caret-transparent block tracking-[0.3px] leading-4 text-nowrap md:text-sm md:tracking-[0.35px] md:leading-5">
                OUR SERVICES
              </span>
            </div>
          </div>
          <div className="bg-[linear-gradient(in_oklab,rgb(231,220,255)_0%,rgb(255,255,255)_100%)] shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,oklab(0_0_0_/_0.05)_0px_0px_0px_1px,rgba(0,0,0,0)_0px_0px_0px_0px] box-border caret-transparent overflow-hidden rounded-xl">
            <div className="box-border caret-transparent pt-9 pb-5 px-4 md:pt-14 md:pb-10 md:px-10">
              <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-4 md:gap-x-7 md:grid-cols-[repeat(5,minmax(0px,1fr))] md:gap-y-7">
                <ServiceCard
                  title="Home Loan"
                  imageUrl="https://c.animaapp.com/mj31dimu5mHIBq/assets/home-loan.png"
                  imageAlt="Home Loan"
                />
                <ServiceCard
                  title="NFC Smart Card"
                  imageUrl="https://c.animaapp.com/mj31dimu5mHIBq/assets/nfc.png"
                  imageAlt="NFC Smart Card"
                />
                <ServiceCard
                  title="CIBIL Report"
                  imageUrl="https://c.animaapp.com/mj31dimu5mHIBq/assets/speedometer.png"
                  imageAlt="CIBIL Report"
                />
                <ServiceCard
                  title="Shopping"
                  imageUrl="https://c.animaapp.com/mj31dimu5mHIBq/assets/online-shopping.png"
                  imageAlt="Shopping"
                />
                <ServiceCard
                  title="KYC"
                  imageUrl="https://c.animaapp.com/mj31dimu5mHIBq/assets/customer.png"
                  imageAlt="KYC"
                />
              </div>
              <div className="items-center box-border caret-transparent flex justify-center mt-6 md:mt-8">
                <a
                  href="/services"
                  className="text-white text-sm font-medium items-center bg-indigo-600 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.1)_0px_1px_2px_-1px] box-border caret-transparent gap-x-2 flex leading-5 gap-y-2 px-5 py-2.5 rounded-[3.35544e+07px] md:text-[15px] md:leading-[21.4286px] md:px-7 md:py-3.5"
                >
                  <span className="text-sm box-border caret-transparent block leading-5 md:text-[15px] md:leading-[21.4286px]">
                    Explore Services
                  </span>
                  <span className="text-sm items-center bg-[oklab(0.999994_0.0000455678_0.0000200868_/_0.2)] box-border caret-transparent flex h-5 justify-center leading-5 w-5 rounded-[3.35544e+07px] md:text-[15px] md:h-6 md:leading-[21.4286px] md:w-6">
                    →
                  </span>
                </a>
              </div>
            </div>
            <div className="absolute bg-[linear-gradient(in_oklab,rgba(0,0,0,0)_0%,rgb(255,255,255)_100%)] box-border caret-transparent h-8 pointer-events-none bottom-0 inset-x-0 md:h-10"></div>
          </div>
        </div>
      </section>
    </div>
  );
};
