import Layout from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { placementStats } from "@/data/mock-data";
import { Briefcase, TrendingUp, Award, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Placements() {
  return (
    <Layout>
      <PageHeader 
        title="Training & Placements" 
        description="We don't just provide education; we build careers. Our dedicated placement cell ensures every student reaches their full potential."
      />

      {/* Stats Banner */}
      <div className="bg-primary py-12 border-b-4 border-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center text-white">
              <p className="text-4xl md:text-5xl font-bold font-display text-accent mb-2">{placementStats.placementRate}</p>
              <p className="text-sm uppercase tracking-wider text-slate-300 font-medium">Placement Rate</p>
            </div>
            <div className="text-center text-white">
              <p className="text-4xl md:text-5xl font-bold font-display text-accent mb-2">{placementStats.highestPackage}</p>
              <p className="text-sm uppercase tracking-wider text-slate-300 font-medium">Highest Package</p>
            </div>
            <div className="text-center text-white">
              <p className="text-4xl md:text-5xl font-bold font-display text-accent mb-2">{placementStats.averagePackage}</p>
              <p className="text-sm uppercase tracking-wider text-slate-300 font-medium">Average Package</p>
            </div>
            <div className="text-center text-white">
              <p className="text-4xl md:text-5xl font-bold font-display text-accent mb-2">250+</p>
              <p className="text-sm uppercase tracking-wider text-slate-300 font-medium">Recruiting Partners</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Top Recruiters */}
        <div className="mb-24 text-center">
          <h2 className="text-3xl font-display font-bold text-primary mb-4">Our Top Recruiters</h2>
          <p className="text-slate-600 mb-12 max-w-2xl mx-auto">Industry leaders trust our graduates to drive innovation and growth in their organizations.</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {placementStats.topRecruiters.map((company, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="bg-white border border-slate-200 rounded-2xl h-24 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-xl font-bold text-slate-400 uppercase tracking-widest">{company}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Training Programs */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-display font-bold text-primary mb-6">Comprehensive Training</h2>
            <p className="text-lg text-slate-600 mb-8">
              Preparation starts from day one. Our dedicated Career Development Center provides 360-degree training to ensure students are industry-ready.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Briefcase, title: "Industry Internships", desc: "Mandatory 6-month internships with partner companies." },
                { icon: Award, title: "Aptitude & Soft Skills", desc: "Rigorous training in quantitative aptitude, communication, and leadership." },
                { icon: CheckCircle, title: "Mock Interviews", desc: "Practice sessions conducted by industry veterans and alumni." },
                { icon: TrendingUp, title: "Technical Bootcamps", desc: "Specialized coding and core-tech bootcamps before placement season." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="bg-primary/5 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-1">{item.title}</h3>
                    <p className="text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
             <div className="absolute inset-0 bg-accent rounded-3xl transform translate-x-4 -translate-y-4 opacity-10"></div>
             <img 
               src={`${import.meta.env.BASE_URL}images/laboratory.png`} 
               alt="Training session" 
               className="rounded-3xl relative z-10 shadow-xl object-cover h-[500px] w-full"
             />
          </div>
        </div>

      </div>
    </Layout>
  );
}
