import React, { useEffect, useState } from "react";
import axios from "axios";
import { CheckCircle, Clock, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";


export default function Progress() {
  const [loading, setLoading] = useState(true);
  const [progressData, setProgressData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8082/api/intern/progress", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      })
      .then((res) => {
        setProgressData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Progress API error", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <p className="text-sm text-qx-textMuted">
        Loading progress...
      </p>
    );
  }

  if (!progressData) {
    return (
      <p className="text-sm text-red-400">
        Unable to load progress data
      </p>
    );
  }

  const {
    overallProgress,
    attendancePercent,
    performanceScore,
    certificateEligible,
    status,

  } = progressData;

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-xl font-semibold text-qx-text">
          My Progress
        </h1>
        <p className="text-sm text-qx-textSecondary">
          Track your internship completion and eligibility status
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard title="Overall Progress" value={`${overallProgress}%`} />
        <StatCard title="Attendance" value={`${attendancePercent}%`} />
        <StatCard title="Performance Score" value={`${performanceScore}%`} />
      </div>

      {/* Progress Bars */}
      <div className="bg-qx-card border border-qx-border rounded-xl p-6 space-y-6">
        <ProgressBar label="Overall Progress" value={overallProgress} />
        <ProgressBar label="Attendance" value={attendancePercent} />
        <ProgressBar label="Performance" value={performanceScore} />
      </div>

      {/* Certificate Status */}
      <div className="bg-qx-card border border-qx-border rounded-xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          {certificateEligible ? (
            <CheckCircle className="text-qx-success w-5 h-5" />
          ) : (
            <Clock className="text-qx-warning w-5 h-5" />
          )}
          <div>
            <h3 className="text-sm font-medium text-qx-text">
              Certificate Status
            </h3>
            <p className="text-xs text-qx-textSecondary">
              {certificateEligible
                ? "Eligible for certificate"
                : "Complete required criteria to unlock certificate"}
            </p>
          </div>
        </div>

        <button
          disabled={!certificateEligible}
          onClick={() => navigate("/internship-dashboard/certificates")}
          className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition
            ${
              certificateEligible
                ? "bg-qx-primary text-white hover:bg-qx-primaryDark"
                : "bg-qx-border text-qx-textMuted cursor-not-allowed"
            }`}
        >
          <Award size={16} />
          View Certificate
        </button>
      </div>

      {/* Status Hint */}
      <div className="text-xs text-qx-textMuted">
        Current status:{" "}
        <span className="font-medium text-qx-text">
          {status}
        </span>
      </div>

    </div>
  );
}

/* ---------- Reusable Components ---------- */

function StatCard({ title, value }) {
  return (
    <div className="bg-qx-card border border-qx-border rounded-xl p-5">
      <p className="text-xs text-qx-textMuted">{title}</p>
      <h2 className="text-2xl font-semibold text-qx-text">
        {value}
      </h2>
    </div>
  );
}

function ProgressBar({ label, value }) {
  return (
    <div>
      <div className="flex justify-between mb-1 text-xs">
        <span className="text-qx-textMuted">{label}</span>
        <span className="text-qx-textSecondary">{value}%</span>
      </div>
      <div className="w-full bg-qx-border rounded-full h-2">
        <div
          className="bg-qx-primary h-2 rounded-full transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
