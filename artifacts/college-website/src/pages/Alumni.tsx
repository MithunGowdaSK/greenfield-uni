import Layout from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

export default function Alumni() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      batch: "Class of 2018",
      role: "Senior SDE at Google",
      text: "The foundation I received at GIT was instrumental in shaping my tech career. The faculty's focus on practical problem-solving prepared me for the rigorous interviews at top tech companies."
    },
    {
      name: "Priya Patel",
      batch: "Class of 2015",
      role: "Founder, EcoTech Solutions",
      text: "GIT's entrepreneurship cell gave me the confidence to start my own venture. The seed funding and mentorship from the alumni network were invaluable during our early days."
    },
    {
      name: "Anand Verma",
      batch: "Class of 2020",
      role: "Product Manager at Microsoft",
      text: "What stands out about GIT is the amazing peer group. Being surrounded by smart, ambitious people pushes you to do better. The campus life was the best 4 years of my life."
    }
  ];

  return (
    <Layout>
      <PageHeader 
        title="Alumni Network" 
        description="Our global network of thousands of alumni are making a difference in top organizations worldwide."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Full width graduation image */}
        <div className="mb-20 rounded-3xl overflow-hidden shadow-2xl relative h-[400px]">
          <img 
            src={`${import.meta.env.BASE_URL}images/graduation.png`} 
            alt="Graduation" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/40 flex items-center justify-center">
             <div className="text-center text-white backdrop-blur-md bg-black/20 p-8 rounded-2xl border border-white/10">
                <p className="text-5xl font-display font-bold text-accent mb-2">15,000+</p>
                <p className="text-xl font-medium tracking-wide">Strong Global Alumni Network</p>
             </div>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-primary mb-4">Alumni Success Stories</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Hear from our distinguished alumni about their journey from the campus to the corporate world.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i} className="border-none shadow-lg bg-white relative pt-8">
              <div className="absolute -top-4 left-8 bg-accent text-white p-3 rounded-xl shadow-md">
                <Quote className="h-6 w-6" />
              </div>
              <CardContent className="p-8 pt-6">
                <p className="text-slate-600 italic mb-6 leading-relaxed text-sm">"{t.text}"</p>
                <div className="border-t border-slate-100 pt-4">
                  <p className="font-bold text-primary">{t.name}</p>
                  <p className="text-xs font-semibold text-accent mb-1">{t.batch}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </Layout>
  );
}
