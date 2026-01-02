"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function VideoGallery() {
  return (
    <section className="py-16 bg-black text-white relative overflow-hidden">
       {/* Background gradient */}
       <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black z-0"></div>
       
       <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
             <h2 className="text-3xl font-bold mb-4">ভিডিও গ্যালারি</h2>
             <p className="text-gray-400">ফেনী পলিটেকনিক ইনস্টিটিউটের কিছু স্মরণীয় মুহূর্ত</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {/* Main Video */}
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="aspect-video bg-gray-800 rounded-2xl overflow-hidden shadow-2xl relative group cursor-pointer border border-gray-700"
             >
                {/* Simulated Thumbnail */}
                <div 
                   className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-80 transition-opacity"
                   style={{ backgroundImage: 'url("/assets/2025-03-09-11-07-bd37b1aa492e522e830419ab12bc208a.png")' }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                    </div>
                </div>
                <div className="absolute bottom-6 left-6">
                    <h3 className="text-xl font-bold">Campus Documentary 2024</h3>
                    <p className="text-gray-300 text-sm">A journey through our legacy</p>
                </div>
             </motion.div>

             {/* Secondary Videos Grid */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((item) => (
                   <motion.div 
                     key={item}
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: item * 0.1 }}
                     className="aspect-video bg-gray-800 rounded-xl overflow-hidden relative group cursor-pointer border border-gray-700"
                   >
                     <div 
                        className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-80 transition-opacity"
                        style={{ backgroundImage: `url("https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=400&auto=format&fit=crop&sig=${item}")` }}
                     />
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-green-600 transition-colors">
                            <Play className="w-5 h-5 text-white ml-1" fill="currentColor" />
                        </div>
                     </div>
                   </motion.div>
                ))}
             </div>
          </div>
       </div>
    </section>
  );
}
