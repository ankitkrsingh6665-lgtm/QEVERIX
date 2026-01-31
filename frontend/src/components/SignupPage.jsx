import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";

const API_BASE = "http://localhost:8082";

export default function Signup() {
  const navigate = useNavigate();
  const search = new URLSearchParams(window.location.search);

  const ctaRole = search.get("role") || "intern";
  const [role, setRole] = useState(ctaRole);

  useEffect(() => {
    setRole(ctaRole);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [ctaRole]);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    domain: "",
    skills: "",
    companyName: "",
    requirement: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // 🔁 RESET FORM
  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      mobile: "",
      password: "",
      confirmPassword: "",
      domain: "",
      skills: "",
      companyName: "",
      requirement: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      resetForm();
      return;
    }

    setLoading(true);

    let payload = {
      fullName: formData.fullName,
      email: formData.email,
      mobile: formData.mobile,
      password: formData.password,
      role: role.toUpperCase(),
      domain: formData.domain,
      skills: formData.skills,
      companyName: formData.companyName,
      requirement: formData.requirement,
    };

    try {
      const response = await fetch(`${API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const requestId = response.headers.get("X-Request-Id");
      await response.text();

      if (!response.ok) {
        alert(`Something went wrong. Support ID: ${requestId}`);
        resetForm();
        return;
      }

      alert("Signup successful 🎉");
      resetForm();

      role === "intern"
        ? navigate("/login")
        : navigate("/company-dashboard");

    } catch (err) {
      alert("Signup failed. Please try again.");
      resetForm();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-yellow-900 px-4">
      <div className="relative bg-[#0c0c0c]/90 border border-yellow-700/30 rounded-2xl p-5 pt-10 w-full max-w-md text-white">

        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          aria-label="Close"
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center
                     rounded-full bg-black/40 border border-yellow-700/40
                     text-yellow-400 hover:bg-yellow-500 hover:text-black transition"
        >
          <X size={18} />
        </button>

        <h1 className="text-2xl font-bold text-center mb-6 text-yellow-400 uppercase cursor-default select-none">
          Create Account
        </h1>

        {/* Role Indicator */}
        <div className="flex justify-center gap-3 mb-6 cursor-default select-none">
          {["intern", "client"].map((r) => (
            <div
              key={r}
              className={`px-4 py-2 rounded-full text-sm font-semibold border
                ${role === r
                  ? "bg-yellow-500 text-black"
                  : "bg-black text-yellow-400 opacity-40"}
              `}
            >
              {r === "client" ? "COMPANY" : "INTERN"}
            </div>
          ))}
        </div>

        <form className="space-y-3" onSubmit={handleSubmit}>
          <input
            name="fullName"
            value={formData.fullName}
            placeholder="Full Name"
            required
            onChange={handleChange}
            className="w-full bg-[#111] border border-yellow-700/30 p-2.5 rounded-lg"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="Email Address"
            required
            onChange={handleChange}
            className="w-full bg-[#111] border border-yellow-700/30 p-2.5 rounded-lg"
          />

          <input
            name="mobile"
            value={formData.mobile}
            placeholder="Mobile Number"
            required
            onChange={handleChange}
            className="w-full bg-[#111] border border-yellow-700/30 p-2.5 rounded-lg"
          />

          <div className="flex gap-3">
            <input
              type="password"
              name="password"
              value={formData.password}
              placeholder="Password"
              required
              onChange={handleChange}
              className="w-1/2 bg-[#111] border border-yellow-700/30 p-2.5 rounded-lg"
            />
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              placeholder="Confirm Password"
              required
              onChange={handleChange}
              className="w-1/2 bg-[#111] border border-yellow-700/30 p-2.5 rounded-lg"
            />
          </div>

          {role === "intern" && (
            <>
              <select
                name="domain"
                value={formData.domain}
                required
                onChange={handleChange}
                className="w-full bg-[#111] border border-yellow-700/30 p-2.5 rounded-lg"
              >
                <option value="">Select Internship Domain</option>
                <option>Frontend Development</option>
                <option>Backend Development (Java / Spring)</option>
                <option>Full Stack Development</option>
                <option>Python Development</option>
                <option>AI / Machine Learning</option>
                <option>Data Science / Analytics</option>
                <option>DevOps / Cloud</option>
                <option>Mobile App Development</option>
                <option>Software Testing / QA</option>
                <option>UI / UX Design</option>
                <option>Digital Marketing</option>
                <option>HR / Talent Acquisition</option>
              </select>

              <input
                name="skills"
                value={formData.skills}
                placeholder="Skills (comma separated)"
                onChange={handleChange}
                className="w-full bg-[#111] border border-yellow-700/30 p-2.5 rounded-lg"
              />
            </>
          )}

          {role === "client" && (
            <>
              <input
                name="companyName"
                value={formData.companyName}
                placeholder="Company Name"
                required
                onChange={handleChange}
                className="w-full bg-[#111] border border-yellow-700/30 p-2.5 rounded-lg"
              />
              <textarea
                name="requirement"
                value={formData.requirement}
                placeholder="Briefly describe your requirement"
                required
                onChange={handleChange}
                className="w-full bg-[#111] border border-yellow-700/30 p-2.5 rounded-lg h-24"
              />
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold transition
              ${loading
                ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                : "bg-yellow-500 text-black hover:bg-yellow-400"}
            `}
          >
            {loading ? "Creating Account..." : "Continue"}
          </button>

          <div className="text-center mt-4 cursor-default select-none">
            <p className="text-sm text-gray-400">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-yellow-400 font-medium hover:text-yellow-300 transition"
              >
                Login
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
