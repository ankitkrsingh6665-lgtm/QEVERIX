import React from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Amit Sharma",
      role: "CTO, FinEdge Systems",
      feedback:
        "SoftAura delivered an AI-driven enterprise dashboard that transformed our analytics workflow. Professional team and on-time delivery!",
      rating: 5,
    },
    {
      name: "Priya Verma",
      role: "Data Science Intern, IIT Kanpur",
      feedback:
        "The AI internship gave me hands-on experience with real client projects. Mentors were industry professionals who guided us like teammates.",
      rating: 5,
    },
    {
      name: "Ravi Kumar",
      role: "Founder, TechZen Labs",
      feedback:
        "Their AI automation solutions helped us reduce manual tasks by 60%. Excellent communication and innovation throughout the project.",
      rating: 5,
    },
  ];

  return (
    <section className="bg-[#0a0a0a] text-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-yellow-400 mb-10">
          What Our Clients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-yellow-400/30 rounded-2xl p-6 shadow-lg hover:shadow-yellow-500/40 transition-all duration-300"
            >
              <FaQuoteLeft className="text-yellow-400 text-2xl mb-3" />
              <p className="text-gray-300 italic mb-4">{t.feedback}</p>
              <div className="flex justify-center mb-2">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <h4 className="font-semibold text-lg text-white">{t.name}</h4>
              <p className="text-sm text-gray-400">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
