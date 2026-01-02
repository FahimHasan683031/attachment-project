import { use } from "react";
import Navbar from "@/components/Navbar";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import departmentsData from "@/data/departments.json";
import { notFound } from "next/navigation";
import { User, BookOpen, Users, Layout } from "lucide-react";

// Generate static params for all departments
export async function generateStaticParams() {
  return departmentsData.map((dept) => ({
    id: dept.id,
  }));
}

export default function DepartmentPage({ params }: { params: Promise<{ id: string }> }) {
  // Use React.use() to unwrap params in Next.js 15+
  const resolvedParams = use(params);
  const department = departmentsData.find((d) => d.id === resolvedParams.id);

  if (!department) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <TopBar />
      <Navbar />

      <div className="flex-grow container mx-auto px-4 py-8">
         {/* Hero Header */}
         <div className="relative h-64 rounded-xl overflow-hidden mb-8 shadow-lg">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${department.image})` }}
            />
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white text-center drop-shadow-lg px-4">
                    {department.name}
                </h1>
            </div>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Info */}
             <div className="lg:col-span-2 space-y-8">
                <section className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <BookOpen className="text-green-600"/> বিভাগ সম্পর্কে
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-justify">
                        {department.description}
                    </p>
                </section>

                <section className="bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Users className="text-green-600"/> শিক্ষক মন্ডলী
                    </h2>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {department.teachers.map((teacher, idx) => (
                            <li key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded border hover:border-green-300 transition-colors">
                                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                    <User className="w-6 h-6 text-gray-500" />
                                </div>
                                <span className="font-medium text-gray-700">{teacher}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-green-600">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">বিভাগীয় প্রধান</h3>
                    <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 bg-gray-200 rounded-full mb-3 flex items-center justify-center">
                            <User className="w-12 h-12 text-gray-400" />
                        </div>
                        <h4 className="font-bold text-gray-800">{department.head}</h4>
                        <span className="text-sm text-green-600 font-medium">চিফ ইনস্ট্রাক্টর</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                     <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Layout className="w-5 h-5 text-gray-500"/> এক নজরে
                    </h3>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center border-b pb-2">
                            <span className="text-gray-600">মোট শিক্ষার্থী</span>
                            <span className="font-bold text-gray-800">{department.stats.students}</span>
                        </div>
                        <div className="flex justify-between items-center border-b pb-2">
                            <span className="text-gray-600">শিক্ষক সংখ্যা</span>
                            <span className="font-bold text-gray-800">{department.stats.teachers}</span>
                        </div>
                        <div className="flex justify-between items-center pb-2">
                            <span className="text-gray-600">ল্যাবরেটরি</span>
                            <span className="font-bold text-gray-800">{department.stats.labs}</span>
                        </div>
                    </div>
                </div>
            </div>
         </div>
      </div>

      <Footer />
    </main>
  );
}
