import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Github, Link2, FileText } from "lucide-react";

export default function SubmitTask() {
  const { taskId } = useParams();
  const navigate = useNavigate();

  // ✅ ALL HOOKS AT TOP LEVEL
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ SAFETY GUARD (AFTER HOOKS)
  if (!taskId) {
    return (
      <div className="text-white p-6">
        ❌ Task ID missing. Please go back and try again.
      </div>
    );
  }

  console.log("✅ SubmitTask loaded, taskId =", taskId);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!githubUrl && !liveUrl) {
      setError("Please provide GitHub or Live URL.");
      return;
    }

    setError("");
    setLoading(true);

    const submissionUrl = githubUrl || liveUrl;

    try {
      await axios.post(
        "http://localhost:8082/api/tasks/submit",
        {
          internTaskId: Number(taskId),
          submissionUrl,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("authToken")}`,
          },
        }
      );

      navigate("/internship-dashboard/tasks");
    } catch (err) {
      console.error("❌ Submit error:", err);
      setError("Failed to submit task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 text-white">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-yellow-400">
          Submit Your Task
        </h1>
        <p className="text-gray-400">
          Upload your work or provide links before the deadline.
        </p>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6 space-y-6"
      >

        {/* GitHub */}
        <div>
          <label className="flex items-center gap-2 text-sm mb-2 text-gray-300">
            <Github size={16} /> GitHub Repository
          </label>
          <input
            type="text"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/username/repo"
            className="w-full bg-[#111] border border-yellow-500/20 p-3 rounded-lg text-white"
          />
        </div>

        {/* Live URL */}
        <div>
          <label className="flex items-center gap-2 text-sm mb-2 text-gray-300">
            <Link2 size={16} /> Live URL
          </label>
          <input
            type="text"
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
            placeholder="https://your-project.com"
            className="w-full bg-[#111] border border-yellow-500/20 p-3 rounded-lg text-white"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="flex items-center gap-2 text-sm mb-2 text-gray-300">
            <FileText size={16} /> Notes (optional)
          </label>
          <textarea
            rows="4"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Explain what you have done..."
            className="w-full bg-[#111] border border-yellow-500/20 p-3 rounded-lg text-white"
          />
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm text-center">
            {error}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-yellow-500 text-black font-semibold py-3 rounded-xl hover:bg-yellow-400 transition disabled:opacity-60"
        >
          {loading ? "Submitting..." : "Submit Task"}
        </button>

        <p className="text-xs text-gray-500 text-center">
          ⚠️ Late submissions may affect your performance score.
        </p>
      </form>
    </div>
  );
}
