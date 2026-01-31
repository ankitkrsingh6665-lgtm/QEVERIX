import React from "react";
import { useNavigate } from "react-router-dom";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

export default function FloatingContact() {
  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate("/contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-center space-y-3 z-50">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918375859948" // 👈 your WhatsApp number here
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      >
        <FaWhatsapp size={24} />
      </a>

      {/* Contact Page Button */}
      <button
        onClick={handleContactClick}
        className="bg-yellow-500 hover:bg-yellow-600 text-black p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      >
        <FaEnvelope size={22} />
      </button>
    </div>
  );
}
