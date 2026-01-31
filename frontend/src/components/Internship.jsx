import React from "react";
import { useNavigate } from "react-router-dom";

export default function InternshipPlan() {
  const navigate = useNavigate();

  const plans = [
    {
      id: "free",
      name: "Starter",
      priceLabel: "Free",
      priceValue: 0,
      desc: "2 weeks basics, hands-on",
    },
    {
      id: "standard",
      name: "Standard",
      priceLabel: "₹1,099",
      priceValue: 1099,
      desc: "4 weeks project + mentor",
    },
    {
      id: "pro",
      name: "Pro",
      priceLabel: "₹1,499",
      priceValue: 1499,
      desc: "6 weeks, certificate & resume help",
    },
  ];

  // 👉 When user clicks on a plan
  const handleProceed = (plan) => {
    // Save selected plan to localStorage
    localStorage.setItem("softaura_selectedPlan", JSON.stringify(plan));

    // Redirect to payment page
    navigate("/payment");
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="max-w-5xl w-full">
        {/* Header */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-yellow-400 text-center mb-6">
          Choose Your Internship Plan
        </h2>

        {/* Description */}
        <p className="text-center text-gray-300 mb-3 max-w-2xl mx-auto">
          Pick a plan that suits you best. After selecting, you'll be taken to a secure payment page.
        </p>

        {/* 🔥 Commission Info */}
        <div className="text-center mb-10">
          <p className="inline-block bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-300 text-black px-5 py-2 rounded-full font-semibold shadow-[0_0_20px_#FFD70060] animate-pulse-slow">
            💰 Earn <span className="font-bold">10% Commission</span> on every live project you complete during your internship!
          </p>
        </div>

        {/* Plans */}
        <div className="grid gap-6 sm:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.id}
              className="bg-gray-900 border border-yellow-500/20 rounded-2xl p-6 flex flex-col justify-between hover:scale-105 transition-transform duration-300"
            >
              <div>
                <h3 className="text-xl font-semibold text-yellow-400">{p.name}</h3>
                <p className="text-gray-300 mt-2">{p.desc}</p>
              </div>

              <div className="mt-6">
                <div className="text-2xl font-bold mb-4">{p.priceLabel}</div>
                <button
                  onClick={() => handleProceed(p)}
                  className="w-full bg-yellow-500 text-black font-semibold py-2 rounded-lg hover:bg-yellow-400 transition"
                >
                  {p.priceValue === 0
                    ? "Enroll (Free)"
                    : `Enroll — ${p.priceLabel}`}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
