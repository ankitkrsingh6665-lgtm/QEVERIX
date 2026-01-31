import React, { useState } from "react";

export default function PostJob() {
  const [form, setForm] = useState({
    title: "",
    candidateType: "Intern",
    employmentType: "Internship",
    experience: "0-1",
    location: "Remote",
    skills: "",
    stipend: "",
    salary: "",
    duration: "3 Months",
    ppo: "Yes",
    description: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Posted Job:", form);
    alert("Job posted successfully (UI only)");
  };

  return (
    <div className="text-white max-w-3xl">
      <h1 className="text-2xl font-bold text-yellow-400 mb-6">
        Post a New Job
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 space-y-5"
      >
        {/* Job Title */}
        <input
          name="title"
          placeholder="Job Title (e.g. Frontend Developer)"
          onChange={handleChange}
          required
          className="w-full bg-black border border-gray-700 p-3 rounded-lg"
        />

        {/* Candidate Type */}
        <div className="grid md:grid-cols-2 gap-4">
          <select
            name="candidateType"
            onChange={handleChange}
            className="bg-black border border-gray-700 p-3 rounded-lg"
          >
            <option>Intern</option>
            <option>Experienced</option>
          </select>

          <select
            name="employmentType"
            onChange={handleChange}
            className="bg-black border border-gray-700 p-3 rounded-lg"
          >
            <option>Internship</option>
            <option>Full Time</option>
            <option>Contract</option>
          </select>
        </div>

        {/* Experience + Location */}
        <div className="grid md:grid-cols-2 gap-4">
          <select
            name="experience"
            onChange={handleChange}
            className="bg-black border border-gray-700 p-3 rounded-lg"
          >
            <option value="0-1">0–1 Years</option>
            <option value="1-3">1–3 Years</option>
            <option value="3-5">3–5 Years</option>
            <option value="5+">5+ Years</option>
          </select>

          <select
            name="location"
            onChange={handleChange}
            className="bg-black border border-gray-700 p-3 rounded-lg"
          >
            <option>Remote</option>
            <option>Hybrid</option>
            <option>Onsite</option>
          </select>
        </div>

        {/* Skills */}
        <input
          name="skills"
          placeholder="Required Skills (React, Java, SQL...)"
          onChange={handleChange}
          className="w-full bg-black border border-gray-700 p-3 rounded-lg"
        />

        {/* Intern Fields */}
        {form.candidateType === "Intern" && (
          <div className="grid md:grid-cols-3 gap-4">
            <input
              name="stipend"
              placeholder="Monthly Stipend (₹)"
              onChange={handleChange}
              className="bg-black border border-gray-700 p-3 rounded-lg"
            />
            <select
              name="duration"
              onChange={handleChange}
              className="bg-black border border-gray-700 p-3 rounded-lg"
            >
              <option>3 Months</option>
              <option>6 Months</option>
              <option>12 Months</option>
            </select>
            <select
              name="ppo"
              onChange={handleChange}
              className="bg-black border border-gray-700 p-3 rounded-lg"
            >
              <option value="Yes">PPO Available</option>
              <option value="No">No PPO</option>
            </select>
          </div>
        )}

        {/* Experienced Fields */}
        {form.candidateType === "Experienced" && (
          <input
            name="salary"
            placeholder="Annual Salary Range (₹)"
            onChange={handleChange}
            className="w-full bg-black border border-gray-700 p-3 rounded-lg"
          />
        )}

        {/* Job Description */}
        <textarea
          name="description"
          rows="5"
          placeholder="Job description, responsibilities, expectations..."
          onChange={handleChange}
          className="w-full bg-black border border-gray-700 p-3 rounded-lg"
        />

        {/* Submit */}
        <button
          type="submit"
          className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
        >
          Publish Job
        </button>
      </form>
    </div>
  );
}
