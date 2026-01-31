import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  Users,
  Calendar,
  Eye,
  Lock,
  Plus,
} from "lucide-react";

/* 🔹 Dummy Jobs (backend later) */
const initialJobs = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    type: "Internship",
    postedOn: "10 Aug 2026",
    applications: 12,
    status: "Open",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    type: "Full Time",
    postedOn: "02 Aug 2026",
    applications: 8,
    status: "Open",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    type: "Contract",
    postedOn: "25 Jul 2026",
    applications: 5,
    status: "Closed",
  },
];

export default function JobListings() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState(initialJobs);

  const closeJob = (id) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === id ? { ...job, status: "Closed" } : job
      )
    );
  };

  return (
    <div className="text-white space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-yellow-400">
            Job Listings
          </h1>
          <p className="text-gray-400 text-sm">
            Manage jobs and track candidate applications
          </p>
        </div>

        <button
          onClick={() => navigate("/company-dashboard/post-job")}
          className="flex items-center gap-2 bg-yellow-500 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition"
        >
          <Plus size={16} />
          Post New Job
        </button>
      </div>

      {/* Jobs Table */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-black border-b border-gray-700">
            <tr className="text-gray-400 text-left">
              <th className="p-4">Job</th>
              <th className="p-4">Type</th>
              <th className="p-4">Posted</th>
              <th className="p-4">Applications</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="border-b border-gray-800 hover:bg-black/40 transition"
              >
                {/* Job */}
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <Briefcase className="text-yellow-400" size={18} />
                    <span className="font-semibold">{job.title}</span>
                  </div>
                </td>

                {/* Type */}
                <td className="p-4">{job.type}</td>

                {/* Date */}
                <td className="p-4 flex items-center gap-2">
                  <Calendar size={14} />
                  {job.postedOn}
                </td>

                {/* Applications */}
                <td className="p-4 flex items-center gap-2">
                  <Users size={14} />
                  {job.applications}
                </td>

                {/* Status */}
                <td className="p-4">
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      job.status === "Open"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-gray-600/20 text-gray-400"
                    }`}
                  >
                    {job.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="p-4 text-right space-x-4">
                  <button
                    onClick={() =>
                      navigate(
                        `/company-dashboard/applications?jobId=${job.id}`
                      )
                    }
                    className="inline-flex items-center gap-1 text-yellow-400 hover:underline"
                  >
                    <Eye size={14} />
                    View
                  </button>

                  {job.status === "Open" && (
                    <button
                      onClick={() => closeJob(job.id)}
                      className="inline-flex items-center gap-1 text-red-400 hover:underline"
                    >
                      <Lock size={14} />
                      Close
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {jobs.length === 0 && (
          <p className="text-center text-gray-500 py-6">
            No jobs posted yet.
          </p>
        )}
      </div>
    </div>
  );
}
