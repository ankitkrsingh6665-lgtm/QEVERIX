import React from "react";
import { Outlet } from "react-router-dom";
import CompanySidebar from "./CompanySidebar";
import CompanyTopbar from "./CompanyTopbar";

export default function CompanyDashboardLayout() {
  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">

      {/* Sidebar */}
      <CompanySidebar />

      {/* Main Area */}
      <div className="flex flex-col flex-1">
        {/* Topbar */}
        <CompanyTopbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto px-6 py-6 bg-gradient-to-b from-black via-[#0c0c0c] to-black">
          <Outlet />
        </main>
      </div>

    </div>
  );
}
