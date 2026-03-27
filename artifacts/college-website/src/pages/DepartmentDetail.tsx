import { useParams, Link } from "wouter";
import { ArrowLeft, CheckCircle2, FlaskConical, Users, Mail, GraduationCap, Download } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { departments } from "@/data/mock-data";
import { generateSyllabusPDF } from "@/lib/generate-syllabus-pdf";
import { syllabusData } from "@/data/syllabus-data";

export default function DepartmentDetail() {
  const { id } = useParams<{ id: string }>();
  const department = departments.find((d) => d.id === id);
  const hasSyllabus = id ? !!syllabusData[id] : false;

  if (!department) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-3xl font-bold text-primary mb-4">Department Not Found</h2>
          <p className="text-slate-600 mb-8">The department you are looking for does not exist.</p>
          <Link href="/departments">
            <Button>Return to Departments</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageHeader 
        title={department.name} 
        description={department.category}
      >
        <Link href="/departments" className="inline-flex items-center text-white/80 hover:text-white transition-colors mt-4 text-sm font-medium">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to all departments
        </Link>
      </PageHeader>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Overview & Vision */}
            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-4 border-b pb-2">Overview</h2>
              <p className="text-slate-700 leading-relaxed mb-6">
                {department.description}
              </p>
              <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg mt-6">
                <h3 className="font-bold text-primary mb-2">Our Vision</h3>
                <p className="text-slate-700 italic">"{department.vision}"</p>
              </div>
            </section>

            {/* Programs Offered */}
            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-6 border-b pb-2 flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-accent" /> Programs Offered
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {department.programs.map((program, idx) => (
                  <Card key={idx} className="border-slate-200 hover:border-accent transition-colors shadow-sm">
                    <CardContent className="p-4 flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                      <span className="font-medium text-slate-800">{program}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Facilities / Labs */}
            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-6 border-b pb-2 flex items-center gap-2">
                <FlaskConical className="h-6 w-6 text-accent" /> Facilities & Labs
              </h2>
              <div className="flex flex-wrap gap-3">
                {department.labs.map((lab, idx) => (
                  <span key={idx} className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-slate-700 text-sm font-medium shadow-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div> {lab}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Action Card */}
            <Card className="bg-primary text-white border-none shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4 font-display">Interested in this department?</h3>
                <p className="text-slate-300 text-sm mb-6">Take the first step towards a rewarding career. Applications are now open for the current academic year.</p>
                <Link href="/admissions" className="block w-full">
                  <Button className="w-full bg-accent hover:bg-accent/90 text-white hover-elevate">
                    Apply Now
                  </Button>
                </Link>
                {hasSyllabus && (
                  <Button onClick={() => generateSyllabusPDF(id!)} variant="outline" className="w-full mt-3 bg-transparent border-white/30 text-white hover:bg-white/10">
                    <Download className="mr-2 h-4 w-4" /> Download Syllabus PDF
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Key Faculty */}
            <Card className="border-slate-200 shadow-sm">
              <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center gap-2 rounded-t-xl">
                <Users className="h-5 w-5 text-primary" />
                <h3 className="font-bold text-primary">Key Faculty</h3>
              </div>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {department.faculty.map((member) => (
                    <div key={member.id} className="p-4 hover:bg-slate-50 transition-colors">
                      <p className="font-bold text-slate-800">{member.name}</p>
                      <p className="text-sm text-primary font-medium my-0.5">{member.designation}</p>
                      <p className="text-xs text-slate-500">{member.qualification}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                  <Mail className="h-5 w-5 text-accent" /> Contact HOD
                </h3>
                <p className="text-sm text-slate-600 mb-2">For academic inquiries specific to this department:</p>
                <a href={`mailto:hod.${department.id}@git.edu.in`} className="text-primary font-medium hover:underline">
                  hod.{department.id}@git.edu.in
                </a>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </Layout>
  );
}
