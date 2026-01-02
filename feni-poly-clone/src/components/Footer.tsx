"use client";

import { MapPin, Phone, Mail, Facebook, Twitter, Youtube, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white pt-12 mt-12">
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        
        {/* Contact Info */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-green-300">যোগাযোগ</h3>
          <p className="flex items-center gap-2 mb-2"><MapPin className="h-4 w-4" /> ফেনী পলিটেকনিক ইনস্টিটিউট, ফেনী</p>
          <p className="flex items-center gap-2 mb-2"><Phone className="h-4 w-4" /> ০২৩৩৪৪-৭৪০০৬</p>
          <p className="flex items-center gap-2 mb-2"><Mail className="h-4 w-4" /> fpi_49051@yahoo.com</p>
          <div className="flex gap-4 mt-4">
             <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
             <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
             <Youtube className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-green-800 rounded h-32 flex items-center justify-center overflow-hidden relative">
             <div 
               className="absolute inset-0 bg-cover bg-center opacity-50"
               style={{ backgroundImage: 'url("/assets/2024-10-10-06-48-1a6d7955a1bf0c682a0612e25f85f387.jpeg")' }}
             />
            <span className="relative text-green-100 font-bold z-10">গুগল ম্যাপ</span>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-4 text-green-300">গুরুত্বপূর্ণ লিঙ্ক</h3>
           <ul className="space-y-2">
              <li><a href="#" className="hover:text-white transition-colors">বাংলাদেশ কারিগরি শিক্ষা বোর্ড</a></li>
              <li><a href="#" className="hover:text-white transition-colors">শিক্ষা মন্ত্রণালয়</a></li>
              <li><a href="#" className="hover:text-white transition-colors">কারিগরি শিক্ষা অধিদপ্তর</a></li>
              <li><a href="#" className="hover:text-white transition-colors">জাতীয় বাতায়ন</a></li>
           </ul>
        </div>

      </div>

      <div className="bg-green-950 py-4 text-center text-xs text-green-400 border-t border-green-800">
         <p>&copy; ২০২৫ ফেনী পলিটেকনিক ইনস্টিটিউট. সর্বস্বত্ব সংরক্ষিত.</p>
      </div>
    </footer>
  );
}
