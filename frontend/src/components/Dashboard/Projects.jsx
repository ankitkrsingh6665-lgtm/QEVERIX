import React from "react";
import { FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "SoftAura Internship Portal",
      description: "Building a React-based internship management dashboard.",
      progress: 90,
      status: "Completed",
      mentor: "Mr. Sharma",
    },
    {
      title: "Frontend UI Enhancement",
      description: "Redesigning the student dashboard with TailwindCSS.",
      progress: 60,
      status: "In Progress",
      mentor: "Ms. Nidhi",
    },
    {
      title: "API Integration",
      description: "Integrate backend APIs with frontend components.",
      progress: 35,
      status: "Pending",
      mentor: "Mr. Sharma",
    },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case "Completed":
        return <FaCheckCircle className="text-green-400 text-xl" />;
      case "In Progress":
        return <FaClock className="text-yellow-400 text-xl" />;
      default:
        return <FaTimesCircle className="text-red-400 text-xl" />;
    }
  };

  return (
    <div className="bg-gray-900 text-white p-8 rounded-xl shadow-lg border border-yellow-500/30">
      <h1 className="text-3xl font-bold text-yellow-400 mb-8 text-center">
        🧩 Internship Projects
      </h1>

      <div className="space-y-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-semibold text-yellow-300">
                {project.title}
              </h2>
              {getStatusIcon(project.status)}
            </div>
            <p className="text-gray-300 mb-3">{project.description}</p>
            <p className="text-sm text-gray-400 mb-2">
              👨‍🏫 Mentor: <span className="text-yellow-400">{project.mentor}</span>
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-700 h-3 rounded-lg mt-2">
              <div
                className={`h-3 rounded-lg ${
                  project.progress >= 80
                    ? "bg-green-500"
                    : project.progress >= 50
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>

            <p className="text-sm text-gray-400 mt-1">
              Progress: {project.progress}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
