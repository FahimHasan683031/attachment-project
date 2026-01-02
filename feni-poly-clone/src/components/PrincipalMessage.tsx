"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Quote } from "lucide-react";

export default function PrincipalMessage() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/3 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <div className="aspect-[3/4] bg-gray-200 relative">
                 {/* Real Portrait Placeholder from Unsplash */}
                 <img 
                    src="/assets/2024-10-03-13-11-d653cca683bae140815d687e5f991bbd.jpeg" 
                    alt="Principal" 
                    className="object-cover w-full h-full"
                 />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-green-900 to-transparent p-6 pt-20">
                <h3 className="text-white text-xl font-bold">প্রকৌঃ প্রদীপ্ত খীসা</h3>
                <p className="text-green-200 font-medium">অধ্যক্ষ</p>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -z-10 top-[-20px] left-[-20px] w-full h-full border-4 border-green-100 rounded-2xl"></div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="w-full md:w-2/3"
          >
             <div className="mb-6 flex items-center gap-2">
                <Quote className="text-green-600 w-10 h-10 opacity-20" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">অধ্যক্ষের বাণী</h2>
             </div>
             
             <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
                <p>
                  <strong>ফেনী পলিটেকনিক ইনস্টিটিউট</strong>-এ আপনাকে স্বাগতম, যা বাংলাদেশের কারিগরি শিক্ষার একটি অন্যতম কেন্দ্র। ২০০৫ সালে আমাদের প্রতিষ্ঠার পর থেকে, আমরা অত্যন্ত দক্ষ ডিপ্লোমা প্রকৌশলী তৈরির জন্য প্রতিশ্রুতিবদ্ধ, যারা জাতীয় ও বৈশ্বিক অর্থনীতিতে গুরুত্বপূর্ণ অবদান রাখছে।
                </p>
                <p>
                  আমাদের ৮ একরের ক্যাম্পাস অত্যাধুনিক ল্যাবরেটরি, আধুনিক ওয়ার্কশপ এবং ডিজিটাল লাইব্রেরি দ্বারা সজ্জিত, যা নিশ্চিত করে যে আমাদের শিক্ষার্থীরা তাত্ত্বিক জ্ঞান এবং ব্যবহারিক দক্ষতার একটি সঠিক সংমিশ্রণ পায়। আমরা শুধু কারিগরি দক্ষতা নয়, বরং নৈতিক মূল্যবোধ এবং নেতৃত্বের গুণাবলী বিকাশে বিশ্বাসী।
                </p>
                <p>
                  আমি আপনাকে আমাদের এই প্রাণবন্ত কমিউনিটি ঘুরে দেখার এবং কারিগরি উৎকর্ষের মাধ্যমে "স্মার্ট বাংলাদেশ" গড়ার আমাদের যাত্রায় অংশ নেওয়ার আমন্ত্রণ জানাচ্ছি।
                </p>
             </div>

             <div className="mt-8">
                <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-green-500/30 transition-all">
                   সম্পূর্ণ বার্তা পড়ুন
                </Button>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
