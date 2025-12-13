import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { MapPin, Mail, Phone } from "lucide-react";

export const Contact = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-800 bg-white">
      <Header />
      
      <main className="flex-grow">
        
        {/* === SECTION 1: MAP === */}
        {/* Use a wide container for the map image at the top */}
        <div className="w-full h-[400px] bg-gray-100 relative grayscale-[20%]">
             {/* REPLACE WITH YOUR MAP IMAGE */}
             <img 
                src="/path-to-your-map-image.png" 
                alt="Office Location Map" 
                className="w-full h-full object-cover"
             />
        </div>

        {/* === SECTION 2: CONTACT CONTENT === */}
        <section className="max-w-6xl mx-auto px-4 py-16 md:py-24">
            
            {/* Header Text */}
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-[#2d3436] mb-4">Get in Touch</h1>
                <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
                    We'd love to hear from you. Please fill out this form and we will get in touch with you shortly.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Left Column: Contact Information Card */}
                <div className="lg:col-span-4 bg-[#f8f9fa] rounded-2xl p-8 md:p-10 h-full">
                    <h3 className="text-xl font-bold text-[#2d3436] mb-8">Contact Information</h3>
                    
                    <div className="space-y-8">
                        {/* Address */}
                        <div className="flex items-start gap-4 group">
                            <MapPin className="w-6 h-6 text-[#7c5dfa] flex-shrink-0 mt-1" />
                            <p className="text-slate-600 text-sm leading-relaxed">
                                TF 312/MM09, Aashima Mall,<br/>
                                Narmadapuram Rd, Danish Nagar,<br/>
                                Bhopal, Madhya Pradesh 462026
                            </p>
                        </div>

                        {/* Email */}
                        <div className="flex items-start gap-4 group">
                            <Mail className="w-6 h-6 text-[#7c5dfa] flex-shrink-0 mt-1" />
                            <a href="mailto:info@intrustfinanceindia.com" className="text-slate-600 text-sm hover:text-[#7c5dfa] transition-colors">
                                info@intrustfinanceindia.com
                            </a>
                        </div>

                        {/* Phone */}
                        <div className="flex items-start gap-4 group">
                            <Phone className="w-6 h-6 text-[#7c5dfa] flex-shrink-0 mt-1" />
                            <a href="tel:+919425757467" className="text-slate-600 text-sm hover:text-[#7c5dfa] transition-colors">
                                +91 94257 57467
                            </a>
                        </div>
                    </div>
                </div>

                {/* Right Column: Contact Form */}
                <div className="lg:col-span-8 bg-white">
                    <form className="space-y-6">
                        
                        {/* Row 1: Name and Email */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 ml-1">Name</label>
                                <input 
                                    type="text" 
                                    className="w-full px-4 py-3.5 rounded-lg border border-gray-200 bg-white focus:border-[#7c5dfa] focus:ring-4 focus:ring-purple-500/10 outline-none transition-all" 
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700 ml-1">Email</label>
                                <input 
                                    type="email" 
                                    className="w-full px-4 py-3.5 rounded-lg border border-gray-200 bg-white focus:border-[#7c5dfa] focus:ring-4 focus:ring-purple-500/10 outline-none transition-all" 
                                />
                            </div>
                        </div>

                        {/* Row 2: Subject */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 ml-1">Subject</label>
                            <input 
                                type="text" 
                                className="w-full px-4 py-3.5 rounded-lg border border-gray-200 bg-white focus:border-[#7c5dfa] focus:ring-4 focus:ring-purple-500/10 outline-none transition-all" 
                            />
                        </div>

                        {/* Row 3: Message */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 ml-1">Message</label>
                            <textarea 
                                rows={8} 
                                className="w-full px-4 py-3.5 rounded-lg border border-gray-200 bg-white focus:border-[#7c5dfa] focus:ring-4 focus:ring-purple-500/10 outline-none transition-all resize-none"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <button className="w-full bg-[#7c5dfa] hover:bg-[#6c5ce7] text-white font-semibold py-4 rounded-lg transition-all shadow-lg shadow-purple-200 hover:shadow-purple-300 transform active:scale-[0.99]">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>

        </section>
      </main>

      <Footer />
    </div>
  );
};