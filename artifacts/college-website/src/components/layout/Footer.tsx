import { Link } from "wouter";
import { GraduationCap, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { collegeInfo } from "@/data/mock-data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-white/10 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-accent" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                Greenfield<span className="text-accent">.</span>
              </span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              {collegeInfo.tagline}. We are committed to providing world-class education and fostering innovation.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-slate-300 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h3>
            <ul className="space-y-3">
              <li><Link href="/alumni" className="text-slate-300 hover:text-accent transition-colors text-sm">About Us</Link></li>
              <li><Link href="/departments" className="text-slate-300 hover:text-accent transition-colors text-sm">Departments</Link></li>
              <li><Link href="/admissions" className="text-slate-300 hover:text-accent transition-colors text-sm">Admissions {currentYear}</Link></li>
              <li><Link href="/placements" className="text-slate-300 hover:text-accent transition-colors text-sm">Placements</Link></li>
              <li><Link href="/research" className="text-slate-300 hover:text-accent transition-colors text-sm">Research Hub</Link></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 relative inline-block">
              Resources
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-300 hover:text-accent transition-colors text-sm">Alumni Network</a></li>
              <li><a href="#" className="text-slate-300 hover:text-accent transition-colors text-sm">Library e-Resources</a></li>
              <li><a href="#" className="text-slate-300 hover:text-accent transition-colors text-sm">Academic Calendar</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span>{collegeInfo.location}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <span>{collegeInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <span>{collegeInfo.email}</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © {currentYear} {collegeInfo.name}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
