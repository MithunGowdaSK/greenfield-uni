import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Calendar, BookOpen, Award, ChevronDown } from "lucide-react";
import { generateSyllabusPDF } from "@/lib/generate-syllabus-pdf";

const btechDepts = [
  { id: "cse", label: "Computer Science Engineering" },
  { id: "ece", label: "Electronics & Communication" },
  { id: "me",  label: "Mechanical Engineering" },
  { id: "ce",  label: "Civil Engineering" },
  { id: "it",  label: "Information Technology" },
];

export default function Academics() {
  const [showBtechPicker, setShowBtechPicker] = useState(false);

  return (
    <Layout>
      <PageHeader 
        title="Academics" 
        description="Explore our rigorous academic programs designed to foster critical thinking, creativity, and professional excellence."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Core Pillars */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: BookOpen, title: "Curriculum", desc: "Industry-aligned syllabus updated regularly to meet global standards." },
            { icon: Award, title: "Excellence", desc: "Focus on practical learning, projects, and continuous assessment." },
            { icon: Calendar, title: "Structure", desc: "Semester-based system with clear milestones and evaluation criteria." }
          ].map((item, i) => (
            <Card key={i} className="text-center hover:shadow-lg transition-shadow border-slate-200">
              <CardContent className="p-8">
                <div className="mx-auto w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 font-display">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Programs Overview */}
        <div className="mb-20">
          <h2 className="text-3xl font-display font-bold text-primary mb-8 border-b pb-4">Degree Programs</h2>
          <div className="space-y-6">
            
            <Card className="border-l-4 border-l-primary overflow-hidden shadow-sm">
              <div className="md:flex">
                <div className="p-6 md:p-8 md:w-1/3 bg-slate-50 border-r border-slate-100">
                  <h3 className="text-2xl font-bold text-primary mb-2">Undergraduate (B.Tech)</h3>
                  <p className="text-sm text-slate-500 mb-4">4 Years • 8 Semesters</p>
                  <div className="relative">
                    <Button onClick={() => setShowBtechPicker(!showBtechPicker)} variant="outline" className="w-full text-primary hover:bg-primary hover:text-white" size="sm">
                      <Download className="mr-2 h-4 w-4" /> Curriculum PDF <ChevronDown className="ml-1 h-3 w-3" />
                    </Button>
                    {showBtechPicker && (
                      <div className="absolute z-10 mt-1 w-full bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden">
                        {btechDepts.map((d) => (
                          <button key={d.id} onClick={() => { generateSyllabusPDF(d.id); setShowBtechPicker(false); }} className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-primary hover:text-white transition-colors">
                            {d.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="p-6 md:p-8 md:w-2/3">
                  <p className="text-slate-700 mb-4">
                    Our B.Tech programs lay a strong foundation in core engineering principles while allowing students to explore emerging technologies through electives.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {["Computer Science", "Electronics", "Mechanical", "Civil", "Info Tech"].map((p, i) => (
                      <span key={i} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold">{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="border-l-4 border-l-accent overflow-hidden shadow-sm">
              <div className="md:flex">
                <div className="p-6 md:p-8 md:w-1/3 bg-slate-50 border-r border-slate-100">
                  <h3 className="text-2xl font-bold text-primary mb-2">Postgraduate (M.Tech / MBA)</h3>
                  <p className="text-sm text-slate-500 mb-4">2 Years • 4 Semesters</p>
                  <Button onClick={() => generateSyllabusPDF("mba")} variant="outline" className="w-full text-accent border-accent hover:bg-accent hover:text-white" size="sm">
                    <Download className="mr-2 h-4 w-4" /> Curriculum PDF
                  </Button>
                </div>
                <div className="p-6 md:p-8 md:w-2/3">
                  <p className="text-slate-700 mb-4">
                    Advanced specialization programs designed for deep research, specialized skill acquisition, and leadership training for the corporate world.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {["AI & ML", "VLSI Design", "Structural Engg", "MBA", "Data Science"].map((p, i) => (
                      <span key={i} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold">{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

          </div>
        </div>

        {/* Academic Calendar & Resources */}
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-primary text-white border-none shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display text-2xl text-white">
                <Calendar className="h-6 w-6 text-accent" /> Academic Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 mb-8">
                <li className="flex justify-between border-b border-white/20 pb-2">
                  <span className="text-slate-300">Fall Semester Begins</span>
                  <span className="font-semibold">Aug 15</span>
                </li>
                <li className="flex justify-between border-b border-white/20 pb-2">
                  <span className="text-slate-300">Mid-Term Exams</span>
                  <span className="font-semibold">Oct 10 - 20</span>
                </li>
                <li className="flex justify-between border-b border-white/20 pb-2">
                  <span className="text-slate-300">Winter Break</span>
                  <span className="font-semibold">Dec 15 - Jan 5</span>
                </li>
                <li className="flex justify-between border-b border-white/20 pb-2">
                  <span className="text-slate-300">Spring Semester Begins</span>
                  <span className="font-semibold">Jan 10</span>
                </li>
              </ul>
              <Button onClick={() => alert("The full Academic Calendar PDF is available at the admissions office or by emailing admissions@git.edu.in")} className="w-full bg-accent hover:bg-accent/90 text-white">
                Download Full Calendar
              </Button>
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="font-display text-2xl text-primary">Student Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <a href="#" className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors group">
                <span className="font-semibold text-slate-700">Digital Library Portal</span>
                <Download className="h-5 w-5 text-slate-400 group-hover:text-primary transition-colors" />
              </a>
              <a href="#" className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors group">
                <span className="font-semibold text-slate-700">Examination Guidelines</span>
                <Download className="h-5 w-5 text-slate-400 group-hover:text-primary transition-colors" />
              </a>
              <a href="#" className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors group">
                <span className="font-semibold text-slate-700">Student Code of Conduct</span>
                <Download className="h-5 w-5 text-slate-400 group-hover:text-primary transition-colors" />
              </a>
            </CardContent>
          </Card>
        </div>

      </div>
    </Layout>
  );
}
