import React from "react";
import { motion } from "framer-motion";
import { Code2, Globe, Cloud, Video, BarChart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Services() {
  const navigate = useNavigate();

  return (
    <section className="relative bg-black text-white py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/5 via-transparent to-yellow-500/5 blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            <span className="text-yellow-500">Services</span> for Growing Businesses
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            We build scalable digital products using a professional team,
            supported by top-performing interns under strict supervision.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-10 mb-24">

          <ServiceCard
            icon={<Code2 />}
            title="Backend & API Development"
            text="Java, Spring Boot, REST APIs, authentication, and scalable backend architecture."
          />

          <ServiceCard
            icon={<Globe />}
            title="Web Development"
            text="Modern, responsive web apps using React, Angular, Tailwind, and clean UI systems."
          />

          <ServiceCard
            icon={<Cloud />}
            title="Cloud & DevOps"
            text="AWS deployment, CI/CD pipelines, microservices, and cloud integrations."
          />

          <ServiceCard
            icon={<Video />}
            title="Animation & Creative"
            text="Explainer videos, UI motion, brand animations, and digital creatives."
          />

          <ServiceCard
            icon={<BarChart />}
            title="Digital Marketing"
            text="SEO, performance marketing, landing pages, and analytics-driven growth."
          />

        </div>

        {/* How We Work */}
        <div className="bg-[#111] border border-yellow-500/20 rounded-2xl p-10 mb-20">
          <h3 className="text-2xl font-bold text-center mb-8 text-yellow-400">
            How We Deliver
          </h3>

          <div className="grid md:grid-cols-4 gap-6 text-center text-gray-300">
            <Step text="Requirement Discussion" />
            <Step text="Team Assignment (Lead + Interns)" />
            <Step text="Weekly Updates & Reviews" />
            <Step text="Final Delivery & Support" />
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">
            Have a project in mind?
          </h3>
          <p className="text-gray-400 mb-6">
            Let’s discuss your requirements and build something impactful.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="px-8 py-4 bg-yellow-500 text-black font-semibold rounded-xl hover:bg-yellow-400 transition"
          >
            Request a Free Consultation
          </button>
        </div>

      </div>
    </section>
  );
}

/* Reusable Components */

function ServiceCard({ icon, title, text }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-[#111] p-8 rounded-2xl border border-yellow-500/10 hover:border-yellow-500/40 transition-all shadow-md"
    >
      <div className="text-yellow-500 w-10 h-10 mb-4">
        {icon}
      </div>
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-gray-400 text-sm">{text}</p>
    </motion.div>
  );
}

function Step({ text }) {
  return (
    <div className="bg-black border border-yellow-500/10 rounded-xl p-4">
      {text}
    </div>
  );
}
