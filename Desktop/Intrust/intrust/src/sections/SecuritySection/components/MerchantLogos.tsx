// src/sections/SecuritySection/components/MerchantLogos.jsx

import React from 'react';

// Array of logo data for easier mapping
const logos = [
    { alt: "UPI", src: "https://c.animaapp.com/mj31dimu5mHIBq/assets/upi.png" },
    { alt: "Myntra", src: "https://c.animaapp.com/mj31dimu5mHIBq/assets/myntra.png" },
    { alt: "Amazon", src: "https://c.animaapp.com/mj31dimu5mHIBq/assets/amazon.png" },
    { alt: "Flipkart", src: "https://c.animaapp.com/mj31dimu5mHIBq/assets/flipkart.png" },
    { alt: "ajio", src: "https://c.animaapp.com/mj31dimu5mHIBq/assets/ajio.png" },
    { alt: "jiomart", src: "https://c.animaapp.com/mj31dimu5mHIBq/assets/jiomart.png" },
    { alt: "meesho", src: "https://c.animaapp.com/mj31dimu5mHIBq/assets/meesho.png" },
];

// Helper component for a single logo wrapper
const LogoItem = ({ alt, src, style }: { alt: string; src: string; style: React.CSSProperties }) => (
    // Apply the floating animation and style for delay here
    <div 
        className="items-center bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,oklab(0_0_0_/_0.05)_0px_0px_0px_1px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.1)_0px_1px_2px_-1px] box-border caret-transparent grid h-12 justify-items-center w-12 rounded-[3.35544e+07px] md:h-14 md:w-14 shrink-0 
        animate-float" // Custom Tailwind class for the animation
        style={style} // Apply the calculated delay here
    >
        <img
            alt={alt}
            src={src}
            className="box-border caret-transparent h-7 max-w-full object-contain w-7"
        />
    </div>
);

export const MerchantLogos = () => {
    return (
        // Keep the original wrapper for alignment
        <div className="items-center box-border caret-transparent gap-x-5 flex flex-wrap justify-center gap-y-5 md:gap-x-7 md:gap-y-7">
            {logos.map((logo, index) => {
                // Calculate the delay for each logo based on its index
                const delay = index * 0.2; // 0.2s delay between each logo
                return (
                    <LogoItem 
                        key={logo.alt} 
                        alt={logo.alt} 
                        src={logo.src} 
                        // Pass the delay as a custom CSS variable
                        style={{ animationDelay: `${delay}s` }} 
                    />
                );
            })}
        </div>
    );
};