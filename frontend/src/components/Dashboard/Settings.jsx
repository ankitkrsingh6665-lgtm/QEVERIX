import React from "react";
import { User, Lock, Bell, LogOut, ShieldAlert } from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-8 text-white">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-yellow-400">
          Account Settings
        </h1>
        <p className="text-gray-400">
          Manage your profile, preferences, and security.
        </p>
      </div>

      {/* Profile Info */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <User className="text-yellow-400" />
          <h3 className="font-semibold text-lg">Profile Information</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <Info label="Name" value="Ankit Kumar Singh" />
          <Info label="Email" value="ankit@softaura.in" />
          <Info label="Role" value="Intern" />
          <Info label="Domain" value="Full Stack Development" />
        </div>
      </div>

      {/* Security */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Lock className="text-yellow-400" />
          <h3 className="font-semibold text-lg">Security</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="password"
            placeholder="New password"
            className="bg-[#111] border border-yellow-500/20 p-3 rounded-lg text-white"
          />
          <input
            type="password"
            placeholder="Confirm new password"
            className="bg-[#111] border border-yellow-500/20 p-3 rounded-lg text-white"
          />
        </div>

        <button className="mt-4 bg-yellow-500 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition">
          Update Password
        </button>
      </div>

      {/* Preferences */}
      <div className="bg-[#0c0c0c] border border-yellow-500/20 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="text-yellow-400" />
          <h3 className="font-semibold text-lg">Preferences</h3>
        </div>

        <select className="bg-[#111] border border-yellow-500/20 p-3 rounded-lg text-white w-full md:w-1/2">
          <option>Email Notifications</option>
          <option>Email + WhatsApp</option>
          <option>Only Platform Alerts</option>
          <option>Disable All</option>
        </select>
      </div>

      {/* Danger Zone */}
      <div className="bg-[#0c0c0c] border border-red-500/30 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4 text-red-400">
          <ShieldAlert />
          <h3 className="font-semibold text-lg">Danger Zone</h3>
        </div>

        <button className="flex items-center gap-2 bg-red-600 px-5 py-2 rounded-lg font-semibold hover:bg-red-700 transition">
          <LogOut size={18} />
          Logout
        </button>

        <p className="text-xs text-gray-500 mt-3">
          Logging out will end your current session.
        </p>
      </div>

    </div>
  );
}

/* ---------- Helper ---------- */

function Info({ label, value }) {
  return (
    <div>
      <p className="text-gray-400 text-xs">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
