"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Download, Calendar, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import noticesData from "@/data/notices.json";
import { motion, AnimatePresence } from "framer-motion";

export default function NoticeBoard() {
  const [selectedNotice, setSelectedNotice] = useState(noticesData[0]);

  return (
    <div className="flex flex-col md:flex-row gap-6 bg-white rounded-xl shadow-lg border border-green-100 overflow-hidden h-[500px]">
      
      {/* Featured Notice Area (Left Side) */}
      <div className="w-full md:w-1/2 lg:w-3/5 p-8 bg-gradient-to-br from-green-50 to-white relative flex flex-col justify-center">
        <div className="absolute top-0 right-0 p-4 opacity-10">
           <Bell className="w-32 h-32 text-green-600 rotate-12" />
        </div>
        
        <AnimatePresence mode="wait">
            <motion.div
               key={selectedNotice.id}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: 20 }}
               transition={{ duration: 0.3 }}
               className="relative z-10"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                   <Calendar className="w-3 h-3" /> {selectedNotice.date}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 leading-tight">
                    {selectedNotice.title}
                </h3>
                <p className="text-gray-600 mb-8 line-clamp-3">
                    Click to view full details regarding this notice. Ensure you read the attached guidelines properly before proceeding with any official requirements.
                </p>
                <div className="flex gap-4">
                    <Button className="bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-500/30">
                        বিস্তারিত দেখুন
                    </Button>
                    <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                        <Download className="w-4 h-4 mr-2" /> ডাউনলোড পিডিএফ
                    </Button>
                </div>
            </motion.div>
        </AnimatePresence>
      </div>

      {/* Scrollable List Area (Right Side) */}
      <div className="w-full md:w-1/2 lg:w-2/5 flex flex-col bg-white border-l border-green-50">
          <div className="p-4 border-b border-gray-100 bg-gray-50/50">
             <h4 className="font-bold text-gray-700 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                 সদ্যর নোটিশ
             </h4>
          </div>
          <div className="flex-1 overflow-hidden relative">
              <ul className="divide-y divide-gray-100 animate-marquee-vertical hover:pause-animation p-4">
                 {/* Original List */}
                 {noticesData.map((notice, index) => (
                    <li 
                      key={index} 
                      onClick={() => setSelectedNotice(notice)}
                      className={`py-3 px-3 rounded-lg cursor-pointer transition-all duration-200 group ${selectedNotice.id === notice.id ? 'bg-green-50 border-l-4 border-green-500' : 'hover:bg-gray-50'}`}
                    >
                        <p className={`text-sm font-medium mb-1 group-hover:text-green-700 ${selectedNotice.id === notice.id ? 'text-green-800' : 'text-gray-700'}`}>
                            {notice.title}
                        </p>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                            {notice.date}
                        </span>
                    </li>
                 ))}
                 {/* Duplicate List for Infinite Scroll */}
                 {noticesData.map((notice, index) => (
                    <li 
                      key={`dup-${index}`} 
                      onClick={() => setSelectedNotice(notice)}
                      className={`py-3 px-3 rounded-lg cursor-pointer transition-all duration-200 group ${selectedNotice.id === notice.id ? 'bg-green-50 border-l-4 border-green-500' : 'hover:bg-gray-50'}`}
                    >
                        <p className={`text-sm font-medium mb-1 group-hover:text-green-700 ${selectedNotice.id === notice.id ? 'text-green-800' : 'text-gray-700'}`}>
                            {notice.title}
                        </p>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                            {notice.date}
                        </span>
                    </li>
                 ))}
              </ul>
              {/* Manual Scroll Hint/Overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
          </div>
      </div>
    </div>
  );
}
