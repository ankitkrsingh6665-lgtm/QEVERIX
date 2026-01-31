import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminTaskReview() {
  const { internTaskId } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [score, setScore] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("authToken");

  /* ---------------- FETCH TASK DETAILS (GET) ---------------- */
  useEffect(() => {
    axios
      .get(
        `http://localhost:8082/api/admin/assign_task/${internTaskId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((res) => {
        setTask(res.data);

        // agar already reviewed hai to prefill dikhao
        if (res.data.score != null) {
          setScore(res.data.score);
        }
        if (res.data.feedback) {
          setFeedback(res.data.feedback);
        }
      })
      .catch(() => {
        alert("Failed to load task details");
      });
  }, [internTaskId, token]);

  /* ---------------- SUBMIT REVIEW (PUT) ---------------- */
  const handleSubmitReview = () => {
    if (!score || !feedback) {
      alert("Score and feedback are required");
      return;
    }

    setLoading(true);

    axios
      .put(
        `http://localhost:8082/api/admin/task/review/${internTaskId}`,
        {
          score: Number(score),
          feedback: feedback,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(() => {
        alert("✅ Task reviewed successfully");
        navigate("/admin/assign-task"); // task list page
      })
      .catch(() => {
        alert("❌ Failed to submit review");
      })
      .finally(() => setLoading(false));
  };

  if (!task) {
    return <p className="text-white p-6">Loading task...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-8 text-white space-y-6">
      {/* Heading */}
      <h1 className="text-2xl font-bold text-yellow-400">
        Review Intern Task
      </h1>

      {/* Task Details */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-xl p-6 space-y-3">
        <p>
          <span className="text-gray-400">Intern ID:</span>{" "}
          {task.internId}
        </p>
        <p>
          <span className="text-gray-400">Title:</span>{" "}
          {task.title}
        </p>
        <p>
          <span className="text-gray-400">Description:</span>{" "}
          {task.description}
        </p>
        <p>
          <span className="text-gray-400">Status:</span>{" "}
          {task.status}
        </p>

        {task.submissionLink && (
          <p>
            <span className="text-gray-400">Submission:</span>{" "}
            <a
              href={task.submissionLink}
              target="_blank"
              rel="noreferrer"
              className="text-yellow-400 underline"
            >
              View Work
            </a>
          </p>
        )}
      </div>

      {/* Review Form */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-yellow-400">
          Give Review
        </h2>

        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Score
          </label>
          <input
            type="number"
            min="0"
            max={task.maxMarks ?? 10}
            value={score}
            onChange={(e) => setScore(e.target.value)}
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-2"
            disabled={task.status === "REVIEWED"}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Feedback
          </label>
          <textarea
            rows="4"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-2"
            disabled={task.status === "REVIEWED"}
          />
        </div>

        {task.status !== "REVIEWED" && (
          <button
            onClick={handleSubmitReview}
            disabled={loading}
            className="w-full bg-yellow-500 text-black font-semibold py-3 rounded-lg hover:bg-yellow-400 transition disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Review"}
          </button>
        )}

        {task.status === "REVIEWED" && (
          <p className="text-green-400 text-center font-semibold">
            ✅ This task has already been reviewed
          </p>
        )}
      </div>
    </div>
  );
}
