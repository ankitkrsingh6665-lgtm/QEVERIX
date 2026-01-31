import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  Instagram,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 border-t border-yellow-500/30 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* ================= COMPANY INFO ================= */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-500 mb-3">
            SoftAura
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            A performance-driven internship & hiring platform.
            <br />
            Real projects • Verified talent • Ethical hiring.
          </p>

          <p className="text-xs text-gray-500 mt-4">
            ⚠️ No placement guarantees. All hiring is strictly
            performance & requirement based.
          </p>
        </div>

        {/* ================= QUICK LINKS ================= */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-500 mb-3">
            Platform
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
            <li><Link to="/internship" className="hover:text-yellow-400">Internships</Link></li>
            <li><Link to="/jobs" className="hover:text-yellow-400">Explore Jobs</Link></li>
            <li><Link to="/hire-talent" className="hover:text-yellow-400">Hire Talent</Link></li>
            <li><Link to="/programs" className="hover:text-yellow-400">Programs</Link></li>
          </ul>
        </div>

        {/* ================= CONTACT ================= */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-500 mb-3">
            Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} /> +91 83758 59948
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} /> contact@softaura.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} /> India
            </li>
          </ul>
        </div>

        {/* ================= SOCIAL ================= */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-500 mb-3">
            Connect With Us
          </h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-yellow-400">
              <Linkedin size={20} />
            </a>
            <a href="#" className="hover:text-yellow-400">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-yellow-400">
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="border-t border-gray-800 mt-12 pt-5 text-center text-sm text-gray-500 space-y-2">
        <div>
          © {new Date().getFullYear()} SoftAura Pvt. Ltd. | All Rights Reserved
        </div>

        <div className="flex justify-center gap-4 text-xs">
          <span className="hover:text-yellow-400 cursor-pointer">
            Privacy Policy
          </span>
          <span className="hover:text-yellow-400 cursor-pointer">
            Terms & Conditions
          </span>
          <span className="hover:text-yellow-400 cursor-pointer">
            Refund Policy
          </span>
        </div>
      </div>
    </footer>
  );
}
