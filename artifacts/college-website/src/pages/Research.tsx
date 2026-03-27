import Layout from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Microchip, Globe, Cpu } from "lucide-react";

export default function Research() {
  return (
    <Layout>
      <PageHeader 
        title="Research & Innovation" 
        description="Pushing the boundaries of human knowledge and solving real-world problems through cutting-edge research."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-display font-bold text-primary mb-6">Research Excellence</h2>
          <p className="text-lg text-slate-600">
            At Greenfield Institute, research is a core pillar of our academic philosophy. We invest heavily in laboratories, research grants, and international collaborations to foster an environment of innovation.
          </p>
        </div>

        {/* Focus Areas */}
        <div className="mb-24">
          <h3 className="text-2xl font-display font-bold text-primary mb-8 border-b pb-2">Key Research Domains</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Microchip, title: "Artificial Intelligence", desc: "Machine learning, computer vision, and NLP applications." },
              { icon: Globe, title: "Sustainable Energy", desc: "Renewable energy systems and green infrastructure." },
              { icon: Cpu, title: "IoT & Smart Systems", desc: "Connected devices, sensor networks, and smart cities." },
              { icon: Lightbulb, title: "Advanced Materials", desc: "Nanotechnology and next-generation composite materials." }
            ].map((area, i) => (
              <Card key={i} className="border-slate-200 hover:border-primary transition-colors hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto bg-primary/5 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <area.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="text-lg font-bold text-primary mb-2">{area.title}</h4>
                  <p className="text-sm text-slate-600">{area.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Facilities */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
             <img 
               src={`${import.meta.env.BASE_URL}images/laboratory.png`} 
               alt="Research Lab" 
               className="rounded-3xl shadow-xl object-cover h-[400px] w-full"
             />
          </div>
          <div className="order-1 lg:order-2">
            <h3 className="text-3xl font-display font-bold text-primary mb-6">Centers of Excellence</h3>
            <p className="text-slate-600 mb-6">
              Our campus houses 5+ specialized Centers of Excellence funded by industry partners and government bodies. These centers provide scholars with access to state-of-the-art equipment.
            </p>
            <ul className="space-y-4 text-slate-700 font-medium">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent"></div> IBM Center for Cloud Computing
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent"></div> Center for Robotics & Automation
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent"></div> Sustainable Materials Lab
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent"></div> Data Science & Analytics Hub
              </li>
            </ul>
          </div>
        </div>

      </div>
    </Layout>
  );
}
