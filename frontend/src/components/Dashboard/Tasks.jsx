import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  Upload,
} from "lucide-react";

/* ===== CARD STYLE ===== */
const cardStyle = {
  background: "linear-gradient(180deg, #121C2F 0%, #0F1A33 100%)",
  boxShadow:
    "0 10px 30px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.03)",
};

export default function Tasks() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [sprint, setSprint] = useState(null);

  /* ================= TASKS API (UNCHANGED) ================= */
  useEffect(() => {
    axios
      .get("http://localhost:8082/api/tasks/my", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      })
      .then((res) => setTasks(res.data))
      .catch(console.error);
  }, []);

  /* ================= CURRENT SPRINT API ================= */
  useEffect(() => {
    axios
      .get("http://localhost:8082/api/sprints/current", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
      })
      .then((res) => setSprint(res.data))
      .catch(console.error);
  }, []);

  const assigned = tasks.filter((t) => t.status === "ASSIGNED");
  const submitted = tasks.filter((t) => t.status === "SUBMITTED");
  const reviewed = tasks.filter((t) => t.status === "REVIEWED");

  const sprintLocked =
    sprint && (sprint.state === "LOCKED" || sprint.state === "CRITICAL");

  return (
    <div className="space-y-8">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-xl font-semibold text-qx-text">My Tasks</h1>
        <p className="text-sm text-qx-textSecondary">
          Tasks assigned by admin with submission status
        </p>
      </div>

      {/* ================= SPRINT BAR ================= */}
      {sprint && (
        <div className="border border-qx-border rounded-xl p-4" style={cardStyle}>
          <div className="flex items-center gap-3 text-sm flex-wrap">
            <span className="font-semibold text-qx-text">{sprint.name}</span>

            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border
                ${
                  sprint.state === "ACTIVE"
                    ? "bg-green-500/10 text-green-400 border-green-500/20"
                    : sprint.state === "WARNING"
                    ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                    : sprint.state === "CRITICAL"
                    ? "bg-orange-500/10 text-orange-400 border-orange-500/20"
                    : "bg-red-500/10 text-red-400 border-red-500/20"
                }`}
            >
              {sprint.state}
            </span>

            {sprint.lockInDays !== null && (
              <span className="text-qx-textMuted">
                ⏳ Locks in {sprint.lockInDays} day
                {sprint.lockInDays !== 1 && "s"}
              </span>
            )}
          </div>

          {sprintLocked && (
            <p className="text-xs text-red-400 mt-1">
              🔒 Sprint is locked. Task submission is disabled.
            </p>
          )}

          {!sprintLocked && sprint.state === "WARNING" && (
            <p className="text-xs text-yellow-400 mt-1">
              ⚠ Sprint is nearing lock. Complete pending tasks soon.
            </p>
          )}
        </div>
      )}

      {/* ================= ASSIGNED ================= */}
      {assigned.length > 0 && (
        <Section title="Assigned — Action Required">
          {assigned.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              sprintLocked={sprintLocked}
              onSubmit={() =>
                navigate(`/internship-dashboard/submit/${task.id}`)
              }
            />
          ))}
        </Section>
      )}

      {/* ================= SUBMITTED ================= */}
      {submitted.length > 0 && (
        <Section title="Submitted — Under Review">
          {submitted.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              sprintLocked={sprintLocked}
            />
          ))}
        </Section>
      )}

      {/* ================= REVIEWED ================= */}
      {reviewed.length > 0 && (
        <Section title="Reviewed — Completed">
          {reviewed.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              sprintLocked={sprintLocked}
            />
          ))}
        </Section>
      )}

      {tasks.length === 0 && (
        <p className="text-sm text-qx-textMuted">No tasks assigned yet.</p>
      )}
    </div>
  );
}

/* ================= SECTION ================= */
function Section({ title, children }) {
  return (
    <div className="space-y-4">
      <h3 className="text-xs uppercase tracking-wide text-qx-textMuted">
        {title}
      </h3>
      {children}
    </div>
  );
}

/* ================= TASK CARD ================= */
function TaskCard({ task, onSubmit, sprintLocked }) {
  const statusMap = {
    ASSIGNED: {
      label: "Assigned",
      color: "text-yellow-400",
      icon: <Clock size={16} />,
    },
    SUBMITTED: {
      label: "Submitted",
      color: "text-blue-400",
      icon: <AlertCircle size={16} />,
    },
    REVIEWED: {
      label: "Reviewed",
      color: "text-green-400",
      icon: <CheckCircle size={16} />,
    },
  };

  const submitEnabled =
    task.status === "ASSIGNED" && !sprintLocked;

  const isUnderReview = task.status === "SUBMITTED";

  return (
    <div className="border border-qx-border rounded-xl p-5 space-y-4" style={cardStyle}>

      {/* TITLE */}
      <div>
        <h3 className="text-sm font-semibold text-qx-text">{task.title}</h3>
        <p className="text-sm text-qx-textSecondary">{task.description}</p>
      </div>

      {/* META */}
      <div className="flex gap-6 text-xs text-qx-textMuted">
        {task.deadline && (
          <span>
            Deadline:{" "}
            <span className="text-qx-text">
              {new Date(task.deadline).toLocaleDateString()}
            </span>
          </span>
        )}
        {task.maxMarks && (
          <span>
            Max Marks:{" "}
            <span className="text-qx-text">{task.maxMarks}</span>
          </span>
        )}
      </div>

      {/* FOOTER */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className={`flex items-center gap-2 ${statusMap[task.status].color}`}>
          {statusMap[task.status].icon}
          <span className="text-sm font-medium">
            {statusMap[task.status].label}
          </span>
        </div>

        {onSubmit && (
          <button
            onClick={onSubmit}
            disabled={!submitEnabled}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
              ${
                submitEnabled
                  ? "bg-qx-primary text-white hover:bg-qx-primaryDark"
                  : "bg-qx-border text-qx-textMuted cursor-not-allowed"
              }`}
          >
            <Upload size={16} /> Submit
          </button>
        )}
      </div>

      {/* ✅ REVIEWED MARKS (FIXED) */}
      {task.status === "REVIEWED" && (
        <div className="text-xs text-qx-textSecondary">
          <span className="text-green-400 font-medium">
            Score: {task.score}/{task.maxMarks}
          </span>
          {task.feedback && <p>{task.feedback}</p>}
        </div>
      )}

      {sprintLocked && task.status === "ASSIGNED" && (
        <div className="text-xs text-red-400">
          🔒 Submission blocked due to sprint lock
        </div>
      )}

      {isUnderReview && (
        <div className="text-xs text-yellow-400">
          ⏳ Review pending
        </div>
      )}
    </div>
  );
}
