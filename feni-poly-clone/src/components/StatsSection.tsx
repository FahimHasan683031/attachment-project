"use client";

import { motion } from "framer-motion";
import { Users, GraduationCap, Building2, BookOpen } from "lucide-react";

const stats = [
  { id: 1, label: "অধ্যয়নরত ছাত্র-ছাত্রী", value: "৩,৫০০+", icon: Users },
  { id: 2, label: "উত্তীর্ণ শিক্ষার্থী", value: "১২,০০০+", icon: GraduationCap },
  { id: 3, label: "দক্ষ শিক্ষক-শিক্ষিকা", value: "১৫০+", icon: BookOpen },
  { id: 4, label: "আধুনিক ল্যাবরেটরি", value: "৩৫+", icon: Building2 },
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-green-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto bg-green-800 rounded-full flex items-center justify-center mb-4 shadow-inner">
                <stat.icon className="w-8 h-8 text-green-300" />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold mb-2 text-green-100">{stat.value}</h3>
              <p className="text-green-200 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
