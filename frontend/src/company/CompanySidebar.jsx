import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  CreditCard,
  Settings,
} from "lucide-react";

export default function CompanySidebar() {
  const linkClass =
    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition";

  const getClass = ({ isActive }) =>
    `${linkClass} ${
      isActive
        ? "bg-yellow-500 text-black"
        : "text-gray-300 hover:bg-yellow-500/10 hover:text-yellow-400"
    }`;

  return (
    <aside className="w-64 bg-[#0c0c0c] border-r border-yellow-500/20 hidden md:block">
      {/* Logo */}
      <div className="px-6 py-5 text-xl font-bold text-yellow-400">
        SoftAura
        <div className="text-xs text-gray-400 font-normal">
          Company Panel
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-3 space-y-2">

        <NavLink to="/company-dashboard" end className={getClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/company-dashboard/post-job" className={getClass}>
          <Briefcase size={18} />
          Post Job
        </NavLink>

        <NavLink to="/company-dashboard/job-listings" className={getClass}>
          <Briefcase size={18} />
          Job Listings
        </NavLink>

        <NavLink to="/company-dashboard/applications" className={getClass}>
          <Users size={18} />
          Applications
        </NavLink>

        <NavLink to="/company-dashboard/billing" className={getClass}>
          <CreditCard size={18} />
          Billing
        </NavLink>

        <NavLink to="/company-dashboard/settings" className={getClass}>
          <Settings size={18} />
          Settings
        </NavLink>

      </nav>
    </aside>
  );
}
