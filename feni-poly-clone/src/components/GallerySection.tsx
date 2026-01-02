"use client";

import { motion } from "framer-motion";
import { Image as ImageIcon } from "lucide-react";

const photos = [
  "/assets/2025-02-09-15-24-9a7002d05869d357ad4a50fcea512b56.jpg",
  "/assets/2025-02-12-15-56-5e79ceecfcd370589b3afaf3994cb95b.jpeg",
  "/assets/2024-10-10-06-48-1a6d7955a1bf0c682a0612e25f85f387.jpeg",
  "/assets/2024-10-06-19-00-0d090361e3e37f487ef02e2908152f60.png",
  "/assets/2024-10-03-13-08-da02e9a2e4c4ed50b031b027d1367ba4.jpeg",
  "/assets/2024-05-28-12-17-c48805fb354601cafe903ced697f9fd6.png",
];

export default function GallerySection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
           <div>
              <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                 <ImageIcon className="text-green-600"/> ক্যাম্পাস গ্যালারি
              </h2>
              <p className="text-gray-500 mt-1">আমাদের প্রাণবন্ত ক্যাম্পাসের কিছু মুহূর্ত</p>
           </div>
           <button className="text-green-700 font-semibold hover:underline">সব ছবি দেখুন</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 h-[500px] md:h-[400px]">
           {photos.map((src, index) => (
             <motion.div
               key={index}
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: index * 0.05 }}
               className={`relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer ${
                  index === 0 ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
               }`}
             >
                <div 
                   className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                   style={{ backgroundImage: `url(${src})` }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
