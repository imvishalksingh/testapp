import { useState, useEffect } from "react";

export const Carousel = () => {
  const [curr, setCurr] = useState(0);

  const slides = [
    {
      alt: "Instant Card",
      src: "https://c.animaapp.com/mj31dimu5mHIBq/assets/ploan.jpg",
    },
    {
      alt: "NFC",
      src: "https://c.animaapp.com/mj31dimu5mHIBq/assets/nfcAdd.jpg",
    },
    {
      alt: "Home Loan",
      src: "https://c.animaapp.com/mj31dimu5mHIBq/assets/homeloan.jpg",
    },
  ];

  const autoSlideInterval = 3000; // 3 seconds

  // Auto-slide logic
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurr((curr) => (curr === slides.length - 1 ? 0 : curr + 1));
    }, autoSlideInterval);
    return () => clearInterval(slideInterval);
  }, []);

  return (
    <section className="mt-4 w-full max-w-screen-xl mx-auto px-4">
      <div className="relative h-[250px] w-full overflow-hidden rounded-xl md:h-[410px] shadow-sm border border-gray-100 bg-white">
        
        {/* The Sliding Container */}
        <div
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${curr * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="flex h-full min-w-full items-center justify-center bg-white">
              <img
                src={slide.src}
                alt={slide.alt}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>

        {/* The Dots / Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurr(i)}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                curr === i ? "bg-purple-600 w-4" : "bg-gray-300"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        
      </div>
    </section>
  );
};