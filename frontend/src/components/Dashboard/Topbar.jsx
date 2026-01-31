import React, { useState, useEffect, useRef } from "react";
import { Bell, LogOut, User, Settings, AlertTriangle, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";

const severityConfig = {
  CRITICAL: {
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    icon: AlertTriangle,
  },
  WARNING: {
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
    icon: AlertTriangle,
  },
  INFO: {
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    icon: Info,
  },
};

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [userName, setUserName] = useState("Intern");

  const menuRef = useRef(null);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("authToken");

  /* ======================
     USER
     ====================== */
  useEffect(() => {
    if (!token) return;
    fetch("http://localhost:8082/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        const name = data.fullName || data.email || "Intern";
        setUserName(name.split(" ")[0]);
      })
      .catch(() => setUserName("Intern"));
  }, [token]);

  /* ======================
     NOTIFICATIONS (UI MOCK)
     ====================== */
  useEffect(() => {
    // 🔥 Temporary UI data (backend later)
    setNotifications([
      {
        id: 1,
        severity: "CRITICAL",
        title: "Sprint Lock Warning",
        message: "Sprint will lock in 3 days. Submit pending tasks.",
        time: "2h ago",
      },
      {
        id: 2,
        severity: "WARNING",
        title: "Task Review Pending",
        message: "1 task is under mentor review.",
        time: "5h ago",
      },
      {
        id: 3,
        severity: "INFO",
        title: "Review Completed",
        message: "Last review score updated: 8.0 / 10",
        time: "1d ago",
      },
    ]);
  }, []);

  /* ======================
     CLOSE DROPDOWNS
     ====================== */
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setMenuOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target))
        setNotifOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const hasCritical = notifications.some((n) => n.severity === "CRITICAL");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-qx-bg border-b border-qx-border">

      {/* LEFT */}
      <h2 className="text-sm font-medium text-qx-textSecondary">
        Welcome,&nbsp;
        <span className="text-qx-text font-semibold">{userName}</span>
      </h2>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        {/* 🔔 Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-lg hover:bg-qx-card"
          >
            <Bell className="w-5 h-5 text-qx-textSecondary" />
            {notifications.length > 0 && (
              <span
                className={`absolute top-1 right-1 w-2 h-2 rounded-full ${
                  hasCritical ? "bg-red-500" : "bg-yellow-400"
                }`}
              />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-3 w-96 bg-qx-card border border-qx-border rounded-xl shadow-lg z-50">

              <div className="px-4 py-3 border-b border-qx-border">
                <h3 className="text-sm font-medium text-qx-text">
                  Notifications
                </h3>
              </div>

              <ul className="max-h-80 overflow-y-auto">
                {notifications.map((n) => {
                  const cfg = severityConfig[n.severity];
                  const Icon = cfg.icon;

                  return (
                    <li
                      key={n.id}
                      className={`px-4 py-3 border-b border-qx-border last:border-0 ${cfg.bg}`}
                    >
                      <div className="flex gap-3">
                        <Icon className={`w-4 h-4 mt-1 ${cfg.color}`} />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-qx-text">
                            {n.title}
                          </p>
                          <p className="text-xs text-qx-textSecondary">
                            {n.message}
                          </p>
                          <p className="text-[10px] text-qx-textMuted mt-1">
                            {n.time}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* 👤 Profile */}
        <div className="relative" ref={menuRef}>
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <img
              src="https://i.pravatar.cc/40"
              alt="User"
              className="w-9 h-9 rounded-full border border-qx-border"
            />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-3 w-52 bg-qx-card border border-qx-border rounded-xl shadow-lg z-50">
              <button
                onClick={() => navigate("/internship-dashboard/profile")}
                className="flex items-center gap-2 px-4 py-2 text-sm text-qx-text hover:bg-[#16213a] w-full"
              >
                <User size={16} /> View Profile
              </button>

              <button
                onClick={() => navigate("/internship-dashboard/settings")}
                className="flex items-center gap-2 px-4 py-2 text-sm text-qx-text hover:bg-[#16213a] w-full"
              >
                <Settings size={16} /> Settings
              </button>

              <div className="border-t border-qx-border my-1"></div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm text-qx-error hover:bg-[#16213a] w-full"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
