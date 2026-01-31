import React from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  ClipboardList,
  BarChart2,
  BookOpen,
  Award,
  Bell,
  User,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: Home, path: "/internship-dashboard" },
  { name: "Tasks", icon: ClipboardList, path: "/internship-dashboard/tasks" },
  { name: "Progress", icon: BarChart2, path: "/internship-dashboard/progress" },
  { name: "Resources", icon: BookOpen, path: "/internship-dashboard/resources" },
  { name: "Certificates", icon: Award, path: "/internship-dashboard/certificates" },
  { name: "Notifications", icon: Bell, path: "/internship-dashboard/notifications" },
  { name: "Attendance", icon: User, path: "/internship-dashboard/attendance" },
  { name: "Project Progress", icon: User, path: "/internship-dashboard/projectprogress" },
  { name: "Profile", icon: User, path: "/internship-dashboard/profile" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-qx-bg border-r border-qx-border flex flex-col">
      
      {/* Brand / Workspace */}
      <div className="px-5 py-4 border-b border-qx-border">
        <h1 className="text-sm font-semibold tracking-wide text-qx-text">
          QEVRIX
        </h1>
        <p className="text-xs text-qx-textMuted">
          Engineering Workspace
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/internship-dashboard"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                isActive
                  ? "bg-qx-card text-qx-text border border-qx-border"
                  : "text-qx-textSecondary hover:bg-qx-card"
              }`
            }
          >
            <item.icon className="w-4 h-4 text-qx-primary" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-qx-border text-xs text-qx-textMuted">
        © 2026 QEVRIX
      </div>
    </aside>
  );
}
