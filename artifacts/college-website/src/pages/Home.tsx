import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Users, Trophy, ChevronRight, Building } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { collegeInfo, placementStats, departments } from "@/data/mock-data";

export default function Home() {
  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-campus.png`} 
            alt="Campus view" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-primary/70 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent/20 border border-accent/50 text-accent-foreground text-sm font-medium tracking-wider mb-6 backdrop-blur-sm">
              ADMISSIONS OPEN {new Date().getFullYear()}
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl font-display font-bold mb-6 text-balance leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Empowering Minds. <br/>
            <span className="text-accent">Shaping the Future.</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-2xl text-slate-200 max-w-3xl mx-auto mb-10 text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Join {collegeInfo.name} and experience a world-class education that prepares you for global leadership and innovation.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="/admissions">
              <Button size="lg" className="h-14 px-8 text-lg bg-accent hover:bg-accent/90 text-white rounded-full shadow-lg shadow-accent/25 w-full sm:w-auto hover-elevate">
                Apply Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/academics">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg bg-white/10 hover:bg-white/20 text-white border-white/30 rounded-full backdrop-blur-sm w-full sm:w-auto hover-elevate">
                Explore Programs
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* QUICK STATS */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { icon: Users, label: "Students", value: "5000+" },
            { icon: BookOpen, label: "Programs", value: "25+" },
            { icon: Building, label: "Campus Area", value: "120 Acres" },
            { icon: Trophy, label: "Placement Rate", value: placementStats.placementRate },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-lg shadow-black/5 hover:-translate-y-1 transition-transform duration-300">
              <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                <div className="bg-primary/5 p-3 rounded-2xl text-primary">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-primary font-display">{stat.value}</h3>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide mt-1">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">
                A Legacy of Excellence Since {collegeInfo.established}
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                At {collegeInfo.shortName}, we believe in nurturing talent and fostering a spirit of inquiry. Our state-of-the-art facilities, distinguished faculty, and rigorous curriculum ensure that our students are well-equipped to tackle real-world challenges.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Ranked among top 50 engineering institutes nationwide.",
                  "Industry-aligned curriculum with practical exposure.",
                  "Vibrant campus life with 40+ student clubs.",
                  "Strong alumni network across the globe."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="bg-accent/10 rounded-full p-1 mt-0.5">
                      <ChevronRight className="h-4 w-4 text-accent" />
                    </div>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/alumni">
                <Button variant="outline" className="rounded-full px-6 hover-elevate">
                  Read Our Story
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-accent rounded-3xl transform translate-x-4 translate-y-4 opacity-20"></div>
              <img 
                src={`${import.meta.env.BASE_URL}images/library.png`} 
                alt="Students in library" 
                className="rounded-3xl relative z-10 shadow-xl object-cover h-[500px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DEPARTMENTS SHOWCASE */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Academic Departments</h2>
            <p className="text-slate-600 text-lg">
              Explore our diverse range of departments offering specialized programs designed to launch your career.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.slice(0, 6).map((dept) => (
              <Link key={dept.id} href={`/departments/${dept.id}`}>
                <Card className="h-full cursor-pointer hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                      <BookOpen className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-3 font-display">{dept.name}</h3>
                    <p className="text-slate-600 mb-6 line-clamp-2">{dept.description}</p>
                    <div className="flex items-center text-accent font-medium text-sm group-hover:translate-x-2 transition-transform">
                      Explore Department <ArrowRight className="ml-1 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/departments">
              <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white hover-elevate">
                View All Departments
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* PLACEMENTS HIGHLIGHT */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        {/* decorative background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="dot-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dot-pattern)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Launch Your Career with Top Global Brands</h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Our dedicated placement cell works tirelessly to connect students with industry leaders. We provide comprehensive training, mock interviews, and industry internships to ensure you are day-one ready.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                  <p className="text-accent text-4xl font-bold font-display mb-1">{placementStats.highestPackage}</p>
                  <p className="text-slate-300 text-sm uppercase tracking-wide">Highest Package</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                  <p className="text-accent text-4xl font-bold font-display mb-1">{placementStats.averagePackage}</p>
                  <p className="text-slate-300 text-sm uppercase tracking-wide">Average Package</p>
                </div>
              </div>
              <Link href="/placements">
                <Button className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 hover-elevate">
                  Placement Statistics
                </Button>
              </Link>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h3 className="text-xl font-bold text-primary mb-6 text-center">Top Recruiters</h3>
              <div className="grid grid-cols-2 gap-4">
                {placementStats.topRecruiters.map((recruiter, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-center justify-center text-slate-600 font-semibold h-16">
                    {recruiter}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CAMPUS LIFE CTA */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col md:flex-row">
            <div className="md:w-1/2">
              <img 
                src={`${import.meta.env.BASE_URL}images/students.png`} 
                alt="Campus Life" 
                className="h-full w-full object-cover min-h-[300px]"
              />
            </div>
            <div className="md:w-1/2 p-12 md:p-16 flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Vibrant Campus Life</h2>
              <p className="text-slate-600 text-lg mb-8">
                College is more than just academics. Discover 40+ student clubs, state-of-the-art sports facilities, cultural festivals, and a diverse community that will make your college years unforgettable.
              </p>
              <Link href="/campus-life">
                <Button className="self-start rounded-full bg-primary text-white hover:bg-primary/90 hover-elevate">
                  Explore Campus Life
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </Layout>
  );
}
