"use client";

import HeroSection from "@/components/HeroSection";
import NoticeBoard from "@/components/NoticeBoard";
import ServiceGrid from "@/components/ServiceGrid";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PrincipalMessage from "@/components/PrincipalMessage";
import StatsSection from "@/components/StatsSection";
import DepartmentShowcase from "@/components/DepartmentShowcase";
import GallerySection from "@/components/GallerySection";
import MujibCorner from "@/components/MujibCorner";
import NewsEvents from "@/components/NewsEvents";
import VideoGallery from "@/components/VideoGallery";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans">
      <TopBar />
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Overlapping Prominent Notice Board Section */}
      <div className="container mx-auto px-4 -mt-12 md:-mt-24 relative z-10 mb-16">
         <NoticeBoard />
      </div>

      {/* Quick Stats */}
      <StatsSection />

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-8">
         <div className="text-center mb-8">
            <span className="text-green-600 font-bold uppercase tracking-widest text-sm">ই-সেবা</span>
            <h2 className="text-3xl font-bold text-gray-800">ডিজিটাল এক্সেস</h2>
         </div>
         <ServiceGrid />
      </div>

      {/* Principal & Departments */}
      <PrincipalMessage />
      
      <DepartmentShowcase />

      {/* News & Updates */}
      <NewsEvents />
      
      {/* Multimedia */}
      <MujibCorner />
      <VideoGallery />
      <GallerySection />

      <Footer />
    </main>
  );
}
