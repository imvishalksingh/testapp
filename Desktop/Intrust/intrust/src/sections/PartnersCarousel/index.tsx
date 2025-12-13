import React, { useState, useEffect } from "react";

// Mock Data
const CAROUSEL_ITEMS = [
  {
    id: 1,
    title: "Groceries",
    color: "bg-purple-100",
    img: "https://cdn-icons-png.flaticon.com/512/3724/3724720.png",
  },
  {
    id: 2,
    title: "Home & Kitchen",
    color: "bg-orange-100",
    img: "https://cdn-icons-png.flaticon.com/512/3565/3565418.png",
  },
  {
    id: 3,
    title: "INTRUST NFC Card",
    isMain: true,
    img: "https://img.freepik.com/free-vector/gradient-technological-background_23-2148884155.jpg",
  },
  {
    id: 4,
    title: "Electronics",
    color: "bg-blue-100",
    img: "https://cdn-icons-png.flaticon.com/512/3659/3659899.png",
  },
  {
    id: 5,
    title: "Beauty",
    color: "bg-pink-100",
    img: "https://cdn-icons-png.flaticon.com/512/2922/2922359.png",
  },
];

export const PartnersCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(2);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CAROUSEL_ITEMS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Logic to spread cards horizontally across the screen
  // -2 (Far Left), -1 (Left), 0 (Center), 1 (Right), 2 (Far Right)
  const getCardStyle = (index: number) => {
    const total = CAROUSEL_ITEMS.length;
    let position = (index - currentIndex + total) % total;
    if (position > total / 2) position -= total;

    // Default: Hidden/Offscreen (if you add more items later)
    let style = {
      left: "50%",
      opacity: 0,
      zIndex: 0,
      transform: "translate(-50%, -50%) scale(0.5)",
    };

    // 1. CENTER (Active)
    if (position === 0) {
      style = {
        left: "50%", // Dead Center
        opacity: 1,
        zIndex: 50,
        transform: "translate(-50%, -50%) scale(1)",
      };
    } 
    // 2. IMMEDIATE LEFT
    else if (position === -1) {
      style = {
        left: "30%", // Spaced out to the left
        opacity: 0.9,
        zIndex: 40,
        transform: "translate(-50%, -50%) scale(0.85)",
      };
    } 
    // 3. IMMEDIATE RIGHT
    else if (position === 1) {
      style = {
        left: "70%", // Spaced out to the right
        opacity: 0.9,
        zIndex: 40,
        transform: "translate(-50%, -50%) scale(0.85)",
      };
    } 
    // 4. FAR LEFT
    else if (position === -2) {
      style = {
        left: "12%", // Far left edge
        opacity: 0.7,
        zIndex: 30,
        transform: "translate(-50%, -50%) scale(0.65)",
      };
    } 
    // 5. FAR RIGHT
    else if (position === 2) {
      style = {
        left: "88%", // Far right edge
        opacity: 0.7,
        zIndex: 30,
        transform: "translate(-50%, -50%) scale(0.65)",
      };
    }

    return style;
  };

  return (
    <div className="w-full bg-[#9F7AEA] py-8 overflow-hidden relative select-none flex flex-col items-center justify-center">
      
      {/* Cards Container */}
      <div 
        className="relative w-full max-w-[1600px] h-[300px] md:h-[420px] mx-auto"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {CAROUSEL_ITEMS.map((item, index) => {
          const style = getCardStyle(index);
          const isCenter = (index - currentIndex + CAROUSEL_ITEMS.length) % CAROUSEL_ITEMS.length === 0;

          return (
            <div
              key={item.id}
              className={`absolute top-1/2 rounded-2xl shadow-xl transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer bg-white overflow-hidden
                ${isCenter ? 'w-[280px] h-[280px] md:w-[350px] md:h-[350px] shadow-2xl' : 'w-[280px] h-[280px] md:w-[320px] md:h-[320px]'}
              `}
              style={style}
              onClick={() => setCurrentIndex(index)}
            >
              {/* CONTENT */}
              {item.isMain ? (
                // AD CARD (Center Style)
                <div className="w-full h-full relative">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center justify-center">
                     <span className="text-white font-bold text-lg mb-2 drop-shadow-md">Tap. Connect. Share.</span>
                     <button className="bg-yellow-400 text-black text-xs font-bold px-4 py-2 rounded-full shadow-lg hover:scale-105 transition-transform">
                        VISIT US NOW!
                     </button>
                  </div>
                </div>
              ) : (
                // CATEGORY CARD (Standard Style)
                <div className="w-full h-full p-4 flex flex-col items-center justify-between">
                  <div className={`w-full h-[75%] ${item.color} rounded-xl flex items-center justify-center relative`}>
                    <img src={item.img} alt={item.title} className="w-1/2 h-1/2 object-contain mix-blend-multiply opacity-80" />
                  </div>
                  <div className="h-[25%] flex items-center justify-center">
                    <span className="text-gray-800 font-semibold text-lg">{item.title}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex gap-2 mt-4 z-50">
        {CAROUSEL_ITEMS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`transition-all duration-300 rounded-full h-2 ${
              currentIndex === idx ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};