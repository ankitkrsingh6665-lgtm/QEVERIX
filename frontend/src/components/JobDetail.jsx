import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  Clock,
  BriefcaseBusiness,
  IndianRupee,
  Building2,
} from "lucide-react";

/* 🔹 Dummy Job (backend later) */
const job = {
  id: 1,
  title: "Frontend Developer Intern",
  company: "SoftAura Technologies",
  type: "Internship",
  location: "Remote",
  experience: "0–1 Years",
  salary: "₹8,000 – ₹12,000 / month",
  posted: "2 days ago",
  description: `
We are looking for a Frontend Developer Intern who is passionate about building
clean, scalable UI components.

Responsibilities:
• Build reusable React components  
• Work with Tailwind CSS  
• Integrate APIs  
• Collaborate with backend developers  

Requirements:
• Basic React knowledge  
• JavaScript fundamentals  
• Willingness to learn  
`,
  skills: ["React", "JavaScript", "Tailwind CSS", "REST API"],
  aboutCompany:
    "SoftAura is a product-focused tech company helping developers gain real-world experience through paid internships and live projects.",
};

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-2 space-y-8">

          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-yellow-400">
              {job.title}
            </h1>
            <p className="text-gray-400 flex items-center gap-2 mt-1">
              <Building2 size={16} /> {job.company}
            </p>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-6 text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <MapPin size={14} /> {job.location}
            </span>
            <span className="flex items-center gap-1">
              <BriefcaseBusiness size={14} /> {job.experience}
            </span>
            <span className="flex items-center gap-1">
              <IndianRupee size={14} /> {job.salary}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> Posted {job.posted}
            </span>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-semibold text-yellow-400 mb-3">
              Job Description
            </h2>
            <pre className="text-gray-400 text-sm whitespace-pre-wrap">
              {job.description}
            </pre>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-xl font-semibold text-yellow-400 mb-3">
              Skills Required
            </h2>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-2 py-1 rounded"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* About Company */}
          <div>
            <h2 className="text-xl font-semibold text-yellow-400 mb-3">
              About Company
            </h2>
            <p className="text-gray-400 text-sm">
              {job.aboutCompany}
            </p>
          </div>
        </div>

        {/* RIGHT APPLY CARD */}
        <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 h-fit sticky top-24">
          <h3 className="text-lg font-semibold mb-4">
            Ready to Apply?
          </h3>

          <button
            onClick={() => navigate("/login")}
            className="w-full bg-yellow-500 text-black py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
          >
            Apply Now
          </button>

          <p className="text-xs text-gray-400 mt-3 text-center">
            Login required to apply
          </p>
        </div>

      </div>
    </div>
  );
}
