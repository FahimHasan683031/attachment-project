"use client";

import Navbar from "@/components/Navbar";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function AboutPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <TopBar />
      <Navbar />

      <div className="flex-grow container mx-auto px-4 py-8">
        <motion.div
           variants={container}
           initial="hidden"
           animate="show"
           className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto"
        >
          <motion.h1 variants={item} className="text-4xl font-bold text-green-700 mb-6 border-b-2 border-green-200 pb-2">
            ফেনী পলিটেকনিক ইনস্টিটিউট সম্পর্কে
          </motion.h1>

          <section id="history" className="mb-10">
            <motion.h2 variants={item} className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
               <span className="w-2 h-8 bg-green-600 rounded"></span>
               ইতিহাস
            </motion.h2>
            <motion.div variants={item} className="text-gray-600 leading-relaxed text-justify space-y-4 text-lg">
               <p>
                 ফেনী পলিটেকনিক ইনস্টিটিউট বাংলাদেশের অন্যতম আধুনিক পলিটেকনিক ইনস্টিটিউট। এটি ফেনী জেলার একমাত্র সরকারি পলিটেকনিক ইনস্টিটিউট। প্রতিষ্ঠানটি ২৯ ফেব্রুয়ারি ২০০৫ সালে প্রতিষ্ঠিত হয় এবং ২০০৫-২০০৬ শিক্ষাবর্ষে এর একাডেমিক কার্যক্রম শুরু হয়।
               </p>
               <p>
                 এটি ফেনী সদর উপজেলায় অবস্থিত, যা ফেনী শহর থেকে প্রায় ৬ কিলোমিটার দূরে। ৮ একর জমির উপর অবস্থিত এই ক্যাম্পাসে আধুনিক অবকাঠামো এবং ল্যাবরেটরি সুবিধা রয়েছে। বর্তমানে এখানে ৬টি টেকনোলজিতে ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং কোর্স চালু রয়েছে।
               </p>
            </motion.div>
          </section>

          <section id="mission" className="mb-10 grid md:grid-cols-2 gap-8">
            <motion.div variants={item} className="bg-green-50 p-6 rounded-xl border border-green-100 shadow-sm hover:shadow-md transition-shadow">
               <h2 className="text-xl font-bold text-green-800 mb-3">ভিশন (লক্ষ্য)</h2>
               <p className="text-gray-700 leading-relaxed">
                 কারিগরি শিক্ষায় উৎকর্ষতা অর্জন এবং জাতীয় ও আন্তর্জাতিক বাজারের জন্য দক্ষ জনশক্তি তৈরি করা।
               </p>
            </motion.div>
            <motion.div variants={item} className="bg-blue-50 p-6 rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
               <h2 className="text-xl font-bold text-blue-800 mb-3">মিশন (উদ্দেশ্য)</h2>
               <ul className="list-disc list-inside text-gray-700 space-y-2">
                 <li>মানসম্মত কারিগরি শিক্ষা প্রদান।</li>
                 <li>দক্ষ মানবসম্পদ উন্নয়ন।</li>
                 <li>শিল্প-প্রতিষ্ঠান সংযোগ বৃদ্ধি করা।</li>
                 <li>ডিজিটাল শিক্ষার পরিবেশ নিশ্চিত করা।</li>
               </ul>
            </motion.div>
          </section>

          <section id="charter">
             <motion.h2 variants={item} className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
               <span className="w-2 h-8 bg-orange-500 rounded"></span>
               সিটিজেন চার্টার
             </motion.h2>
             <motion.p variants={item} className="text-gray-600 mb-6 text-lg">
               ফেনী পলিটেকনিক ইনস্টিটিউট স্বচ্ছতা এবং জবাবদিহিতার সাথে শিক্ষার্থী এবং অংশীজনদের সেবা প্রদানে প্রতিশ্রুতিবদ্ধ। আমাদের সিটিজেন চার্টারে সেবা প্রদানের মান এবং বিবরণ উল্লেখ রয়েছে।
             </motion.p>
             <motion.button variants={item} className="px-8 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white font-semibold rounded-full shadow-lg hover:shadow-green-500/30 hover:-translate-y-1 transition-all">
               সিটিজেন চার্টার ডাউনলোড (পিডিএফ)
             </motion.button>
          </section>

        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
