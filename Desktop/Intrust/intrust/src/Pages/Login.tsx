export const Login = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">

      <main className="flex-grow flex items-center justify-center p-4">
        {/* Main Card Container - Adjusted width/height to match screenshot */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-[900px] flex flex-col md:flex-row min-h-[550px]">
          
          {/* === LEFT SIDE: FULL IMAGE === */}
          <div className="hidden md:block w-1/2 relative bg-[#5f27cd]">
             <img 
               src="public\image.png" // REPLACE with your actual image path
               alt="Login Visual"
               className="absolute inset-0 w-full h-full object-cover"
             />
          </div>

          {/* === RIGHT SIDE: FORM === */}
          <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center bg-white">
            
            {/* Logo Header */}
            <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 bg-[#5f27cd] rounded-lg text-white flex items-center justify-center font-bold text-lg">A</div>
               <span className="text-[#5f27cd] font-bold text-xl tracking-wide">INTRUST</span>
            </div>

            <h2 className="text-2xl font-bold text-slate-800 mb-6">Login to Your Account</h2>

            <form className="space-y-4">
              {/* Mobile Input */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Mobile</label>
                <input 
                  type="text" 
                  placeholder="Enter mobile" 
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#5f27cd] focus:ring-4 focus:ring-purple-50 outline-none transition-all text-sm"
                />
              </div>

              {/* Password Input */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Password</label>
                <input 
                  type="password" 
                  placeholder="Enter password" 
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-[#5f27cd] focus:ring-4 focus:ring-purple-50 outline-none transition-all text-sm"
                />
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-xs mt-2">
                <label className="flex items-center gap-2 text-slate-500 cursor-pointer select-none">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#5f27cd] focus:ring-[#5f27cd]" />
                  Remember Me
                </label>
                <a href="/forgot-password" className="text-[#5f27cd] font-medium hover:underline">
                  Forgot Password?
                </a>
              </div>

              {/* Login Button */}
              <button className="w-full bg-[#5f27cd] hover:bg-[#4a1eab] text-white font-semibold py-3 rounded-lg transition-colors shadow-lg shadow-purple-100 mt-2">
                Login
              </button>

              {/* Divider */}
              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-3 text-[10px] font-bold text-slate-400 uppercase">OR</span>
                </div>
              </div>

              {/* Alternative Options */}
              <div className="grid grid-cols-3 gap-2">
                 <button type="button" className="border border-gray-200 rounded-lg py-2 text-xs font-medium text-slate-600 hover:bg-gray-50 hover:border-[#5f27cd] transition-colors">Mobile</button>
                 <button type="button" className="border border-gray-200 rounded-lg py-2 text-xs font-medium text-slate-600 hover:bg-gray-50 hover:border-[#5f27cd] transition-colors">Whatsapp</button>
                 <button type="button" className="border border-gray-200 rounded-lg py-2 text-xs font-medium text-slate-600 hover:bg-gray-50 hover:border-[#5f27cd] transition-colors">Email</button>
              </div>

              {/* OTP Button */}
              <button type="button" className="w-full bg-white border border-gray-200 text-[#5f27cd] font-semibold py-2.5 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                Login with OTP
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-500">
              Don't have an account? <a href="/register" className="text-[#5f27cd] font-medium hover:underline">Register Now</a>
            </p>
          </div>

        </div>
      </main>
    </div>
  );
};