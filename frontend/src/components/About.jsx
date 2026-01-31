// src/components/About.jsx
import React from "react";
import founder from "../assets/founder.jpg"; // optional founder image

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-gradient-to-b from-black via-[#0b0b0b] to-gray-900 text-white py-20 px-6 overflow-hidden"
    >
      {/* decorative gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#222,_transparent_60%)] opacity-40"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold">
            About <span className="text-yellow-500">SoftAura</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto text-lg leading-relaxed">
            Empowering Bharat through Real Internships and Real SaaS Products —
            where code meets creativity, and learning meets impact.
          </p>
        </div>

        {/* Main content */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Column */}
          <div className="space-y-8 animate-fade-in">
            {/* Founder Card */}
            <div className="flex items-start gap-6 bg-[#0f0f0f]/60 p-6 rounded-2xl border border-yellow-500/10 shadow-lg hover:shadow-yellow-500/10 transition">
              {founder && (
                <img
                  src={founder}
                  alt="Ankit Kumar Singh - Founder"
                  className="w-28 h-28 rounded-xl object-cover border-2 border-yellow-500 shadow-md"
                  onError={(e) => (e.target.style.display = "none")}
                />
              )}
              <div>
                <h3 className="text-2xl font-bold">Hi, I'm Ankit 👋</h3>
                <p className="text-gray-300 mt-2 leading-relaxed">
                  Java Developer with 3+ years of experience building enterprise
                  solutions and APIs. I founded SoftAura to merge practical
                  learning with real-world development, bridging the gap between
                  education and production.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-[#0b0b0b] p-6 rounded-2xl border border-yellow-500/10 hover:border-yellow-500/30 transition">
              <h4 className="text-lg font-semibold text-yellow-400 mb-3">
                Our Mission
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                To make internships practical, short, and project-driven —
                empowering developers to become industry-ready while delivering
                reliable Java systems to clients worldwide.
              </p>
            </div>

            {/* Highlights */}
            <ul className="grid sm:grid-cols-2 gap-3 text-gray-300 text-sm">
              <li>• Real Projects — from Requirement to Deployment</li>
              <li>• Mentor-led Guidance & Resume Building</li>
              <li>• Cloud Deployment & Hosting Support</li>
              <li>• Verified Certificate of Completion</li>
            </ul>

            {/* CTA */}
            <div className="mt-6">
              <a
                href="https://www.linkedin.com/in/ankit-kumar-singh-913097172/"
                target="_blank"
                rel="noreferrer"
                className="inline-block px-6 py-2.5 bg-yellow-500 text-black font-semibold rounded-lg shadow-md hover:bg-yellow-400 hover:scale-105 transition-all duration-300"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8 animate-fade-in">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Projects Delivered", value: "50+" },
                { label: "Students Trained", value: "200+" },
                { label: "Satisfaction", value: "98%" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="text-center p-5 bg-[#0b0b0b]/80 rounded-2xl border border-yellow-500/10 hover:border-yellow-500/30 transition"
                >
                  <div className="text-3xl font-bold text-yellow-400">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-300 mt-2">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div className="bg-[#0b0b0b] p-6 rounded-2xl border border-yellow-500/10 hover:border-yellow-500/30 transition">
              <h4 className="text-lg font-semibold text-yellow-400 mb-3">
                How We Work
              </h4>
              <ol className="list-decimal list-inside text-gray-300 text-sm space-y-2 leading-relaxed">
                <li>Understand requirements & define clear deliverables</li>
                <li>Build with clean code, TDD & scalable architecture</li>
                <li>Deploy to cloud and ensure post-launch support</li>
              </ol>
            </div>

            {/* Trusted By */}
            <div className="p-6 rounded-2xl border border-yellow-500/10 bg-[#0b0b0b] hover:border-yellow-500/30 transition">
              <h4 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wide">
                Trusted By
              </h4>
              <div className="flex flex-wrap gap-4 items-center justify-start">
                {["Client A", "Client B", "Client C"].map((client, i) => (
                  <div
                    key={i}
                    className="w-20 h-10 bg-gray-800 rounded-md flex items-center justify-center text-xs text-gray-400 hover:bg-yellow-500/10 transition"
                  >
                    {client}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
