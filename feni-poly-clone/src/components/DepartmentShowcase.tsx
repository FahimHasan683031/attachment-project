"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Monitor, Hammer, Zap, PenTool, Layout, Box } from "lucide-react";

// Mapped from JSON IDs
const icons: any = {
  computer: Monitor,
  civil: Hammer,
  electrical: Zap,
  mechanical: PenTool,
  architecture: Layout,
  power: Box,
};

// Fallback data if JSON fails or for visual placeholder
const departments = [
  { id: "computer", name: "Computer Technology", image: "/assets/2025-02-09-15-26-ec0c9d11710fe26e465372d92c7f2100.jpg" },
  { id: "civil", name: "Civil Technology", image: "/assets/2025-02-12-15-56-5e79ceecfcd370589b3afaf3994cb95b.jpeg" },
  { id: "electrical", name: "Electrical Technology", image: "/assets/2025-02-09-15-24-9a7002d05869d357ad4a50fcea512b56.jpg" },
  { id: "mechanical", name: "Mechanical Technology", image: "/assets/2025-02-09-15-19-d19f6ae4ffe927bcdf1b8a56db289dc3.jpg" },
  { id: "power", name: "Power Technology", image: "/assets/2025-02-09-15-25-52785548157200d349addf6bcce8c5e0.jpg" },
  { id: "architecture", name: "Architecture Technology", image: "/assets/2025-02-09-15-24-f6c04259b706976f757fa0b020176c04.jpg" },
];

export default function DepartmentShowcase() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">একাডেমিক বিভাগসমূহ</h2>
          <p className="text-gray-500 max-w-xl mx-auto">আমাদের বিভিন্ন প্রযুক্তি বিভাগসমূহ সম্পর্কে জানুন যা ভবিষ্যতের দক্ষ কারিগর তৈরির লক্ষ্যে পরিচালিত।</p>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept, index) => {
            const Icon = icons[dept.id] || Box;
            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
              >
                <div className="h-48 overflow-hidden relative">
                   <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url(${dept.image})` }}
                   />
                   <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                   <div className="absolute bottom-4 left-4 text-white">
                      <div className="bg-green-600 p-2 rounded-lg inline-block mb-2 shadow-lg">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                   </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-green-700 transition-colors">{dept.name}</h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {dept.name} প্রযুক্তিতে ব্যবহারিক দক্ষতা এবং উন্নত মানের শিক্ষার সুযোগ।
                  </p>
                  <Link href={`/departments/${dept.id}`}>
                    <span className="inline-flex items-center text-green-600 font-semibold text-sm hover:underline cursor-pointer group-hover:translate-x-1 transition-transform">
                      বিস্তারিত দেখুন <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
