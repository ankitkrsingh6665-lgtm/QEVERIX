import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  CheckCircle,
  XCircle,
  Eye,
  Filter,
  Briefcase,
} from "lucide-react";

/* 🔹 Dummy Data (backend later) */
const dummyApplications = [
  {
    id: 1,
    name: "Aman Kumar",
    role: "Frontend Intern",
    type: "Internship",
    skills: ["React", "Tailwind", "JS"],
    performance: 82,
    attendance: 95,
    tasks: 18,
    status: "Applied",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Backend Developer",
    type: "Full Time",
    skills: ["Java", "Spring Boot", "MySQL"],
    performance: 91,
    attendance: 98,
    tasks: 24,
    status: "Shortlisted",
  },
  {
    id: 3,
    name: "Rohit Verma",
    role: "QA Engineer",
    type: "Internship",
    skills: ["Testing", "Postman", "JIRA"],
    performance: 68,
    attendance: 85,
    tasks: 12,
    status: "Rejected",
  },
];

export default function Applications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState(dummyApplications);
  const [filter, setFilter] = useState("All");

  const updateStatus = (id, status) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status } : app
      )
    );
  };

  const filteredApps =
    filter === "All"
      ? applications
      : applications.filter((a) => a.status === filter);

  return (
    <div className="text-white space-y-8">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-yellow-400">
            Applications
          </h1>
          <p className="text-gray-400 text-sm">
            Review candidates who applied for your jobs
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2">
          <Filter size={18} />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-black border border-gray-700 rounded-lg px-3 py-2 text-sm"
          >
            <option>All</option>
            <option>Applied</option>
            <option>Shortlisted</option>
            <option>Rejected</option>
            <option>Hired</option>
          </select>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApps.map((app) => (
          <div
            key={app.id}
            className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-5 flex flex-col lg:flex-row justify-between gap-6"
          >
            {/* Left */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <User className="text-yellow-400" size={18} />
                <h3 className="font-semibold text-lg">{app.name}</h3>
                <span className="text-xs bg-gray-800 px-2 py-1 rounded">
                  {app.type}
                </span>
              </div>

              <p className="text-sm text-gray-400">{app.role}</p>

              <div className="flex flex-wrap gap-2 mt-2">
                {app.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-2 py-1 rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Middle */}
            <div className="flex gap-6 text-sm text-gray-300">
              <Stat label="Performance" value={`${app.performance}%`} />
              <Stat label="Attendance" value={`${app.attendance}%`} />
              <Stat label="Tasks" value={app.tasks} />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <StatusBadge status={app.status} />

              {/* View Profile */}
              <button
                onClick={() =>
                  navigate(`/company-dashboard/candidate/${app.id}`)
                }
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700"
                title="View Profile"
              >
                <Eye size={16} />
              </button>

              {/* Shortlist */}
              {app.status !== "Rejected" && app.status !== "Hired" && (
                <button
                  onClick={() => updateStatus(app.id, "Shortlisted")}
                  className="p-2 bg-green-600/20 text-green-400 rounded-lg hover:bg-green-600/30"
                  title="Shortlist"
                >
                  <CheckCircle size={16} />
                </button>
              )}

              {/* Reject */}
              {app.status !== "Rejected" && (
                <button
                  onClick={() => updateStatus(app.id, "Rejected")}
                  className="p-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30"
                  title="Reject"
                >
                  <XCircle size={16} />
                </button>
              )}

              {/* Hire */}
              {app.status === "Shortlisted" && (
                <button
                  onClick={() => updateStatus(app.id, "Hired")}
                  className="p-2 bg-yellow-500/20 text-yellow-400 rounded-lg hover:bg-yellow-500/30"
                  title="Hire"
                >
                  <Briefcase size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredApps.length === 0 && (
        <p className="text-gray-500 text-sm text-center">
          No applications found.
        </p>
      )}
    </div>
  );
}

/* 🔹 Components */

function Stat({ label, value }) {
  return (
    <div className="text-center">
      <p className="text-gray-400 text-xs">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Applied: "border-blue-400 text-blue-400",
    Shortlisted: "border-green-400 text-green-400",
    Rejected: "border-red-400 text-red-400",
    Hired: "border-yellow-400 text-yellow-400",
  };

  return (
    <span
      className={`text-xs px-3 py-1 rounded-full border ${styles[status]}`}
    >
      {status}
    </span>
  );
}
