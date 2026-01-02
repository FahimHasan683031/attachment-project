"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const heroSlides = [
  {
    id: 1,
    image: "/assets/2025-02-12-15-56-5e79ceecfcd370589b3afaf3994cb95b.jpeg", // Large Banner Candidate
    title: "ফেনী পলিটেকনিক ইনস্টিটিউটে আপনাকে স্বাগতম",
    subtitle: "উন্নত ভবিষ্যতের জন্য মানসম্মত কারিগরি শিক্ষা নিশ্চিতকরণ",
  },
  {
    id: 2,
    image: "/assets/2025-02-09-15-26-ec0c9d11710fe26e465372d92c7f2100.jpg", // Large Banner Candidate
    title: "অত্যাধুনিক ল্যাবরেটরি",
    subtitle: "আধুনিক যন্ত্রপাতি সহ ব্যবহারিক শিক্ষার সুযোগ",
  },
  {
    id: 3,
    image: "/assets/2025-02-09-15-19-d19f6ae4ffe927bcdf1b8a56db289dc3.jpg", // Large Banner Candidate
    title: "দক্ষ শিক্ষক মন্ডলী",
    subtitle: "অভিজ্ঞ এবং নিবেদিত শিক্ষকদের দ্বারা পরিচালিত",
  },
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="w-full bg-gray-100 mb-6">
      <div className="container mx-auto px-4 py-4">
        <div className="relative w-full h-[300px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-xl shadow-2xl group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${heroSlides[currentIndex].image})` }}
              />
              <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                <motion.h2 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg"
                >
                  {heroSlides[currentIndex].title}
                </motion.h2>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-lg md:text-2xl font-light drop-shadow-md mb-8 max-w-2xl"
                >
                  {heroSlides[currentIndex].subtitle}
                </motion.p>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white border-0 shadow-lg hover:shadow-green-500/30 transition-all transform hover:scale-105">
                    Learn More
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/20 hover:bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/20 hover:bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={nextSlide}
          >
            <ChevronRight className="h-8 w-8" />
          </Button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-green-500 w-8" : "bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
