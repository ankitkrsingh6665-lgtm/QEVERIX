import React from "react";
import { useNavigate } from "react-router-dom";

const programs = [
  {
    id: 1,
    title: "Java + Spring Boot Internship",
    description: "Build real backend systems, REST APIs, and microservices.",
    duration: "8 Weeks",
    effort: "10–12 hrs/week",
    price: "₹4,999",
    badge: "Paid Internship",
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    description: "Work on real SaaS products using React & modern web stack.",
    duration: "10 Weeks",
    effort: "12–15 hrs/week",
    price: "₹5,999",
    badge: "Most Popular",
  },
  {
    id: 3,
    title: "Frontend (React) Internship",
    description: "Design and build scalable UI with real-world practices.",
    duration: "6 Weeks",
    effort: "8–10 hrs/week",
    price: "₹3,999",
    badge: "Limited Seats",
  },
];

export default function Programs() {
  const navigate = useNavigate();

  return (
    <section className="bg-black text-white px-6 py-20 min-h-screen">
      {/* Page Header */}
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          <span className="text-yellow-500">Internship</span> Programs
        </h1>
        <p className="text-gray-400 text-lg">
          Paid, performance-driven internships designed to make you job-ready.
        </p>
      </div>

      {/* Programs Grid */}
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        {programs.map((program) => (
          <div
            key={program.id}
            className="
              bg-gray-900
              border border-yellow-500/20
              rounded-2xl
              p-6
              shadow-lg
              transition-all duration-300
              hover:scale-[1.02]
              flex flex-col
              cursor-default
              select-text
            "
          >
            {/* Badge */}
            <div className="mb-3">
              <span className="inline-block text-xs px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400">
                {program.badge}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold mb-2">
              {program.title}
            </h2>

            {/* Description */}
            <p className="text-gray-400 mb-6 flex-grow">
              {program.description}
            </p>

            {/* Meta Info */}
            <div className="text-sm text-gray-300 space-y-1 mb-6">
              <p>
                ⏳ Duration:{" "}
                <span className="text-white">{program.duration}</span>
              </p>
              <p>
                📅 Effort:{" "}
                <span className="text-white">{program.effort}</span>
              </p>
              <p className="text-lg font-semibold text-yellow-400">
                💰 {program.price}
              </p>
            </div>

            {/* CTA */}
            <button
              onClick={() => navigate(`/programs/${program.id}`)}
              className="
                mt-auto
                px-5 py-3
                rounded-xl
                bg-yellow-500
                text-black
                font-semibold
                hover:bg-yellow-400
                transition
                cursor-pointer
              "
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Trust Strip */}
      <div className="max-w-5xl mx-auto mt-20 border-t border-yellow-500/20 pt-10 text-center text-gray-300 space-y-3">
        <p>✅ Performance-based certificate</p>
        <p>✅ No placement guarantee</p>
        <p>✅ Interns get priority access to jobs</p>
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 text-center">
        <p className="text-gray-400 mb-4">
          Not sure which program is right for you?
        </p>
        <button
          onClick={() => navigate("/contact")}
          className="
            px-6 py-3
            border border-yellow-500
            text-yellow-500
            rounded-xl
            hover:bg-yellow-500
            hover:text-black
            transition
            cursor-pointer
          "
        >
          Talk to Us
        </button>
      </div>
    </section>
  );
}
