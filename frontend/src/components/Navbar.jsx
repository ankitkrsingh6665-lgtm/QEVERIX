import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/qevrix-logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const go = (path) => {
    navigate(path);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0B1220]/90 backdrop-blur border-b border-[#1E2A44] px-6 py-4 flex justify-between items-center">
      
      {/* LOGO */}
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => go("/")}
      >
        <img
          src={logo}
          alt="QEVRIX"
          className="w-8 h-8 object-contain"
        />
        <span className="text-lg font-semibold tracking-wide text-white">
          QEVRIX
        </span>
      </div>

      {/* DESKTOP MENU */}
      <ul className="hidden md:flex items-center gap-8 text-sm text-gray-300 font-medium">
        <li>
          <button onClick={() => go("/")} className="hover:text-blue-400">
            Home
          </button>
        </li>

        <li>
          <button onClick={() => go("/training")} className="hover:text-blue-400">
            Training
          </button>
        </li>

        <li>
          <button onClick={() => go("/jobs")} className="hover:text-blue-400">
            Jobs
          </button>
        </li>

        <li>
          <button onClick={() => go("/products")} className="hover:text-blue-400">
            Products
          </button>
        </li>

        <li>
          <button onClick={() => go("/contact")} className="hover:text-blue-400">
            Contact
          </button>
        </li>
      </ul>

      {/* CTA */}
      <button
        onClick={() => go("/login")}
        className="hidden md:inline-block px-5 py-2.5 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition"
      >
        Login
      </button>

      {/* MOBILE TOGGLE */}
      <div
        className="md:hidden text-blue-400 text-2xl cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-[#0B1220] border-t border-[#1E2A44] md:hidden p-4 space-y-4 text-gray-200">
          <button onClick={() => go("/")} className="block w-full text-left">
            Home
          </button>
          <button onClick={() => go("/training")} className="block w-full text-left">
            Training
          </button>
          <button onClick={() => go("/jobs")} className="block w-full text-left">
            Jobs
          </button>
          <button onClick={() => go("/products")} className="block w-full text-left">
            Products
          </button>
          <button onClick={() => go("/contact")} className="block w-full text-left">
            Contact
          </button>
          <button
            onClick={() => go("/login")}
            className="w-full mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg"
          >
            Login
          </button>
        </div>
      )}
    </nav>
  );
}
