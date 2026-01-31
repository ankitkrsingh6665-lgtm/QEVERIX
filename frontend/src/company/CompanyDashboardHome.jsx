import React from "react";
import {
  Briefcase,
  Users,
  FileText,
  CreditCard,
  TrendingUp,
} from "lucide-react";

export default function CompanyDashboardHome() {
  return (
    <div className="space-y-8 text-white">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-yellow-400">
          Company Dashboard
        </h1>
        <p className="text-gray-400">
          Overview of your hiring activity and account status
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Jobs"
          value="3"
          icon={<Briefcase />}
        />
        <StatCard
          title="Total Applications"
          value="42"
          icon={<Users />}
        />
        <StatCard
          title="Shortlisted"
          value="12"
          icon={<FileText />}
        />
        <StatCard
          title="Current Plan"
          value="Starter"
          icon={<CreditCard />}
        />
      </div>

      {/* Activity / Insight */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* Recent Activity */}
        <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">
            Recent Activity
          </h2>

          <ul className="space-y-3 text-sm text-gray-300">
            <li>📌 New application for <b>Frontend Intern</b></li>
            <li>📌 Job posted: <b>Java Backend Intern</b></li>
            <li>📌 Plan activated: <b>Starter Hiring</b></li>
            <li>📌 3 candidates shortlisted</li>
          </ul>
        </div>

        {/* Hiring Insight */}
        <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="text-yellow-400" size={18} />
            Hiring Insights
          </h2>

          <p className="text-gray-400 text-sm mb-4">
            Candidates hired through SoftAura are evaluated on
            real-world tasks, attendance, and mentor feedback —
            reducing hiring risk.
          </p>

          <div className="text-sm text-gray-300 space-y-2">
            <p>✔ Performance-verified interns</p>
            <p>✔ No fake resumes</p>
            <p>✔ Faster shortlisting</p>
          </div>
        </div>

      </div>

    </div>
  );
}

/* ================= REUSABLE CARD ================= */

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-5 flex items-center justify-between">
      <div>
        <p className="text-gray-400 text-sm">{title}</p>
        <h2 className="text-2xl font-bold text-yellow-400">
          {value}
        </h2>
      </div>
      <div className="text-yellow-400 w-8 h-8">
        {icon}
      </div>
    </div>
  );
}
