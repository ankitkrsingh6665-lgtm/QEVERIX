import React from "react";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="bg-gradient-to-b from-black via-[#0a0a0a] to-black text-white py-20 px-6 text-center relative overflow-hidden">
      {/* Animated subtle glow */}
      <div className="absolute inset-0 bg-yellow-500/5 blur-3xl animate-pulse-slow"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight">
          Let’s Build the Future with{" "}
          <span className="text-yellow-500">Code & Intelligence</span>
        </h2>

        <p className="text-gray-400 mb-10 text-lg">
          SoftAura builds scalable products using <span className="text-yellow-400">Java, Python, Node.js, and AI-driven technologies</span>.  
          We blend software craftsmanship with real innovation — delivering smart, enterprise-grade systems.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#contact"
            className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg shadow-lg hover:bg-yellow-400 transition"
          >
            Work With Us
          </a>
          <a
            href="#internship"
            className="px-8 py-3 border border-yellow-500 text-yellow-400 rounded-lg hover:bg-yellow-500 hover:text-black transition"
          >
            Join Internship
          </a>
        </div>
      </motion.div>
    </section>
  );
}
