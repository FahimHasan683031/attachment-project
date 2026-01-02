import { Search } from "lucide-react";
import Image from "next/image";

export default function TopBar() {
  return (
    <div className="w-full bg-white shadow-sm relative z-40">
      {/* Top Utility Bar */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="container mx-auto px-4 py-1 flex justify-between items-center text-xs md:text-sm">
          <div className="flex items-center gap-4">
            <div className="font-medium text-gray-600">বাংলাদেশ জাতীয় তথ্য বাতায়ন</div>
          </div>
          <div className="flex items-center gap-3 text-gray-500">
             <span>৮ জিলকদ, ১৪৪৬</span>
             <span>|</span>
            <div className="flex items-center bg-white border border-gray-300 rounded px-2 py-0.5">
              <input 
                type="text" 
                placeholder="অনুসন্ধান..." 
                className="bg-transparent border-none outline-none text-xs w-24 md:w-32"
              />
              <Search className="h-3 w-3 text-gray-400" />
            </div>
            <span>|</span>
            <button className="font-medium hover:text-green-700 transition-colors">English</button>
          </div>
        </div>
      </div>

      {/* Main Header with Logo */}
      <div className="container mx-auto px-4 py-4 md:py-6 flex items-center gap-4 md:gap-6">
        {/* Logo */}
        <div className="relative shrink-0 w-20 h-20 md:w-24 md:h-24 filter drop-shadow-md">
           <Image 
             src="/assets/logo.png" 
             alt="Feni Polytechnic Logo" 
             fill
             className="object-contain"
           />
        </div>
        
        {/* Text */}
        <div className="flex-grow">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-teal-600 tracking-tight">
            ফেনী পলিটেকনিক ইনস্টিটিউট
          </h1>
          <p className="text-sm md:text-base text-gray-600 font-medium mt-1">
             আহসানউল্লাহ রোড, ফেনী-৩৯০০
          </p>
          <div className="hidden md:flex items-center gap-2 mt-2">
             <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-semibold border border-green-200">স্থাপিত: ২০০৫</span>
             <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-semibold border border-blue-200">কোড: ৫০০০৩</span>
          </div>
        </div>
      </div>
       
       {/* Decorative Bottom Border Gradient */}
       <div className="h-1 bg-gradient-to-r from-green-600 via-teal-500 to-blue-600"></div>
    </div>
  );
}
