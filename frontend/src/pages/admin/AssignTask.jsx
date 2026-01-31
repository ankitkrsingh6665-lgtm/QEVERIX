import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AssignTask() {
  const navigate = useNavigate();
  const token = localStorage.getItem("authToken");

  /* ---------------- STATE ---------------- */
  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "LOW",
    internId: "",
    sprintId: "",
  });

  const [tasks, setTasks] = useState([]);
  const [sprints, setSprints] = useState([]);
  const [selectedSprint, setSelectedSprint] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ---------------- HANDLERS ---------------- */
  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  /* ---------------- FETCH ADMIN SPRINTS ---------------- */
  const fetchSprints = async () => {
    try {
      const res = await fetch(
        "http://localhost:8082/api/admin/sprints",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error();
      const data = await res.json();
      setSprints(data);
    } catch {
      alert("❌ Failed to load sprints");
    }
  };

  /* ---------------- FETCH ASSIGNED TASKS ---------------- */
  const fetchTasks = async () => {
    try {
      const res = await fetch(
        "http://localhost:8082/api/admin/assign_task",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (!res.ok) throw new Error();
      setTasks(await res.json());
    } catch {
      alert("❌ Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchSprints();
    fetchTasks();
  }, []);

  /* ---------------- SPRINT LOGIC ---------------- */
  useEffect(() => {
    const s = sprints.find((sp) => sp.id == task.sprintId);
    setSelectedSprint(s || null);
  }, [task.sprintId, sprints]);

  const sprintLocked =
    selectedSprint &&
    selectedSprint.lockAt &&
    new Date(selectedSprint.lockAt) <= new Date();

  /* ---------------- ASSIGN TASK ---------------- */
  const assignTask = async () => {
    if (
      !task.title ||
      !task.description ||
      !task.internId ||
      !task.sprintId
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (sprintLocked) {
      alert("❌ Sprint is locked. Task assignment disabled.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:8082/api/admin/assign_task",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(task),
        }
      );

      if (!res.ok) throw new Error(await res.text());

      alert("✅ Task assigned successfully");

      setTask({
        title: "",
        description: "",
        priority: "LOW",
        internId: "",
        sprintId: "",
      });

      fetchTasks();
    } catch (e) {
      alert("❌ " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F14] text-white p-10 space-y-10">

      {/* ================= SPRINT INFO ================= */}
      {selectedSprint && (
        <div className="bg-[#121826] border border-[#1F2937] p-4 rounded-xl">
          <div className="flex items-center gap-4 flex-wrap">
            <h3 className="text-lg font-semibold text-[#22D3EE]">
              {selectedSprint.name}
            </h3>

            {sprintLocked ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400">
                LOCKED
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-500/10 text-green-400">
                ACTIVE
              </span>
            )}
          </div>
        </div>
      )}

      {/* ================= ASSIGN FORM ================= */}
      <div>
        <h2 className="text-3xl font-bold text-[#22D3EE] mb-6">
          Assign Task (Admin)
        </h2>

        <div className="bg-[#121826] border border-[#1F2937] p-6 rounded-xl max-w-xl space-y-5">

          <Select
            label="Sprint"
            name="sprintId"
            value={task.sprintId}
            onChange={handleChange}
          >
            <option value="">Select Sprint</option>
            {sprints.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </Select>

          <Input label="Task Title" name="title" value={task.title} onChange={handleChange} />
          <Textarea label="Description" name="description" value={task.description} onChange={handleChange} />
          <Select label="Priority" name="priority" value={task.priority} onChange={handleChange}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </Select>
          <Input label="Intern ID" name="internId" value={task.internId} onChange={handleChange} type="number" />

          <button
            onClick={assignTask}
            disabled={loading || sprintLocked}
            className={`w-full font-bold p-3 rounded-lg transition ${
              loading || sprintLocked
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-[#22D3EE] text-black hover:bg-[#38E8FF]"
            }`}
          >
            {loading ? "Assigning..." : "Assign Task"}
          </button>
        </div>
      </div>

      {/* ================= TASK LIST ================= */}
      <div>
        <h2 className="text-2xl font-bold text-[#22D3EE] mb-4">
          Assigned Tasks
        </h2>

        <div className="overflow-x-auto bg-[#121826] border border-[#1F2937] rounded-xl">
          <table className="w-full text-left">
            <thead className="bg-[#0F172A] text-[#22D3EE]">
              <tr>
                <th className="p-4">Intern</th>
                <th className="p-4">Title</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((t) => (
                <tr key={t.id} className="border-t border-[#1F2937]">
                  <td className="p-4">{t.internId}</td>
                  <td className="p-4">{t.title}</td>
                  <td className="p-4 font-semibold">{t.status}</td>
                  <td className="p-4">
                    {t.status === "SUBMITTED" ? (
                      <button
                        onClick={() => navigate(`/admin/review-task/${t.id}`)}
                        className="bg-[#FACC15] text-black px-4 py-1 rounded hover:bg-yellow-300"
                      >
                        Review
                      </button>
                    ) : (
                      <span className="text-gray-500">—</span>
                    )}
                  </td>
                </tr>
              ))}
              {tasks.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-400">
                    No tasks found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

/* ---------- UI Helpers ---------- */

const Input = ({ label, ...props }) => (
  <div>
    <label className="text-sm text-gray-400">{label}</label>
    <input
      {...props}
      className="w-full mt-1 p-3 rounded-lg bg-[#0F172A] border border-[#1F2937] focus:border-[#22D3EE] outline-none"
    />
  </div>
);

const Textarea = ({ label, ...props }) => (
  <div>
    <label className="text-sm text-gray-400">{label}</label>
    <textarea
      rows="4"
      {...props}
      className="w-full mt-1 p-3 rounded-lg bg-[#0F172A] border border-[#1F2937] focus:border-[#22D3EE] outline-none"
    />
  </div>
);

const Select = ({ label, children, ...props }) => (
  <div>
    <label className="text-sm text-gray-400">{label}</label>
    <select
      {...props}
      className="w-full mt-1 p-3 rounded-lg bg-[#0F172A] border border-[#1F2937] focus:border-[#22D3EE] outline-none"
    >
      {children}
    </select>
  </div>
);
