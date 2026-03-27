import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { collegeInfo } from "@/data/mock-data";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent",
        description: "We've received your inquiry and will get back to you shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <Layout>
      <PageHeader 
        title="Contact Us" 
        description="Have questions? We're here to help. Reach out to our admission or administrative office."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-display font-bold text-primary mb-6">Get in Touch</h2>
              <p className="text-slate-600 mb-8">Fill out the form and our team will get back to you within 24 hours.</p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-primary/5 p-3 rounded-full text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Campus Address</h4>
                  <p className="text-slate-600 text-sm">{collegeInfo.location}</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="bg-primary/5 p-3 rounded-full text-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Phone</h4>
                  <p className="text-slate-600 text-sm">{collegeInfo.phone}</p>
                  <p className="text-slate-600 text-sm">+91 80 8765 4321 (Admissions)</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-primary/5 p-3 rounded-full text-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Email</h4>
                  <p className="text-slate-600 text-sm">{collegeInfo.email}</p>
                  <p className="text-slate-600 text-sm">info@git.edu.in</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-primary/5 p-3 rounded-full text-primary">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-primary mb-1">Office Hours</h4>
                  <p className="text-slate-600 text-sm">Monday - Friday: 9:00 AM to 5:00 PM</p>
                  <p className="text-slate-600 text-sm">Saturday: 9:00 AM to 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="border-slate-200 shadow-xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">First Name</label>
                      <Input required placeholder="John" className="bg-slate-50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Last Name</label>
                      <Input required placeholder="Doe" className="bg-slate-50" />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Email Address</label>
                      <Input required type="email" placeholder="john@example.com" className="bg-slate-50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Phone Number</label>
                      <Input placeholder="+91 xxxxx xxxxx" className="bg-slate-50" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Subject</label>
                    <select className="w-full h-10 px-3 py-2 rounded-md border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent">
                      <option>Admission Inquiry</option>
                      <option>Campus Tour</option>
                      <option>Placements/Recruitment</option>
                      <option>General Information</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Message</label>
                    <Textarea required placeholder="How can we help you?" className="min-h-[150px] bg-slate-50 resize-none" />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg rounded-xl hover-elevate"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
