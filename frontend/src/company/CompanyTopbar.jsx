import React from "react";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CompanyTopbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="h-16 bg-[#0c0c0c] border-b border-yellow-500/20 flex items-center justify-between px-6">
      <h1 className="text-lg font-semibold text-yellow-400">
        Company Dashboard
      </h1>

      <button
        onClick={handleLogout}
        className="flex items-center gap-2 text-sm text-gray-300 hover:text-yellow-400 transition"
      >
        <LogOut size={16} />
        Logout
      </button>
    </header>
  );
}
