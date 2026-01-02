"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Info, HelpCircle, CheckCircle, Lightbulb, FileText, BarChart, ExternalLink } from "lucide-react";
import servicesData from "@/data/services.json";
import { motion } from "framer-motion";

const iconMap: Record<string, any> = {
  Info,
  HelpCircle,
  CheckCircle,
  Lightbulb,
  FileText,
  BarChart,
  ExternalLink
};

export default function ServiceGrid() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="grid grid-cols-2 lg:grid-cols-3 gap-6 my-8"
    >
        {servicesData.map((service, index) => {
            const Icon = iconMap[service.icon] || Info;
            return (
                <motion.div key={index} variants={item} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Card className="hover:shadow-2xl transition-shadow cursor-pointer group h-full border-0 shadow-md bg-white overflow-hidden">
                        <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4 h-full relative">
                            <div className={`absolute inset-0 opacity-10 ${service.color.split(' ')[0]} rounded-lg transform scale-50 group-hover:scale-150 transition-transform duration-500`} />
                            
                            <div className={`p-4 rounded-full ${service.color} group-hover:bg-green-600 group-hover:text-white transition-colors duration-300 z-10 shadow-sm`}>
                                <Icon className="h-8 w-8" />
                            </div>
                            <h3 className="font-semibold text-gray-700 z-10 group-hover:text-green-700 transition-colors">{service.title}</h3>
                        </CardContent>
                    </Card>
                </motion.div>
            );
        })}
    </motion.div>
  );
}
