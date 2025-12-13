import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { 
  CheckCircle2, 
  ShoppingCart, 
  Share2, 
  Briefcase, 
  Wallet, 
  Undo2, 
  Smartphone, 
  Zap, 
  Shirt, 
  Monitor 
} from "lucide-react";

export const NFC = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-800 bg-white">
      <Header />

      <main className="flex-grow">
        
        {/* === SECTION 1: HERO BANNER === */}
        <section className="bg-[#8c7ae6] text-white py-16 px-4 md:px-8 relative overflow-hidden">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
            
            {/* Left Content */}
            <div className="max-w-lg space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">NFC CARD</h1>
              <p className="text-indigo-100 text-sm md:text-base leading-relaxed max-w-md">
                INTRUST NFC Smart Card: Tap to connect instantly. Share profile, contacts, links, and portfolios across iPhone and Android. Manage shopping, social media, and finance dashboards. Eco-friendly, update anytime, analytics enabled networking tool.
              </p>
              <button className="bg-white text-[#8c7ae6] font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-50 transition-transform transform active:scale-95">
                Buy Now
              </button>
            </div>

            {/* Right Content / Visuals */}
            <div className="flex flex-col items-center">
              <h2 className="text-3xl font-bold mb-6 text-center">TAP TO<br/>CONNECT</h2>
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                {/* PLACEHOLDER: Main Card/Phone Image */}
                <div className="w-full h-full bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-xl shadow-2xl flex items-center justify-center relative transform rotate-[-5deg]">
                  <span className="font-bold text-2xl tracking-widest text-white/20">INTRUST</span>
                  {/* Floating Hand/Phone Mockup would go here */}
                </div>
                
                {/* Social Icons Row */}
                <div className="flex gap-4 justify-center mt-6">
                   <div className="w-8 h-8 bg-gradient-to-tr from-yellow-400 to-red-500 rounded-full shadow-sm"></div>
                   <div className="w-8 h-8 bg-blue-600 rounded-full shadow-sm"></div>
                   <div className="w-8 h-8 bg-red-600 rounded-full shadow-sm"></div>
                   <div className="w-8 h-8 bg-green-500 rounded-full shadow-sm"></div>
                </div>
              </div>
            </div>

          </div>
        </section>


        {/* === SECTION 2: INTRO / PHONES === */}
        <section className="py-20 px-4 md:px-8 bg-[#f0f4f8]">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
            
            {/* Left Image (3 Phones) */}
            <div className="w-full md:w-1/2 flex justify-center">
                {/* PLACEHOLDER for the 3 phones image */}
               <div className="w-full max-w-md aspect-[4/3] bg-blue-50 rounded-lg flex items-center justify-center border-2 border-dashed border-blue-200">
                  <span className="text-blue-400 font-medium">Image: 3 Phones Mockup</span>
               </div>
            </div>

            {/* Right Text */}
            <div className="w-full md:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2d3436]">
                <span className="text-[#6c5ce7]">INTRUST</span><br/>
                Tap To Connect
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Seamlessly bridge your physical and digital worlds. A single tap connects you to a universe of possibilities, making every interaction faster, smarter, and more secure.
              </p>
              
              <ul className="space-y-3 mt-4">
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#6c5ce7]" />
                  Instant Information Sharing
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#6c5ce7]" />
                  Secure, Contactless Payments
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#6c5ce7]" />
                  Dynamic and Updatable Content
                </li>
              </ul>
            </div>
          </div>
        </section>


        {/* === SECTION 3: DARK FEATURE SHOWCASE === */}
        <section className="bg-gradient-to-r from-[#2c1a4d] to-[#1e1e3f] py-20 px-4 md:px-8 relative overflow-hidden">
           {/* Background Glow */}
           <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/10 blur-[100px]"></div>

           <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
              
              {/* Left List Menu */}
              <div className="space-y-4 w-full md:w-1/3">
                  {[
                    { icon: ShoppingCart, label: "Shopping" },
                    { icon: Share2, label: "Social Media" },
                    { icon: Briefcase, label: "Portfolio" },
                    { icon: Wallet, label: "Finance" },
                    { icon: Undo2, label: "Cashback" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors border border-white/10 cursor-pointer group">
                        <div className="bg-white/10 p-2 rounded-lg group-hover:bg-[#6c5ce7] transition-colors">
                           <item.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-white font-medium tracking-wide">{item.label}</span>
                        <div className="ml-auto text-white/30 text-sm">›</div>
                    </div>
                  ))}
              </div>

              {/* Right Visual */}
              <div className="w-full md:w-2/3 flex flex-col items-center text-center">
                 <h2 className="text-white text-3xl font-bold mb-8">Tap to Connect.</h2>
                 <div className="relative w-full max-w-lg aspect-video bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1a] rounded-2xl border border-white/10 flex items-center justify-center shadow-2xl">
                     {/* PLACEHOLDER: Card Connecting Graphic */}
                     <span className="text-white/50">Graphic: Card connecting to Phone</span>
                 </div>
              </div>
           </div>
        </section>


        {/* === SECTION 4: USE CASES GRID === */}
        <section className="py-20 px-4 md:px-8 bg-[#f8f9fe]">
          <div className="max-w-6xl mx-auto text-center">
             
             <div className="mb-12">
                <span className="bg-white px-4 py-1 rounded-full text-xs font-bold text-slate-500 uppercase tracking-wider border border-slate-200">Products</span>
                <h2 className="text-3xl md:text-4xl font-bold text-[#2d3436] mt-4 mb-3 text-[#5f27cd]">One Card for Every Need</h2>
                <p className="text-slate-500 max-w-2xl mx-auto">
                   From daily essentials to the latest gadgets, your INTRUST card is the only card you'll ever need.
                </p>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                   { icon: ShoppingCart, label: "Groceries" },
                   { icon: Monitor, label: "Electronics" },
                   { icon: Shirt, label: "Clothing" },
                   { icon: Zap, label: "Recharge" },
                ].map((item, idx) => (
                   <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center gap-4 border border-slate-100">
                      <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                         <item.icon className="w-6 h-6" />
                      </div>
                      <span className="font-semibold text-slate-700">{item.label}</span>
                   </div>
                ))}
             </div>

             <div className="mt-12">
                <button className="bg-[#7c5dfa] text-white px-8 py-3 rounded-lg text-sm font-semibold shadow-md hover:bg-[#6c5ce7] transition-colors">
                   Explore All Products
                </button>
             </div>
          </div>
        </section>


        {/* === SECTION 5: APP FOOTER CTA === */}
        <section className="max-w-6xl mx-auto px-4 py-20 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 relative">
          {/* Phone Mockup */}
          <div className="relative z-10 w-64 md:w-72">
             {/* REPLACE WITH YOUR PHONE SCREENSHOT */}
            <div className="w-full aspect-[9/19] bg-slate-900 rounded-[2.5rem] border-8 border-slate-800 shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="text-white text-center p-4">
                   <p className="text-xs text-slate-400">App UI Placeholder</p>
                </div>
            </div>
          </div>

          {/* Typography & CTA */}
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              <span className="text-[#00d2d3] block font-handwriting" style={{ fontFamily: 'cursive' }}>Karte Ja</span>
              <span className="text-[#2d3436] font-serif">Badhte Ja</span>
            </h2>
            <button className="bg-[#5f27cd] hover:bg-[#4a1eab] text-white px-8 py-3 rounded-full font-medium transition-all flex items-center gap-2 mx-auto md:mx-0 shadow-lg shadow-purple-200">
              Coming Soon <span className="text-lg">→</span>
            </button>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};