import React from "react";
import { Footer } from "@/sections/Footer";
import { Header } from "@/sections/Header";
import { 
  Shield, 
  Zap, 
  Wallet, 
  MessageSquare, 
  FileText, 
  Bell, 
  HandPlatter, 
  Users, 
  MapPin 
} from "lucide-react";

// --- 1. The Requested FeatureImage Component (Cleaned & Integrated) ---
const FeatureImage = () => {
  return (
    <div className="relative w-full max-w-[320px] mx-auto md:max-w-none">
      {/* Background Shapes */}
      <div className="absolute bg-teal-100 h-64 w-64 rounded-full -z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 blur-2xl opacity-60 md:h-80 md:w-80"></div>
      
      {/* Tiny Floating Dots (Decor) */}
      <div className="absolute bg-violet-300 h-4 w-4 -z-10 rounded-full right-0 top-10 animate-bounce delay-700"></div>
      <div className="absolute bg-purple-300 h-6 w-6 -z-10 rounded-full left-0 bottom-10 animate-pulse"></div>

      {/* Phone Container */}
      <div className="bg-white relative shadow-2xl w-[240px] overflow-hidden mx-auto rounded-[35px] md:w-[280px] border-[6px] border-white">
        <div className="bg-indigo-600 h-8 w-full absolute top-0 left-0 z-10"></div>
        <img
          alt="Intrust app"
          src="https://c.animaapp.com/mj31dimu5mHIBq/assets/mobile.jpg"
          className="h-[480px] w-full object-cover object-top pt-8"
        />
      </div>
    </div>
  );
};

// --- 2. Helper Component for Feature Cards (Exact Style) ---
const FeatureCard = ({ icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_-2px_rgba(0,0,0,0.05)] flex items-start gap-4 border border-slate-50">
    <div className="w-10 h-10 bg-[#6c5ce7] rounded-lg flex items-center justify-center flex-shrink-0 text-white shadow-md">
      {icon}
    </div>
    <div className="flex-1">
      <h3 className="text-[#2d3436] font-bold text-[17px] mb-1">{title}</h3>
      <p className="text-slate-500 text-[13px] leading-relaxed pb-2 border-b-2 border-[#6c5ce7]/20">
        {desc}
      </p>
    </div>
  </div>
);

// --- 3. Main Page Component ---
export const About = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-slate-800 overflow-x-hidden">
      
      {/* Note: Assuming Header is imported in your actual file */}
      <Header />

      <main className="flex-grow">
        
        {/* === SECTION 1: OUR STORY === */}
        <section className="max-w-6xl mx-auto px-4 pt-16 pb-12">
          <div className="relative mt-8">
            
            {/* The "OUR STORY" Top Tab */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
              <span className="bg-[#6c5ce7] text-white text-xs font-bold px-4 py-1.5 rounded-md uppercase tracking-wider shadow-md">
                Our Story
              </span>
            </div>

            {/* Main Content Box */}
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-[30px] p-8 md:p-14 shadow-sm border border-purple-50 flex flex-col md:flex-row items-center gap-10">
              
              {/* Left Text */}
              <div className="flex-1 space-y-6">
                <p className="text-slate-600 text-[15px] md:text-base leading-7 font-medium">
                  Intrus Finance India started with a clear idea: financial services should be effortless to
                  understand and easy to use, whether you're applying for a loan or tapping your NFC
                  card at a local store. The team blends lending expertise with modern UX so customers
                  get clarity, speed, and human help when it matters.
                </p>

                {/* Pills with Colored Dots */}
                <div className="flex flex-wrap gap-3 mt-4">
                  <div className="bg-slate-100/80 px-4 py-1.5 rounded-full text-xs font-bold text-slate-600 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-teal-400"></span> Since 2014
                  </div>
                  <div className="bg-slate-100/80 px-4 py-1.5 rounded-full text-xs font-bold text-slate-600 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-400"></span> Human support
                  </div>
                  <div className="bg-slate-100/80 px-4 py-1.5 rounded-full text-xs font-bold text-slate-600 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-400"></span> Built for speed
                  </div>
                </div>
              </div>

              {/* Right Image (Globe) */}
              <div className="flex-shrink-0 w-full md:w-[350px] flex justify-center">
                 {/* Using a rounded rectangle mask for the image to match design */}
                 <div className="rounded-[40px] overflow-hidden shadow-xl w-full h-64 md:h-52 bg-slate-200 relative group">
                    <img 
                      src="https://img.freepik.com/free-photo/view-planet-earth-from-space_23-2150060309.jpg" // Placeholder for Globe
                      alt="Global Reach" 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                 </div>
              </div>
            </div>
          </div>
        </section>


        {/* === SECTION 2: APP SHOWCASE (Karte Ja Badhte Ja) === */}
        <section className="max-w-5xl mx-auto px-4 py-16 flex flex-col-reverse md:flex-row items-center justify-center gap-12 md:gap-28 relative">
          
          {/* Decorative Floating Dots for Background */}
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
          <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-purple-400 rounded-full opacity-60"></div>
          <div className="absolute top-10 right-10 w-2 h-2 bg-blue-400 rounded-full"></div>

          {/* Left: Phone Component */}
          <div className="flex-shrink-0 relative z-10">
            <FeatureImage />
          </div>

          {/* Right: Typography */}
          <div className="text-center md:text-left relative z-10">
            {/* Small decorative triangle/arrow */}
            <div className="hidden md:block absolute -top-8 -left-8 text-cyan-300 transform -rotate-12">
               ▲
            </div>

            <h2 className="text-[32px] md:text-[50px] leading-tight mb-8">
              <span className="block text-cyan-400 font-medium font-cursive" style={{ fontFamily: 'cursive' }}>
                Karte Ja
              </span>
              <span className="block text-[#2D1C59] font-serif font-extrabold mt-1">
                Badhte Ja
              </span>
            </h2>

            <button className="bg-[#4834d4] hover:bg-[#3c2ab3] text-white text-sm font-semibold px-8 py-3 rounded-full transition-all shadow-lg hover:shadow-xl mx-auto md:mx-0 block">
              Coming Soon →
            </button>
          </div>
        </section>


        {/* === SECTION 3: STATS STRIP === */}
        <section className="max-w-6xl mx-auto px-4 py-8">
          <div className="bg-gradient-to-r from-[#e0c3fc]/30 to-[#8ec5fc]/30 rounded-[30px] py-10 px-8 flex flex-col md:flex-row justify-between items-center relative overflow-hidden">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center w-full md:w-1/3 p-4">
              <div className="mb-3 text-[#2D1C59] bg-white p-3 rounded-full shadow-sm">
                 <HandPlatter size={24} strokeWidth={1.5} />
              </div>
              <span className="text-3xl font-extrabold text-[#2D1C59]">5</span>
              <span className="text-slate-500 text-sm font-medium mt-1">Services</span>
            </div>

            {/* Divider 1 */}
            <div className="hidden md:block w-[1px] h-16 bg-slate-300/50"></div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center w-full md:w-1/3 p-4">
              <div className="mb-3 text-[#2D1C59] bg-white p-3 rounded-full shadow-sm">
                 <Users size={24} strokeWidth={1.5} />
              </div>
              <span className="text-3xl font-extrabold text-[#2D1C59]">5,487</span>
              <span className="text-slate-500 text-sm font-medium mt-1">Members</span>
            </div>

            {/* Divider 2 */}
            <div className="hidden md:block w-[1px] h-16 bg-slate-300/50"></div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center w-full md:w-1/3 p-4">
               <div className="mb-3 text-[#2D1C59] bg-white p-3 rounded-full shadow-sm">
                 <MapPin size={24} strokeWidth={1.5} />
              </div>
              <span className="text-3xl font-extrabold text-[#2D1C59]">5</span>
              <span className="text-slate-500 text-sm font-medium mt-1">Locations</span>
            </div>

          </div>
        </section>


        {/* === SECTION 4: KEY FEATURES === */}
        <section className="max-w-6xl mx-auto px-4 py-12 pb-24">
          <div className="bg-[#f3f0ff] rounded-[40px] p-8 md:p-14 relative mt-6">
            
            {/* Header Tag */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2">
              <div className="bg-[#6c5ce7] text-white text-sm font-bold px-8 py-2.5 rounded-xl shadow-lg uppercase tracking-wide">
                Key Features
              </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mt-4">
              
              <FeatureCard 
                icon={<FileText size={20} />} 
                title="Loan Application Process" 
                desc="Secure, user-friendly functionality for uploading necessary documents."
              />
              
              <FeatureCard 
                icon={<Bell size={20} />} 
                title="Smart Reminders" 
                desc="Never miss EMIs or deadlines with timely nudges."
              />

              <FeatureCard 
                icon={<Zap size={20} />} 
                title="Quick KYC" 
                desc="Seamless verification with guided steps and error checks."
              />

              <FeatureCard 
                icon={<MessageSquare size={20} />} 
                title="Multi-channel Support" 
                desc="Chat, call, or mail with real humans when needed."
              />

              <FeatureCard 
                icon={<Wallet size={20} />} 
                title="Unified Wallet" 
                desc="Pay, receive, and reconcile in one place with clarity."
              />

              <FeatureCard 
                icon={<Shield size={20} />} 
                title="Data Security" 
                desc="Bank-grade protections and privacy by design."
              />

            </div>
          </div>
        </section>

      </main>
      
      {/* Note: Assuming Footer is imported */}
      <Footer />
    </div>
  );
};