import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ClipboardList,
  Award,
  BarChart2,
  TrendingUp,
  Upload,
  FileText,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* ===== CARD STYLE ===== */
const cardStyle = {
  background: "linear-gradient(180deg, #121C2F 0%, #0F1A33 100%)",
  boxShadow:
    "0 10px 30px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.03)",
};

/* ===== SPRINT STATE HELPER ===== */
function getSprintState(lockInDays) {
  if (lockInDays < 0) return "LOCKED";
  if (lockInDays === 0) return "CRITICAL";
  if (lockInDays <= 3) return "WARNING";
  return "ACTIVE";
}

export default function DashboardHome() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    overallProgress: 0,
    reviewedTasks: 0,
    submittedTasks: 0,
    totalTasks: 0,
  });

  const [progressData, setProgressData] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (!token) return;

    fetch("http://localhost:8082/api/intern/dashboard/stats", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setProgressData([
          { label: "Total", value: data.totalTasks },
          { label: "Submitted", value: data.submittedTasks },
          { label: "Reviewed", value: data.reviewedTasks },
        ]);
      });
  }, []);

  const pendingCount = stats.totalTasks - stats.reviewedTasks;

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div>
        <h1 className="text-xl font-semibold text-qx-text">
          Internship Overview
        </h1>
        <p className="text-sm text-qx-textSecondary">
          Track your internship progress & performance
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Tasks" value={stats.totalTasks} icon={ClipboardList} />
        <StatCard title="Submitted Tasks" value={stats.submittedTasks} icon={Upload} />
        <StatCard title="Reviewed Tasks" value={stats.reviewedTasks} icon={Award} />
        <StatCard
          title="Overall Progress"
          value={`${stats.overallProgress}%`}
          icon={BarChart2}
        />
      </div>

      {/* PROGRESS + INSIGHTS */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

        {/* LEFT — CHART */}
        <div
          className="lg:col-span-2 border border-qx-border rounded-xl p-4"
          style={cardStyle}
        >
          <h2 className="text-sm font-medium flex items-center gap-2 mb-3 text-qx-text">
            <TrendingUp className="w-4 h-4 text-qx-primary" />
            Task Progress
          </h2>

          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={progressData}>
              <CartesianGrid stroke="#1E2A44" strokeDasharray="3 3" />
              <XAxis dataKey="label" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#121C2F",
                  border: "1px solid #1E2A44",
                  color: "#E5E7EB",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#3B82F6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* RIGHT — ACTIONABLE PANELS */}
        <div className="lg:col-span-3 space-y-6">
          <SprintTimelineCard />
          <ReviewActionCard
            pendingCount={pendingCount}
            onViewTasks={() => navigate("/internship-dashboard/tasks")}
          />
          <TodayFocusCard />
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="grid md:grid-cols-3 gap-6">
        <ActionCard
          title="View Tasks"
          icon={ClipboardList}
          onClick={() => navigate("/internship-dashboard/tasks")}
        />
        <ActionCard
          title="Submit Work"
          icon={Upload}
          onClick={() => navigate("/internship-dashboard/tasks")}
        />
        <ActionCard
          title="View Certificate"
          icon={FileText}
          disabled={stats.reviewedTasks === 0}
        />
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function SprintTimelineCard() {
  const sprint = {
    name: "Sprint 2 — Feature Development",
    completedDays: 5,
    totalDays: 8,
    lockInDays: 2,
  };

  const progress = Math.round((sprint.completedDays / sprint.totalDays) * 100);
  const state = getSprintState(sprint.lockInDays);

  const config = {
    ACTIVE: {
      bar: "from-blue-500 to-blue-400",
      text: "Sprint in progress",
      color: "text-qx-textMuted",
    },
    WARNING: {
      bar: "from-yellow-500 to-yellow-400",
      text: "⚠ Sprint will lock soon. Submit pending tasks.",
      color: "text-yellow-400",
    },
    CRITICAL: {
      bar: "from-red-500 to-red-400",
      text: "🚨 Sprint locks today!",
      color: "text-red-400",
    },
    LOCKED: {
      bar: "from-gray-600 to-gray-500",
      text: "🔒 Sprint locked. Submissions disabled.",
      color: "text-gray-400",
    },
  };

  return (
    <div className="border border-qx-border rounded-xl p-5" style={cardStyle}>
      <h3 className="text-sm font-semibold text-qx-text mb-1">
        {sprint.name}
      </h3>

      <p className="text-xs text-qx-textMuted mb-3">
        Status: <span className="font-medium">{state}</span> • ⏳{" "}
        {Math.max(sprint.lockInDays, 0)} Days Left
      </p>

      <div className="w-full h-2 bg-[#1E2A44] rounded-full overflow-hidden mb-2">
        <div
          className={`h-full bg-gradient-to-r ${config[state].bar}`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className={`text-xs font-medium ${config[state].color}`}>
        {config[state].text}
      </div>
    </div>
  );
}

function ReviewActionCard({ pendingCount, onViewTasks }) {
  return (
    <div className="border border-qx-border rounded-xl p-5" style={cardStyle}>
      <h3 className="text-sm font-semibold text-qx-text mb-2">
        Mentor / AI Review
      </h3>

      <div className="text-sm text-qx-textSecondary space-y-1">
        <p>
          Last Score: <span className="text-qx-primary">8.0 / 10</span>
        </p>
        <p>Strength: Code structure</p>
        <p>Improve: API validation</p>
      </div>

      {pendingCount > 0 && (
        <button
          onClick={onViewTasks}
          className="mt-4 w-full bg-yellow-500/10 text-yellow-400
          border border-yellow-500/20 rounded-lg py-2 text-sm font-medium
          hover:bg-yellow-500/20 transition"
        >
          ⚠ {pendingCount} Task(s) need action
        </button>
      )}
    </div>
  );
}

function TodayFocusCard() {
  return (
    <div
      className="border border-qx-border rounded-xl p-5 flex items-start gap-4"
      style={cardStyle}
    >
      <div className="text-2xl">🎯</div>
      <div className="flex-1">
        <h3 className="text-sm font-semibold text-qx-text mb-1">
          Today’s Focus
        </h3>
        <p className="text-sm text-qx-textSecondary">
          Fix{" "}
          <span className="text-qx-primary font-medium">
            API validation issues
          </span>{" "}
          and respond to mentor feedback.
        </p>
        <div className="mt-2 text-xs text-yellow-400">
          ⏳ Sprint locks soon — prioritize pending tasks
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div
      className="border border-qx-border rounded-xl p-5 flex justify-between"
      style={cardStyle}
    >
      <div>
        <p className="text-xs text-qx-textMuted">{title}</p>
        <h2 className="text-2xl font-semibold text-qx-text">{value}</h2>
      </div>
      <Icon className="w-6 h-6 text-qx-primary" />
    </div>
  );
}

function ActionCard({ title, icon: Icon, disabled, onClick }) {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={`p-5 rounded-xl border border-qx-border cursor-pointer ${
        disabled ? "opacity-50 pointer-events-none" : "hover:border-qx-primary"
      }`}
      style={cardStyle}
    >
      <div className="flex justify-center mb-3">
        <Icon className="w-6 h-6 text-qx-primary" />
      </div>
      <p className="text-sm font-medium text-center text-qx-text">
        {title}
      </p>
    </div>
  );
}
