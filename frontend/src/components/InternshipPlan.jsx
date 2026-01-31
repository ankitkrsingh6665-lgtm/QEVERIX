import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";

export default function InternshipPlan() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  /* ============================
     PAYMENT CONFIRM (DUMMY / TEMP)
     ============================ */
  const handlePayment = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("authToken");
      if (!token) {
        alert("Session expired. Please login again.");
        navigate("/login");
        return;
      }

      const res = await fetch(
        "http://localhost:8082/api/payments/confirm",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            amount: 1999,
            provider: "RAZORPAY",
          }),
        }
      );

      if (!res.ok) throw new Error("Payment failed");

      alert("✅ Payment successful! Welcome to the program.");
      navigate("/internship-dashboard");
    } catch (err) {
      alert("❌ Payment failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-4xl w-full">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-yellow-400">
            Industrial Internship Program
          </h1>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
            Structured industrial training program designed to transform
            students into industry-ready professionals.
          </p>
        </div>

        {/* ================= MAIN CARD ================= */}
        <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-3xl p-8 shadow-xl grid md:grid-cols-2 gap-8">

          {/* LEFT — PROGRAM DETAILS */}
          <div>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-4">
              What You Will Get
            </h2>

            <ul className="space-y-3 text-gray-300 text-sm">
              {[
                "Live industry-level projects",
                "Structured weekly roadmap",
                "Mentor support & code reviews",
                "Task-based dashboard tracking",
                "Internship certificate",
                "Resume & interview preparation",
                "Company-style work environment",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={18} className="text-yellow-400 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* TRIAL INFO */}
            <div className="mt-6 bg-[#111] border border-yellow-500/20 rounded-xl p-4">
              <p className="text-sm text-gray-300">
                🎁 <b className="text-yellow-400">3 Days Free Trial</b>
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Explore the dashboard, tasks, and workflow before making any payment.
              </p>
            </div>
          </div>

          {/* RIGHT — PAYMENT */}
          <div className="bg-[#111] border border-yellow-500/20 rounded-2xl p-6 flex flex-col justify-between">

            <div>
              <p className="text-sm text-gray-400">Program Fee</p>
              <p className="text-4xl font-extrabold text-yellow-400 mt-1">
                ₹1,999
              </p>
              <p className="text-xs text-gray-400 mt-2">
                One-time payment • No hidden charges
              </p>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className={`mt-8 w-full py-4 rounded-xl font-semibold text-black text-lg
                ${
                  loading
                    ? "bg-yellow-300 cursor-not-allowed"
                    : "bg-yellow-500 hover:bg-yellow-400"
                } transition`}
            >
              {loading ? "Processing Payment..." : "Enroll Now & Continue"}
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Secure payment • Dashboard unlocked instantly after confirmation
            </p>
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        <p className="text-xs text-gray-600 text-center mt-8">
          By enrolling, you agree to our training terms & usage policy.
        </p>

      </div>
    </div>
  );
}
