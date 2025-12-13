import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { 
  Smartphone, 
  Tv, 
  Car, 
  Zap, 
  Flame, 
  Droplet, 
  Wifi, 
  Train, 
  User, 
  Coins, 
  CreditCard, 
  TrendingUp, 
  CalendarClock, 
  FileText, 
  Landmark, 
  Heart, 
  Activity, 
  Plane,
  Shield
} from "lucide-react";

export const Services = () => {
  // Data structure matching your image exactly
  const serviceCategories = [
    {
      title: "Loan",
      items: [
        { name: "Instant Personal Loan", icon: <User className="w-6 h-6 text-green-600" /> },
        { name: "Instant Gold Loan", icon: <Coins className="w-6 h-6 text-green-600" /> },
        { name: "Instant Auto Loan", icon: <Car className="w-6 h-6 text-green-600" /> },
        { name: "EMI Card", icon: <CreditCard className="w-6 h-6 text-green-600" /> },
      ]
    },
    {
      title: "Recharge",
      items: [
        { name: "Mobile Recharge", icon: <Smartphone className="w-6 h-6 text-green-600" /> },
        { name: "DTH Recharge", icon: <Tv className="w-6 h-6 text-green-600" /> },
        { name: "FASTag Recharge", icon: <Car className="w-6 h-6 text-green-600" /> },
        { name: "Electricity Bill", icon: <Zap className="w-6 h-6 text-green-600" /> },
        { name: "Gas Bill", icon: <Flame className="w-6 h-6 text-green-600" /> },
        { name: "Water Bill", icon: <Droplet className="w-6 h-6 text-green-600" /> },
        { name: "Broadband", icon: <Wifi className="w-6 h-6 text-green-600" /> },
        { name: "Metro Card", icon: <Train className="w-6 h-6 text-green-600" /> },
      ]
    },
    {
      title: "Investment",
      items: [
        { name: "Mutual Funds", icon: <TrendingUp className="w-6 h-6 text-green-600" /> },
        { name: "SIP Setup", icon: <CalendarClock className="w-6 h-6 text-green-600" /> },
        { name: "Bonds", icon: <FileText className="w-6 h-6 text-green-600" /> },
        { name: "Fixed Deposit", icon: <Landmark className="w-6 h-6 text-green-600" /> },
      ]
    },
    {
      title: "Insurance",
      items: [
        { name: "Life Insurance", icon: <Heart className="w-6 h-6 text-green-600" /> },
        { name: "Health Insurance", icon: <Activity className="w-6 h-6 text-green-600" /> },
        { name: "Motor Insurance", icon: <Shield className="w-6 h-6 text-green-600" /> },
        { name: "Travel Insurance", icon: <Plane className="w-6 h-6 text-green-600" /> },
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen font-sans bg-white">
      <Header />
      
      <main className="flex-grow py-12 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto space-y-16">
          
          {/* Main Title */}
          <div className="flex justify-center mb-12">
            <div className="bg-[#8c7ae6] text-white text-lg font-bold px-12 py-3 rounded-lg shadow-md uppercase tracking-wide">
              SERVICES
            </div>
          </div>

          {/* Categories Mapping */}
          {serviceCategories.map((category, index) => (
            <div key={index} className="relative pt-6">
              
              {/* Category Container - Added border and border-color here */}
              <div className="bg-gradient-to-b from-[#E0D8F8] to-[#F7F6FF] border border-purple-300 rounded-2xl p-8 pb-12 shadow-xl shadow-purple-200/50 relative">
                
                {/* Category Header Label (Floating) */}
                <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                  <div className="bg-[#9c88ff] text-white px-8 py-2 rounded-md font-medium shadow-sm">
                    {category.title}
                  </div>
                </div>

                {/* Grid of Items */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6 mt-6">
                  {category.items.map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center group cursor-pointer">
                      {/* Icon Circle */}
                      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md mb-3 transition-transform group-hover:-translate-y-1 group-hover:shadow-lg">
                        {item.icon}
                      </div>
                      {/* Item Name */}
                      <span className="text-[#2f3542] text-sm font-medium text-center leading-tight max-w-[120px]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>
      </main>

      <Footer />
    </div>
  );
};