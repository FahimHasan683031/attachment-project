"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function MujibCorner() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
       {/* Background decorative blob */}
       <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-50 rounded-full blur-3xl -z-10"></div>
       <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-red-50 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 p-10 md:p-16 space-y-6"
          >
            <div className="flex items-center gap-3 mb-4">
               <div className="h-1 w-12 bg-red-600"></div>
               <span className="text-red-600 font-bold tracking-widest uppercase text-sm">মুজিব কর্নার</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
               জাতির পিতা <br/>
               <span className="text-green-700">বঙ্গবন্ধু শেখ মুজিবুর রহমান</span>
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
               স্বাধীন বাংলাদেশের স্থপতিকে সম্মান প্রদর্শন। বঙ্গবন্ধুর জীবন ও আদর্শ সম্পর্কে জানুন, তথ্যচিত্র দেখুন এবং আর্কাইভ ঘুরে দেখুন।
            </p>
            <div className="flex gap-4 pt-4">
               <Button className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8">আর্কাইভ দেখুন</Button>
               <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50 rounded-full px-8">প্রামাণ্যচিত্র দেখুন</Button>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="w-full md:w-1/2 h-[400px] md:h-[500px] relative"
          >
             <div 
               className="absolute inset-0 bg-cover bg-center"
               style={{ backgroundImage: 'url("/assets/2023-06-14-05-31-41f372bcb0c832db0ebda753b9106cd8.jpg")' }}
             />
             <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
