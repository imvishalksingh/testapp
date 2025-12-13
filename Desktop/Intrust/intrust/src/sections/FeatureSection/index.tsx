import { FeatureImage } from './components/FeatureImage';

export const FeaturesSection = () => {
  return (
    <div className="w-full bg-white font-sans overflow-hidden">
      
      {/* MAIN CONTAINER */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:px-8 md:py-20">
        
        {/* HEADER SECTION */}
        <div className="text-center mb-16 relative">
          {/* Decorative small logo above */}
          <div className="flex flex-col items-center justify-center mb-4">
             {/* Using a placeholder for the small 'A' logo */}
             <div className="text-gray-400 text-xs tracking-widest uppercase font-semibold mb-1">
                <span className="inline-block text-indigo-900 font-bold mr-1">▲</span> INTRUST
             </div>
          </div>

          <p className="text-cyan-400 text-3xl md:text-4xl font-cursive font-medium mb-1">
            Karte Ja
          </p>
          <h2 className="text-[#2D1C59] text-4xl md:text-5xl font-serif font-extrabold tracking-tight">
            Badhte Ja
          </h2>
          
          {/* Floating background blobs (Decorative) */}
          <div className="absolute top-0 right-10 w-4 h-4 bg-purple-200 rounded-full opacity-50 blur-sm hidden md:block"></div>
          <div className="absolute bottom-0 left-20 w-6 h-6 bg-cyan-100 rounded-full opacity-50 blur-sm hidden md:block"></div>
        </div>

        {/* TWO COLUMN CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT COLUMN: TEXT CONTENT */}
          <div className="space-y-10">
            {/* Title */}
            <h3 className="text-[#2D1C59] text-2xl font-bold">
              Simple, Fast & Secure
            </h3>

            {/* Feature 1 */}
            <div>
              <h4 className="text-gray-800 text-base font-bold mb-2">
                Simple, Fast & Secure
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                One app for all things money.<br />
                Shop, recharge, investments, loans, EMI, and more at your fingertips.
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <h4 className="text-gray-800 text-base font-bold mb-2">
                Pay wherever you like
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Online or offline – pay the way that suits you with UPI, card, or NFC.
              </p>
            </div>

            {/* Feature 3 */}
            <div>
              <h4 className="text-gray-800 text-base font-bold mb-2">
                Everything in one switch
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Find all your favourite apps in intrust Fi Switch.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: PHONE MOCKUP */}
          <div className="flex justify-center relative">
           <FeatureImage/>
          </div>
        </div>

        {/* COMING SOON BUTTON */}
        <div className="flex justify-center mt-16">
          <button className="bg-[#2D1C59] text-white text-sm font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-opacity-90 transition-all">
            Coming Soon
          </button>
        </div>
      </section>

  

    </div>
  );
};