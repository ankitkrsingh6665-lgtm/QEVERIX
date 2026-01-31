import React from "react";
import { useNavigate, useParams } from "react-router-dom";

/**
 * TEMP STATIC DATA
 * Later isko API se replace kar denge
 */
const PROGRAMS_DATA = {
  1: {
    title: "Java + Spring Boot Internship",
    description:
      "This internship focuses on building real-world backend systems using Java, Spring Boot, REST APIs, and database integration. You will work on production-like SaaS features under guidance.",
    duration: "8 Weeks",
    effort: "10–12 hrs/week",
    price: "₹4,999",
    eligibility: [
      "Basic Java knowledge",
      "Understanding of OOP concepts",
      "Willingness to learn & build",
    ],
    outcomes: [
      "Hands-on experience with Spring Boot",
      "Build real APIs & backend modules",
      "Performance-based certificate",
      "Priority access to jobs",
    ],
  },

  2: {
    title: "Full Stack Web Development",
    description:
      "Work on real SaaS products using React, backend APIs, databases, and deployment workflows. Learn full-stack development with real projects.",
    duration: "10 Weeks",
    effort: "12–15 hrs/week",
    price: "₹5,999",
    eligibility: [
      "Basic HTML, CSS & JavaScript",
      "Interest in frontend & backend",
      "Commitment to build projects",
    ],
    outcomes: [
      "Build full-stack SaaS features",
      "React + Backend integration",
      "Portfolio-ready projects",
      "Priority hiring access",
    ],
  },

  3: {
    title: "Frontend (React) Internship",
    description:
      "Design and build scalable, responsive UI using React, Tailwind, and real-world frontend practices used in startups.",
    duration: "6 Weeks",
    effort: "8–10 hrs/week",
    price: "₹3,999",
    eligibility: [
      "Basic JavaScript knowledge",
      "Interest in UI/UX & React",
      "Willingness to practice daily",
    ],
    outcomes: [
      "Strong React fundamentals",
      "Component-based architecture",
      "Frontend project portfolio",
      "Internship certificate",
    ],
  },
};

export default function ProgramDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  // 🔑 id ke base pe program uthao
  const program = PROGRAMS_DATA[id];

  // ❌ Agar galat ID aaye
  if (!program) {
    return (
      <section className="bg-black text-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Program Not Found</h2>
          <button
            onClick={() => navigate("/programs")}
            className="px-6 py-3 bg-yellow-500 text-black rounded-xl"
          >
            Back to Programs
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-black text-white min-h-screen px-6 py-20">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            {program.title}
          </h1>
          <p className="text-gray-400 text-lg">
            {program.description}
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-900 border border-yellow-500/20 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Duration</p>
            <p className="text-xl font-semibold text-yellow-400">
              {program.duration}
            </p>
          </div>

          <div className="bg-gray-900 border border-yellow-500/20 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Weekly Effort</p>
            <p className="text-xl font-semibold">
              {program.effort}
            </p>
          </div>

          <div className="bg-gray-900 border border-yellow-500/20 rounded-xl p-5">
            <p className="text-gray-400 text-sm">Program Fee</p>
            <p className="text-2xl font-bold text-yellow-400">
              {program.price}
            </p>
          </div>
        </div>

        {/* Content Sections */}
        <div className="grid md:grid-cols-2 gap-10 mb-16">

          {/* Eligibility */}
          <div className="bg-gray-900 rounded-xl p-6 border border-yellow-500/20">
            <h3 className="text-xl font-semibold mb-4">
              Who Can Apply?
            </h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              {program.eligibility.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Outcomes */}
          <div className="bg-gray-900 rounded-xl p-6 border border-yellow-500/20">
            <h3 className="text-xl font-semibold mb-4">
              What You Will Get
            </h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              {program.outcomes.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

        </div>

        {/* CTA */}
        <div className="bg-gray-950 border border-yellow-500/20 rounded-2xl p-8 text-center">
          <p className="text-gray-400 mb-6">
            ⚠️ No placement guarantee. Internship is strictly performance-based.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => navigate("/signup?role=intern")}
              className="px-8 py-4 bg-yellow-500 text-black font-semibold rounded-xl hover:bg-yellow-400 transition"
            >
              Join Internship
            </button>

            <button
              onClick={() => navigate("/programs")}
              className="px-8 py-4 border border-yellow-500 text-yellow-500 rounded-xl hover:bg-yellow-500 hover:text-black transition"
            >
              Back to Programs
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
