import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Send, UserCheck, CheckCircle2 } from "lucide-react";

export default function Admissions() {
  const [, setLocation] = useLocation();
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps = [
    {
      icon: FileText,
      title: "Submit Application",
      desc: "Fill out the online form and pay the application fee.",
    },
    {
      icon: Send,
      title: "Document Verification",
      desc: "Upload transcripts, IDs, and test scores.",
    },
    {
      icon: UserCheck,
      title: "Interview / Test",
      desc: "Shortlisted candidates will be invited.",
    },
    {
      icon: CheckCircle2,
      title: "Offer Letter",
      desc: "Selected students receive admission offer.",
    },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* HERO */}
        <div className="bg-blue-900 text-white rounded-3xl p-12 text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">
            Admissions Open for 2026
          </h1>
          <p className="mb-6 text-blue-200">
            Join a vibrant community of scholars and innovators.
          </p>

          <Button
            onClick={() => setLocation("/apply")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full"
          >
            Start Application Now
          </Button>
        </div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-3 gap-10">

          {/* LEFT */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">
              Admission Process
            </h2>

            <div className="space-y-6">
              {steps.map((step, i) => (
                <div key={i}>
                  
                  <div
                    onClick={() =>
                      setActiveStep(activeStep === i ? null : i)
                    }
                    className={`cursor-pointer rounded-xl border p-6 transition ${
                      activeStep === i
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="flex gap-4 items-start">
                      <step.icon className="h-6 w-6 text-blue-600" />

                      <div>
                        <h3 className="font-semibold text-lg">
                          {step.title}
                        </h3>
                        <p className="text-gray-600">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* EXPAND */}
                  {activeStep === i && (
                    <div className="mt-3 ml-6 p-4 border rounded-lg bg-white shadow-sm">

                      {i === 0 && (
                        <Button
                          onClick={() => setLocation("/apply")}
                          className="bg-blue-600 text-white"
                        >
                          Open Application Form
                        </Button>
                      )}

                      {i === 1 && (
                        <ul className="list-disc ml-5 text-sm">
                          <li>10th & 12th Marks Card</li>
                          <li>ID Proof</li>
                          <li>Entrance Exam Score</li>
                        </ul>
                      )}

                      {i === 2 && (
                        <p className="text-sm">
                          You will receive interview details via email.
                        </p>
                      )}

                      {i === 3 && (
                        <p className="text-green-600">
                          Offer letter will be sent to selected students.
                        </p>
                      )}

                    </div>
                  )}

                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <div className="bg-blue-900 text-white p-6 rounded-xl">
              <h3 className="font-bold mb-4">Important Dates</h3>
              <p>Applications Open: Jan 15</p>
              <p>Deadline: March 30</p>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}