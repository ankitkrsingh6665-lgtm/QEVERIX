import React, { useState } from "react";
import {
  MapPin,
  Clock,
  Filter,
  Bookmark,
  BriefcaseBusiness,
  IndianRupee,
} from "lucide-react";

const jobsData = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "SoftAura Technologies",
    type: "Internship",
    location: "Remote",
    experience: "0–1 Years",
    salary: "₹8,000 – ₹12,000 / month",
    description:
      "Work with senior engineers to build scalable UI components using React and Tailwind CSS.",
    skills: ["React", "JavaScript", "Tailwind"],
    posted: "2 days ago",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    company: "TechNova Solutions",
    type: "Full Time",
    location: "Bangalore",
    experience: "2–4 Years",
    salary: "₹8 – ₹12 LPA",
    description:
      "Design and develop enterprise-grade web applications using Java, Spring Boot, and React.",
    skills: ["Java", "Spring Boot", "React"],
    posted: "5 days ago",
  },
];

export default function Jobs() {
  const [filter, setFilter] = useState("All");

  const filteredJobs =
    filter === "All"
      ? jobsData
      : jobsData.filter((job) => job.type === filter);

  return (
    <div className="min-h-screen bg-black text-white px-6 py-14">
      <div className="max-w-6xl mx-auto space-y-10">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-yellow-400">
            Jobs & Internships
          </h1>
          <p className="text-gray-400">
            Handpicked roles from verified companies
          </p>
        </div>

        {/* Filter */}
        <div className="flex justify-between items-center bg-[#0c0c0c] border border-yellow-500/20 rounded-xl px-6 py-4">
          <div className="flex items-center gap-2 text-gray-400">
            <Filter size={18} /> Filter by Job Type
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-black border border-gray-700 rounded-lg px-4 py-2 text-sm"
          >
            <option>All</option>
            <option>Internship</option>
            <option>Full Time</option>
            <option>Contract</option>
          </select>
        </div>

        {/* Job Cards */}
        <div className="space-y-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 hover:border-yellow-500 transition"
            >
              {/* Top */}
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  {/* Logo */}
                  <div className="w-12 h-12 rounded-lg bg-yellow-500/10 flex items-center justify-center font-bold text-yellow-400">
                    {job.company.charAt(0)}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">{job.title}</h3>
                    <p className="text-sm text-gray-400">{job.company}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <span className="text-xs px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400">
                    {job.type}
                  </span>
                  <button className="text-gray-400 hover:text-yellow-400">
                    <Bookmark size={18} />
                  </button>
                </div>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap gap-6 mt-4 text-sm text-gray-400">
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
                  <Clock size={14} /> {job.posted}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-400 mt-3 line-clamp-2">
                {job.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mt-4">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-2 py-1 rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-4 mt-6">
                <button className="flex-1 bg-yellow-500 text-black py-2 rounded-lg font-semibold hover:bg-yellow-400 transition">
                  Apply Now
                </button>
                <button className="flex-1 border border-yellow-500/40 text-yellow-400 py-2 rounded-lg hover:bg-yellow-500/10 transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
