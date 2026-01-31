import React from "react";
import { useNavigate } from "react-router-dom";

const ProjectsPage = () => {
  const navigate = useNavigate();

  const projects = [
    {
      id: 1,
      title: "Real Estate Management System",
      desc: "A full-stack app built with React & Spring Boot for property listing, booking, and CRM.",
    },
    {
      id: 2,
      title: "E-Learning Platform",
      desc: "A modern learning portal with video courses, quizzes, and progress tracking.",
    },
    {
      id: 3,
      title: "Clinic Management System",
      desc: "Manages patient records, billing, and reports with an intuitive dashboard.",
    },
  ];

  return (
    <section className="min-h-screen bg-gray-50 text-gray-900 py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4 text-yellow-600">Ready-Made Projects</h1>
        <p className="text-gray-600 mb-10">
          Choose from our professional, pre-built SaaS & business solutions.
        </p>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all border border-gray-100"
            >
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.desc}</p>
              <button
                onClick={() => navigate("/project-request")}
                className="px-5 py-2 bg-yellow-500 text-black rounded-lg font-medium hover:bg-yellow-400 transition-all"
              >
                Request Custom Project
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">
            Didn’t find what you need?
          </h3>
          <button
            onClick={() => navigate("/project-request")}
            className="px-6 py-3 bg-black text-yellow-400 rounded-lg font-semibold hover:bg-gray-800 transition-all"
          >
            ➕ Request Custom Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPage;
