import Layout from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Music, Map, Coffee, Dumbbell } from "lucide-react";

export default function CampusLife() {
  return (
    <Layout>
      <PageHeader 
        title="Campus Life" 
        description="Experience a vibrant, diverse, and engaging environment that goes far beyond the classroom."
      />

      {/* Hero-ish image section */}
      <div className="w-full h-[500px] overflow-hidden relative">
        <img 
          src={`${import.meta.env.BASE_URL}images/students.png`} 
          alt="Students on campus" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12">
            <h2 className="text-4xl font-display font-bold text-white mb-2">A Home Away From Home</h2>
            <p className="text-slate-200 text-lg max-w-2xl">120 acres of lush green campus designed for learning, living, and growing.</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <h3 className="text-3xl font-display font-bold text-primary mb-6">Student Clubs & Societies</h3>
            <p className="text-slate-600 mb-6 text-lg">
              With over 40 active student-run clubs, there's a community for everyone. Whether you're into coding, drama, debate, or robotics, you'll find your tribe here.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-none bg-slate-50 shadow-sm">
                <CardContent className="p-4 flex items-center gap-3">
                  <Music className="text-accent h-6 w-6" /> <span className="font-bold text-slate-700">Cultural Club</span>
                </CardContent>
              </Card>
              <Card className="border-none bg-slate-50 shadow-sm">
                <CardContent className="p-4 flex items-center gap-3">
                  <Map className="text-accent h-6 w-6" /> <span className="font-bold text-slate-700">Adventure Club</span>
                </CardContent>
              </Card>
              <Card className="border-none bg-slate-50 shadow-sm">
                <CardContent className="p-4 flex items-center gap-3">
                  <Coffee className="text-accent h-6 w-6" /> <span className="font-bold text-slate-700">Literary Society</span>
                </CardContent>
              </Card>
              <Card className="border-none bg-slate-50 shadow-sm">
                <CardContent className="p-4 flex items-center gap-3">
                  <Dumbbell className="text-accent h-6 w-6" /> <span className="font-bold text-slate-700">Sports Council</span>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="bg-primary text-white p-8 rounded-3xl shadow-xl flex flex-col justify-center">
            <h3 className="text-2xl font-display font-bold mb-4">Annual Fest: "Techno-Culture"</h3>
            <p className="text-slate-300 mb-6">
              Our 3-day annual festival is the biggest in the state, attracting over 20,000 footfalls. It features tech hackathons, battle of bands, star nights, and much more.
            </p>
            <div className="flex gap-4 items-center mt-auto pt-4 border-t border-white/20">
              <div>
                <p className="text-3xl font-bold font-display text-accent">3</p>
                <p className="text-xs uppercase text-slate-400">Days</p>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div>
                <p className="text-3xl font-bold font-display text-accent">50+</p>
                <p className="text-xs uppercase text-slate-400">Events</p>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div>
                <p className="text-3xl font-bold font-display text-accent">20k</p>
                <p className="text-xs uppercase text-slate-400">Footfall</p>
              </div>
            </div>
          </div>
        </div>

        {/* Accommodation */}
        <div className="bg-slate-50 rounded-3xl p-8 md:p-16 border border-slate-100">
          <h2 className="text-3xl font-display font-bold text-primary mb-6 text-center">Hostel & Accommodation</h2>
          <p className="text-center text-slate-600 max-w-3xl mx-auto mb-12">
            Secure, comfortable, and modern residential facilities for boys and girls with high-speed Wi-Fi, hygienic mess, and recreational areas.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-md">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-bold text-primary mb-2">Modern Rooms</h4>
                <p className="text-slate-600 text-sm">Spacious single, double, and triple sharing rooms with attached amenities.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-bold text-primary mb-2">Dining</h4>
                <p className="text-slate-600 text-sm">Hygienic multi-cuisine dining halls serving nutritious meals 4 times a day.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-bold text-primary mb-2">24/7 Security</h4>
                <p className="text-slate-600 text-sm">CCTV surveillance, wardens, and restricted entry to ensure complete safety.</p>
              </CardContent>
            </Card>
          </div>
        </div>

      </div>
    </Layout>
  );
}
