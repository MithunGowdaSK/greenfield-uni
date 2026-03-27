import { useState } from "react";
import Layout from "@/components/layout/Layout";

export default function Apply() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    tenthMarks: "",
    twelfthMarks: "",
    entranceScore: "",
  });

  const [files, setFiles] = useState({
    tenthFile: null,
    twelfthFile: null,
    idProof: null,
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log(form, files);
    alert("Application Submitted Successfully ✅");
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto py-16 px-4">
        <h1 className="text-3xl font-bold mb-6 text-center">
          University Application Form
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg space-y-6"
        >

          {/* PERSONAL INFO */}
          <h2 className="font-semibold text-lg">Personal Details</h2>

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3 rounded"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full border p-3 rounded"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
          />

          {/* ACADEMIC DETAILS */}
          <h2 className="font-semibold text-lg mt-6">Academic Details</h2>

          <input
            type="number"
            placeholder="10th Percentage"
            className="w-full border p-3 rounded"
            onChange={(e) => setForm({ ...form, tenthMarks: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="12th Percentage"
            className="w-full border p-3 rounded"
            onChange={(e) => setForm({ ...form, twelfthMarks: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="Entrance Exam Score"
            className="w-full border p-3 rounded"
            onChange={(e) => setForm({ ...form, entranceScore: e.target.value })}
          />

          {/* COURSE */}
          <select
            className="w-full border p-3 rounded"
            onChange={(e) => setForm({ ...form, course: e.target.value })}
            required
          >
            <option value="">Select Course</option>
            <option>B.Tech</option>
            <option>M.Tech</option>
            <option>MBA</option>
          </select>

          {/* FILE UPLOAD */}
          <h2 className="font-semibold text-lg mt-6">Upload Documents</h2>

          <div>
            <label className="block mb-1 text-sm">10th Marksheet</label>
            <input
              type="file"
              className="w-full"
              onChange={(e: any) =>
                setFiles({ ...files, tenthFile: e.target.files[0] })
              }
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm">12th Marksheet</label>
            <input
              type="file"
              className="w-full"
              onChange={(e: any) =>
                setFiles({ ...files, twelfthFile: e.target.files[0] })
              }
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm">ID Proof</label>
            <input
              type="file"
              className="w-full"
              onChange={(e: any) =>
                setFiles({ ...files, idProof: e.target.files[0] })
              }
              required
            />
          </div>

          {/* SUBMIT */}
          <button className="bg-blue-600 text-white w-full py-3 rounded-lg text-lg">
            Submit Application
          </button>
        </form>
      </div>
    </Layout>
  );
}