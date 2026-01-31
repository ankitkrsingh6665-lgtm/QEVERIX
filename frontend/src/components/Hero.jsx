import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/qevrix-logo.png";
import heroBg from "../assets/hero-bg.jpg";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      className="relative pt-32 pb-24 text-white"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0B1220]/90 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

        {/* LEFT CONTENT */}
        <div>
          <div className="flex items-center gap-3 mb-5 text-gray-400">
            <img src={logo} alt="QEVRIX" className="w-8 h-8" />
            <span className="text-sm tracking-widest uppercase">
              QEVRIX
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
            Learn. Build. Deliver.
            <span className="block text-blue-400 mt-2">
              Like a Real Software Company.
            </span>
          </h1>

          <p className="mt-6 text-gray-400 text-lg max-w-xl">
            QEVRIX is an engineering ecosystem where developers are trained
            through real industrial work, build in-house SaaS products,
            deliver client solutions, and grow into job-ready professionals.
          </p>

          <p className="mt-4 text-sm text-gray-500 max-w-xl">
            No fake promises. No recorded courses.  
            Only real work, reviews, and accountability.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => navigate("/training")}
              className="px-7 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-medium transition"
            >
              Start Industrial Training @ ₹1999
            </button>

            <button
              onClick={() => navigate("/products")}
              className="px-7 py-3 border border-[#1E2A44] rounded-lg text-gray-300 hover:bg-[#121C2F]"
            >
              Explore Products & Work
            </button>
          </div>

          <div className="mt-6 flex gap-6 text-sm text-gray-500">
            <button onClick={() => navigate("/jobs")} className="hover:text-blue-400">
              View Jobs
            </button>
            <button onClick={() => navigate("/services")} className="hover:text-blue-400">
              Our Services
            </button>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="bg-[#121C2F]/80 border border-[#1E2A44] rounded-xl p-6 backdrop-blur">
          <div className="text-sm text-gray-400 mb-3">
            Engineering Workspace Snapshot
          </div>

          <div className="bg-[#0B1220] border border-[#1E2A44] rounded-lg p-4 space-y-3 text-sm">
            <div className="flex justify-between text-gray-300">
              <span>Sprint 1</span>
              <span className="text-blue-400">Active</span>
            </div>

            <div className="text-gray-400 space-y-1">
              <div>• API Design for SaaS Product</div>
              <div>• Bug Fixing & Feature Updates</div>
              <div>• Internal Tool Dashboard</div>
            </div>

            <div className="text-xs text-gray-500">
              Reviewed by engineering team after sprint closure
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
