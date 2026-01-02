"use client";

import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    id: 1,
    title: "Annual Sports Competition 2024",
    date: "15 Jan 2024",
    image: "/assets/2024-10-10-06-40-90c91492a9ed87199d73bacc3b0f1ff7.jpeg",
    category: "Sports"
  },
  {
    id: 2,
    title: "Tech Fest & Project Showcase",
    date: "20 Feb 2024",
    image: "/assets/2024-10-22-13-47-e2eb867700714f0085f59ef8e44614d6.jpg",
    category: "Academic"
  },
  {
    id: 3,
    title: "International Mother Language Day",
    date: "21 Feb 2024",
    image: "/assets/2024-10-22-13-48-9366031c7fbb3335b00e590a5a5dde8b.jpg",
    category: "Cultural"
  }
];

export default function NewsEvents() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-green-600 font-bold tracking-wider uppercase text-sm">হালের খবর</span>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">খবর ও ইভেন্টস</h2>
          </div>
          <Button variant="outline" className="hidden md:flex">সব দেখুন</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group cursor-pointer"
            >
              <div className="h-48 overflow-hidden relative">
                <div 
                   className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                   style={{ backgroundImage: `url(${event.image})` }}
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm">
                  {event.category}
                </div>
              </div>
              <div className="p-6">
                 <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <Calendar className="w-4 h-4 text-green-600" />
                    {event.date}
                 </div>
                 <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-green-700 transition-colors">
                    {event.title}
                 </h3>
                 <div className="flex items-center text-green-600 text-sm font-semibold mt-4">
                    আরও পড়ুন <ArrowRight className="w-4 h-4 ml-1 group-hover:ml-2 transition-all" />
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
