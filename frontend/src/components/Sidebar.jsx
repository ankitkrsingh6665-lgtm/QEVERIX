import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaUser,
  FaChartLine,
  FaTasks,
  FaBook,
  FaCertificate,
  FaBell,
} from "react-icons/fa";

const Sidebar = () => {
  const linkClass =
    "flex items-center p-2 rounded-lg hover:bg-yellow-400 hover:text-black transition-all duration-200";

  const activeClass = "bg-yellow-400 text-black font-semibold";

  return (
    <aside className="w-64 bg-black text-white flex flex-col min-h-screen p-4">
      <h2 className="text-2xl font-bold mb-6 text-yellow-400">Internship</h2>
      <nav className="space-y-3">
        <NavLink
          to="profile"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <FaUser className="mr-3" /> Profile
        </NavLink>
        <NavLink
          to="progress"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <FaChartLine className="mr-3" /> Progress
        </NavLink>
        <NavLink
          to="tasks"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <FaTasks className="mr-3" /> Tasks
        </NavLink>
        <NavLink
          to="resources"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <FaBook className="mr-3" /> Resources
        </NavLink>
        <NavLink
          to="certificates"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <FaCertificate className="mr-3" /> Certificates
        </NavLink>
        <NavLink
          to="notifications"
          className={({ isActive }) => `${linkClass} ${isActive ? activeClass : ""}`}
        >
          <FaBell className="mr-3" /> Notifications
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
