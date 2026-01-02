import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Calendar, ExternalLink } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="space-y-6">
      {/* Principal's Section */}
      <Card className="border-t-4 border-t-green-600">
        <CardHeader className="bg-gray-50 pb-2">
            <CardTitle className="text-md font-bold text-gray-800 flex items-center gap-2">
                <User className="h-5 w-5 text-green-600"/> Principal
            </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center p-4">
            <div className="w-24 h-24 bg-gray-300 rounded mb-2 flex items-center justify-center text-xs text-gray-500 text-center">
                Photo Placeholder
            </div>
            <h3 className="font-semibold text-sm text-center">Engr. Md. Pradiptor Khisa</h3>
            <p className="text-xs text-gray-500 mb-3">Principal</p>
            <p className="text-xs text-justify text-gray-600">
                Welcome to Feni Polytechnic Institute. We are committed to providing quality technical education...
                <span className="text-green-600 cursor-pointer font-medium">Read More</span>
            </p>
        </CardContent>
      </Card>

      {/* Important Links */}
      <Card className="border-t-4 border-t-green-600">
         <CardHeader className="bg-gray-50 pb-2">
            <CardTitle className="text-md font-bold text-gray-800 flex items-center gap-2">
                <ExternalLink className="h-5 w-5 text-green-600"/> Important Links
            </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
            <ul className="space-y-2 text-sm">
                <li><a href="#" className="flex items-center gap-2 text-gray-700 hover:text-green-700 hover:underline"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Govt. of Bangladesh</a></li>
                <li><a href="#" className="flex items-center gap-2 text-gray-700 hover:text-green-700 hover:underline"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Ministry of Education</a></li>
                <li><a href="#" className="flex items-center gap-2 text-gray-700 hover:text-green-700 hover:underline"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> BTEB</a></li>
                <li><a href="#" className="flex items-center gap-2 text-gray-700 hover:text-green-700 hover:underline"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> DTE</a></li>
            </ul>
        </CardContent>
      </Card>

      {/* Internal e-Services */}
      <Card className="border-t-4 border-t-green-600">
         <CardHeader className="bg-gray-50 pb-2">
            <CardTitle className="text-md font-bold text-gray-800 flex items-center gap-2">
                <ExternalLink className="h-5 w-5 text-green-600"/> Internal e-Services
            </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
            <div className="flex flex-col gap-2">
                <button className="bg-green-600 hover:bg-green-700 text-white py-1 px-3 rounded text-sm transition-colors">Online Admission</button>
                <button className="bg-green-600 hover:bg-green-700 text-white py-1 px-3 rounded text-sm transition-colors">Exam Result</button>
                <button className="bg-gray-600 hover:bg-gray-700 text-white py-1 px-3 rounded text-sm transition-colors">Job Placement Cell</button>
            </div>
        </CardContent>
      </Card>
      
       {/* Calendar Widget Placeholder */}
      <Card>
         <CardHeader className="bg-gray-50 pb-2">
            <CardTitle className="text-md font-bold text-gray-800 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-green-600"/> Calendar
            </CardTitle>
        </CardHeader>
        <CardContent className="p-4 h-48 bg-gray-100 flex items-center justify-center text-gray-400">
            Calendar Widget
        </CardContent>
      </Card>
    </div>
  );
}
