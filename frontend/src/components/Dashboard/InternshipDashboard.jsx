import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function InternshipDashboard() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [checking, setChecking] = useState(true);

  /* ============================
     ACCESS / PAYMENT GUARD
     (DO NOT TOUCH)
     ============================ */
  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      navigate("/login");
      return;
    }

    fetch("http://localhost:8082/api/intern/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (res.status === 401 || res.status === 403) {
          throw new Error("Unauthorized");
        }
        return res.json();
      })
      .then((data) => {
        setProfile(data);

        if (data.paymentStatus !== "PAID" && data.trialActive === false) {
          navigate("/internship-plan");
        }
      })
      .catch(() => {
        navigate("/internship-plan");
      })
      .finally(() => {
        setChecking(false);
      });
  }, [navigate]);

  /* ============================
     LOADER (QEVRIX STYLE)
     ============================ */
  if (checking) {
    return (
      <div
        className="h-screen flex items-center justify-center text-[#9CA3AF]"
        style={{
          background:
            "linear-gradient(180deg, #0B1220 0%, #0E1628 40%, #0B1220 100%)",
        }}
      >
        <p className="text-sm">
          Checking access…
        </p>
      </div>
    );
  }

  /* ============================
     DASHBOARD LAYOUT
     ============================ */
  return (
    <div
      className="flex h-screen text-[#E5E7EB] overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #0B1220 0%, #0E1628 40%, #0B1220 100%)",
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex flex-col flex-1">

        {/* Topbar */}
        <Topbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
