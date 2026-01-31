import React from "react";
import {
  User,
  Mail,
  Phone,
  Download,
  CheckCircle,
  XCircle,
  BarChart3,
  ClipboardList,
} from "lucide-react";

/* 🔹 Dummy candidate data (backend later) */
const candidate = {
  name: "Aman Kumar",
  role: "Frontend Developer Intern",
  email: "aman.kumar@gmail.com",
  phone: "+91 9XXXX XXXXX",
  type: "Internship",
  skills: ["React", "JavaScript", "Tailwind", "API Integration"],
  performance: 82,
  attendance: 95,
  tasksCompleted: 18,
  totalTasks: 22,
  resumeUrl: "#",
  remarks:
    "Consistent performer. Strong in UI implementation. Needs improvement in optimization.",
  tasks: [
    { title: "Login UI", score: 8 },
    { title: "Dashboard Page", score: 9 },
    { title: "API Integration", score: 7 },
  ],
};

export default function CandidateProfile() {
  return (
    <div className="text-white space-y-8">

      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-yellow-400">
            Candidate Profile
          </h1>
          <p className="text-gray-400 text-sm">
            Performance verified through real work
          </p>
        </div>

        <div className="flex gap-3">
          <button className="px-4 py-2 bg-green-600/20 text-green-400 rounded-lg hover:bg-green-600/30">
            <CheckCircle size={16} className="inline mr-1" />
            Shortlist
          </button>
          <button className="px-4 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30">
            <XCircle size={16} className="inline mr-1" />
            Reject
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 grid md:grid-cols-3 gap-6">

        {/* Left */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <User className="text-yellow-400" />
            <div>
              <h2 className="text-lg font-semibold">{candidate.name}</h2>
              <p className="text-sm text-gray-400">{candidate.role}</p>
            </div>
          </div>

          <div className="text-sm text-gray-300 space-y-2">
            <p className="flex items-center gap-2">
              <Mail size={14} /> {candidate.email}
            </p>
            <p className="flex items-center gap-2">
              <Phone size={14} /> {candidate.phone}
            </p>
          </div>

          <a
            href={candidate.resumeUrl}
            className="inline-flex items-center gap-2 text-sm bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-400"
          >
            <Download size={14} />
            Download Resume
          </a>
        </div>

        {/* Middle */}
        <div className="space-y-4">
          <h3 className="font-semibold text-yellow-400">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {candidate.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-2 py-1 rounded"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="text-sm text-gray-400">
            <p>Type: {candidate.type}</p>
          </div>
        </div>

        {/* Right */}
        <div className="space-y-4">
          <Stat
            icon={<BarChart3 />}
            label="Performance"
            value={`${candidate.performance}%`}
          />
          <Stat
            icon={<ClipboardList />}
            label="Attendance"
            value={`${candidate.attendance}%`}
          />
          <Stat
            icon={<ClipboardList />}
            label="Tasks"
            value={`${candidate.tasksCompleted}/${candidate.totalTasks}`}
          />
        </div>
      </div>

      {/* Task Performance */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6">
        <h3 className="font-semibold mb-4 text-yellow-400">
          Task Performance
        </h3>
        <div className="space-y-3">
          {candidate.tasks.map((task, i) => (
            <div
              key={i}
              className="flex justify-between text-sm border-b border-gray-700 pb-2"
            >
              <span>{task.title}</span>
              <span className="text-yellow-400">
                {task.score}/10
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mentor Remarks */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6">
        <h3 className="font-semibold text-yellow-400 mb-2">
          Mentor Remarks
        </h3>
        <p className="text-gray-400 text-sm">
          {candidate.remarks}
        </p>
      </div>

    </div>
  );
}

/* 🔹 Small Stat Component */
function Stat({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-yellow-400">{icon}</div>
      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}
